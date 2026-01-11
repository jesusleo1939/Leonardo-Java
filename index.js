// Función para saludar al usuario

function saludarUsuario(usuario) {
  if (usuario && usuario.nombre) {
    console.log(`Hola, ${usuario.nombre}!`);
  } else {
    console.log("Hola, invitado!");
  }
}

let array = []

let nombreUsuario = prompt("Ingrese su nombre:");
saludarUsuario({ nombre: nombreUsuario });
//funcion para calcular el BAC
function calcularBAC(volumenMl, porcentajeAlcohol, pesoKg, genero, horas) {
    // Validar valores numéricos
    if (!volumenMl || !porcentajeAlcohol || !pesoKg || !horas) {
        return new Error("Todos los valores deben estar completos y ser números válidos.");
    }

    // Densidad del alcohol (g/ml)
    const densidad = 0.789;

    // Gramos totales de alcohol ingeridos
    const gramosAlcohol = volumenMl * (porcentajeAlcohol / 100) * densidad;

    // Coeficiente de distribución según género
    const r = genero === "masculino" ? 0.68 : 0.55;

    // Fórmula de Widmark
    let bac = (gramosAlcohol / (pesoKg * r)) - (0.015 * horas);

    // Evitar valores negativos
    if (bac < 0) bac = 0;

    return bac;
}



for (let i = 0; i <= 2; i++) {
 let volumenMl = prompt("Ingrese el volumen de alcohol consumido (ml):");
 let porcentajeAlcohol = prompt("Ingrese el porcentaje de alcohol (%):");
 let pesoKg = prompt("Ingrese su peso (kg):");
 let genero = prompt("Ingrese su género (masculino/femenino):").toLowerCase();
 let horas = prompt("Ingrese las horas transcurridas desde el consumo:"); 
  let resultadoBAC = calcularBAC(volumenMl, porcentajeAlcohol, pesoKg, genero, horas);
  array.push(resultadoBAC)

  
}

let bien = 0;
let mal = 0;

array.forEach(a => {if (a >2.5 ) {bien++;}else {mal++;} 
});
console.log("Personas que pasaron la prueba: ", bien);
console.log("Personas que no pasaron la prueba: ", mal);

if (bien > mal) {
  console.log("La mayoría de las personas pasaron la prueba de alcoholemia.");
  prompt("bienvenido al centro de distribucion de alcohol legal");
}

else {
  console.log("La mayoría de las personas no pasaron la prueba de alcoholemia.");
  prompt("lo siento no puede ingresar al centro de distribucion de alcohol legal");
}

const cerveza = [
  {
  id: "c1",
  nombre: "Corona",
  tipo: "Lager",
  porcentajeAlcohol: 4.5,
  volumenMl: 355,
  precio: 3.50,

},
{
  id: "c2",
  nombre: "Heineken",
  tipo: "Lager",
  porcentajeAlcohol: 5,
  volumenMl: 330,
  precio: 4.00
},
{
  id: "c3",
  nombre: "Guinness",
  tipo: "Stout",
  porcentajeAlcohol: 4.2,
  volumenMl: 440,
  precio: 5.00
}
];

console.log("Cervezas disponibles en el centro de distribución:");

const vinos = [
  {
    id: "v1",
    nombre: "Cabernet Sauvignon",
  tipo: "Tinto",
  porcentajeAlcohol: 13.5,
  volumenMl: 750,
  precio: 12.00
},
{
  id: "v2",
  nombre: "Chardonnay",
  tipo: "Blanco",
  porcentajeAlcohol: 12.5,
  volumenMl: 750,
  precio: 10.00
},
{
  id: "v3",
  nombre: "Pinot Noir",
  tipo: "Tinto",
  porcentajeAlcohol: 13.0,
  volumenMl: 750,
  precio: 11.00
}
];
console.log("Vinos disponibles en el centro de distribución:");

function mostrarProductos(productos) {
  productos.forEach(producto => {
    console.log(`ID: ${producto.id}, Nombre: ${producto.nombre}, Tipo: ${producto.tipo}, % Alcohol: ${producto.porcentajeAlcohol}%, Volumen: ${producto.volumenMl}ml, Precio: $${producto.precio}`);
  });
}

mostrarProductos(cerveza);
mostrarProductos(vinos);

// =============================
// PRODUCTOS
// =============================
const productos = [
  {
    id: 1,
    nombre: "Cerveza",
    tipo: "Lager",
    porcentajeAlcohol: 4.5,
    volumenMl: 355,
    precio: 35
  },
  {
    id: 2,
    nombre: "Vino Tinto",
    tipo: "Tinto",
    porcentajeAlcohol: 13,
    volumenMl: 750,
    precio: 220
  }
];

// =============================
// CARRITO
// =============================
let carrito = [];

// =============================
// MOSTRAR PRODUCTOS
// =============================
function mostrarProductosHTML(productos) {
  const contenedor = document.getElementById("lista-productos");
  contenedor.innerHTML = "";

  productos.forEach(producto => {
    contenedor.innerHTML += `
      <div class="producto">
        <h3>${producto.nombre}</h3>
        <p>Tipo: ${producto.tipo}</p>
        <p>Alcohol: ${producto.porcentajeAlcohol}%</p>
        <p>Volumen: ${producto.volumenMl} ml</p>
        <p><strong>Precio: $${producto.precio}</strong></p>
        <button class="btn-agregar" data-id="${producto.id}">
          Agregar al carrito
        </button>
      </div>
    `;
  });

  // Asignar eventos a los botones
  document.querySelectorAll(".btn-agregar").forEach(boton => {
    boton.addEventListener("click", () => {
      const id = Number(boton.dataset.id);
      const producto = productos.find(p => p.id === id);

      agregarAlCarrito({
        id: producto.id,
        nombre: producto.nombre,
        precio: producto.precio
      });
    });
  });
}

// =============================
// AGREGAR AL CARRITO
// =============================
function agregarAlCarrito(producto) {
  const productoExistente = carrito.find(item => item.id === producto.id);

  if (productoExistente) {
    productoExistente.cantidad++;
  } else {
    carrito.push({
      ...producto,
      cantidad: 1
    });
  }

  actualizarCarrito();
}

// =============================
// MOSTRAR CARRITO
// =============================
function actualizarCarrito() {
  const contenedor = document.getElementById("carrito");
  contenedor.innerHTML = "";

  carrito.forEach(item => {
    contenedor.innerHTML += `
      <div>
        ${item.nombre} - $${item.precio} x ${item.cantidad}
        <button onclick="eliminarDelCarrito(${item.id})">❌</button>
      </div>
    `;
  });

  document.getElementById("total").textContent = calcularTotal();
  guardarCarrito();
}

// =============================
// ELIMINAR PRODUCTO
// =============================
function eliminarDelCarrito(id) {
  carrito = carrito.filter(item => item.id !== id);
  actualizarCarrito();
}

// =============================
// CALCULAR TOTAL
// =============================
function calcularTotal() {
  return carrito.reduce((total, item) => {
    return total + item.precio * item.cantidad;
  }, 0);
}

// =============================
// LOCAL STORAGE
// =============================
function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function cargarCarrito() {
  const carritoGuardado = localStorage.getItem("carrito");
  if (carritoGuardado) {
    carrito = JSON.parse(carritoGuardado);
    actualizarCarrito();
  }
}

// =============================
// VACIAR CARRITO
// =============================
document.getElementById("btn-vaciar").addEventListener("click", () => {
  carrito = [];
  localStorage.removeItem("carrito");
  actualizarCarrito();
});

// =============================
// INICIO
// =============================
document.addEventListener("DOMContentLoaded", () => {
  mostrarProductosHTML(productos);
  cargarCarrito();
});


