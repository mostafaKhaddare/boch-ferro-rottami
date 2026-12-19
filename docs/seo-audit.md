# Audit SEO e conversioni — BOCH FERRO ROTTAMI

Data audit: 3 dicembre 2026. Branch richiesto: `seo-conversion-upgrade`.

## Ambito e metodo

Inventario dell'App Router, componenti, dati in `lib/`, metadati, sitemap/robots, handler `/api/contact`, immagini e configurazione. Il repository contiene le route `/`, `/servizi`, `/servizi/[slug]`, `/materiali`, `/materiali/[slug]`, `/zona-di-ritiro`, `/aziende`, `/faq`, `/blog`, `/blog/[slug]`, `/contatti`, `/privacy`, `/cookie-policy` e `/api/contact`.

**Limite misurazioni:** in questa sessione `npm`/`node`/`npx` non sono disponibili nel PATH; `npm run build` non è stato eseguibile. Non è stato possibile avviare il server né eseguire Lighthouse sulle quattro URL, quindi i valori iniziali di Lighthouse, LCP, CLS e INP sono **non misurati**, non stimati. Non sono stati verificati console error o link con browser.

## Rilievi per area

### Alta priorità

- Il numero verificato è configurato da variabili d'ambiente opzionali; se assenti, telefonate e WhatsApp spariscono. Tutti i pulsanti «CHIAMA ORA» devono portare a `tel:+393931386963`, mentre il pulsante in header attualmente apre WhatsApp.
- La barra mobile usa «RICHIEDI UN PREVENTIVO» e link al form invece di «Chiama»; manca una barra mobile con chiamata diretta. Il pulsante WhatsApp flottante è nascosto su mobile.
- Il form invia JSON senza consenso privacy esplicito, non supporta foto e non mostra la dichiarazione di consenso. Il testo di successo promette un ricontatto «appena possibile» senza SLA verificato. L'endpoint JSON esistente è funzionante per testo, ma non verifica il consenso né gestisce upload.
- `/zona-di-ritiro` non linka pagine per comune, nonostante l'elenco verificato e le richieste di landing locali. I testi dell'area e alcuni contenuti dichiarano dettagli locali non verificati (es. centro storico, zone produttive, cantine, frazioni).
- Home e sezioni di servizio contengono promesse/affermazioni non documentate («approccio professionale», «valorizzazione», economia circolare) e CTA «preventivo» non supportate dal flusso. Il sito presenta copy non coerente con i soli fatti verificati.
- JSON-LD globale usa `RecyclingCenter`, descrizioni e `areaServed` Piemonte/AdministrativeArea non verificati; l'azienda non ha indirizzo/orari verificati. La richiesta richiede LocalBusiness con soli dati verificati.

### Media priorità

- Le pagine servizio e materiale hanno contenuti strutturati ma non si è verificato il raggiungimento delle soglie di 600 parole; blog esistente presenta tre articoli indicati dall'utente, ma l'array contiene cinque post e non è stata completata l'analisi quantitativa di ciascuno.
- FAQ nei dettagli sono in `<summary>` e non in vere intestazioni H3.
- Titoli/description sono centralizzati in `pageMeta` e canonicals auto-referenziali; home e alcuni title sono oltre ~60 caratteri. Descrizioni delle pagine materiale vengono composte dinamicamente e possono superare ~155 caratteri. Metadati specifici di tutte le pagine vanno verificati in output renderizzato.
- Sitemap usa data corrente come `lastModified` su ogni URL e include privacy/cookie policy; i percorsi dinamici per comuni non sono presenti. Il route handler robots riferisce sitemap correttamente. Le query non appaiono in sitemap, ma le pagine contatti restano raggiungibili con parametri.
- Hero Next Image usa `fill`/`sizes="100vw"`; prima immagine ha priorità ma slides successive sono anch'esse in DOM. Hero JPEG alternativi e immagini hanno alt, ma non è stata completata una verifica sistematica di dimensioni intrinseche/peso. Il logo ha priorità su tutte le route.
- GTM carica `afterInteractive`, non lazy rispetto al consenso/interazione. La presenza di GTM e cookie banner va verificata in esecuzione.

### Bassa priorità

- Navigazione ha focus visibile, skip-link e reduced-motion; occorre controllare da browser tastiera, contrasto e viewport 360/390/768.
- Non è stata eseguita validazione rich results esterna. JSON-LD FAQ corrisponde in parte alle FAQ visibili, ma le asserzioni e i dati provider richiedono revisione.
- Il repository non espone script lint/test/typecheck nel `package.json`; esiste `build` soltanto.

## Baseline Lighthouse mobile

| URL | Performance | Accessibility | SEO | LCP | CLS | INP |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | N/M | N/M | N/M | N/M | N/M | N/M |
| `/servizi/ritiro-rottami-privati` | N/M | N/M | N/M | N/M | N/M | N/M |
| `/zona-di-ritiro` | N/M | N/M | N/M | N/M | N/M | N/M |
| `/contatti` | N/M | N/M | N/M | N/M | N/M | N/M |

N/M = non misurato: runtime Node/NPM e Lighthouse non disponibili nella sessione. Misurazioni post-fix da completare con ambiente Node e browser attivi; non attribuire punteggi non raccolti.

## Riepilogo successivo

## Verifica dopo gli interventi

- `npm run build`: **superato** con Next.js 15.5.25. Il primo tentativo sul `.next` preesistente ha ricevuto `EPERM`; il successivo build isolato è riuscito e ha generato le sette pagine `/zona-di-ritiro/[town]`.
- TypeScript (`tsc --noEmit`): **superato**.
- Lint: **non disponibile**; il `package.json` non definisce uno script lint e ESLint non è installato.
- `git diff --check`: nessun errore dopo rimozione dello spazio finale rilevato inizialmente.
- Lighthouse, console browser, form con invio reale/email, link completi, Rich Results Test e viewport 360/390/768: **non verificati**. Nessun URL Vercel Preview è stato fornito/pubblicato; non sono stati attribuiti punteggi inventati.
- Le pagine locali, lo schema LocalBusiness, la barra contatti, consenso e upload sono stati implementati. Le soglie 600/700 parole per tutte le pagine e i sei nuovi articoli blog non sono ancora completati né conteggiati: non dichiararli conformi senza revisione editoriale aggiuntiva.

| URL | Performance | Accessibility | SEO | LCP | CLS | INP |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | N/M | N/M | N/M | N/M | N/M | N/M |
| `/servizi/ritiro-rottami-privati` | N/M | N/M | N/M | N/M | N/M | N/M |
| `/zona-di-ritiro` | N/M | N/M | N/M | N/M | N/M | N/M |
| `/contatti` | N/M | N/M | N/M | N/M | N/M | N/M |

N/M = misurazione non eseguita; confronto Lighthouse prima/dopo non disponibile.
