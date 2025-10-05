// file: src/main.js
let tablaA = [];
let tablaB = [];

// Datos de tablaA embebidos para evitar problemas de CORS (Marcas de Autos)
const datosTablaA = [
  { "key": 1, "marca": "Ford" },
  { "key": 2, "marca": "Volkswagen" },
  { "key": 3, "marca": "Fiat" },
  { "key": 4, "marca": "Honda" },
  { "key": 5, "marca": "Nissan" }
];

// Datos de tablaB embebidos para evitar problemas de CORS (Modelos de Autos)
const datosTablaB = [
  { key: 1, modelo: 'Falcon', keyMarca: 1 },
  { key: 2, modelo: 'Fiesta', keyMarca: 1 },
  { key: 3, modelo: 'Gol', keyMarca: 2 },
  { key: 4, modelo: 'Amarok', keyMarca: 2 },
  { key: 5, modelo: 'Cronos', keyMarca: 3 },
  { key: 6, modelo: 'Siena', keyMarca: 3 },
  { key: 7, modelo: 'Kangoo', keyMarca: 4 },
  { key: 8, modelo: 'Hilux', keyMarca: 5 },
  { key: 9, modelo: 'Corsa/Classic', keyMarca: 6 },
  { key: 10, modelo: 'Onix', keyMarca: 6 },
  { key: 11, modelo: '208', keyMarca: 7 },
  { key: 12, modelo: 'Impreza', keyMarca: null },
  { key: 13, modelo: 'Tucson', keyMarca: null },
  { key: 14, modelo: 'Sportage', keyMarca: null }
];

const marcaPorId = {};
const modeloPorId = {};
let tablaResultado = [];
let tablaResultadoOrd = {};

const joins = {
  inner: {
    titulo: "SELECT ... INNER JOIN",
    consulta: "SELECT marcas.marca, modelos.modelo\nFROM marcas\nINNER JOIN modelos ON marcas.key = modelos.keyMarca;",
    descripcion: "Devuelve solo las filas con coincidencias en ambas tablas según la columna clave compartida (solo pares coincidentes).",
    imagen: ""
  },
  left: {
    titulo: "SELECT ... LEFT JOIN",
    consulta: "SELECT marcas.marca, modelos.modelo\nFROM marcas\nLEFT JOIN modelos ON marcas.key = modelos.keyMarca;",
    descripcion: "Devuelve todas las filas de la tabla de la izquierda (marcas), y las coincidencias de la derecha (modelos). Si no hay coincidencias, las columnas de la derecha tendrán NULL.",
    imagen: ""
  },
  right: {
    titulo: "SELECT ... RIGHT JOIN",
    consulta: "SELECT marcas.marca, modelos.modelo\nFROM marcas\nRIGHT JOIN modelos ON marcas.key = modelos.keyMarca;",
    descripcion: "Devuelve todas las filas de la tabla de la derecha (modelos) y las coincidencias de la izquierda (marcas). Si no hay coincidencias, las columnas de la izquierda tendrán NULL.",
    imagen: ""
  },
  full: {
    titulo: "SELECT ... FULL OUTER JOIN",
    consulta: "SELECT marcas.marca, modelos.modelo\nFROM marcas\nFULL OUTER JOIN modelos ON marcas.key = modelos.keyMarca;",
    descripcion: "Devuelve todas las filas de ambas tablas, mostrando NULL donde no hay coincidencia entre las tablas.",
    imagen: ""
  },
  cross: {
    titulo: "SELECT ... CROSS JOIN",
    consulta: "SELECT marcas.marca, modelos.modelo\nFROM marcas\nCROSS JOIN modelos;",
    descripcion: "Realiza el producto cartesiano de ambas tablas: combina cada fila de marcas con cada fila de modelos (todas las combinaciones posibles).",
    imagen: ""
  },
  union: {
    titulo: "SELECT ... UNION",
    consulta: "SELECT key, marca AS nombre FROM datosTablaA\nUNION\nSELECT key, modelo AS nombre FROM datosTablaB;",
    descripcion: "Combina los resultados de ambas tablas, apilando todas las filas una sobre otra en una sola columna o conjunto de columnas, eliminando duplicados.",
    imagen: ""
  },
  in: {
    titulo: "SELECT ... IN",
    consulta: "SELECT modelo FROM modelos WHERE keyMarca IN (SELECT key FROM marcas WHERE marca = 'Fiat');",
    descripcion: "Devuelve modelos cuyo campo 'keyMarca' coincide con claves de marcas seleccionadas. Útil para filtrar modelos por una o varias marcas específicas.",
    imagen: ""
  },
  notin: {
    titulo: "SELECT ... NOT IN",
    consulta: "SELECT modelo FROM modelos WHERE keyMarca NOT IN (SELECT key FROM marcas);",
    descripcion: "Devuelve los modelos cuyo campo 'keyMarca' no aparece en la tabla de marcas: estos modelos no tienen marca asociada dentro del listado de marcas.",
    imagen: ""
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const contenedorA = document.getElementById("cntd-tab-a");
  contenedorA.innerHTML = "";
  datosTablaA.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.key} - ${item.marca}`;
    li.className = "text-data-bd";
    contenedorA.appendChild(li);
  });
  tablaA = datosTablaA;

  tablaA.forEach(m => { marcaPorId[m.key] = m.marca; });

  const contenedorB = document.getElementById("cntd-tab-b");
  contenedorB.innerHTML = "";
  datosTablaB.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.key} - ${item.modelo} - ( ${item.keyMarca} - ${marcaPorId[item.keyMarca] || "Sin Marca"} )`;
    li.className = "text-data-bd";
    contenedorB.appendChild(li);
  });
  tablaB = datosTablaB;

  tablaB.forEach(m => { modeloPorId[m.key] = m.modelo; });

  document.getElementById('btninner')?.addEventListener('click', fncbtninner);
  document.getElementById('btnleft')?.addEventListener('click', fncbtnleft);
  document.getElementById('btnright')?.addEventListener('click', fncbtnright);
  document.getElementById('btnfull')?.addEventListener('click', fncbtnfull);
  document.getElementById('btncross')?.addEventListener('click', fncbtncross);
  document.getElementById('btnunion')?.addEventListener('click', fncbtnunion);
  document.getElementById('btnin')?.addEventListener('click', fncbtnin);
  document.getElementById('btnnotin')?.addEventListener('click', fncbtnnotin);
});

// ---- Botones JOIN con imagen ----
function fncbtninner()   { mostrarJoinConImagen("inner", "./src/assets/InnerJoin.jpg"); }
function fncbtnleft()    { mostrarJoinConImagen("left", "./src/assets/LeftJoin.jpg"); }
function fncbtnright()   { mostrarJoinConImagen("right", "./src/assets/RightJoin.jpg"); }
function fncbtnfull()    { mostrarJoinConImagen("full", "./src/assets/FullJoin.jpg"); }
function fncbtncross()   { mostrarJoinConImagen("cross", "./src/assets/CrossJoin.jpg"); }
function fncbtnunion()   { mostrarJoinConImagen("union", "./src/assets/UnionJoin.jpg"); }
function fncbtnin()      { mostrarJoinConImagen("in", "./src/assets/InJoin.jpg"); }
function fncbtnnotin()   { mostrarJoinConImagen("notin", "./src/assets/NotInJoin.jpg"); }

function mostrarJoinConImagen(tipoJoin, rutaImagen) {
  const contenedorImgSql = document.getElementById("imgsql");
  if (contenedorImgSql) {
    contenedorImgSql.innerHTML = "";
    const img = document.createElement("img");
    img.src = rutaImagen;
    img.alt = `Aqui debes mostrar un Select de tipo (${joins[tipoJoin].titulo})`;
    img.style.maxWidth = "100%";
    img.style.height = "auto";
    contenedorImgSql.appendChild(img);
    mostrarDescripcionJoin(tipoJoin);
  }
}

function mostrarDescripcionJoin(tipoJoin) {
  const msgtypequerysql = document.getElementById("msgtypequerysql");
  if (msgtypequerysql) {
    msgtypequerysql.innerHTML = "Usted Selecciono Un <BR><BR> <p>" + joins[tipoJoin].titulo + "<p>";
  }
  const leysqlexamp = document.getElementById("leysqlexamp");
  if (leysqlexamp) {
    leysqlexamp.innerHTML = "";
    const li = document.createElement("li");
    li.textContent = joins[tipoJoin].descripcion;
    li.className = "bd-select-sql";
    leysqlexamp.appendChild(li);
  }
  cargaBsqBD(tipoJoin);
}

function cargaBsqBD(ptipoJoin) {
  const chargeBD = document.querySelector("#bdrslt ul");
  if (chargeBD) { chargeBD.innerHTML = ''; }
  const ulOrd = document.querySelector("#bdrsltord ul");
  if (ulOrd) ulOrd.innerHTML = "";
  tablaResultado = [];
  switch (ptipoJoin) {
    case "inner":
      datosTablaB.forEach(item => {
        if (marcaPorId[item.keyMarca]) {
          tablaResultado.push({
            key: item.key,
            keyMarca: item.keyMarca,
            marca: marcaPorId[item.keyMarca],
            modelo: item.modelo
          });
        }
      });
      break;
    case "left":
      tablaA.forEach(a => {
        const modelosMarca = datosTablaB.filter(m => m.keyMarca === a.key);
        if (modelosMarca.length > 0) {
          modelosMarca.forEach(m => {
            tablaResultado.push({
              key: m.key,
              keyMarca: a.key,
              marca: a.marca,
              modelo: m.modelo
            });
          });
        } else {
          tablaResultado.push({
            key: "-",
            keyMarca: a.key,
            marca: a.marca,
            modelo: null
          });
        }
      });
      break;
    case "right":
      datosTablaB.forEach(m => {
        tablaResultado.push({
          key: m.key,
          keyMarca: m.keyMarca,
          marca: marcaPorId[m.keyMarca] || null,
          modelo: m.modelo
        });
      });
      break;
    case "full":
      tablaA.forEach(a => {
        const modelosMarca = datosTablaB.filter(m => m.keyMarca === a.key);
        if (modelosMarca.length > 0) {
          modelosMarca.forEach(m => {
            tablaResultado.push({
              key: m.key,
              keyMarca: a.key,
              marca: a.marca,
              modelo: m.modelo
            });
          });
        } else {
          tablaResultado.push({
            key: "-",
            keyMarca: a.key,
            marca: a.marca,
            modelo: null
          });
        }
      });
      datosTablaB.forEach(m => {
        if (!marcaPorId[m.keyMarca]) {
          tablaResultado.push({
            key: m.key,
            keyMarca: m.keyMarca,
            marca: null,
            modelo: m.modelo
          });
        }
      });
      break;
    case "cross":
      tablaA.forEach(a => {
        datosTablaB.forEach(m => {
          tablaResultado.push({
            key: m.key,
            keyMarca: a.key,
            marca: a.marca,
            modelo: m.modelo
          });
        });
      });
      break;
    case "union":
      datosTablaA.forEach(marca => {
        tablaResultado.push({
          key: marca.key,
          nombre: marca.marca,
          tipo: "Marca"
        });
      });
      datosTablaB.forEach(modelo => {
        tablaResultado.push({
          key: modelo.key,
          nombre: modelo.modelo,
          tipo: "Modelo"
        });
      });
      break;
    case "in":
      const marcasExistentes = tablaA.map(a => a.key); // obtiene los keys de todas las marcas existentes

      datosTablaB.forEach(m => {
        if (marcasExistentes.includes(m.keyMarca)) {
          tablaResultado.push({
            key: m.key,
            keyMarca: m.keyMarca,
            modelo: m.modelo,
            marca: marcaPorId[m.keyMarca]
          });
        }
      });
      break;
    case "notin":
      const marcasValidas = tablaA.map(a => a.key);
      datosTablaB.forEach(m => {
        if (!marcasValidas.includes(m.keyMarca)) {
          tablaResultado.push({
            key: m.key,
            keyMarca: m.keyMarca,
            modelo: m.modelo,
            marca: null
          });
        }
      });
      break;
    default:
      console.log("Tipo de JOIN no reconocido");
  }
  mostrarTablaResultadoEnBdrslt();
  bubbleSort();
}

function mostrarTablaResultadoEnBdrslt() {
  const divContenedor = document.getElementById("bdrslt");
  if (!divContenedor) return;
  let ulContenedor = divContenedor.querySelector("ul");
  if (!ulContenedor) {
    ulContenedor = document.createElement("ul");
    divContenedor.appendChild(ulContenedor);
  }
  ulContenedor.innerHTML = "";

  tablaResultado.forEach(item => {
    const li = document.createElement("li");
    if (item.nombre && item.tipo) {
      li.textContent = `${item.key} - ${item.nombre} (${item.tipo})`;
    } else {
      const keyModelo = item.key !== undefined ? item.key : "-";
      const modelo = item.modelo !== undefined && item.modelo !== null ? item.modelo : "Sin Modelo";
      const keyMarca = item.keyMarca !== undefined && item.keyMarca !== null ? item.keyMarca : "-";
      const marca = item.marca !== null && item.marca !== undefined ? item.marca : "Sin Marca";
      li.textContent = `${keyModelo} - ${modelo} - (${keyMarca} - ${marca})`;
    }
    li.className = "text-data-bd";
    ulContenedor.appendChild(li);
  });

  if (tablaResultado.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No se encontraron resultados para este join.";
    li.className = "text-data-bd";
    ulContenedor.appendChild(li);
  }
}

// Si necesitas la función de ordenamiento burbuja, aquí la tienes:
function bubbleSort() {
  // Ordena por 'nombre' si existe, sino por 'modelo'; así sirve para UNION y los JOIN.
  tablaResultadoOrd = [...tablaResultado].sort((a, b) => {
    if (a.nombre && b.nombre) {
      return a.nombre.localeCompare(b.nombre);
    }
    if (a.modelo && b.modelo) {
      return a.modelo.localeCompare(b.modelo);
    }
    if (a.nombre && !b.nombre) return -1;
    if (!a.nombre && b.nombre) return 1;
    if (a.modelo && !b.modelo) return -1;
    if (!a.modelo && b.modelo) return 1;
    return 0;
  });

  const divContenedor = document.getElementById("bdrsltord");
  if (!divContenedor) return;
  let ulContenedor = divContenedor.querySelector("ul");
  if (!ulContenedor) {
    ulContenedor = document.createElement("ul");
    divContenedor.appendChild(ulContenedor);
  }
  ulContenedor.innerHTML = "";

  tablaResultadoOrd.forEach(item => {
    const li = document.createElement("li");
    if (item.nombre && item.tipo) {
      li.textContent = `${item.key} - ${item.nombre} (${item.tipo})`;
    } else {
      const keyModelo = item.key !== undefined ? item.key : "-";
      const modelo = item.modelo !== undefined && item.modelo !== null ? item.modelo : "Sin Modelo";
      const keyMarca = item.keyMarca !== undefined && item.keyMarca !== null ? item.keyMarca : "-";
      const marca = item.marca !== null && item.marca !== undefined ? item.marca : "Sin Marca";
      li.textContent = `${keyModelo} - ${modelo} - (${keyMarca} - ${marca})`;
    }
    li.className = "text-data-bd";
    ulContenedor.appendChild(li);
  });

  if (tablaResultadoOrd.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No se encontraron resultados para este join.";
    li.className = "text-data-bd";
    ulContenedor.appendChild(li);
  }
}
// Fin de main.js
