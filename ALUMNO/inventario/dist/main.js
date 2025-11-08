"use strict";
// --- main.ts ---
Object.defineProperty(exports, "__esModule", { value: true });
const inventario_class_1 = require("./inventario.class");
const miInventario = new inventario_class_1.Inventario();
const laptop = {
    id: 101,
    nombre: "Laptop Gamer",
    precio: 1500,
    cantidad: 5,
    categoria: "Electrónica"
};
const mouse = {
    id: 102,
    nombre: "Mouse Óptico",
    precio: 40,
    cantidad: 20
};
const teclado = {
    id: 103,
    nombre: "Teclado Mecánico",
    precio: 120,
    cantidad: 10,
    categoria: "Accesorios"
};
const monitor = {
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
