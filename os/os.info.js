const os = require("node:os");

console.log('Informacion del sistema operativo.');
console.log("-----------------------------------");

console.log("Nombre del sistema operativo " + os.platform());
console.log("Version del sistema operativo " + os.release());
console.log("Arquitectura del sistema operativo " + os.arch());
console.log("Cpu del sistema operativo " + os.cpus());
console.log("Memoria del sistema operativo  " + os.totalmem() + " bytes.");
console.log("Memoria libre del sistema operativo " + os.freemem() + " bytes.");
console.log("Hostname del sistema operativo " + os.hostname());
console.log("Tiempo prendido de la pc: " + os.uptime() / 60 / 60 + " horas."); 

console.log("-----------------------------------");
