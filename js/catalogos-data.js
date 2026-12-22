/* =========================================================
   CATÁLOGOS · lista que alimenta catalogos.html y los botones de index.html

   Para reemplazar un catálogo: suba el PDF nuevo a catalogos/pdf/ con el
   mismo nombre y la portada a catalogos/portadas/ (webp de 480 x 679 px, siempre vertical).
   Para agregar uno: copie una línea y cambie los datos.
     id   nombre del archivo, sin .pdf
     b    marca (clave de CAT_BRANDS)  div  división de index.html
     t    título    d  descripción     u    usos (claves de USES)
     l    idioma    y  edición         n    páginas     mb  tamaño
     k    palabras extra para el buscador
   En qué países se ve cada catálogo depende de MARCAS_PAIS, en js/config.js.
   El buscador por página lee catalogos/indice.json. Un catálogo nuevo se
   encuentra por título, marca y palabras extra aunque no esté en ese índice.
   ========================================================= */
const USES = {
  auto: "Automóvil y SUV", "4x4": "4x4 y pickup", camion: "Camión y bus", moto: "Motocicleta",
  atv: "ATV y UTV", agro: "Agrícola", otr: "Industrial y construcción", marino: "Marino", cuidado: "Aditivos y cuidado del vehículo"
};
const CAT_BRANDS = {
  bkt: "BKT", chaoyang: "Chaoyang", dunlop: "Dunlop", falken: "Falken", mannol: "Mannol", maxam: "Maxam", maxxis: "Maxxis",
  pemco: "Pemco", repsol: "Repsol", roadx: "RoadX", sumitomo: "Sumitomo", supers: "Super S", tiredepot: "Tire Depot"
};
const CATALOGS = [
  /* Llantas */
  {id:"dunlop-auto-2025",b:"dunlop",div:"llantas",t:"Auto, SUV, 4x4 y camión",d:"Diseños y medidas SP Sport, Veuro, Direzza, Grandtrek y la línea SP para camión y bus.",u:["auto","4x4","camion"],l:"Inglés",y:"2025",n:38,mb:8.4,k:"pattern digest liviano pesado"},
  {id:"dunlop-moto-2024",b:"dunlop",div:"llantas",t:"Llantas de motocicleta",d:"Sportmax, ArrowMax, Trailmax, scooter y competición, con guía de aplicación por moto.",u:["moto"],l:"Inglés",y:"2024",n:56,mb:24.7,k:"motorcycle"},
  {id:"falken-auto-2025",b:"falken",div:"llantas",t:"Auto, SUV, 4x4 y camión",d:"Azenis, Ziex, Sincera, Wildpeak, Linam y la línea de camión y bus.",u:["auto","4x4","camion"],l:"Inglés",y:"2025",n:32,mb:6.8,k:"pattern digest liviano pesado"},
  {id:"sumitomo-auto-2025",b:"sumitomo",div:"llantas",t:"Auto, SUV, 4x4 y camión",d:"HTR, Encounter, Serengeti y la línea ST para camión y bus.",u:["auto","4x4","camion"],l:"Inglés",y:"2025",n:24,mb:5.5,k:"pattern digest liviano pesado"},
  {id:"roadx-auto-2025",b:"roadx",div:"llantas",t:"Auto, SUV y 4x4",d:"RXMotion para automóvil y RXQuest para SUV, pickup y van, con todas sus medidas.",u:["auto","4x4"],l:"Inglés",y:"2025",n:64,mb:3.5,k:"pcr liviano passenger van carga"},
  {id:"roadx-camion-2025",b:"roadx",div:"llantas",t:"Camión y bus",d:"Diseños de larga distancia, regional, uso mixto, fuera de carretera y urbano.",u:["camion"],l:"Inglés",y:"2025",n:108,mb:6.2,k:"tbr pesado truck"},
  {id:"roadx-camion-na",b:"roadx",div:"llantas",t:"Camión, edición Norteamérica",d:"Modelos para dirección, tracción y remolque del mercado norteamericano.",u:["camion"],l:"Inglés y francés",y:"",n:72,mb:10.7,k:"tbr pesado truck trailer"},
  {id:"maxxis-auto-2026",b:"maxxis",div:"llantas",t:"Auto, SUV y 4x4",d:"Victra, Bravo, Razr y líneas comerciales y de remolque, con tablas de medidas.",u:["auto","4x4"],l:"Inglés",y:"2026",n:31,mb:5.7,k:"liviano automotive van"},
  {id:"maxxis-moto",b:"maxxis",div:"llantas",t:"Llantas de motocicleta",d:"Catálogo de AD NAT con Maxxplore, Extramaxx, Maxxceed y M6000, con códigos y medidas.",u:["moto"],l:"Español",y:"",n:6,mb:.5,k:""},
  {id:"maxxis-atv-moto-2025",b:"maxxis",div:"llantas",t:"ATV, UTV y motocross",d:"Bighorn, Zilla, Carnivore, Razr y Maxxcross, con guía de medidas por vehículo.",u:["atv","moto"],l:"Inglés",y:"2025",n:44,mb:5.8,k:"cuadraciclo mula powersports enduro"},
  {id:"chaoyang-moto-2026",b:"chaoyang",div:"llantas",t:"Llantas de motocicleta",d:"Calle, touring, clásica, todo terreno, scooter y mototaxi.",u:["moto"],l:"Inglés",y:"2026",n:29,mb:6.8,k:"motorcycle triciclo"},
  {id:"bkt-agricola",b:"bkt",div:"llantas",t:"Llantas agrícolas",d:"Manual técnico: tractor, cosechadora, fumigadora e implementos, con carga y presión.",u:["agro"],l:"Inglés",y:"2024",n:464,mb:46.4,k:"databook agro tractor cosechadora agrimax"},
  {id:"bkt-industrial",b:"bkt",div:"llantas",t:"Industrial y construcción",d:"Manual técnico: montacargas, minicargador, retroexcavadora y manipulador.",u:["otr"],l:"Inglés",y:"2024",n:319,mb:26.4,k:"databook montacargas forklift skid"},
  {id:"bkt-otr",b:"bkt",div:"llantas",t:"OTR y minería",d:"Manual técnico: cargador, camión de acarreo, niveladora y puerto.",u:["otr"],l:"Inglés",y:"2024",n:126,mb:19.7,k:"databook mineria earthmax"},
  {id:"maxam-agricola",b:"maxam",div:"llantas",t:"Llantas agrícolas",d:"Agrixtra y líneas para tractor, cosechadora, implementos y forestal.",u:["agro"],l:"Inglés",y:"",n:48,mb:29.7,k:"databook agro tractor cosechadora"},
  {id:"maxam-otr-2025",b:"maxam",div:"llantas",t:"OTR, construcción e industrial",d:"Llantas fuera de carretera, construcción, montacargas, forestal y orugas de hule.",u:["otr"],l:"Inglés",y:"2025",n:77,mb:12.4,k:"databook mineria montacargas forklift minicargador"},
  {id:"tiredepot-bandas",b:"tiredepot",div:"llantas",t:"Bandas de reencauche",d:"Bandas direccionales, de doble servicio y de tracción de nuestra reencauchadora.",u:["camion","otr"],l:"Español",y:"",n:20,mb:11.4,k:"reencauche recauche vitalizado"},
  /* Lubricantes */
  {id:"repsol-ligeros",b:"repsol",div:"lubricantes",t:"Vehículos ligeros",d:"Aceites de motor Master, Elite, Leader y Driver para automóvil y SUV.",u:["auto","4x4"],l:"Español",y:"",n:24,mb:3.3,k:"aceite motor liviano"},
  {id:"repsol-pesados",b:"repsol",div:"lubricantes",t:"Vehículos pesados",d:"Gama Giant para camión, bus y maquinaria diésel.",u:["camion"],l:"Español",y:"",n:24,mb:3,k:"aceite motor diesel"},
  {id:"repsol-flotas",b:"repsol",div:"lubricantes",t:"Lubricantes para flotas",d:"Motor, transmisión, hidráulicos y grasas para flotas de transporte y obra.",u:["camion","otr"],l:"Español",y:"",n:17,mb:1.9,k:"aceite"},
  {id:"repsol-cajas",b:"repsol",div:"lubricantes",t:"Cajas y transmisiones",d:"Matic y Navigator para cajas manuales, automáticas y diferenciales.",u:["auto","4x4","camion"],l:"Español",y:"",n:24,mb:1.6,k:"aceite atf diferencial"},
  {id:"repsol-ev",b:"repsol",div:"lubricantes",t:"Fluidos para vehículos eléctricos",d:"EV-Fluids para transmisión, batería y sistemas de híbridos y eléctricos.",u:["auto"],l:"Español",y:"",n:8,mb:2.4,k:"hibrido electrico"},
  {id:"repsol-mantenimiento",b:"repsol",div:"lubricantes",t:"Cuidado y mantenimiento del vehículo",d:"Limpieza, mecánica, refrigerantes y líquidos de freno.",u:["cuidado"],l:"Español e inglés",y:"",n:16,mb:.9,k:"car care limpiador"},
  {id:"repsol-grasas",b:"repsol",div:"lubricantes",t:"Grasas de alto rendimiento",d:"Gama Protector de litio, calcio y especiales para industria y transporte.",u:["camion","otr"],l:"Español",y:"",n:20,mb:1.4,k:"grasa"},
  {id:"repsol-agricola",b:"repsol",div:"lubricantes",t:"Maquinaria agrícola",d:"Motor, transmisión e hidráulicos para tractores y equipo agrícola.",u:["agro"],l:"Español",y:"",n:32,mb:1.9,k:"aceite tractor"},
  {id:"repsol-industria-2025",b:"repsol",div:"lubricantes",t:"Lubricantes para industria",d:"Hidráulicos, engranajes, compresores, turbinas, corte y proceso.",u:["otr"],l:"Español",y:"2025",n:57,mb:3.6,k:"aceite planta"},
  {id:"repsol-minera",b:"repsol",div:"lubricantes",t:"Industria minera y petrolera",d:"Lubricantes y grasas para equipo de minería, canteras y petróleo.",u:["otr"],l:"Español",y:"",n:48,mb:2.2,k:"mineria aceite"},
  {id:"repsol-azucarera",b:"repsol",div:"lubricantes",t:"Industria azucarera",d:"Guía de lubricación por punto de aplicación para ingenios.",u:["otr","agro"],l:"Español",y:"",n:2,mb:1.1,k:"ingenio azucar cana"},
  {id:"repsol-alimentaria",b:"repsol",div:"lubricantes",t:"Lubricantes Food Grade",d:"Grado alimentario para plantas de alimentos y bebidas.",u:["otr"],l:"Español",y:"",n:16,mb:.7,k:"alimentos alimentaria"},
  {id:"repsol-gas",b:"repsol",div:"lubricantes",t:"Motores de cogeneración a gas",d:"Aceites para motores estacionarios de gas natural y biogás.",u:["otr"],l:"Español",y:"",n:12,mb:1.4,k:"generador"},
  {id:"repsol-dielectricos",b:"repsol",div:"lubricantes",t:"Aceites dieléctricos",d:"Maker Electra y Bio Electra para transformadores y equipo eléctrico.",u:["otr"],l:"Español",y:"",n:24,mb:1.4,k:"transformador"},
  {id:"repsol-marinos",b:"repsol",div:"lubricantes",t:"Lubricantes marinos",d:"Motor, engranajes, hidráulicos y grasas para embarcaciones.",u:["marino"],l:"Español",y:"",n:32,mb:1.7,k:"barco lancha pesca"},
  {id:"mannol-lubricantes-2026",b:"mannol",div:"lubricantes",t:"Lubricantes y fluidos",d:"Gama completa: auto, camión, moto, transmisión, refrigerantes, industria y marino.",u:["auto","4x4","camion","moto","agro","otr","marino"],l:"Inglés",y:"2026",n:76,mb:32.1,k:"aceite motor atf"},
  {id:"mannol-lubricantes-es",b:"mannol",div:"lubricantes",t:"Lubricantes y líquidos de mantenimiento",d:"Selección en español: motor, transmisión, frenos, refrigerantes y aditivos.",u:["auto","4x4","camion","moto"],l:"Español",y:"2021",n:35,mb:3.7,k:"aceite motor"},
  {id:"mannol-moto",b:"mannol",div:"lubricantes",t:"Lubricantes y aditivos para moto",d:"Catálogo de AD NAT con aceites 4T y 2T, y limpieza y lubricación de cadena.",u:["moto"],l:"Español",y:"",n:9,mb:1.5,k:"aceite 2 tiempos 4 tiempos"},
  {id:"mannol-carcare-2026",b:"mannol",div:"lubricantes",t:"Aditivos y cuidado del auto",d:"Aditivos, limpiadores, adhesivos, silicones y productos de taller.",u:["cuidado"],l:"Inglés",y:"2026",n:52,mb:20.9,k:"car care limpiador spray"},
  {id:"mannol-marca",b:"mannol",div:"lubricantes",t:"Presentación de marca",d:"Quién fabrica Mannol y qué líneas incluye.",u:["auto","camion"],l:"Español",y:"",n:16,mb:3,k:""},
  {id:"pemco-lubricantes",b:"pemco",div:"lubricantes",t:"Aceites y fluidos automotrices",d:"Auto, moto, camión, transmisión, refrigerantes, agrícola, industria y marino.",u:["auto","camion","moto","agro","otr","marino"],l:"Inglés",y:"",n:40,mb:16.6,k:"aceite motor atf"},
  {id:"pemco-marca",b:"pemco",div:"lubricantes",t:"Presentación de marca",d:"La fábrica y las líneas principales de Pemco.",u:["auto","camion"],l:"Inglés",y:"",n:8,mb:3.2,k:""},
  {id:"supers-es",b:"supers",div:"lubricantes",t:"Lubricantes y fluidos especializados",d:"Aceites de motor, transmisión, hidráulicos, grasas, refrigerantes y limpieza.",u:["auto","4x4","camion","agro","cuidado"],l:"Español",y:"",n:29,mb:8.9,k:"aceite motor smittys"},
  {id:"supers-2021",b:"supers",div:"lubricantes",t:"Catálogo de productos",d:"Gama completa de Super S con presentaciones y códigos.",u:["auto","4x4","camion","agro","cuidado"],l:"Inglés",y:"2021",n:56,mb:6.6,k:"aceite motor smittys"}
];
/* línea de MARCAS_PAIS a la que pertenece un catálogo, y catálogos del país elegido */
const catLine = c => c.div === "llantas" ? ({moto: "moto", atv: "moto", agro: "agro", otr: "agro"}[c.u[0]] || "auto") : c.div;
const catsHere = () => CATALOGS.filter(c => AD.marcas(catLine(c)).includes(c.b));
