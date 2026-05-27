// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

// For GitHub Pages project sites the app is served from /<repo>/.
// Override via SITE / BASE env vars (set automatically in CI).
const SITE = process.env.SITE ?? "https://playeriunknown.github.io";
const BASE = process.env.BASE ?? "/bug-wiki";

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: "ignore",
  integrations: [
    starlight({
      title: "Bug Wiki",
      description:
        "An aggregation of recently disclosed security research and reports, grouped by bug type.",
      tagline: "Recently disclosed security research, grouped by bug type.",
      lastUpdated: true,
      pagefind: true,
      customCss: ["./src/styles/custom.css"],
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/playeriunknown/bug-wiki",
        },
      ],
      sidebar: [
        { label: "Overview", link: "/" },
        {
          label: "Bug Types",
          autogenerate: { directory: "bug-types" },
        },
        {
          label: "About",
          autogenerate: { directory: "about" },
        },
      ],
    }),
  ],
});
