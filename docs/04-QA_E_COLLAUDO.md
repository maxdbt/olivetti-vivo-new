# QA e collaudo

## 1. Precondizioni

```powershell
node --version
pnpm --version
pnpm install --frozen-lockfile
pnpm setup:e2e
```

Versioni attese per questa release:

```text
Node.js 24.x raccomandato
pnpm 11.9.0
```

## 2. Suite automatica

Unit test e test integrati:

```powershell
pnpm test
```

Build:

```powershell
pnpm build
```

End-to-end:

```powershell
pnpm test:e2e
```

Contro un server già attivo:

```powershell
$env:PLAYWRIGHT_BASE_URL='http://127.0.0.1:4184'
pnpm test:e2e
```

Test mirato mappa e sfere:

```powershell
pnpm test:e2e --grep "all nine categories"
```

## 3. Matrice automatica

| Profilo | Viewport | Input |
| --- | --- | --- |
| `kiosk-1080p` | `1920 x 1080` | mouse/tastiera |
| `tablet-touch` | `1180 x 820` | touch |

La suite verifica:

- percorso completo fino al racconto;
- cambio lingua;
- 9 categorie;
- 5 microcluster per categoria;
- 6 cerchi per microcluster;
- centratura di titoli e sfere;
- righe esatte dei titoli;
- almeno 60 linee;
- almeno 15 linee nella regione centrale;
- estremità delle linee collegate;
- hover della sfera;
- morphing radiale a 6 ellissi;
- immagini non ruotate;
- wheel e drag del racconto;
- didascalie fuori dal nodo centrale;
- assenza di richieste runtime esterne.

## 4. Checklist manuale desktop

- Aprire `#/explore`.
- Contare le 9 categorie.
- Verificare che nessun titolo sia fuori centro.
- Verificare la sfera nera dentro ogni gruppo di cinque forme.
- Passare su Architettura: sfera e testo devono crescere senza spostarsi.
- Controllare che le linee finiscano sempre su un microcluster.
- Controllare che più linee attraversino la zona centrale.
- Aprire Architettura.
- Aprire "Come l'architettura comunica una visione?".
- Osservare zoom e morphing: niente slide laterale.
- Verificare sei ellissi identiche e simmetriche.
- Controllare che le immagini restino dritte.
- Aprire Palazzo Uffici.
- Usare rotella e drag.
- Verificare testo associato all'immagine e nessuna sovrapposizione.
- Provare Home, Indietro, IT/ES e Animazione ON/OFF.

## 5. Checklist tablet

- Nessun controllo fuori viewport.
- Testi leggibili e non sovrapposti.
- Drag e touch non fanno scrollare accidentalmente la pagina.
- Titoli su una o due righe secondo specifica.
- Header accessibile.

## 6. PWA

Su HTTPS o localhost:

- manifest caricato;
- service worker registrato;
- start URL su `#/explore`;
- asset disponibili dopo un primo caricamento;
- aggiornamento service worker senza blocco permanente su una vecchia build.

## 7. Controllo build

La cartella `dist/` deve contenere:

```text
index.html
manifest.webmanifest
sw.js
workbox-*.js
assets/
icons/
media/
releases/prototype-2026-07-29/manifest.json
app-config.json
```

Il file `dist/index.html` deve referenziare solo gli asset hash correnti.

## 8. Esito release

Annotare nel verbale:

```text
Release ID:
Data:
Node:
pnpm:
Unit test:
Build:
E2E kiosk:
E2E tablet:
Controllo visuale:
Checksum ZIP:
Note:
```
