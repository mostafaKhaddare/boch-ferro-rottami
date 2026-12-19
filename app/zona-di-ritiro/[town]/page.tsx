import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { serviceAreas } from "@/lib/areas";
import { business, getPhoneUrl, getWhatsAppUrl } from "@/lib/constants";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ town: string }> };
export function generateStaticParams() { return serviceAreas.map(({ slug }) => ({ town: slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { town } = await params;
  const area = serviceAreas.find((item) => item.slug === town);
  if (!area) return { title: "Località non trovata" };
  return pageMeta({ title: `Ritiro ferro e rottami a ${area.name} | BOCH FERRO`, description: `Ritiro di ferro, acciaio, rame, ottone, alluminio e cavi a ${area.name}. Servizio per privati, aziende, officine, cantieri e aziende agricole.`, path: `/zona-di-ritiro/${area.slug}` });
}

export default async function TownPage({ params }: Props) {
  const { town } = await params;
  const area = serviceAreas.find((item) => item.slug === town);
  if (!area) notFound();
  const faqs = [
    { q: `Quali rottami posso segnalare per il ritiro a ${area.name}?`, a: "Puoi descrivere ferro, acciaio, rame, ottone, alluminio o cavi elettrici, indicando se il materiale è separato o misto." },
    { q: "A chi è rivolto il servizio?", a: "Il ritiro è rivolto a privati, aziende e officine, aziende agricole e cantieri." },
    { q: "Come posso chiedere informazioni?", a: "Puoi telefonare, scrivere su WhatsApp o usare il modulo contatti. Indica comune, materiale e quantità indicativa." }
  ];
  const paragraphs = [
    `BOCH FERRO ROTTAMI raccoglie richieste per il ritiro di ferro e rottami metallici a ${area.name}. Questa pagina riassume i materiali trattati, le persone e le attività a cui si rivolge il servizio e le informazioni utili da preparare prima di contattare l'azienda. La località è tra quelle indicate per il servizio; la disponibilità concreta viene verificata in base alla richiesta e al materiale descritto.`,
    `I materiali che puoi segnalare sono ferro, acciaio, rame, ottone, alluminio e cavi elettrici. Nel caso del ferro possono essere presenti oggetti e componenti metallici dismessi; per gli altri metalli è utile indicare la tipologia che riconosci. Non occorre attribuire una composizione certa se non la conosci: racconta ciò che sai e segnala eventuali parti miste. La distinzione preventiva fra materiali diversi aiuta a capire meglio la richiesta.`,
    `Il ritiro è rivolto a privati e a diverse realtà che producono o accumulano rottami: aziende e officine, attività agricole e cantieri. Una richiesta può riguardare materiale proveniente da un'abitazione, da un luogo di lavoro o da un'area operativa. Per consentire una prima verifica, descrivi in modo semplice dove si trova il metallo e se è già raccolto in un unico punto. Non dare per scontato che tipologie o quantità diverse siano equivalenti: specificarle rende la comunicazione più chiara.`,
    `Per iniziare, invia il comune ${area.name}, il tipo di materiale e una quantità indicativa. Puoi aggiungere dettagli sulle condizioni: se gli oggetti sono ancora montati, se il materiale è separato o mescolato e se ci sono informazioni utili sull'accesso al luogo. Non serve una stima precisa del peso; una descrizione comprensibile è un buon punto di partenza. Se non sai distinguere un metallo, puoi dirlo apertamente invece di formulare ipotesi.`,
    `Dopo aver ricevuto la richiesta, BOCH FERRO ROTTAMI verifica le informazioni sul materiale e sulla località e comunica le indicazioni disponibili per organizzare il ritiro. Modalità, accesso e gestione vengono concordati in relazione alla situazione descritta. La pagina non promette tempi di risposta o intervento, né formula prezzi: questi aspetti non sono pubblicati come condizioni generali. Se vuoi vendere rottame, specifica anche questo nella richiesta per ricevere informazioni sull'acquisto.`,
    `Prima di scrivere, puoi raccogliere in pochi punti le informazioni essenziali: comune, materiali presenti, quantità approssimativa e provenienza del rottame. Se ci sono più metalli, elencali separatamente; se il materiale è misto, dichiaralo. Per una richiesta da azienda, officina, cantiere o attività agricola, indica il contesto e ogni nota pratica che ritieni utile. Evita di includere dati personali non necessari nel messaggio.`,
    `Per approfondire, consulta la pagina dedicata al ${area.name} e le informazioni sui servizi per il ritiro dei rottami per privati o per aziende. Puoi anche leggere le schede dei materiali per ferro, acciaio, rame, ottone, alluminio e cavi elettrici. Se il materiale che hai non rientra nell'elenco, contatta BOCH FERRO ROTTAMI e descrivilo senza presumere che sia accettato: la richiesta potrà essere verificata caso per caso.`
  ];
  const faqJsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })) };
  const breadcrumbJsonLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: business.siteUrl }, { "@type": "ListItem", position: 2, name: "Zona di ritiro", item: `${business.siteUrl}/zona-di-ritiro` }, { "@type": "ListItem", position: 3, name: area.name, item: `${business.siteUrl}/zona-di-ritiro/${area.slug}` }] };
  return <>
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Zona di ritiro", href: "/zona-di-ritiro" }, { label: area.name }]} />
    <article className="container-boch py-14 sm:py-20">
      <p className="text-sm font-black uppercase tracking-[0.2em] text-[#ffc400]">Zona di ritiro</p>
      <h1 className="yellow-line mt-3 text-4xl font-black uppercase sm:text-6xl">Ritiro ferro e rottami a {area.name}</h1>
      <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">Ritiro, recupero e acquisto di rottami per privati, aziende, officine, cantieri e attività agricole.</p>
      <div className="mt-7 flex flex-wrap gap-3"><a className="focus-ring bg-[#ffc400] px-6 py-4 font-black text-black" href={getPhoneUrl()}>CHIAMA</a><a className="focus-ring border border-[#ffc400] px-6 py-4 font-black text-white" href={getWhatsAppUrl(`Buongiorno, vorrei informazioni sul ritiro di rottami a ${area.name}.`)} target="_blank" rel="noopener noreferrer">SCRIVI SU WHATSAPP</a></div>
      <section className="mt-14 max-w-4xl space-y-6 text-base leading-8 text-white/70">{paragraphs.map((text) => <p key={text}>{text}</p>)}</section>
      <section className="mt-14 grid gap-8 md:grid-cols-2"><div><h2 className="text-2xl font-black uppercase">Servizi e materiali</h2><ul className="mt-4 list-inside list-disc space-y-2 text-white/70"><li><Link className="text-[#ffc400] underline" href="/servizi/ritiro-rottami-privati">Ritiro rottami per privati</Link></li><li><Link className="text-[#ffc400] underline" href="/servizi/ritiro-rottami-aziende">Ritiro per aziende e officine</Link></li>{business.materials.map((material) => <li key={material.slug}><Link className="text-[#ffc400] underline" href={`/materiali/${material.slug}`}>{material.name}</Link></li>)}</ul></div><div><h2 className="text-2xl font-black uppercase">Altre località servite</h2><ul className="mt-4 flex flex-wrap gap-3">{serviceAreas.filter((item) => item.slug !== area.slug).map((item) => <li key={item.slug}><Link className="text-[#ffc400] underline" href={`/zona-di-ritiro/${item.slug}`}>{item.name}</Link></li>)}</ul></div></section>
      <section className="mt-14"><h2 className="text-2xl font-black uppercase">Domande frequenti</h2><div className="mt-5 space-y-5">{faqs.map((faq) => <div key={faq.q}><h3 className="font-black">{faq.q}</h3><p className="mt-2 leading-7 text-white/70">{faq.a}</p></div>)}</div></section>
      <Link href="/contatti" className="focus-ring mt-10 inline-flex bg-[#ffc400] px-6 py-4 font-black text-black">INVIA UNA RICHIESTA</Link>
    </article>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
  </>;
}
