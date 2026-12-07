import type { MetadataRoute } from "next";
import { TYPE_CODES } from "@/data/types";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, priority: 1 },
    { url: `${SITE_URL}/types`, priority: 0.8 },
    ...TYPE_CODES.map((code) => ({ url: `${SITE_URL}/result/${code}`, priority: 0.6 })),
  ];
}
