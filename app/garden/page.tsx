import { listPublicBouquets } from "@/lib/bouquet-repository";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import BouquetOnly from "@/components/bouquet/BouquetOnly";
import { shareIdSchema } from "@/lib/bouquet-validation";
import T from "@/components/T";
import { S } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function AllBouquetsPage({ searchParams }: {
  searchParams: Promise<{ before?: string }>;
}) {
  const { before } = await searchParams;
  const cursor = shareIdSchema.safeParse(before);
  let result: Awaited<ReturnType<typeof listPublicBouquets>>;
  try {
    result = await listPublicBouquets(cursor.success ? cursor.data : undefined);
  } catch {
    return <main id="main-content" className="p-8 text-center"><h1><T of={S.gardenResting} /></h1>
      <p className="my-4"><T of={S.gardenLoadFail} /></p>
      <Link href="/"><T of={S.backHome} /></Link></main>;
  }
  return (
    <main id="main-content" className="garden-page text-center p-6">
      <h1 className="home-wordmark garden-title"><T of={S.gardenWordmark} /></h1>
      {!result.bouquets.length && <p className="my-8"><T of={S.gardenEmpty} /></p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
        {result.bouquets.map((bouquet) => (
          <Link className="gallery-bouquet" href={`/garden/${bouquet.id}`} key={bouquet.id} aria-label="View this bouquet design">
            <BouquetOnly bouquet={bouquet} />
            <p className="text-xs text-muted-foreground mt-0 mb-4">{new Date(bouquet.created_at).toLocaleDateString("en-US")}</p>
          </Link>
        ))}
      </div>
      {result.nextCursor && <Button asChild variant="outline" className="my-6"><Link href={`/garden?before=${encodeURIComponent(result.nextCursor)}`}><T of={S.moreBouquets} /> <ArrowRight aria-hidden="true" /></Link></Button>}
    </main>
  );
}
