import Link from "next/link";
import T from "@/components/T";
import { S } from "@/lib/i18n";

export default function MissingBouquet() {
  return <main className="p-8 text-center"><h1><T of={S.notFoundTitle} /></h1>
    <p className="my-4"><T of={S.notFoundBody} /></p>
    <Link href="/bouquet?mode=color" className="underline"><T of={S.createBouquet} /></Link></main>;
}
