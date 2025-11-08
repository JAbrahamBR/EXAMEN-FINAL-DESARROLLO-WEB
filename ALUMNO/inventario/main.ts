// --- main.ts ---

import { Inventario } from "./inventario.class";
import { Producto } from "./producto.interface";


const miInventario = new Inventario();


const laptop: Producto = {
  id: 101,
  nombre: "Laptop Gamer",
  precio: 1500,
  cantidad: 5,
  categoria: "Electrónica" 
};

const mouse: Producto = {
  id: 102,
  nombre: "Mouse Óptico",
  precio: 40,
  cantidad: 20
 
};

const teclado: Producto = {
  id: 103,
  nombre: "Teclado Mecánico",
  precio: 120,
  cantidad: 10,
  categoria: "Accesorios"
};

const monitor: Producto = {
    id: 104,
    nombre: "Monitor 4K",
    precio: 400,
    cantidad: 7,
    categoria: "Electrónica"
};




console.log("--- Agregando productos al inventario ---");
miInventario.agregarProducto(laptop);
miInventario.agregarProducto(mouse);
miInventario.agregarProducto(teclado);
miInventario.agregarProducto(monitor);
miInventario.listarProductos();

console.log("\n--- Actualizando cantidad del mouse (ID 102) ---");
miInventario.actualizarCantidad(102, 15);
miInventario.actualizarCantidad(999, 10);
miInventario.listarProductos();

console.log("\n--- Eliminando la Laptop (ID 101) ---");
miInventario.eliminarProducto(101);
miInventario.eliminarProducto(10);
miInventario.listarProductos();

console.log("\n--- Intentando eliminar un producto que no existe (ID 999) ---");
miInventario.eliminarProducto(999);
miInventario.eliminarProducto(103);
miInventario.listarProductos();