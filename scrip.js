
class Pedido {
    constructor(id, cliente) {
        this.id = id;
        this.cliente = cliente;
        this.fecha = new Date();
    }
}
class ColaPedidos {
    constructor() {
        this.items = [];
    }

 // Encolar pedido (FIFO)
    encolar(pedido) {
        this.items.push(pedido);
    }

    // Desencolar pedido (FIFO)
    desencolar() {
        if (this.estaVacia()) return null;
        return this.items.shift();
    }