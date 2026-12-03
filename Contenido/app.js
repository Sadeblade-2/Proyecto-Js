"use strict";
// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: (escribe aquí el tuyo: Autoescuela 
// APP cargada correctamente en la consola del navegador 
// =============================================================================


// 1.1 Objetos literales
// Funciones de pintado que se dan hechas (ver ui.js).
import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

// Prueba de carga: si ves este mensaje en la consola, el script está enlazado.
console.log("app.js cargado correctamente");
mostrarEstado("app.js cargado correctamente");

const configuracion = Object.freeze({
iva : 0.21,
moneda : "$"
});

const nombre = "Auto profesional";
const cif = "A12345674";
const ciudad = "Granada";
const proveedor = { nombre, cif, ciudad };

const factura = {
  numero: "F001-0001",
  fecha: "2012-12-11",
  expediente: {
  permiso: "B",
  profesor: "Francisco Javier"
  },
  alumno: {
    nombre: "Juan Fernadez",
    nif: "12331231F",
    email: "juan.fer@ejemplo.com"
  },
  proveedor,
  concepto: "Rueda del coche",
  tasas: 94,
  precioUnitario: 100,
  pagada: false,
  tasaExamen: 0,
  incluyeExamen: false
};

console.log(factura.numero);
console.log(factura["precioUnitario"]);
console.log(factura.alumno.email);

const campo = "unidades";
console.log(factura[campo]);
console.log(factura.campo);

factura.tasas = 3;
factura.formaPago = "Tarjeta";
factura.notaInterna = "Revisar el iva";
delete factura.notaInterna;

const importe = factura.tasas * factura.precioUnitario;

pintarFicha("#ficha-principal", `Factura ${factura.numero}`, {
  Fecha: factura.fecha,
  Alumno: factura.alumno.nombre,
  NIF: factura.alumno.nif,
  Proveedor: factura.proveedor.nombre,
  Concepto: factura.concepto,
  Unidades: factura.tasas,
  "Precio unitario": `${factura.precioUnitario} ${configuracion.moneda}`, 
  Importe: `${importe} ${configuracion.moneda}`
});
// 1.2 · Referencias y copia

const alias = factura;
console.log(alias === factura); // true apunta a el mismo objeto

const copiaSuperficial = { ...factura, numero: "F001-0001" };
console.log(copiaSuperficial === factura);
console.log(copiaSuperficial.alumno === factura.alumno); // true

const duplicado = structuredClone(factura);
duplicado.expediente.profesor = "Jeremy Pinos";
duplicado.numero = "F001-0002";
duplicado.tasas = 1;
duplicado.alumno.email = "juan.fernandez@ejemplo.com";
console.log (factura.alumno.email);  
console.log (duplicado.alumno.email);

pintarFicha("#oferta", `Factura ${duplicado.numero}`, {
  Profesor: duplicado.expediente.profesor,
  Alumno: duplicado.alumno.nombre,
  Email: duplicado.alumno.email,
  Concepto: duplicado.concepto,
  Unidades: duplicado.tasas,
  Importe: `${duplicado.tasas * duplicado.precioUnitario} ${configuracion.moneda}`
});


// 1.3 Implementación. Calcular los importes

const operaciones = {
  calcularBase(){
    if (this.incluyeExamen === true) {
      return (this.tasas + this.tasaExamen) * this.precioUnitario;
    }
    return this.tasas * this.precioUnitario;
  },

  calcularIva(){
    return this.calcularBase() * configuracion.iva;
  },

  calcularTotal(){
    return this.calcularBase() + this.calcularIva();
  }
};

factura.calcularBase = operaciones.calcularBase;
factura.calcularIva = operaciones.calcularIva;
factura.calcularTotal = operaciones.calcularTotal;

duplicado.calcularBase = operaciones.calcularBase;
duplicado.calcularIva = operaciones.calcularIva;
duplicado.calcularTotal = operaciones.calcularTotal;

function pintarFacturas() {
  pintarFicha("#ficha-principal", `Factura ${factura.numero}`, {
    Fecha: factura.fecha,
    Alumno: factura.alumno.nombre,
    NIF: factura.alumno.nif,
    Proveedor: factura.proveedor.nombre,
    Concepto: factura.concepto,
    Unidades: factura.tasas,
    Examen: factura.incluyeExamen ? "Sí" : "No",
    "Precio unitario": `${factura.precioUnitario} ${configuracion.moneda}`,
    Base: `${factura.calcularBase()} ${configuracion.moneda}`,
    IVA: `${factura.calcularIva()} ${configuracion.moneda}`,
    Total: `${factura.calcularTotal()} ${configuracion.moneda}`
  });

  pintarFicha("#oferta", `Factura ${duplicado.numero}`, {
    Alumno: duplicado.alumno.nombre,
    Email: duplicado.alumno.email,
    Concepto: duplicado.concepto,
    Unidades: duplicado.tasas,
    Profesor: duplicado.expediente.profesor,
    Examen: duplicado.incluyeExamen ? "Sí" : "No",
    Total_: `${duplicado.calcularTotal()} ${configuracion.moneda}`
  });
}

pintarFacturas();

botonRecalcular.addEventListener("click", () => {
  factura.tasas += 1;
  pintarFacturas();
  mostrarEstado(`Total recalculado: ${factura.calcularTotal()} ${configuracion.moneda}`);
});