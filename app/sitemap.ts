import type { MetadataRoute } from "next";
import { allQuestions } from "@/lib/expanded-questions";

export const dynamic = "force-static";

const baseUrl = "https://whatif-world.pages.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about/`, changeFrequency: "yearly", priority: 0.4 }
  ];

  const articles: MetadataRoute.Sitemap = allQuestions.map((question) => ({
    url: `${baseUrl}/${question.slug}/`,
    changeFrequency: "yearly",
    priority: question.featured ? 0.9 : 0.7
  }));

  return [...pages, ...articles];
}
