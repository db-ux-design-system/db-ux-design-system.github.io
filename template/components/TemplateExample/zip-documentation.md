# zip
Dependency-free ZIP writer for the "All files" download of the code block.

- `zip.ts` writes stored entries (no compression) with UTF-8 names and CRC-32. The files are small text files, so compression would add a dependency for little gain. Used only by [template-example](template-example-documentation.md). The Theme Builder has its own writer in `template/components/ThemeBuilder/zip.ts`
