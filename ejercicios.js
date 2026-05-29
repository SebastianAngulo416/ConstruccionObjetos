const prompt = require('prompt-sync')();

// Ejercicio 1: Libro (Objeto básico + if)

// function Libro(nombre, autor, prestado) {
//     this.nombre = nombre;
//     this.autor = autor;
//     this.prestado = prestado;

//     this.prestar = function() {

//         if (!prestado) {
//             prestado = true;
//             console.log(`El libro ${this.nombre} no estaba prestado. Ahora si`);
//         }
//         else{
//             console.log(`Error: EL libro ${this.nombre} ya esta prestado`);
//             ;
//         }

//     }
// }


// let libro1 = new Libro("La Maquina del Tiempo", "H.G Wells", true);

// libro1.prestar();

// Ejercicio 2 Lista de Compras 

// function Productos() {
//     this.listaProdutos = [];

//     this.agregar = function() {
//         for (let i = 0; i < 3; i++) {
//             let producto = prompt("Ingrese un producto: ");
//             this.listaProdutos.push(producto);
//         }
//     }

//     this.mostrar = function() {cl
//         for (let i = 0; i < this.listaProdutos.length; i++) {
//             console.log(`${i + 1}.${this.listaProdutos[i]}`);
//         }
//     }
// }

// let lista1 = new Productos();

// lista1.agregar();
// lista1.mostrar();


// Ejercicio 3: Reproductor de Música

// function Reproductor(){
//     this.estado = "detenido";

//     this.play = function(){
//         if (this.estado === "detenido" || this.estado === "pausado" ) {
//             this.estado = "reproduciendo";
//             console.log("Reproduciendo Musica");
//         }
//         else if (this.estado === "reproduciendo"){
//             console.log("Ya se esta reproduciendo Musica");
//         }
//     }
//     this.pausar = function(){
//         if (this.estado === "reproduciendo") {
//             this.estado = "pausado";
//             console.log("Musica Apagada");
//         }
//         else{
//             console.log("No hay música reproduciéndose");
//         }
//     }
//     this.detener = function(){
//         this.estado = "detenido";
//         console.log("Música detenida");
//     }
// }

// let musica = new Reproductor();

// musica.play();
// musica.play();
// musica.detener();
// musica.pausar();
// musica.pausar();


// Ejercicio 4 Carrito de Compras con Descuentos

function Carrito() {
    this.productos = [];
    this.total = 0;

    this.agregarProducto = function (nombre, precio) {
        this.productos.push({
            nombre: nombre,
            precio: precio
        });
        this.total += precio;
    }
    this.descuento = function() {
        if (this.total > 100) {
            let totalFinal = this.total - (this.total * 0.10);
            console.log("Se le aplicará un descuento del 10%");
            console.log("Total a pagar: $" + totalFinal);
        } else if (this.total > 50) {
            let totalFinal = this.total - (this.total * 0.05);
            console.log("Se le aplicará un descuento del 5%");
            console.log("Total a pagar: $" + totalFinal);
        } else {
            console.log("No hay descuento");
            console.log("Total a pagar: $" + this.total);
        }
    }
}

let carrito1 = new Carrito();
let producto = prompt("Ingrese su producto: ");
let precio = parseInt("Ingrese el valor del producto: ");
carrito1.agregarProducto(producto, precio);
carrito1.descuento();
