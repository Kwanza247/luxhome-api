import Property from "../models/Property";
import { buildSearchQuery } from "../utils/queryBuilder";

export const searchProperties = async (query: any) => {
  const filters = buildSearchQuery(query);

  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const skip = (page - 1) * limit;


  let sort: any = { createdAt: -1 }; 
  if (query.sort === "price_asc") sort = { price: 1 };
  if (query.sort === "price_desc") sort = { price: -1 };

  const properties = await Property.find(filters, query.keyword ? { score: { $meta: "textScore" } } : undefined)
    .skip(skip)
    .limit(limit)
    .sort(query.keyword ? { score: { $meta: "textScore" } } : sort);

  const total = await Property.countDocuments(filters);

  return {
    properties,
    pagination: {
      total,
      page,
      limit,
    },
  };
};