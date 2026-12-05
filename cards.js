// ============================================================
// cards.js  -  de lijst met ALLE kaartjes (1 plaats om aan te passen)
// Zowel index.html (koper) als maker.html (maker) lezen deze lijst.
//
// Een kaartje toevoegen? Kopieer een lijn en pas de 3 waarden aan:
//   id   : unieke code (nooit twee keer dezelfde!)
//   file : de bestandsnaam van de foto in de map "images"
//   name : de naam die de koper ziet
// ============================================================

const IMAGE_FOLDER = "images/";

const CARDS = [
  { id: "K01", file: "ED23A6CH001.jpg", name: "Kerstboom" },
  { id: "K02", file: "ED23A6CH002.jpg", name: "Sneeuwman" },
  { id: "K03", file: "ED23A6CH003.jpg", name: "Rendier" },
  { id: "K04", file: "ED23A6CH004.jpg", name: "Kerstbal" },
  { id: "K05", file: "ED23A6CH005.jpg", name: "Kerststal" },
  { id: "K06", file: "ED23A6CH006.jpg", name: "Sneeuwvlok" }
];

// Vervangafbeelding als een foto niet gevonden wordt (SVG als tekst)
const PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">' +
    '<rect width="100%" height="100%" fill="#e6ece8"/>' +
    '<text x="50%" y="50%" text-anchor="middle" font-family="Arial" ' +
    'font-size="20" fill="#5a6b62">Foto ontbreekt</text></svg>'
  );
