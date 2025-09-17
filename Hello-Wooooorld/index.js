console.log("Hello World!!!! :)");

console.log("Que tipos de variables existen en JavaScript? Las que se visualizen como undefined no existiran aqui.");

console.log("tipo de window : " + typeof window);

console.log("tipo de document : " + typeof document);

console.log("tipo de navigator : " + typeof navigator);

console.log("tipo de screen : " + typeof screen);

console.log("tipo de location : " + typeof location);

console.log("tipo de history : " + typeof history);

console.log("tipo de console : " + typeof console);

console.log("tipo de Math : " + typeof Math);

console.log("tipo de Date : " + typeof Date);

console.log("tipo de RegExp : " + typeof RegExp);

console.log("tipo de Error : " + typeof Error);

console.log("tipo de Promise : " + typeof Promise);

console.log("GlobalThis : " + typeof globalThis);

globalThis.drint = "Drint";
console.log(globalThis);

console.log(globalThis.console)

const os = require("node:os");
console.log(os);