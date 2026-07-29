# Motion e decisioni visive

## 1. Riferimenti

I file sono in `docs/references/`.

| Riferimento | Uso |
| --- | --- |
| Proposta PDF | layout e direzione visuale |
| Video WhatsApp | ritmo e transizioni |
| Mappa originale | proporzioni Esplora |
| Crop sfera | sfera nera al centro delle cinque forme |
| Screenshot release | stato approvato della mappa |

Timecode del video:

- secondi 5-6: composizione Esplora;
- secondi 8-11: zoom dalla categoria alla domanda;
- secondi 10-12: formazione del fiore;
- intorno al minuto 14: movimento dei contenuti lungo l'ellisse del racconto.

## 2. Principi non negoziabili

### Mappa

- Nove categorie, non sei.
- Cinque forme ripetute per ogni categoria.
- Sei piccoli cerchi in ogni forma.
- Descrizione/titolo al centro delle cinque forme.
- Sfera nera dietro il titolo.
- Linee simili al fotogramma, con numerosi attraversamenti centrali.
- Nessuna linea termina nel vuoto.

### Categoria

- Testi sempre centrati nella propria sfera.
- Le sfere nere conservano profondità e hover.
- I sei piccoli cerchi restano distribuiti attorno alla sfera.

### Morphing

- Parte da un cerchio reale selezionato.
- Usa zoom e deformazione continua.
- La destinazione è un'ellisse, non un rettangolo arrotondato.
- Non deve sembrare uno slide orizzontale.

### Fiore

- Sei ellissi geometricamente identiche.
- Simmetria perfetta a intervalli di 60 gradi.
- L'immagine non segue la rotazione del petalo.
- Il petalo è una maschera sulla posizione dell'immagine.
- La composizione finale corrisponde al video ai secondi 11-12.

### Racconto

- Immagini e contenuti si muovono su un'ellisse.
- Non usare una semplice lista orizzontale.
- Testi ancorati ai media.
- Nessuna sovrapposizione incoerente.

## 3. Implementazione

La continuità tra viste è gestita da `document.startViewTransition`.

```text
projection
category-zoom
question-bloom
story-open
spatial
```

Gli elementi condivisi ricevono `view-transition-name` solo quando sono target
della transizione. Questo evita collisioni tra nomi duplicati.

Il morphing Categoria -> Domanda usa:

- `question-anchor`;
- `question-node-1` ... `question-node-5`;
- `story-ray-1` ... `story-ray-6`;
- `story-label-1` ... `story-label-6`.

Le animazioni e i keyframe sono nella parte finale di `src/styles.css`.

## 4. Geometria del fiore

I petali finali sono sei ellissi:

```text
30°, 90°, 150°, 210°, 270°, 330°
```

Il raggio dal centro è identico. L'immagine interna compensa la trasformazione
del petalo affinché la propria rotazione visuale resti prossima a zero.

## 5. Movimento ridotto

Con movimento ridotto:

- la navigazione resta immediata;
- gli elementi arrivano già nella geometria finale;
- nessuna informazione dipende dall'animazione;
- wheel, drag e click restano utilizzabili.

Il controllo nell'header permette di forzare ON/OFF. La preferenza viene
salvata in `localStorage`.

## 6. Cosa evitare

- scorrimenti laterali usati al posto del morphing;
- petali di forme o dimensioni diverse;
- immagini ruotate in direzione dei petali;
- titoli non centrati;
- linee decorative senza endpoint;
- nuovi contenuti editoriali inventati;
- variazioni della mappa senza confronto desktop e tablet;
- modifica diretta dei file in `dist/`.

