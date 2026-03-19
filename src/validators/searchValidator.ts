import { z } from "zod";

export const searchSchema = z.object({
  keyword: z.string().optional(),
  location: z.string().optional(),
  minPrice: z.string().optional(),
  maxPrice: z.string().optional(),
  features: z.string().optional(), 
  page: z.string().optional(),
  limit: z.string().optional(),
  minLat: z.string().optional(),
  maxLat: z.string().optional(),
  minLng: z.string().optional(),
  maxLng: z.string().optional(),
  sort: z.enum(["price_asc", "price_desc", "newest"]).optional(),
});