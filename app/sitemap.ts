import type { MetadataRoute } from "next";
import { allQuestions } from "@/lib/expanded-questions";

export const dynamic = "force-static";

const baseUrl = "https://whatif-world.pages.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { url: baseUrl, changeFrequency: "weekly" as const, priority: 1 },
    { url: `${baseUrl}/about/`, changeFrequency: "monthly" as const, priority: 0.5 }
  ];
  const articles = allQuestions.map((question) => ({
    url: `${baseUrl}/${question.slug}/`,
    changeFrequency: "monthly" as const,
    priority: 0.8
  }));
  return [...pages, ...articles].map((item) => ({ ...item, lastModified: new Date() }));
}
