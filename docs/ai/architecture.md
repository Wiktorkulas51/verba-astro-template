# Architecture map

```text
src/data/
  global/       site, company and SEO data
  navigation/   header and footer data
  sections/     reusable section content
src/components/
  starwind/     source owned Starwind UI components
  ui/           shared wrappers and layout components
src/layouts/    document and page layouts
src/pages/      routes
src/styles/     tokens, foundations, motion and component styles
src/scripts/    asset and build pipeline
```

Astro is the default rendering layer. Starwind supplies accessible interactive components. Keep client side JavaScript limited to real interaction needs.

`src/layouts/Layout.astro` enables Astro's `ClientRouter` for real client-side page transitions. Keep this shared router in the document head; do not simulate page transitions with link click handlers. Bundled scripts in the layout are not rerun for each navigation, so page-specific setup should listen for `astro:page-load`, and global interaction scripts should use delegated listeners or explicitly clean up before reinitializing. Astro's router handles browser back/forward navigation and disables transition animation for reduced-motion preferences.
