import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://z3hn.dev";
  const lastModified = new Date();

  return [
    { url: baseUrl, lastModified },
    { url: `${baseUrl}/projects`, lastModified },
    { url: `${baseUrl}/skills`, lastModified },
    { url: `${baseUrl}/contact`, lastModified },
  ];
}
