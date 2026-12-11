// app/bouquet/[id]/page.tsx
import { getBouquetById } from "@/lib/bouquet-repository";
import { notFound } from "next/navigation";
import Bouquet from "../../../components/bouquet/Bouquet";
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";
import { giftMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import T from "@/components/T";
import { S } from "@/lib/i18n";

interface Params {
  params: Promise<{
    id: string;
  }>;
}

export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  return giftMetadata(id);
}

export default async function BouquetPage(props: Params) {
  const params = await props.params;
  const { id } = params;

  const data = await getBouquetById(id);
  if (!data) notFound();

  return (
    <main id="main-content" className="gift-page text-center p-6">
      <h1 className="stage-title"><T of={S.justForYou} /></h1>
      <Bouquet bouquet={data} />
      <Button asChild size="lg" variant="outline" className="gift-return-action"><Link href="/bouquet?mode=color"><span aria-hidden="true">🌸</span> <T of={S.sendBack} /></Link></Button>
    </main>
  );
}
