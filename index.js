// =============================
// PRODUCTOS
// =============================
const productos = [
  {
    id: 1,
    nombre: "Corona",
    tipo: "Lager",
    porcentajeAlcohol: 4.5,
    volumenMl: 355,
    precio: 35
  },
  {
    id: 2,
    nombre: "Heineken",
    tipo: "Lager",
    porcentajeAlcohol: 5,
    volumenMl: 330,
    precio: 40
  },
  {
    id: 3,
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
// MOSTRAR PRODUCTOS EN HTML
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
  const existente = carrito.find(item => item.id === producto.id);

  if (existente) {
    existente.cantidad++;
  } else {
    carrito.push({ ...producto, cantidad: 1 });
  }

  actualizarCarrito();
}

// =============================
// ➕ AUMENTAR CANTIDAD
// =============================
function aumentarCantidad(id) {
  const producto = carrito.find(item => item.id === id);
  if (producto) {
    producto.cantidad++;
    actualizarCarrito();
  }
}

// =============================
// ➖ DISMINUIR CANTIDAD
// =============================
function disminuirCantidad(id) {
  const producto = carrito.find(item => item.id === id);

  if (producto) {
    producto.cantidad--;

    if (producto.cantidad <= 0) {
      carrito = carrito.filter(item => item.id !== id);
    }

    actualizarCarrito();
  }
}

// =============================
// MOSTRAR CARRITO
// =============================
function actualizarCarrito() {
  const contenedor = document.getElementById("carrito");
  contenedor.innerHTML = "";

  carrito.forEach(item => {
    contenedor.innerHTML += `
      <div class="item-carrito">
        <strong>${item.nombre}</strong> - $${item.precio}
        <button onclick="disminuirCantidad(${item.id})">➖</button>
        <span>${item.cantidad}</span>
        <button onclick="aumentarCantidad(${item.id})">➕</button>
      </div>
    `;
  });

  document.getElementById("total").textContent = calcularTotal();
  guardarCarrito();
}

// =============================
// CALCULAR TOTAL
// =============================
function calcularTotal() {
  return carrito.reduce((total, item) => total + item.precio * item.cantidad, 0);
}

// =============================
// LOCAL STORAGE
// =============================
function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function cargarCarrito() {
  const data = localStorage.getItem("carrito");
  if (data) {
    carrito = JSON.parse(data);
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

