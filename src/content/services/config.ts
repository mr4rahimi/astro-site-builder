import { defineCollection, z } from "astro:content";

const faqItem = z.object({
  q: z.string(),
  a: z.string(), // می‌تونه HTML هم داشته باشه
});

const costRow = z.object({
  service: z.string(),
  price: z.string(),
  note: z.string().optional(),
});

const orderStep = z.object({
  title: z.string(),
  desc: z.string(),
});

const serviceCollection = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    featuredImage: z.string(),      // /images/services/...
    featuredImageAlt: z.string().optional(),
    intro: z.string(),              // پاراگراف اول (خلاصه)
    locationName: z.string().optional(),
    mapEmbedUrl: z.string().optional(), // اگر خواستی iframe یا لینک نقشه
    features: z.array(z.string()).default([]),
    commonIssues: z.array(z.string()).default([]),
    orderSteps: z.array(orderStep).default([]),
    costTable: z.array(costRow).default([]),
    faq: z.array(faqItem).default([]),
    // SEO
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
  }),
});

export const collections = {
  services: serviceCollection,
};
