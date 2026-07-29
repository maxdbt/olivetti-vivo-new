# Release notes

## Release

```text
ID: prototype-2026-07-29
Versione: 0.2.0
Data: 2026-07-29
```

## Stato

- Secondo prototipo separato dal progetto originale.
- Nuova interfaccia applicata ai contenuti esistenti.
- Architettura completa.
- Otto categorie in preview.
- Build statica e PWA pronte alla pubblicazione.

## Funzioni principali

- Mappa Esplora con nove categorie.
- Cinque microcluster da sei cerchi per categoria.
- Rete di linee con endpoint sempre collegati.
- Sfera nera centrale interattiva.
- Zoom e morphing cerchio -> ellisse.
- Fiore di sei petali identici.
- Racconto su orbita ellittica con wheel, drag e touch.
- Italiano e spagnolo.
- Modalità movimento ridotto.
- Reset kiosk.
- Asset locali e funzionamento offline.

## Pulizia effettuata

Rimossi perché non importati:

- `src/components/SphereScene.tsx`;
- `src/components/LazySphereScene.tsx`;
- `src/components/MiniPath.tsx`;
- CSS associato;
- dipendenze `three`, `@react-three/fiber`, `@react-three/drei`,
  `@types/three`;
- mock di test rimasto dal vecchio WebGL;
- manifest `demo-2026-06` con conteggi obsoleti;
- risultati temporanei dei test.

Conservati:

- `dist/`, perché è la build consegnabile;
- `node_modules/` solo sulla postazione di sviluppo, ma esclusa dallo ZIP;
- media effettivamente referenziati;
- test e configurazioni QA.

## Metadata aggiornati

- 9 categorie;
- 1 categoria completa;
- 8 categorie preview;
- 2 domande;
- 6 racconti;
- 24 immagini racconto;
- 8 immagini supporto.

## Limiti

- Audio e video sono simulazioni dimostrative.
- I contenuti completi delle otto categorie preview non sono inclusi.
- HTTPS è necessario per le funzioni PWA fuori da localhost.

## Collaudo eseguito

- 12 test unitari/integrati superati.
- 12 scenari end-to-end superati su desktop kiosk e tablet touch.
- Build Vite/PWA completata.
- Immagine Docker `olivetti-vivo:0.2.0` costruita.
- Container Nginx avviato e verificato via HTTP.
- Cache di `sw.js` e MIME del manifest verificati.
