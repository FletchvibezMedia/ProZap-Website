import type {MetadataRoute} from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://prozapev.com";

  return [
    {url: `${base}/es/carga-de-emergencia`, lastModified:new Date("2026-12-29")},
    {url: `${base}/fleet-ev-charging-orlando`, lastModified:new Date("2026-12-29")},
    {url: base, lastModified: new Date("2026-12-29"), changeFrequency: "weekly" as const, priority: 1},
    {url: `${base}/mobile-ev-charging-orlando`, lastModified: new Date("2026-12-29"), changeFrequency: "monthly" as const, priority: 0.9},
    {url: `${base}/emergency-ev-charging-orlando`, lastModified: new Date("2026-11-21"), changeFrequency: "monthly" as const, priority: 0.9},
    {url: `${base}/emergency-ev-charging`, lastModified: new Date("2026-12-29"), changeFrequency: "monthly" as const, priority: 0.9},
    {url: `${base}/ev-emergency-guide`, lastModified: new Date("2026-11-21"), changeFrequency: "monthly" as const, priority: 0.8},
    {url: `${base}/emergency-ev-charging-windermere-celebration`, lastModified: new Date("2026-11-21"), changeFrequency: "monthly" as const, priority: 0.7},
    {url: `${base}/emergency-ev-charging-lake-mary-heathrow`, lastModified: new Date("2026-11-21"), changeFrequency: "monthly" as const, priority: 0.7},
    {url: `${base}/pricing`, lastModified: new Date("2026-12-29"), changeFrequency: "monthly" as const, priority: 0.9},
    {url: `${base}/faq`, lastModified: new Date("2026-12-29"), changeFrequency: "monthly" as const, priority: 0.8},
    {url: `${base}/instagram`, lastModified: new Date("2026-11-21"), changeFrequency: "weekly" as const, priority: 0.6},
    {url: `${base}/expansion`, lastModified: new Date("2026-11-21"), changeFrequency: "monthly" as const, priority: 0.7},
  ];
}
