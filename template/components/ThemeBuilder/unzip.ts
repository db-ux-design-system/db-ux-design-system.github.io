/**
 * Minimal ZIP reader, dependency-free counterpart to `zip.ts`.
 *
 * It reads the central directory and inflates entries with the browser's
 * `DecompressionStream('deflate-raw')`. Only the methods "store" and "deflate" are supported,
 * ZIP64 and encryption are not. The output of every entry is capped, so a crafted archive
 * cannot exhaust memory.
 */

export type ZipEntryFile = {
	name: string;
	/** Reads the entry content. Rejects when it is larger than `maxBytes`. */
	read: (maxBytes: number) => Promise<Uint8Array>;
};

const SIGNATURE_END = 0x06054b50;
const SIGNATURE_CENTRAL = 0x02014b50;
const SIGNATURE_LOCAL = 0x04034b50;
const END_RECORD_SIZE = 22;
/** The end record is followed by a comment of at most 65535 bytes. */
const MAX_COMMENT_SIZE = 0xffff;

const textDecoder = new TextDecoder('utf-8');

const inflate = async (data: Uint8Array, maxBytes: number): Promise<Uint8Array> => {
	const stream = new Blob([data as BlobPart])
		.stream()
		.pipeThrough(new DecompressionStream('deflate-raw'));
	const reader = stream.getReader();
	const chunks: Uint8Array[] = [];
	let total = 0;
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		total += value.length;
		if (total > maxBytes) {
			await reader.cancel();
			throw new Error('zip entry too large');
		}
		chunks.push(value);
	}
	const result = new Uint8Array(total);
	let offset = 0;
	for (const chunk of chunks) {
		result.set(chunk, offset);
		offset += chunk.length;
	}
	return result;
};

/** Lists the entries of a ZIP archive. Throws when the archive is not a readable ZIP. */
export const readZip = (buffer: ArrayBuffer): ZipEntryFile[] => {
	const bytes = new Uint8Array(buffer);
	const view = new DataView(buffer);

	let endOffset = -1;
	const lowest = Math.max(0, bytes.length - END_RECORD_SIZE - MAX_COMMENT_SIZE);
	for (let i = bytes.length - END_RECORD_SIZE; i >= lowest; i -= 1) {
		if (view.getUint32(i, true) === SIGNATURE_END) {
			endOffset = i;
			break;
		}
	}
	if (endOffset < 0) throw new Error('not a zip file');

	const count = view.getUint16(endOffset + 10, true);
	let cursor = view.getUint32(endOffset + 16, true);
	const entries: ZipEntryFile[] = [];

	for (let index = 0; index < count; index += 1) {
		if (cursor + 46 > bytes.length || view.getUint32(cursor, true) !== SIGNATURE_CENTRAL) {
			throw new Error('corrupt zip directory');
		}
		const flags = view.getUint16(cursor + 8, true);
		const method = view.getUint16(cursor + 10, true);
		const compressedSize = view.getUint32(cursor + 20, true);
		const nameLength = view.getUint16(cursor + 28, true);
		const extraLength = view.getUint16(cursor + 30, true);
		const commentLength = view.getUint16(cursor + 32, true);
		const localOffset = view.getUint32(cursor + 42, true);
		const name = textDecoder.decode(bytes.subarray(cursor + 46, cursor + 46 + nameLength));
		cursor += 46 + nameLength + extraLength + commentLength;

		const encrypted = (flags & 0x1) !== 0;
		entries.push({
			name,
			read: async (maxBytes) => {
				if (encrypted) throw new Error('encrypted zip entry');
				if (
					localOffset + 30 > bytes.length ||
					view.getUint32(localOffset, true) !== SIGNATURE_LOCAL
				) {
					throw new Error('corrupt zip entry');
				}
				const start =
					localOffset +
					30 +
					view.getUint16(localOffset + 26, true) +
					view.getUint16(localOffset + 28, true);
				const data = bytes.subarray(start, start + compressedSize);
				if (method === 0) {
					if (data.length > maxBytes) throw new Error('zip entry too large');
					return data;
				}
				if (method === 8) return inflate(data, maxBytes);
				throw new Error('unsupported zip method');
			},
		});
	}
	return entries;
};
