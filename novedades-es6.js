// Variables y funciones
var es5 = 'variable antigua';
let es6 = 'variable nueva';
const constante = 'constante';

// funcion tradicional
function sumar(a, b) {
  return a + b;
}

// funcion de flecha o arrow
const sumarEs6 = (a, b) => a + b;

const saludo = (nombre) => {
  console.log(`Bienvenido, ${nombre}`);
};

saludo();

// Strings y Objetos
let nombre = 'Iván';
let curso = 'Front End 021-1';
let mensaje = `Hola ${nombre}, estás en el curso ${curso}`;

// Crea objeto persona con propiedades nombre, edad y curso
const persona = {
  nombre: 'Gonzalo',
  edad: 23,
  curso: 'Data Science 022-2',
};

// Destructure para obtener propiedades en variables separadas
let { nombrePersona, edadPersona, cursoPersona } = persona;

// Uso del operador spread para clonar un objeto y cambiar un valor
let otraPersona = { ...persona };
console.log(otraPersona);
otraPersona.nombre = 'Jaime';
console.log('Después del cambio', otraPersona);
console.log(persona);

// Clases y Herencia

class Animal {
  #vida = 100;
  constructor(nombre) {
    this.nombre = nombre;
  }
  hacerSonido() {
    console.log('respira...');
  }
}

class Perro extends Animal {
  constructor(nombre) {
    super(nombre);
  }
  hacerSonido() {
    console.log(`${this.nombre} hace Guau!`);
  }
}

// Instancia del nuevo perro
const max = new Perro('Max');
// Llama al método hacerSonido del perro
max.hacerSonido();
