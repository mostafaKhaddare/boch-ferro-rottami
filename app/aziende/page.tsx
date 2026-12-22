import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Factory } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Rottami Metallici per Aziende e Officine | BOCH FERRO",
  description:
    "Soluzioni per aziende, officine e attività produttive che necessitano di gestire rottami metallici ferrosi e non ferrosi.",
  path: "/aziende",
  imageAlt: "Ritiro rottami per aziende e officine"
});

const points = [
  "Soluzioni da concordare in base al materiale",
  "Possibilità di organizzare ritiri secondo disponibilità",
  "Contatto diretto tramite modulo o canali indicati",
  "Attenzione alle esigenze delle attività locali",
  "Gestione di rottami ferrosi e metalli non ferrosi"
];

export default function AziendePage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Per Aziende" }]} />
      <div>
      <section className="metal-noise border-b border-white/10">
        <div className="container-boch py-20 sm:py-28">
          <Factory className="text-[#ffc400]" size={42} aria-hidden="true" />
          <h1 className="yellow-line mt-5 max-w-4xl text-5xl font-black uppercase leading-tight sm:text-7xl">
            Ritiro rottami per aziende e officine
          </h1>
          <p className="mt-8 max-w-2xl text-xl font-bold leading-8 text-white/75">
            Soluzioni per la gestione di rottami metallici provenienti da attività produttive.
          </p>
        </div>
      </section>

      <section className="container-boch grid gap-12 py-20 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-black uppercase">A chi ci rivolgiamo</h2>
          <p className="mt-5 leading-7 text-white/65">
            Officine meccaniche, fabbri, carpenterie, serramentisti, elettricisti, idraulici, imprese edili, aziende agricole e attività industriali.
          </p>
          <Link href="/contatti?servizio=ritiro-rottami-aziende" className="focus-ring mt-8 inline-flex items-center gap-2 bg-[#ffc400] px-6 py-4 font-black text-black">
            RICHIEDI INFORMAZIONI <ArrowRight size={18} />
          </Link>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold">
            <Link href="/servizi/ritiro-rottami-aziende" className="focus-ring text-[#ffc400] hover:text-white">Ritiro per aziende</Link>
            <Link href="/servizi/ritiro-rottami-cantieri" className="focus-ring text-[#ffc400] hover:text-white">Ritiro da cantieri</Link>
            <Link href="/servizi/acquisto-rottami-metallici" className="focus-ring text-[#ffc400] hover:text-white">Acquisto rottami</Link>
          </div>
        </div>
        <div className="border border-white/10 bg-[#111111] p-7">
          <ul className="grid gap-5">
            {points.map((point) => (
              <li key={point} className="flex gap-3 text-sm font-bold">
                <Check className="shrink-0 text-[#ffc400]" size={19} aria-hidden="true" /> {point}
              </li>
            ))}
          </ul>
        </div>
      </section>
      </div>
    </>
  );
}
