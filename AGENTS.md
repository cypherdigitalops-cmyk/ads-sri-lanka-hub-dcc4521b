# Project rules
- Keep digital-marketing editorial content in a browser-safe, pathname-keyed data module shared by page templates and standalone pages; this ensures each public page receives one consistent guide and FAQ set.
- Preserve pathname-based contact routing during editorial changes; content improvements must not reroute customer inquiries.
- Mount the social-media promotional popup once in the root shell and exclude admin/login pages; shared mounting prevents duplicate dialogs and preserves dismissal across navigation.
- Keep Cypher Events contextual backlinks in a browser-safe pathname map rendered after the opening paragraph by shared templates and standalone pages; this makes add-only coverage auditable without rewriting existing content or links.
- Keep uploaded long-form editorial packages in browser-safe data modules with thin routes and shared renderers; this preserves exact copy and consistent metadata and FAQ schema.
- Keep brief-supplied add-only internal link sentences in a browser-safe pathname map (src/data/brief-existing-links.ts) rendered after the opening paragraph by shared templates and standalone pages; this keeps existing copy untouched and coverage testable.
- Use the browser-safe service catalog for homepage and directory search, including category hubs and service aliases; shared matching prevents services disappearing between entry points.
