
import { client } from "../config/algolia";

export const autocompleteSearch = async (query: string) => {
  const result = await client.search({
    requests: [
      {
        indexName: "properties",
        query,
        hitsPerPage: 5,
      },
    ],
  });

  const response = result.results?.[0];

  if (!response || !("hits" in response)) {
    return [];
  }

  return response.hits.map((hit: any) => ({
    id: hit.objectID,
    title: hit.title,
    location: hit.location,
    image: hit.images?.[0]?.url || null,
  }));
};