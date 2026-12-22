/* =========================================================
   CONFIG · edite estos valores (los usan index.html y catalogos.html)
   ========================================================= */
const CONFIG = {
  // WhatsApp comercial por país, sin "+" ni espacios. Ej: "50688887777".
  // Vacío = se usa el de Costa Rica; si todos están vacíos, WhatsApp abre sin destinatario.
  whatsapp: { cr: "50660572989", ni: "50578290921", gt: "50243866260", pa: "50760822274" },
  // Correo de ventas para todos los países.
  email: "ventas@fanast.com",
  // Ciudad o dirección que se muestra en Contacto (vacío = solo el nombre del país).
  city: { cr: "", ni: "", gt: "", pa: "" }
};

/* =========================================================
   MARCAS POR PAÍS · qué marcas se ven al elegir cada país.
   Para agregar o quitar una marca en un país, edite su lista.
     auto    llantas de automóvil, SUV y camión
     moto    llantas de motocicleta
     agro    llantas agrícolas e industriales
     partesmoto, taller, neumaticos    repuestos de moto, equipo de taller, neumáticos y protectores
   En Nicaragua y Panamá van todas las marcas del inventario.
   Los catálogos se filtran con estas mismas listas.
   ========================================================= */
const MARCAS_PAIS = {
  cr: {
    auto: ["dunlop", "falken", "roadx", "aplus"], moto: ["dunlop", "maxxis", "chaoyang"], agro: ["bkt"],
    lubricantes: ["repsol", "mannol"], baterias: ["turman", "powermax", "fullpower"], filtros: ["millard"], escobillas: ["larsson"]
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
    lubricantes: ["pemco", "supers"], baterias: ["turman"], filtros: [], escobillas: []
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
  cemb: "CEMB", samoa: "Samoa", midtronics: "Midtronics", autool: "Autool", myers: "Myers", tiptop: "Tip Top", vipal: "Vipal", vulkatek: "Vulkatek", wd40: "WD-40"
};
// Marcas con archivo de logo en img/. Las demás se muestran con su nombre; al subir un logo, agregue la marca aquí.
const CON_LOGO = ["dunlop", "falken", "roadx", "aplus", "maxxis", "chaoyang", "bkt", "maxam", "sumitomo", "repsol", "mannol", "pemco", "supers", "turman", "powermax", "millard", "larsson", "crevon", "cemb", "samoa"];
// Países con productos y fichas técnicas en productos.html (js/productos-data.js). En los demás, el buscador lleva a los catálogos.
const CON_PRODUCTOS = ["ni", "pa"];
// Marcas de esos países que todavía no tienen productos en línea: su logo no lleva a productos.html.
const SIN_PRODUCTOS = { ni: ["larsson"], pa: ["roadx", "aplus", "maxam"] };
