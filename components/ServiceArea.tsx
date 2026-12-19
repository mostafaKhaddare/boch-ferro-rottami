import { MapPin } from "lucide-react";
import { business } from "@/lib/constants";
import Link from "next/link";
import { serviceAreas } from "@/lib/areas";

export default function ServiceArea() {
  return (
    <section className="industrial-grid bg-[#0a0a0a]" aria-labelledby="zona-ritiro">
      <div className="container-boch grid gap-10 py-20 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.2em] text-[#ffc400]">Zona di servizio</p>
          <h2 id="zona-ritiro" className="yellow-line mt-3 text-4xl font-black uppercase sm:text-5xl">
            DOVE OPERIAMO
          </h2>
          <p className="mt-7 leading-7 text-white/65">
            Operiamo principalmente nell&apos;area indicata. Contattaci per verificare la disponibilità del servizio nella tua zona.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2">
          {serviceAreas.map((area) => (
            <li key={area.slug} className="flex items-center gap-3 bg-[#111111] p-5">
              <MapPin size={19} className="shrink-0 text-[#ffc400]" aria-hidden="true" />
              <Link href={`/zona-di-ritiro/${area.slug}`} className="focus-ring font-black uppercase hover:text-[#ffc400]">{area.name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
