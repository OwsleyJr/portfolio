import { MetadataRoute } from "next";
import { profile } from "../data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: profile.url },
    { url: `${profile.url}/resume` },
    { url: `${profile.url}/llms.txt` },
  ];
}
