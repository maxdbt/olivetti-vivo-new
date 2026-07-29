# Specifiche complete

## 1. Identità della release

| Campo | Valore |
| --- | --- |
| Prodotto | Olivetti Vivo - nuova interfaccia |
| Tipo | Secondo prototipo interattivo |
| Versione | `0.2.0` |
| Release ID | `prototype-2026-07-29` |
| Lingue | Italiano, spagnolo |
| Modalità | Web app statica, PWA, kiosk |
| Percorso completo | Architettura |
| Categorie preview | 8 |

La release applica la nuova interfaccia ai contenuti già presenti. Non cambia
la logica editoriale del primo prototipo e non modifica il progetto originale.

## 2. Obiettivo

L'utente esplora l'archivio Olivetti per punti di vista, domande e racconti.
La navigazione non è una sequenza di pagine standard: nodi, cerchi, ellissi,
linee e immagini conservano continuità visiva durante i cambi di livello.

La struttura è:

```text
Attract
  -> Esplora le 9 categorie
    -> Scegli una domanda
      -> Scegli uno dei 6 racconti
        -> Percorri il racconto su un'orbita ellittica
```

## 3. Rotte

La navigazione usa hash URL e non richiede routing server-side.

| Vista | Rotta |
| --- | --- |
| Attract | `#/` |
| Esplora | `#/explore` |
| Categoria | `#/category/:slug` |
| Domanda | `#/question/:id` |
| Racconto | `#/story/:id` |
| Errore | `#/not-found` |

Esempi:

- `#/category/architettura`
- `#/question/architettura-visione`
- `#/story/palazzo-uffici`

## 4. Contenuti

### 4.1 Categorie

Le categorie sono nove e devono rimanere tutte visibili senza drag o hover:

1. Storia aziendale
2. Tecnologia
3. Pubblicità e design
4. Architettura
5. Prodotti
6. Attività sociali
7. Personaggi
8. Iniziative culturali
9. Lavoro

Solo `architettura` ha stato `complete`. Le altre hanno stato `preview`.

### 4.2 Domande complete

- `costruisce-luoghi`
- `architettura-visione`

La vista categoria visualizza cinque sfere/domande per rispettare la
composizione del riferimento. Finché esistono solo due domande editoriali, i
nodi supplementari riutilizzano il contenuto disponibile. Non inventare nuovi
contenuti per riempire il layout.

### 4.3 Racconti

- `officine-ico`
- `centro-studi`
- `palazzo-uffici`
- `negozio-san-marco`
- `quinta-strada`
- `parigi`

I formati dimostrativi includono galleria, timeline, immagine, simulazione
audio e simulazione video. Audio e video sono prototipi di interazione:
non esistono file audio/video editoriali di produzione.

### 4.4 Media

- 24 JPG nelle gallerie dei sei racconti;
- 8 PNG di supporto;
- tutti i media runtime sono locali;
- nessuna richiesta esterna deve essere necessaria durante la visita.

## 5. Mappa Esplora

La mappa `#/explore` è una composizione fissa derivata dal fotogramma originale.

### 5.1 Invarianti geometriche

- 9 famiglie cromatiche, una per categoria.
- 5 microcluster per famiglia.
- 6 piccoli cerchi per microcluster.
- Il titolo e la sfera nera sono nel baricentro esatto dei cinque microcluster.
- I piccoli cerchi sono geometricamente regolari.
- Le linee non terminano nel vuoto.
- Ogni microcluster è collegato ad almeno una linea.
- La rete corrente contiene 62 curve.
- Molte curve attraversano la regione centrale; il test ne richiede almeno 15.
- Il titolo centrale non deve coprire in modo incoerente categorie o controlli.

### 5.2 Sfera centrale di categoria

Ogni gruppo di cinque forme ha una sfera nera centrale:

- diametro desktop compreso tra 104 e 124 px;
- bordo bianco a bassa opacità;
- luce interna e profondità coerenti con le sfere di `#/category/architettura`;
- titolo sopra la sfera;
- crescita a `1.06` e maggiore luminosità in hover/focus;
- sfera e titolo restano centrati anche quando il nome va su due righe.

### 5.3 Righe dei titoli

La composizione di riferimento richiede:

| Categoria | Righe |
| --- | ---: |
| Storia aziendale | 2 |
| Tecnologia | 1 |
| Pubblicità e design | 2 |
| Architettura | 1 |
| Prodotti | 1 |
| Attività sociali | 2 |
| Personaggi | 1 |
| Iniziative culturali | 2 |
| Lavoro | 1 |

## 6. Categoria e morphing

La transizione Esplora -> Categoria è `category-zoom`.

- Il nodo selezionato diventa il riferimento della transizione.
- Lo zoom deve conservare la continuità spaziale.
- Le cinque sfere della categoria usano il trattamento nero traslucido.
- Ogni sfera è circondata da sei piccoli cerchi colorati.
- Il testo deve restare centrato e non uscire in posizioni casuali.

La transizione Categoria -> Domanda è `question-bloom`.

- Il cerchio selezionato cresce.
- Durante lo zoom il cerchio si deforma naturalmente.
- La forma finale è un'ellisse geometrica.
- Le ellissi sono identiche e disposte con simmetria radiale.
- La trasformazione non deve apparire come uno scorrimento laterale.

## 7. Fiore dei racconti

La vista domanda contiene sei petali:

- sei ellissi identiche;
- distanza identica dal centro;
- angoli finali `30, 90, 150, 210, 270, 330` gradi;
- intervallo esatto di 60 gradi;
- immagini non ruotate con il petalo;
- l'ellisse funziona come maschera fotografica;
- l'immagine mantiene la propria composizione e orientamento;
- il testo resta associato alla rispettiva immagine.

Il riferimento principale è il video tra i secondi 10 e 12.

## 8. Racconto ellittico

La vista `#/story/:id` non usa uno scorrimento orizzontale lineare.

- Immagini e contenuti si muovono lungo un'ellisse.
- Sono supportati rotella, drag e touch.
- Il nodo centrale resta leggibile.
- Una sola didascalia principale è visibile per volta.
- La didascalia rimane sotto il proprio media.
- Media e didascalie non devono sovrapporsi al nodo centrale.
- I contenuti fotografici non assumono la rotazione tangenziale dell'orbita.

## 9. Transizioni

| Passaggio | Nome |
| --- | --- |
| Attract <-> Esplora | `projection` |
| Esplora <-> Categoria | `category-zoom` |
| Categoria <-> Domanda | `question-bloom` |
| Domanda <-> Racconto | `story-open` |
| Altri passaggi | `spatial` |

Le transizioni usano la View Transitions API quando disponibile. In assenza di
supporto o con movimento ridotto, la navigazione deve restare funzionale senza
animazione.

## 10. Interfaccia globale

- Header con Home, Indietro, lingua IT/ES e controllo animazione.
- Navigazione tastiera e focus visibile.
- Annuncio accessibile del cambio vista.
- Link "salta al contenuto".
- Preferenza lingua persistita in `localStorage`.
- Preferenza movimento persistita in `localStorage`.
- Stato del percorso persistito nella sessione.
- Reset per inattività dopo 90 secondi.
- Avviso di 15 secondi prima del reset.
- Il reset è sospeso durante la simulazione di riproduzione media.

## 11. PWA e offline

- `manifest.webmanifest` generato da Vite PWA.
- Service worker con aggiornamento automatico.
- Cache locale per asset e immagini.
- `start_url` su `#/explore`.
- Modalità `fullscreen`, orientamento landscape.
- HTTPS obbligatorio per PWA e service worker fuori da `localhost`.

## 12. Compatibilità

Target di collaudo:

- Microsoft Edge/Chromium moderno;
- desktop kiosk `1920 x 1080`;
- tablet touch `1180 x 820`;
- viewport più piccoli con layout responsive.

Node.js serve solo per sviluppo e build. La produzione è statica.

## 13. Mappa del codice

| Responsabilità | File |
| --- | --- |
| Routing e transizioni | `src/App.tsx`, `src/hooks/useHashRoute.ts` |
| Contenuti | `src/data/content.ts`, `src/data/types.ts` |
| Testi UI | `src/data/ui.ts` |
| Mappa Esplora | `src/components/ExploreConstellation.tsx` |
| Rete categoria | `src/components/CategoryConstellation.tsx` |
| Vista Esplora | `src/pages/ExplorePage.tsx` |
| Vista categoria | `src/pages/CategoryPage.tsx` |
| Fiore racconti | `src/pages/QuestionPage.tsx`, `src/components/StoryCard.tsx` |
| Orbita racconto | `src/pages/StoryPage.tsx` |
| Media dimostrativi | `src/components/MediaBlock.tsx` |
| Stili e motion | `src/styles.css` |
| PWA | `vite.config.ts` |
| Config kiosk | `public/app-config.json` |

## 14. Criteri di accettazione

La release è accettabile quando:

- tutte le 9 categorie sono visibili;
- ogni categoria ha 5 microcluster da 6 cerchi;
- titoli e sfere sono centrati entro 2 px;
- nessuna linea della mappa ha estremità libera;
- almeno 60 linee sono presenti e almeno 15 attraversano il centro;
- la sfera nera reagisce a hover/focus;
- il morphing produce 6 ellissi identiche e simmetriche;
- le immagini restano dritte dentro le maschere;
- l'orbita racconto risponde a wheel e drag;
- testi e media non si sovrappongono;
- IT/ES, Home, Indietro e reset inattività funzionano;
- non ci sono richieste runtime esterne;
- unit test, build ed end-to-end sono verdi.

## 15. Limiti noti

- Solo Architettura è editorialmente completa.
- Audio e video sono simulazioni UI.
- La PWA può mostrare una build precedente finché il service worker non completa
  l'aggiornamento; usare hard reload durante lo sviluppo.
- La fedeltà visuale è ottimizzata per landscape e kiosk.

