# Filigrana

- `npm install`, poi `npm run dev` per vederlo in locale
- un articolo = un file in `src/content/articoli/`; senza almeno una fonte la build fallisce
- `grafico` apre l'articolo; quelli in `grafici` escono nel testo, in ordine, dove c'è una riga `[[grafico]]`
- `[[vita]]` nel testo mette il grafico che si modifica dal vivo: numeri e calcoli in `src/components/vita.js`
- le foto stanno in `public/foto/`, nome e descrizione nell'articolo
- `evidenza: true` mette l'articolo in apertura
- nome, frase, dominio e contatto: `src/sito.ts`
- pubblicare: `npm run deploy`, va su Firebase Hosting (il sito è in `firebase.json`)

## Hai trovato un numero sbagliato?

Apri una issue con la pagina, il numero e la fonte giusta. Le correzioni restano nella cronologia del repo.

## Licenze

- codice: MIT, vedi `LICENSE`
- testi in `src/content/articoli/`: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.it), si possono riusare citando Filigrana
- dati: restano delle fonti citate in ogni articolo, con le loro condizioni
- caratteri Gabarito e Nunito: SIL Open Font License, in `public/fonts/`
