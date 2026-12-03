import { toCatalogueEntry } from "@/lib/ai/catalogue-context";
import { getDesigns } from "@/lib/data";

export const dynamic = "force-dynamic";

/** Compact catalogue for the chat widget to render recommendation cards. */
export async function GET() {
  const designs = await getDesigns();
  return Response.json({
    designs: designs.map(toCatalogueEntry),
  });
}
