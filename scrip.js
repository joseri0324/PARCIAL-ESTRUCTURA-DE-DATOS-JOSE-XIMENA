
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

     // Ver primer pedido
    primerPedido() {
        return this.estaVacia() ? null : this.items[0];
    }
     // Ver último pedido
    ultimoPedido() {
        return this.estaVacia() ? null : this.items[this.items.length - 1];
    }
    // Buscar pedido por ID
    buscarPorId(id) {
        return this.items.find(p => p.id === id) || null;
    }
    // Buscar pedido por nombre de cliente
    buscarPorCliente(cliente) {
        return this.items.filter(p => p.cliente.toLowerCase().includes(cliente.toLowerCase()));
    }
    // Verificar si la cola está vacía
    estaVacia() {
        return this.items.length === 0;
    }
     // Obtener tamaño
    tamaño() {
        return this.items.length;
    }

    // Mostrar estado actual
    mostrarEstado() {
        console.log("Pedidos en cola:", this.tamaño());
        console.log("Primer pedido:", this.primerPedido());
        console.log("Último pedido:", this.ultimoPedido());
    }
}


// Se realiza una constante para la simulacion y las pruebas


const { performance } = require("perf_hooks");

// se agrega una funcion para medir el rendimiento

function medirRendimiento(n) {
    let cola = new ColaPedidos();

    let inicio = performance.now();

    // Insertar N pedidos y se realiza un for 
    for (let i = 0; i < n; i++) {
        cola.encolar(new Pedido(i, "Cliente" + i));
    }

    // Buscar un pedido
    cola.buscarPorId(Math.floor(n / 2));
    cola.buscarPorCliente("Cliente" + Math.floor(n / 3));

      // Eliminar todos los pedidos
    while (!cola.estaVacia()) {
        cola.desencolar();
    }

    let fin = performance.now();
    console.log(`Tiempo con ${n} pedidos: ${(fin - inicio).toFixed(4)} ms`);
} 

// se imprime en consola y se crea una variable llamada cola
console.log("===== Simulación de Pedidos =====");

let cola = new ColaPedidos();

//  pedidos a lo largo del día
cola.encolar(new Pedido(1, "Juan"));
cola.encolar(new Pedido(2, "Maria"));
cola.encolar(new Pedido(3, "Pedro"));
cola.mostrarEstado();

console.log("\nBuscando pedido ID=2:", cola.buscarPorId(2));
console.log("Buscando cliente 'Maria':", cola.buscarPorCliente("Maria"));

console.log("\nEliminando pedido atendido...");
cola.desencolar();
cola.mostrarEstado();

// Medición de rendimiento algoritmo
console.log("\n===== Análisis de Rendimiento =====");
medirRendimiento(10);
medirRendimiento(100);
medirRendimiento(1000);