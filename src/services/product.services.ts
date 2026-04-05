import { client } from "@/lib/algolia";

export async function listProducts(q: string, offset: number, limit: number) {
  const { hits } = await client.searchSingleIndex({
    indexName: "products",
    searchParams: {
      query: q,
      offset: offset,
      length: limit,
    },
  });

  return hits;
}

export async function listProduct(id: string) {
  const product = await client.getObject({
    indexName: "products",
    objectID: id,
  });

  return product;
}
