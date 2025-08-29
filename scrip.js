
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

