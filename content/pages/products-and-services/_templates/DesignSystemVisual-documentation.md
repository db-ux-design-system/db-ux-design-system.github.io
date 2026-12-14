# DesignSystemVisual
Visual of the section "Built on the Design System": Templates are built from Components, Components from the Foundation.

- `DesignSystemVisual.astro` shows three template cards connected by dashed lines with a moving marker to the layers Components (`grid` icon) and Foundation (`pen` icon). It reuses the markup classes and CSS of `template/components/ForProductManagementVisuals/ScalableApproachVisual`, so both product pages look alike. Labels EN and DE by URL prefix
- `DesignSystemVisual.css` gives the lower connectors a different cycle, so the markers of both rows do not move in step. The markers stand still with reduced motion (rule in the shared CSS)

Product context: [REQ-TEMPLATES-004](../../../../requirements/templates.md#req-templates-004).

## Change implications

- Changes to `ScalableApproachVisual.css` affect this visual as well
