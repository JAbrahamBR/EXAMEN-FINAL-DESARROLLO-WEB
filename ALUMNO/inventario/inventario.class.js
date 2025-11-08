"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Inventario = void 0;
var Inventario = /** @class */ (function () {
    function Inventario() {
        this.productos = [];
    }
    Inventario.prototype.agregarProducto = function (nuevoProducto) {
        var existe = this.productos.find(function (p) { return p.id === nuevoProducto.id; });
        if (existe) {
            console.error("Error: El producto con ID ".concat(nuevoProducto.id, " ya existe."));
            return;
        }
        this.productos.push(nuevoProducto);
        console.log("Producto '".concat(nuevoProducto.nombre, "' agregado."));
    };
    Inventario.prototype.eliminarProducto = function (id) {
        var originalLength = this.productos.length;
        this.productos = this.productos.filter(function (p) { return p.id !== id; });
        if (this.productos.length < originalLength) {
            console.log("Producto con ID ".concat(id, " eliminado."));
        }
        else {
            console.error("Error: No se encontr\u00F3 producto con ID ".concat(id, " para eliminar."));
        }
    };
    Inventario.prototype.actualizarCantidad = function (id, nuevaCantidad) {
        var productoEncontrado = this.productos.find(function (p) { return p.id === id; });
        if (productoEncontrado) {
            productoEncontrado.cantidad = nuevaCantidad;
            console.log("Cantidad de ID ".concat(id, " actualizada a ").concat(nuevaCantidad, "."));
        }
        else {
            console.error("Error: No se encontr\u00F3 producto con ID ".concat(id, " para actualizar."));
        }
    };
    Inventario.prototype.listarProductos = function () {
        if (this.productos.length === 0) {
            console.log("El inventario está vacío.");
            return;
        }
        console.table(this.productos);
    };
    return Inventario;
}());
exports.Inventario = Inventario;
