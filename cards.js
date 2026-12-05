// ============================================================
// cards.js  -  de lijst met ALLE kaartjes (1 plaats om aan te passen)
// Zowel index.html (koper) als maker.html (maker) lezen deze lijst.
//
// Een kaartje toevoegen? Kopieer een lijn en pas de 3 waarden aan:
//   id   : unieke code (nooit twee keer dezelfde!)
//   file : de bestandsnaam van de foto in de map "images"
//   name : de naam die de koper ziet
// ============================================================

const IMAGE_FOLDER = "Cards/";

const CARDS = [
  { id: "ED23A6CH001", file: "ED23A6CH001.jpg", name: "Bruine Teckel boom" },
  { id: "ED23A6CH002", file: "ED23A6CH002.jpg", name: "Blonde Teckel boom" },
  { id: "ED23A6CH003", file: "ED23A6CH003.jpg", name: "Nog een bruine Teckel boom" },
  { id: "ED23A6CH004", file: "ED23A6CH004.jpg", name: "Dachshund through the snow" },
  { id: "ED23A6CH005", file: "ED23A6CH005.jpg", name: "Gingerbread candy" },
  { id: "ED23A6CH006", file: "ED23A6CH006.jpg", name: "Gingerbread bowtie" },
  { id: "ED23A6CH007", file: "ED23A6CH007.jpg", name: "Gnome Blue" },
  { id: "ED23A6CH008", file: "ED23A6CH008.jpg", name: "Gnome Red" },
  { id: "ED23A6CH009", file: "ED23A6CH009.jpg", name: "Gnome Pink" },
  { id: "ED23A6CH010", file: "ED23A6CH010.jpg", name: "Gnome White" },
  { id: "ED23A6CH011", file: "ED23A6CH011.jpg", name: "Blue gnome sled" },
  { id: "ED23A6CH012", file: "ED23A6CH012.jpg", name: "Red gnome sled" },
  { id: "ED23A6CH013", file: "ED23A6CH013.jpg", name: "Green gnome sled" },
  { id: "ED23A6CH015", file: "ED23A6CH015.jpg", name: "Merry christmas red gloves" },
  { id: "ED23A6CH016", file: "ED23A6CH016.jpg", name: "Merry christmas blue gloves" },
  { id: "ED23A6CH017", file: "ED23A6CH017.jpg", name: "Heart gloves" },
  { id: "ED23A6CH018", file: "ED23A6CH018.jpg", name: "Tree merry penguins" },
  { id: "ED23A6CH019", file: "ED23A6CH019.jpg", name: "Red hat penguin" },
  { id: "ED23A6CH020", file: "ED23A6CH020.jpg", name: "Blue hat penguin" },
  { id: "ED23A6CH021", file: "ED23A6CH021.jpg", name: "Skating penguin left" },
  { id: "ED23A6CH022", file: "ED23A6CH022.jpg", name: "Pressent penguin" },
  { id: "ED23A6CH023", file: "ED23A6CH023.jpg", name: "Skating penguin right" },
  { id: "ED23A6CH024", file: "ED23A6CH024.jpg", name: "Polar bears" },
  { id: "ED23A6CH025", file: "ED23A6CH025.jpg", name: "Rendier" },
  { id: "ED23A6CH026", file: "ED23A6CH026.jpg", name: "Merry christmas socks" },
  { id: "ED23A6CH027", file: "ED23A6CH027.jpg", name: "Fijne feestdagen kousen" },
  { id: "ED23A6CH028", file: "ED23A6CH028.jpg", name: "Kerstboom" },
  { id: "ED23A6CH029", file: "ED23A6CH029.jpg", name: "Dunne kerstboom" },
  { id: "ED23A6CH030", file: "ED23A6CH030.jpg", name: "Zwarte kerstbomen" },
  { id: "ED23A6CH031", file: "ED23A6CH031.jpg", name: "Kleuren kerstboom" },
  { id: "ED23A6CH032", file: "ED23A6CH032.jpg", name: "Kerstboom slee" },
  { id: "ED23A6CH033", file: "ED23A6CH033.jpg", name: "Kerstboom pakjes" },
  { id: "ED24A6CH001", file: "ED24A6CH001.jpg", name: "HO HO HO" },
  { id: "ED24A6CH002", file: "ED24A6CH002.jpg", name: "Knipoog rendier" },
  { id: "ED24A6CH003", file: "ED24A6CH003.jpg", name: "Bruine beer pakjes" },
  { id: "ED24A6CH004", file: "ED24A6CH004.jpg", name: "9 rendieren" },
  { id: "ED24A6CH005", file: "ED24A6CH005.jpg", name: "Penguin" },
  { id: "ED24A6CH006", file: "ED24A6CH006.jpg", name: "Witte beer pakjes" },
  { id: "ED24A6CH007", file: "ED24A6CH007.jpg", name: "Kerstballen" },
  { id: "ED24A6CH008", file: "ED24A6CH008.jpg", name: "Maretak" },
  { id: "ED24A6CH009", file: "ED24A6CH009.jpg", name: "Dino" },
  { id: "ED24A6CH010", file: "ED24A6CH010.jpg", name: "Vos" },
  { id: "ED24A6CH011", file: "ED24A6CH011.jpg", name: "Hond met kerstboom slee" },
  { id: "ED24A6CH012", file: "ED24A6CH012.jpg", name: "Hond met pakjes slee" },
  { id: "ED24A6CH013", file: "ED24A6CH013.jpg", name: "Happy penguin" },
  { id: "ED24A6CH014", file: "ED24A6CH014.jpg", name: "Gingerbread house" },
  { id: "ED24A6CH015", file: "ED24A6CH015.jpg", name: "3 little gnomes" },
  { id: "ED24A6CH016", file: "ED24A6CH016.jpg", name: "Koude beer" },
  { id: "ED24A6CH017", file: "ED24A6CH017.jpg", name: "Besneeuwde huisjes" },
  { id: "ED24A6CH018", file: "ED24A6CH018.jpg", name: "sneaky deer" },
  { id: "ED24A6CH019", file: "ED24A6CH019.jpg", name: "Driving home for a red christmas" },
  { id: "ED24A6CH020", file: "ED24A6CH020.jpg", name: "Present tree" },
  { id: "ED24A6CH021", file: "ED24A6CH021.jpg", name: "Brown present tree" },
  { id: "ED24A6CH022", file: "ED24A6CH022.jpg", name: "Driving home for a blue christmas" },
  { id: "ED24A6CH023", file: "ED24A6CH023.jpg", name: "Skating fox" },
  { id: "ED24A6CH024", file: "ED24A6CH024.jpg", name: "Gingerbreadmen" },
  { id: "ED24A6CH025", file: "ED24A6CH025.jpg", name: "HO HO OH" },
  { id: "ED24A6CH026", file: "ED24A6CH026.jpg", name: "Elf pakjes" },
  { id: "ED24A6CH027", file: "ED24A6CH027.jpg", name: "Boom met ster" },
  { id: "ED24A6CH028", file: "ED24A6CH028.jpg", name: "Rendier met sjaal" },
  { id: "ED24A6CH029", file: "ED24A6CH029.jpg", name: "Waslijn" },
  { id: "ED24A6CH030", file: "ED24A6CH030.jpg", name: "Sneeuwman" },
  { id: "ED24A6CH031", file: "ED24A6CH031.jpg", name: "Ijsbeer" },
  { id: "ED24A6CH032", file: "ED24A6CH032.jpg", name: "FA LA LA LA LAMA" },
  { id: "ED24A6CH033", file: "ED24A6CH033.jpg", name: "Merry Christmas sock" },
  { id: "ED24A6CH034", file: "ED24A6CH034.jpg", name: "Christmas tree" },
  { id: "ED24A6CH035", file: "ED24A6CH035.jpg", name: "Eigen tekst 1" },
  { id: "ED24A6CH036", file: "ED24A6CH036.jpg", name: "Eigen tekst 2" }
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
