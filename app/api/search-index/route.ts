import { getProducts, toSearchItem } from "@/lib/products";

export const dynamic = "force-static";

export async function GET() {
  return Response.json((await getProducts()).map(toSearchItem));
}
