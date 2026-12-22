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
   Los catálogos se filtran con estas mismas listas.
   ========================================================= */
const MARCAS_PAIS = {
  cr: {
    auto: ["dunlop", "falken", "roadx", "aplus"], moto: ["dunlop", "maxxis", "chaoyang"], agro: ["bkt"],
    lubricantes: ["repsol", "mannol"], baterias: ["turman", "powermax", "fullpower"], filtros: ["millard"], escobillas: ["larsson"]
  },
  ni: {
    auto: ["dunlop", "falken", "roadx", "aplus"], moto: ["dunlop", "maxxis", "chaoyang"], agro: ["bkt"],
    lubricantes: ["repsol", "pemco", "supers"], baterias: ["turman", "nationwide"], filtros: ["millard"], escobillas: ["larsson"]
  },
  gt: {
    auto: ["roadx", "aplus"], moto: ["chaoyang"], agro: ["maxam"],
    lubricantes: ["pemco", "supers"], baterias: ["turman"], filtros: [], escobillas: []
  },
  pa: {
    auto: ["roadx", "aplus"], moto: ["dunlop", "maxxis"], agro: ["maxam"],
    lubricantes: ["mannol"], baterias: ["turman"], filtros: [], escobillas: []
  }
};
// Nombre de cada marca. Su logo es img/b-<clave>.webp
const MARCAS = {
  dunlop: "Dunlop", falken: "Falken", roadx: "RoadX", aplus: "Aplus", maxxis: "Maxxis", chaoyang: "Chaoyang", bkt: "BKT", maxam: "Maxam",
  repsol: "Repsol", mannol: "Mannol", pemco: "Pemco", supers: "Super S",
  turman: "Turman", powermax: "Powermax", fullpower: "Full Power", nationwide: "Nationwide", millard: "Millard", larsson: "Larsson"
};
// Marcas sin archivo de logo: se muestran con su nombre. Al subir el logo, quítelas de esta lista.
const SIN_LOGO = ["fullpower", "nationwide"];
