import { client } from "@/sanityClient";

export interface Product {
  id: string;
  title: string;
  price: number;
  discount: number;
  description: string;
  imageUrl: string;
  tags: string[];
  isNew: boolean;
}

// "dicountPercentage" is how the field is spelled in the Sanity schema and its stored data.
const FIELDS = `{
  "id": _id,
  title,
  price,
  "discount": coalesce(dicountPercentage, 0),
  "description": coalesce(description, ""),
  "imageUrl": productImage.asset->url + "?w=1000",
  "tags": coalesce(tags, []),
  "isNew": coalesce(isNew, false)
}`;

export const getProducts = (search = ""): Promise<Product[]> =>
  client.fetch(
    `*[_type == "product" && ($q == "" || title match $q || description match $q || tags[] match $q)] | order(title asc) ${FIELDS}`,
    { q: search && `${search}*` },
    { next: { revalidate: 60 } }
  );

export const getProduct = (id: string): Promise<Product | null> =>
  client.fetch(`*[_type == "product" && _id == $id][0] ${FIELDS}`, { id }, { next: { revalidate: 60 } });

// Uncached: these prices are what the customer is charged.
export const getProductsByIds = (ids: string[]): Promise<Product[]> =>
  client.fetch(`*[_type == "product" && _id in $ids] ${FIELDS}`, { ids }, { cache: "no-store" });
