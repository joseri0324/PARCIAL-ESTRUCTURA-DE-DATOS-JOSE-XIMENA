# 📦 Gestión Eficiente de Pedidos en Memoria

## 🎯 Objetivo

Implementar un sistema en memoria para administrar los pedidos diarios
de una empresa de servicios a domicilio, aplicando una estructura de
datos que permita encolar y desencolar pedidos en orden **FIFO**, además
de realizar búsquedas rápidas y analizar el rendimiento con diferentes
volúmenes de datos.

------------------------------------------------------------------------

## 🛠️ Diseño de la Solución

### ✔️ Estructura de Datos Seleccionada

Se utilizó un **array en JavaScript** para implementar la cola de
pedidos, dado que:\
- Permite agregar elementos al final con `push()` en **O(1)**.\
- Permite eliminar elementos del inicio con `shift()`.\
- Se adapta bien al concepto de **cola FIFO (First In -- First Out)**.

### 📂 Clases Implementadas

-   **Pedido**: representa un pedido con `id`, `cliente` y `fecha`.\
-   **ColaPedidos**: administra la cola con operaciones como:
    -   `encolar(pedido)` → agrega al final.\
    -   `desencolar()` → elimina del inicio.\
    -   `primerPedido()` y `ultimoPedido()` → muestran los extremos de
        la cola.\
    -   `buscarPorId(id)` → búsqueda puntual.\
    -   `buscarPorCliente(nombre)` → búsqueda parcial por nombre.\
    -   `mostrarEstado()` → imprime el estado actual de la cola.

------------------------------------------------------------------------

## 🔄 Simulación del Flujo de Pedidos

Durante la simulación se insertaron pedidos con diferentes clientes, se
consultó por ID y nombre, y se eliminaron pedidos en orden de llegada.
Esto refleja el funcionamiento de un día laboral típico en la empresa.

Ejemplo:

``` js
cola.encolar(new Pedido(1, "Juan"));
cola.encolar(new Pedido(2, "María"));
cola.encolar(new Pedido(3, "Pedro"));
cola.mostrarEstado();
```

------------------------------------------------------------------------

## ⏱️ Análisis de Rendimiento

Se realizaron pruebas con **10, 100 y 1000 pedidos**, midiendo el tiempo
de inserción, búsqueda y eliminación con `performance.now()`.

### 📊 Resultados Observados (ejemplo)

-   **10 pedidos** → tiempo muy bajo, prácticamente instantáneo.\
-   **100 pedidos** → tiempo bajo, sin impacto significativo.\
-   **1000 pedidos** → se observa un ligero aumento debido a la
    operación `shift()`.

### ⚙️ Complejidad en Notación Big O

-   Encolar (`push`) → **O(1)**\
-   Desencolar (`shift`) → **O(n)**\
-   Buscar por ID (`find`) → **O(n)**\
-   Buscar por Cliente (`filter`) → **O(n)**\
-   Mostrar estado → **O(1)**

### 📌 Posibles Cuellos de Botella

El mayor problema se encuentra en la operación **`shift()`**, que
desplaza todos los elementos del array cada vez que se desencola, lo
cual impacta cuando el número de pedidos es muy grande (miles o más).

------------------------------------------------------------------------

## 📈 Escalabilidad y Conclusiones

-   La solución es **eficiente y suficiente** para volúmenes bajos y
    medianos de pedidos (como los de un solo día de operaciones).\
-   Para grandes volúmenes (más de 10.000 pedidos), sería recomendable:
    -   Usar una **lista enlazada** para optimizar el desencolado.\
    -   O implementar una **cola circular** con punteros de inicio y
        fin.\
-   En conclusión, la estructura de datos elegida cumple los objetivos
    del taller, pero se deben considerar alternativas más eficientes en
    escenarios de alto crecimiento.

------------------------------------------------------------------------

## ✍️ Reflexión Final

El proyecto permitió aplicar teoría de estructuras de datos en un caso
práctico real: la gestión de pedidos en memoria. Se comprobó que aunque
los **arrays** son sencillos y efectivos en contextos pequeños y
medianos, presentan limitaciones en operaciones de eliminación al
inicio. Esto demuestra la importancia de elegir la estructura adecuada
según el volumen de datos esperado y la frecuencia de las operaciones.

