# Guida sviluppo e agente

## 1. Avvio rapido per collega o agente

Leggere nell'ordine:

1. `README.md`
2. `docs/01-SPECIFICHE_COMPLETE.md`
3. `docs/05-MOTION_E_DECISIONI_VISIVE.md`
4. `docs/04-QA_E_COLLAUDO.md`
5. il codice della parte da modificare

Prima di cambiare la UI, aprire i riferimenti in `docs/references/`.

Vincoli da preservare:

- il progetto originale non va modificato;
- 9 categorie, 5 microcluster e 6 cerchi per microcluster;
- linee sempre connesse;
- sfera nera centrata;
- morphing cerchio -> ellisse, non slide laterale;
- immagini dritte dentro petali ellittici;
- contenuti del racconto su orbita ellittica;
- nessuna richiesta runtime esterna;
- supporto IT/ES e movimento ridotto.

## 2. Cosa non è incluso

Il pacchetto non contiene:

- `node_modules/`;
- cache pnpm;
- browser Playwright installati;
- risultati temporanei dei test;
- cartelle Git;
- log locali.

Questi elementi sono ricostruibili. Non copiarli da un altro PC.

## 3. Versioni

Versione raccomandata:

```text
Node.js 24 LTS
pnpm 11.9.0
```

Il progetto dichiara:

```text
Node >=22.12 <27
pnpm >=11 <12
```

Il file `.nvmrc` contiene `24`.

## 4. Installazione moduli da zero

### Windows PowerShell

```powershell
node --version
npm --version
npm install --global pnpm@11.9.0
pnpm --version
Set-Location .\olivetti-vivo-nuova-interfaccia
pnpm install --frozen-lockfile
pnpm setup:e2e
```

Se Edge non è installato o Playwright richiede componenti:

```powershell
pnpm setup:e2e:deps
```

### Linux/macOS con nvm

```bash
nvm install 24
nvm use 24
npm install --global pnpm@11.9.0
cd olivetti-vivo-nuova-interfaccia
pnpm install --frozen-lockfile
```

Per i test Playwright su Linux:

```bash
pnpm setup:e2e:deps
```

Il lockfile è `pnpm-lock.yaml`. Non eseguire `npm install` o `yarn install`
nel progetto: creerebbero lockfile concorrenti.

### Agenti e sessioni non interattive

Prima dei comandi pnpm impostare la modalità CI, così l'installazione non
richiede conferme TTY:

```powershell
$env:CI='true'
pnpm install --frozen-lockfile
```

Su Linux/macOS:

```bash
CI=true pnpm install --frozen-lockfile
```

## 5. Verifica immediata

```powershell
pnpm test
pnpm build
pnpm test:e2e
```

Comando unico:

```powershell
pnpm verify
```

## 6. Avvio

Sviluppo con hot reload:

```powershell
pnpm dev --host 127.0.0.1 --port 4184 --strictPort
```

Anteprima della build:

```powershell
pnpm build
pnpm preview --host 127.0.0.1 --port 4184 --strictPort
```

URL:

```text
http://127.0.0.1:4184/#/explore
```

Avvio kiosk Windows:

```powershell
powershell -ExecutionPolicy Bypass -File .\start-kiosk.ps1 -Port 4184
```

## 7. Struttura di lavoro

```text
src/
  components/       componenti visuali e interattivi
  data/             contenuti e tipi
  hooks/            routing, media query, idle reset
  pages/            viste principali
  test/             setup Vitest
  App.tsx           flusso e transizioni
  styles.css        layout, responsive e motion
public/
  media/            asset editoriali
  releases/         manifest della release corrente
tests/
  experience.spec.ts test end-to-end e invarianti geometriche
```

## 8. Modificare contenuti

1. Aggiornare `src/data/content.ts`.
2. Conservare gli ID esistenti quando gli URL devono restare validi.
3. Aggiungere entrambi i testi `it` ed `es`.
4. Inserire i media in `public/media/`.
5. Aggiornare i conteggi nel manifest sotto `public/releases/`.
6. Eseguire test e build.

Per rendere completa una categoria preview:

1. creare almeno una `Question`;
2. associare `questionIds` alla categoria;
3. impostare `status: 'complete'`;
4. associare racconti esistenti o nuovi;
5. aggiungere media, crediti, fonte e diritti;
6. creare test per il nuovo percorso.

Non inventare contenuti editoriali per riempire il layout.

## 9. Modificare la mappa

File principale:

```text
src/components/ExploreConstellation.tsx
```

La topologia contiene famiglie, microcluster e curve. Ogni curva espone
`data-from` e `data-to`; i test verificano che le estremità coincidano con
cluster reali.

Dopo una modifica:

```powershell
pnpm test:e2e --grep "all nine categories"
```

Controllare anche:

- baricentro del titolo;
- baricentro della sfera;
- righe del titolo;
- linee che attraversano il centro;
- nessun cluster scollegato.

## 10. Modificare il morphing

File principali:

```text
src/App.tsx
src/pages/CategoryPage.tsx
src/pages/QuestionPage.tsx
src/components/StoryCard.tsx
src/styles.css
```

Le View Transitions usano nomi condivisi come:

```text
category-anchor
question-anchor
question-node-1 ... question-node-5
story-ray-1 ... story-ray-6
story-label-1 ... story-label-6
```

Non cambiare un nome isolatamente: sorgente, destinazione e CSS devono restare
coerenti.

## 11. Modificare l'orbita racconto

File:

```text
src/pages/StoryPage.tsx
src/styles.css
```

Verificare sempre:

- wheel;
- drag;
- touch;
- posizione dell'immagine primaria;
- una sola didascalia attiva;
- distanza dal nodo centrale.

## 12. PWA e cache

Durante lo sviluppo una vecchia service worker cache può mostrare una build
precedente. Procedura:

1. chiudere eventuali server vecchi;
2. eseguire `pnpm build`;
3. riavviare `pnpm preview`;
4. fare hard reload;
5. se necessario, rimuovere il service worker dagli strumenti del browser.

Non correggere `dist/` manualmente: alla build successiva la modifica andrebbe
persa.

## 13. Procedura di lavoro consigliata

1. Leggere specifica e riferimento.
2. Individuare il componente proprietario.
3. Fare una modifica circoscritta.
4. Eseguire unit test.
5. Eseguire build.
6. Eseguire il test end-to-end interessato.
7. Controllare screenshot desktop e tablet.
8. Eseguire l'intera suite prima della consegna.
9. Rigenerare il pacchetto con `scripts/package-release.ps1`.

## 14. Codifica dei file

Usare UTF-8. I contenuti includono italiano e spagnolo. Se PowerShell 5.1
mostra caratteri alterati, non convertire automaticamente i sorgenti:
aprire i file in un editor UTF-8 e verificare prima i byte.

## 15. Diagnostica rapida

Porta occupata:

```powershell
Get-NetTCPConnection -LocalPort 4184 -ErrorAction SilentlyContinue
```

Avvio su altra porta:

```powershell
pnpm preview --host 127.0.0.1 --port 4185 --strictPort
```

Build non aggiornata:

```powershell
pnpm build
```

Moduli incoerenti:

```powershell
pnpm install --frozen-lockfile
```

Browser Playwright mancante:

```powershell
pnpm setup:e2e
```
