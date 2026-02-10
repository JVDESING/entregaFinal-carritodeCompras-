let productos = [];
let carrito = [];

const productosContainer = document.getElementById("productosContainer");
const carritoLista = document.getElementById("carritoLista");
const totalSpan = document.getElementById("total");
const vaciarBtn = document.getElementById("vaciarCarrito");
const comprarBtn = document.getElementById("comprarBtn");

/*   FETCH + PROMESAS */
fetch("productos.json")
  .then(response => response.json())
  .then(data => {
    productos = data;
    renderProductos();
  })
  .catch(error => console.error("Error al cargar productos:", error));

/* RENDER PRODUCTOS */
function renderProductos() {
  productosContainer.innerHTML = "";

  productos.forEach(prod => {
    const div = document.createElement("div");
    div.classList.add("producto");

    div.innerHTML = `
      <h3>${prod.nombre}</h3>
      <p>Precio: $${prod.precio}</p>
      <button onclick="agregarAlCarrito(${prod.id})">Agregar al carrito</button>
    `;

    productosContainer.appendChild(div);
  });
}

/*  ABM DEL CARRITO */
function agregarAlCarrito(id) {
  const producto = productos.find(p => p.id === id);
  const productoEnCarrito = carrito.find(p => p.id === id);

  if (productoEnCarrito) {
    productoEnCarrito.cantidad++;
    productoEnCarrito.subtotal =
      productoEnCarrito.cantidad * productoEnCarrito.precio;
  } else {
    carrito.push({
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad: 1,
      subtotal: producto.precio
    });
  }

  actualizarCarrito();
}

function cambiarCantidad(id, cambio) {
  const producto = carrito.find(p => p.id === id);
  producto.cantidad += cambio;

  if (producto.cantidad <= 0) {
    eliminarProducto(id);
  } else {
    producto.subtotal = producto.cantidad * producto.precio;
  }

  actualizarCarrito();
}

function eliminarProducto(id) {
  carrito = carrito.filter(p => p.id !== id);
  actualizarCarrito();
}

/*   RENDER CARRITO */
function actualizarCarrito() {
  carritoLista.innerHTML = "";

  carrito.forEach(prod => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${prod.nombre}</td>
      <td>${prod.cantidad}</td>
      <td>$${prod.precio}</td>
      <td>$${prod.subtotal}</td>
      <td>
        <button onclick="cambiarCantidad(${prod.id}, 1)">+</button>
        <button onclick="cambiarCantidad(${prod.id}, -1)">-</button>
        <button onclick="eliminarProducto(${prod.id})">❌</button>
      </td>
    `;

    carritoLista.appendChild(tr);
  });

  calcularTotal();
}

/* TOTAL (función orden superior) */
function calcularTotal() {
  const total = carrito.reduce((acc, prod) => acc + prod.subtotal, 0);
  totalSpan.textContent = total;
}

/*  VACIAR / COMPRAR */
vaciarBtn.addEventListener("click", () => {
  carrito = [];
  actualizarCarrito();
});

comprarBtn.addEventListener("click", () => {
  if (carrito.length === 0) {
    alert("El carrito está vacío");
    return;
  }

  alert("Compra realizada con éxito");
  carrito = [];
  actualizarCarrito();
});
