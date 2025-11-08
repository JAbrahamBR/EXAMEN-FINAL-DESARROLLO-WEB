"use strict";
// --- main.ts ---
Object.defineProperty(exports, "__esModule", { value: true });
var inventario_class_1 = require("./inventario.class");
var miInventario = new inventario_class_1.Inventario();
var laptop = {
    id: 101,
    nombre: "Laptop Gamer",
    precio: 1500,
    cantidad: 5,
    categoria: "Electrónica"
};
var mouse = {
    id: 102,
    nombre: "Mouse Óptico",
    precio: 40,
    cantidad: 20
};
var teclado = {
    id: 103,
    nombre: "Teclado Mecánico",
    precio: 120,
    cantidad: 10,
    categoria: "Accesorios"
};
console.log("--- Agregando productos al inventario ---");
miInventario.agregarProducto(laptop);
miInventario.agregarProducto(mouse);
miInventario.agregarProducto(teclado);
miInventario.listarProductos();
console.log("\n--- Actualizando cantidad del mouse (ID 102) ---");
miInventario.actualizarCantidad(102, 15);
miInventario.listarProductos();
console.log("\n--- Eliminando la Laptop (ID 101) ---");
miInventario.eliminarProducto(101);
miInventario.listarProductos();
console.log("\n--- Intentando eliminar un producto que no existe (ID 999) ---");
miInventario.eliminarProducto(999);
miInventario.listarProductos();
