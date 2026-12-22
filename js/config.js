/* =========================================================
   CONFIG · edite estos valores (los usan todas las páginas)
   ========================================================= */
const CONFIG = {
  // WhatsApp comercial por país, sin "+" ni espacios. Ej: "50688887777".
  // Vacío = se usa el de Costa Rica; si todos están vacíos, WhatsApp abre sin destinatario.
  whatsapp: { cr: "50660572989", ni: "50578290921", gt: "50243866260", pa: "50760822274" },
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
     partesmoto, repuestos, taller, neumaticos, movilidad    las demás líneas
   En todos los países van las marcas del inventario, más las otras que vende AD NAT.
   ========================================================= */
const MARCAS_PAIS = {
  cr: {
    auto: ["dunlop", "falken", "roadx", "aplus", "maxxis", "sumitomo", "bkt", "ohtsu", "laufenn", "hankook", "bridgestone", "goodyear", "michelin", "yokohama", "nexen", "chengshan", "presa", "hilo", "annaite", "anchee", "royalblack", "lanvigator", "mirage", "compasal", "sailun", "fortune", "austone", "border", "chengshin"],
    moto: ["dunlop", "maxxis", "chaoyang", "chengshin"], agro: ["bkt", "alliance", "titan", "aaapro", "magna", "solideal", "maxxis"],
    lubricantes: ["repsol", "mannol", "supers", "optimus", "vpracing", "worldwide", "crown", "evolution", "autog", "autoguard", "xtremefuel", "bluchem", "loctite", "rainx", "wurth", "castrol", "ate"], baterias: ["turman", "powermax", "fullpower", "etna"],
    filtros: ["millard", "tecservice", "baldwin", "luberfiner"], escobillas: ["larsson"], partesmoto: ["crevon"], neumaticos: ["supertubes"],
    mangueras: ["falko", "jason", "turman", "werk", "powerstone", "sinoplus", "genebre"], fajas: ["goodyear", "jason", "dunlop", "gates"], repuestos: ["narva", "gabriel"], movilidad: ["honbike", "xplova"],
    taller: ["cemb", "samoa", "peak", "mts", "myers", "coats", "midtronics", "autometer", "piusi", "ammco", "ingersollrand", "bosch", "kentool", "vulkatek", "vipal", "patchrubber", "italmatic", "salisbury", "vermar", "zak"]
  },
  ni: {
    auto: ["dunlop", "falken", "roadx", "aplus", "maxxis", "sumitomo", "bkt", "ohtsu", "chengshan", "presa", "hilo", "annaite", "anchee", "mirage", "laufenn", "yokohama", "austone", "fortune", "aeolus", "agate", "sonix", "chengshin", "cst"],
    moto: ["dunlop", "maxxis", "chaoyang"], agro: ["bkt", "michelin", "nexen"],
    lubricantes: ["repsol", "pemco", "supers", "mannol", "eurol", "abro", "autog", "worldwide"], baterias: ["turman", "nationwide"],
    filtros: ["millard", "tecservice"], escobillas: ["larsson"], partesmoto: ["crevon"], neumaticos: ["supertubes"],
    taller: ["cemb", "samoa", "midtronics", "autool", "myers", "tiptop", "vipal", "vulkatek", "wd40"]
  },
  gt: {
    auto: ["roadx", "aplus"], moto: ["chaoyang"], agro: ["maxam"],
    lubricantes: ["pemco", "supers", "fanfaro", "worldwide"], baterias: ["turman"], filtros: [], escobillas: []
  },
  pa: {
    auto: ["roadx", "aplus", "maxxis"], moto: ["dunlop", "maxxis"], agro: ["maxam"],
    lubricantes: ["mannol", "worldwide"], baterias: ["turman"], filtros: [], escobillas: []
  }
};
// Nombre de cada marca. Su logo es img/b-<clave>.webp
const MARCAS = {
  dunlop: "Dunlop", falken: "Falken", roadx: "RoadX", aplus: "Aplus", maxxis: "Maxxis", chaoyang: "Chaoyang", bkt: "BKT", maxam: "Maxam",
  repsol: "Repsol", mannol: "Mannol", pemco: "Pemco", supers: "Super S",
  turman: "Turman", powermax: "Powermax", fullpower: "Full Power", nationwide: "Nationwide", millard: "Millard", larsson: "Larsson",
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
const CON_LOGO = ["dunlop", "falken", "roadx", "aplus", "maxxis", "chaoyang", "bkt", "maxam", "sumitomo", "repsol", "mannol", "pemco", "supers", "turman", "powermax", "millard", "larsson", "crevon", "cemb", "samoa", "peak", "falko", "jason", "goodyear"];
// Marcas sin productos en línea en ese país: su logo no lleva a productos.html.
const SIN_PRODUCTOS = { cr: [], ni: ["larsson"], gt: ["maxam", "turman"], pa: ["roadx", "maxam"] };
