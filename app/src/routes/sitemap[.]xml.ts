import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin;
        const today = new Date().toISOString().split("T")[0];
        const pages = [
          ["/", "weekly", "1.0"],
          ["/services", "monthly", "0.9"],
          ["/pricing", "monthly", "0.9"],
          ["/emergency", "monthly", "0.8"],
          ["/reviews", "monthly", "0.7"],
          ["/get-to-know-us", "monthly", "0.8"],
          ["/let-our-work-speak", "weekly", "0.8"],
          ["/contact", "monthly", "0.8"],
        ];
        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...pages.flatMap(([path, frequency, priority]) => [
            "  <url>",
            `    <loc>${origin}${path}</loc>`,
            `    <lastmod>${today}</lastmod>`,
            `    <changefreq>${frequency}</changefreq>`,
            `    <priority>${priority}</priority>`,
            "  </url>",
          ]),
          "</urlset>",
        ].join("\n");
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
