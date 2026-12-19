import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Chi siamo | BOCH FERRO ROTTAMI", description: "Informazioni su BOCH FERRO ROTTAMI, servizio di ritiro, recupero, selezione e acquisto di rottami metallici.", path: "/chi-siamo" });

export default function ChiSiamoPage() {
  return <>
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Chi siamo" }]} />
    <section className="container-boch py-16 sm:py-24">
      <p className="text-sm font-black uppercase tracking-[0.2em] text-[#ffc400]">L&apos;attività</p>
      <h1 className="yellow-line mt-3 text-5xl font-black uppercase sm:text-7xl">Chi siamo</h1>
      <div className="mt-8 max-w-3xl space-y-5 text-lg leading-8 text-white/70">
        <p>BOCH FERRO ROTTAMI si occupa di ritiro, recupero e selezione di metalli, oltre che di acquisto di rottami. Il servizio è rivolto a privati, aziende e officine, attività agricole e cantieri.</p>
        <p>I materiali trattati comprendono ferro, acciaio, rame, ottone, alluminio e cavi elettrici. Le richieste vengono considerate sulla base delle informazioni ricevute: tipo di materiale, quantità indicativa e comune in cui si trova.</p>
        <p>Le località indicate per il servizio sono Nizza Monferrato, Asti, Canelli, Acqui Terme, Incisa Scapaccino, Calamandrana, Costigliole d&apos;Asti e comuni vicini. Per ogni richiesta è possibile verificare la disponibilità in base al materiale e alla località.</p>
        <p><strong className="text-white">[TODO: inserire una breve presentazione dell&apos;azienda, la sua storia e le persone che la seguono, dopo verifica dei dati.]</strong></p>
      </div>
      <Link href="/contatti" className="focus-ring mt-9 inline-flex bg-[#ffc400] px-7 py-4 font-black text-black">CONTATTA BOCH FERRO ROTTAMI</Link>
    </section>
  </>;
}
