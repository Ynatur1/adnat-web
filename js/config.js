/* =========================================================
   CONFIG · edite estos valores (los usan todas las páginas)
   ========================================================= */
const CONFIG = {
  // WhatsApp comercial por país, sin "+" ni espacios. Ej: "50688887777".
  // Vacío = se usa el de Costa Rica; si todos están vacíos, WhatsApp abre sin destinatario.
  whatsapp: { cr: "50660572989", ni: "50578290921", gt: "50243866260", pa: "50760822274" },
  // Quién atiende a los clientes que no cotizan para una empresa (js/cotizar.js). En los países que no están aquí los atiende el número de arriba.
  particulares: { cr: { nombre: "Auto Mecanix", whatsapp: "50660588972", detalle: "los talleres de nuestro grupo" } },
  // Países donde la cotización se guarda en Google y llega por correo a ventas: dirección del Apps Script. En los demás el formulario se envía por WhatsApp.
  registro: {},
  // Correo de ventas para todos los países.
  email: "ventas@fanast.com",
  // Ciudad o dirección que se muestra en Contacto (vacío = solo el nombre del país).
  city: { cr: "", ni: "", gt: "", pa: "" },
  // Estadísticas (Umami, sin cookies): "Website ID" que da cloud.umami.is. Vacío = no se mide nada.
  // Solo se mide en estas direcciones, para no contar las pruebas.
  estadisticas: { id: "c5f7d3f6-1694-439d-8683-48022b51f200", sitios: ["ynatur1.github.io", "adnat.fanast.com"] }
};

/* =========================================================
   MARCAS POR PAÍS · qué marcas se ven al elegir cada país.
   Para agregar o quitar una marca en un país, edite su lista.
     auto    llantas de automóvil, SUV y camión
     moto    llantas de motocicleta
     agro    llantas agrícolas e industriales
     mangueras, fajas    mangueras y acoples, fajas
     partesmoto, taller    las demás líneas
   Solo van las marcas que AD NAT representa. productos.html también muestra solo productos de estas marcas.
   ========================================================= */
const MARCAS_PAIS = {
  cr: {
    auto: ["dunlop", "falken", "roadx", "aplus", "maxxis", "sumitomo", "bkt"],
    moto: ["dunlop", "maxxis", "chaoyang"], agro: ["bkt"],
    lubricantes: ["repsol", "mannol", "supers"], baterias: ["turman", "powermax", "fullpower"],
    filtros: ["millard"], escobillas: ["larsson"], partesmoto: ["crevon"],
    mangueras: ["turmanflex", "falko", "jason"], fajas: ["goodyear", "jason", "dunlop"],
    taller: ["cemb", "samoa", "peak"]
  },
  ni: {
    auto: ["dunlop", "falken", "roadx", "aplus", "maxxis", "sumitomo", "bkt"],
    moto: ["dunlop", "maxxis", "chaoyang"], agro: ["bkt"],
    lubricantes: ["repsol", "pemco", "supers", "mannol"], baterias: ["turman", "nationwide"],
    filtros: ["millard"], escobillas: ["larsson"], partesmoto: ["crevon"],
    taller: ["cemb", "samoa"]
  },
  gt: {
    auto: ["roadx", "aplus"], moto: ["chaoyang"], agro: ["maxam"],
    lubricantes: ["pemco", "supers"], baterias: ["turman"], filtros: [], escobillas: []
  },
  pa: {
    auto: ["roadx", "aplus", "maxxis"], moto: ["dunlop", "maxxis"], agro: ["maxam"],
    lubricantes: ["mannol"], baterias: ["turman"], filtros: [], escobillas: []
  }
};
// Marcas que salen en su sección del inicio, pero no en "Nuestras marcas" ni en el conteo de marcas.
const SOLO_EN_SECCION = ["goodyear"];
// Nombre de cada marca. Su logo es img/b-<clave>.webp
const MARCAS = {
  dunlop: "Dunlop", falken: "Falken", roadx: "RoadX", aplus: "Aplus", maxxis: "Maxxis", chaoyang: "Chaoyang", bkt: "BKT", maxam: "Maxam",
  repsol: "Repsol", mannol: "Mannol", pemco: "Pemco", supers: "Super S",
  turman: "Turman", turmanflex: "TurmanFlex", powermax: "Powermax", fullpower: "Full Power", nationwide: "Nationwide", millard: "Millard", larsson: "Larsson",
  sumitomo: "Sumitomo", ohtsu: "Ohtsu", chengshan: "Chengshan", presa: "Presa", hilo: "Hilo", annaite: "Annaite", anchee: "Anchee", mirage: "Mirage", laufenn: "Laufenn",
  yokohama: "Yokohama", austone: "Austone", fortune: "Fortune", aeolus: "Aeolus", agate: "Agate", sonix: "Sonix", chengshin: "Cheng Shin", cst: "CST", michelin: "Michelin", nexen: "Nexen",
  eurol: "Eurol", abro: "Abro", autog: "Auto G", worldwide: "Worldwide", tecservice: "Tec Service", crevon: "Crevon", supertubes: "Super Tubes",
  cemb: "CEMB", samoa: "Samoa", midtronics: "Midtronics", autool: "Autool", myers: "Myers", tiptop: "Tip Top", vipal: "Vipal", vulkatek: "Vulkatek", wd40: "WD-40",
  bridgestone: "Bridgestone", goodyear: "Goodyear", hankook: "Hankook", royalblack: "Royal Black", lanvigator: "Lanvigator", compasal: "Compasal", sailun: "Sailun", alliance: "Alliance", titan: "Titan", magna: "Magna", border: "Border", aaapro: "AAA Pro", solideal: "Solideal",
  optimus: "Optimus", vpracing: "VP Racing", crown: "Crown", evolution: "Evolution", autoguard: "Autoguard", xtremefuel: "Xtreme Fuel", fanfaro: "Fanfaro", bluchem: "Bluchem", loctite: "Loctite", rainx: "Rain-X", wurth: "Würth", etna: "Etna",
  baldwin: "Baldwin", luberfiner: "Luber-finer", falko: "Falko", jason: "Jason", werk: "Werk", powerstone: "Power Stone", sinoplus: "Sinoplus", genebre: "Genebre", narva: "Narva", honbike: "Honbike", xplova: "Xplova",
  peak: "Peak", mts: "MTS", coats: "Coats", autometer: "AutoMeter", piusi: "Piusi", ammco: "Ammco", ingersollrand: "Ingersoll Rand", bosch: "Bosch", kentool: "Ken-Tool", patchrubber: "Patch Rubber", italmatic: "Italmatic", salisbury: "Salisbury", vermar: "Vermar", zak: "Zak",
  castrol: "Castrol", ate: "ATE", gates: "Gates", gabriel: "Gabriel"
};
// Marcas con archivo de logo en img/. Las demás se muestran con su nombre; al subir un logo, agregue la marca aquí.
const CON_LOGO = ["dunlop", "falken", "roadx", "aplus", "maxxis", "chaoyang", "bkt", "maxam", "sumitomo", "repsol", "mannol", "pemco", "supers", "turman", "turmanflex", "powermax", "fullpower", "millard", "larsson", "crevon", "cemb", "samoa", "peak", "falko", "jason", "goodyear"];
// Marcas sin productos en línea en ese país: su logo no lleva a productos.html.
const SIN_PRODUCTOS = { cr: [], ni: ["larsson"], gt: ["maxam", "turman"], pa: ["roadx", "maxam"] };
// Búsquedas de ejemplo por país. Las primeras (llanta, aceite, batería) salen también en el inicio.
// Pruebe cada una en productos.html antes de cambiarla: tiene que dar resultados en ese país.
const EJEMPLOS = {
  cr: ["Llanta 265/70R16", "Aceite 20W-50", "Batería 27", "Filtro Hilux", "Escobilla 20", "K060880"],
  ni: ["Llanta 265/70R16", "Aceite 20W-50", "Batería 27", "Grandtrek AT5", "18.4-34"],
  gt: ["Llanta 265/70R16", "Aceite 20W-50", "RXQuest", "ATF"],
  pa: ["Llanta 265/70R16", "Aceite 20W-50", "Batería 27", "110/70-17", "Geomax"]
};
// los que nombran una línea: "Llanta 265/70R16", "Aceite 20W-50"...
const ejemplosInicio = c => EJEMPLOS[c].filter(x => /^(Llanta|Aceite|Batería) /.test(x));
// texto dentro del buscador: "Llanta, aceite o batería"
const textoBuscar = c => ejemplosInicio(c).map((x, i) => i ? x.split(" ")[0].toLowerCase() : x.split(" ")[0]).join(", ").replace(/, ([^,]+)$/, " o $1");
