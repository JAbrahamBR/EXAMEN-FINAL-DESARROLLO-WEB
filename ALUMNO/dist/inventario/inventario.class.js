"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Inventario = void 0;
class Inventario {
    productos = [];
    agregarProducto(nuevoProducto) {
        const existe = this.productos.find(p => p.id === nuevoProducto.id);
        if (existe) {
            console.error(`Error: El producto con ID ${nuevoProducto.id} ya existe.`);
            return;
        }
        this.productos.push(nuevoProducto);
        console.log(`Producto '${nuevoProducto.nombre}' agregado.`);
    }
    eliminarProducto(id) {
        const originalLength = this.productos.length;
        this.productos = this.productos.filter(p => p.id !== id);
        if (this.productos.length < originalLength) {
            console.log(`Producto con ID ${id} eliminado.`);
        }
        else {
            console.error(`Error: No se encontró producto con ID ${id} para eliminar.`);
        }
    }
    actualizarCantidad(id, nuevaCantidad) {
        const productoEncontrado = this.productos.find(p => p.id === id);
        if (productoEncontrado) {
            productoEncontrado.cantidad = nuevaCantidad;
            console.log(`Cantidad de ID ${id} actualizada a ${nuevaCantidad}.`);
        }
        else {
            console.error(`Error: No se encontró producto con ID ${id} para actualizar.`);
        }
    }
    listarProductos() {
        if (this.productos.length === 0) {
            console.log("El inventario está vacío.");
            return;
        }
        console.table(this.productos);
    }
}
exports.Inventario = Inventario;
