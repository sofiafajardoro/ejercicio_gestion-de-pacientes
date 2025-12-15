let pacientes = parseInt(prompt("Ingrese la cantidad de pacientes a registrar:"));
let matriz = [];
let nombre, edad, peso, sexo;

for (i = 0; i < pacientes; i++) {

    let paciente = {}
    let cantidad = i + 1

    window.alert("Paciente" + cantidad);
    nombre = prompt("Ingrese el nombre del paciente:");
    edad = parseInt(prompt("Ingrese la edad del paciente:"));
    peso = parseInt(prompt("Ingrese el peso del paciente [kg]:"));
    sexo = prompt("Ingrese el sexo del paciente [M/F]:");

    paciente["nombre"] = nombre;
    paciente["edad"] = edad;
    paciente["peso"] = peso;
    paciente["sexo"] = sexo;

    matriz.push(paciente);

}

let suma = 0;
for (const elemento of matriz) {
    suma += elemento["peso"];
}

const promedio = (suma, pacientes) => suma / pacientes;
const promedioPacientes = promedio(suma, pacientes);
console.log("El promedio de peso de los pacientes es: " + promedioPacientes + " kg");

document.getElementById("resultado").innerText = "El promedio de peso de los pacientes es: " + promedioPacientes + " kg";
