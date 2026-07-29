# Olivetti Vivo - nuova interfaccia

Secondo prototipo eseguibile di **Olivetti Vivo**, release `prototype-2026-07-29`
versione `0.2.0`.

Il progetto originale resta invariato. Questa cartella contiene il prototipo
nuovo, i sorgenti, la build pronta alla pubblicazione, i test, le specifiche,
i riferimenti visivi e i file di installazione server.

## Da dove iniziare

1. Leggere [docs/01-SPECIFICHE_COMPLETE.md](docs/01-SPECIFICHE_COMPLETE.md).
2. Seguire [docs/02-GUIDA_SVILUPPO_E_AGENTE.md](docs/02-GUIDA_SVILUPPO_E_AGENTE.md).
3. Per la pubblicazione usare [docs/03-INSTALLAZIONE_SERVER.md](docs/03-INSTALLAZIONE_SERVER.md).
4. Prima di consegnare eseguire [docs/04-QA_E_COLLAUDO.md](docs/04-QA_E_COLLAUDO.md).
5. Per motion e geometrie consultare [docs/05-MOTION_E_DECISIONI_VISIVE.md](docs/05-MOTION_E_DECISIONI_VISIVE.md).

L'indice completo si trova in [docs/README.md](docs/README.md).

## Requisiti

- Node.js 24 LTS consigliato; sono accettate versioni da `22.12` a `<27`.
- pnpm `11.9.0`, fissato nel campo `packageManager`.
- Microsoft Edge per la suite end-to-end configurata.
- PowerShell 5.1+ su Windows oppure una shell POSIX su Linux/macOS.

`node_modules` non viene distribuita. Si ricrea dal lockfile:

```powershell
npm install --global pnpm@11.9.0
pnpm install --frozen-lockfile
pnpm setup:e2e
```

## Avvio locale

Server di sviluppo:

```powershell
pnpm dev --host 127.0.0.1 --port 4184 --strictPort
```

Build di produzione e anteprima locale:

```powershell
pnpm build
pnpm preview --host 127.0.0.1 --port 4184 --strictPort
```

Aprire `http://127.0.0.1:4184/#/explore`.

`vite preview` serve solo per collaudo locale. In produzione usare Nginx,
Docker/Nginx o IIS come descritto nella guida server.

## Verifica

```powershell
pnpm test
pnpm build
pnpm test:e2e
```

Oppure:

```powershell
pnpm verify
```

La release è verificata su:

- kiosk desktop `1920 x 1080`;
- tablet touch `1180 x 820`;
- navigazione completa categoria, domanda, racconto e cambio lingua;
- topologia della mappa, morphing, orbita ellittica e assenza di richieste
  runtime esterne.

## Contenuto della release

- 9 categorie;
- 5 costellazioni per categoria nella mappa;
- 6 piccoli cerchi per ogni costellazione;
- 2 domande complete per Architettura;
- 6 racconti editoriali;
- 24 immagini di racconto e 8 immagini di supporto;
- italiano e spagnolo;
- PWA e cache offline;
- timeout kiosk di 90 secondi più avviso di 15 secondi.

Le altre otto categorie restano preview editoriali. Non vanno presentate come
complete finché non vengono aggiunti domande e racconti reali.

## Cartelle

```text
deploy/       configurazioni Nginx, Docker e IIS
dist/         build statica pronta da pubblicare
docs/         handoff, specifiche, guide, QA e riferimenti
public/       media e configurazione copiati nella build
scripts/      verifica e creazione del pacchetto
src/          applicazione React/TypeScript
tests/        test end-to-end Playwright
```

Non modificare manualmente `dist/`: viene rigenerata con `pnpm build`.
