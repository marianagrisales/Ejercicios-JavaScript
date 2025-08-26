// Taller.js - Ejercicios JavaScript
// Cada ejercicio está envuelto para que, incluso si falla uno,
// El resto siga imprimiendo sus console.log en la terminal.


console.group("1. Tipos de Variables (var, let, const)");

// 1.1 Declara y reasigna con var
console.group("1.1 var");
try {
  var nombre = "Mariana";
  console.log("Antes:", nombre);
  // Reasignación
  nombre = "Emilia";
  console.log("Después:", nombre);
} catch (err) {
  console.warn("1.1 error:", err.message);
}
console.groupEnd();

// 1.2 const explicación de error
console.group("1.2 const");
try {
    const constanteNombre = "Mariana";
    constanteNombre = "Emilia";
    console.log("Despues:", constanteNombre);
}    catch (err) {
  console.warn("1.2 error:", err.message);
}
console.groupEnd();

// 1.3 let dentro de un bloque
console.group("1.3 let en bloque");
try {
  if (false) {
    let edad = 28; // Esta variable solo existe dentro de este bloque
  }
  console.log("Edad fuera del bloque:", edad); // Imprimira error en la terminal, debido a que no esta definida dentro del bloque
} catch (err) {
  console.warn("1.3 error:", err.message);
}
console.groupEnd();

console.groupEnd();


console.group("2. Tipos de Datos (Primitivos y Complejos)");

// 2.1 Datos Primitivos
console.group("2.1 Datos Primitivos");
try {
  const miString    = "Hola, soy Mariana";
  const miNumber    = 2807;
  const miBoolean   = false;
  const miNull      = null;
  let   miUndefined; // Declarada pero no definida

  console.log("string:", typeof miString);
  console.log("number:", typeof miNumber);
  console.log("boolean:", typeof miBoolean);
  console.log("null:", typeof miNull);      
  console.log("undefined:", typeof miUndefined);
} catch (err) {
  console.warn("2.1 error:", err.message);
}
console.groupEnd();

//2.2 Datos Complejos
console.group("2.2 Datos Complejos");
try {
  const persona = { nombre: "Mariana", edad: 19 };
  const hobbies = ["Patinar", "Diseñar", "Ejercicio"];

  console.log("persona es:", typeof persona); 
  console.log("hobbies es:", typeof hobbies); 
  console.log("¿hobbies es Array?", Array.isArray(hobbies)); 
} catch (err) {
  console.warn("2.2 error:", err.message);
}
console.groupEnd();

console.groupEnd();

console.group("3. Conversion de Tipos")

//3.1 Conversion de Tipos (Implicita y Explícita)
console.group("3.1 Implícita");
try {
  const numero1 = 10;
  const numero2 = "5";

  console.log("10 + '5' =", numero1 + numero2); 
  console.log("10 * '5' =", numero1 * numero2); 
} catch (err) {
  console.warn("3.1 error:", err.message);
}
console.groupEnd();

// 3.2 Explícita
console.group("3.2 Explícita");
try {
  console.log("String(25):", String(25));
  console.log("Number('100'):", Number("100"));
  console.log("Boolean(''):", Boolean("")); 
  console.log("Boolean('hola'):", Boolean("hola")); 
} catch (err) {
  console.warn("3.2 error:", err.message);
}
console.groupEnd();

console.groupEnd();

console.group("4. Operadores, Condicionales, Ciclos y Excepciones)");

// 4.1 === vs ==
console.group("4.1 === vs ==");
try {
  console.log("10 === '10' →", 10 === "10");
  console.log("10 ==  '10' →", 10 ==  "10"); 
} catch (err) {
  console.warn("4.1 error:", err.message);
}
console.groupEnd();

// 4.2 Par o impar
console.group("4.2 Par o impar");
try {
  const numero = 11;
  if (numero % 2 === 0) console.log(numero, "es par");
  else                console.log(numero, "es impar");
} catch (err) {
  console.warn("4.2 error:", err.message);
}
console.groupEnd();

// 4.3 Ciclo for del 1 al 5
console.group("4.3 for 1 a 5");
try {
  for (let i = 1; i <= 5; i++) {
    console.log(i);
  }
} catch (err) {
  console.warn("4.3 error:", err.message);
}
console.groupEnd();

// 4.4 try…catch con throw
console.group("4.4 try…catch");
try {
  throw new Error("Este es un error.");
} catch (err) {
  console.log("Hubo un problema 😠.", err.message);
}
console.groupEnd();

console.groupEnd();

console.group("5. Funciones y Arrow Functions)");

// 5.1 Función tradicional
console.group("5.1 Función tradicional");
try {
  function multiplicar(a, b) {
    return a * b;
  }
  console.log("7 * 9 =", multiplicar(7, 9)); 
} catch (err) {
  console.warn("5.1 error:", err.message);
}
console.groupEnd();

// 5.2 Arrow function
console.group("5.2 Arrow function");
try {
  const multiplicarArrow = (a, b) => a * b;
  console.log("7 * 9 =", multiplicarArrow(7, 9)); 
} catch (err) {
  console.warn("5.2 error:", err.message);
}
console.groupEnd();

// 5.3 Arrow sin parámetros
console.group("5.3 Arrow sin parámetros");
try {
  const saludar = () => "¡Hola a todos!";
  console.log(saludar());
} catch (err) {
  console.warn("5.3 error:", err.message);
}
console.groupEnd();

console.groupEnd();


console.group("6. Scope y Contextos");

// 6.1 Scope global y local
console.group("6.1 Scope");
try {
  const variableGlobal = "Soy global";
  function testScope() {
    const variableLocal = "Soy local";
    console.log(variableGlobal); 
    console.log(variableLocal);
  }

  testScope();
  console.log("Fuera de testScope →", variableGlobal); 
  console.log("Fuera de testScope →", variableLocal); 
} catch (err) {
  console.warn("6.1 error:", err.message);
}
console.groupEnd();

// 6.2 Contexto de this
console.group("6.2 this en objeto");
try {
  const coche = {
    marca: "Mercedes",
    mostrarMarca() {
      console.log("Marca del coche:", this.marca); 
    }
  };
  coche.mostrarMarca(); 
} catch (err) {
  console.warn("6.2 error:", err.message);
}
console.groupEnd();

console.groupEnd();


console.group("7. Arrays");

// 7.1 Mutables
console.group("7.1 Mutables");
try {
  const frutas = ["Manzana", "Banana"];
  console.log("Inicial:", frutas);
  frutas.push("Naranja"); 
  console.log("Después push:", frutas); 
  frutas.pop(); 
  console.log("Después pop:", frutas); 
} catch (err) {
  console.warn("7.1 error:", err.message);
}
console.groupEnd();

// 7.2 Inmutables
console.group("7.2 Inmutables");
try {
  const numeros = [1, 2, 3];
  const dobles = numeros.map(n => n * 2); 
  const mayoresQueUno = numeros.filter(n => n > 1); 

  console.log("Original:", numeros); 
  console.log("Doblados:", dobles); 
  console.log("Mayores que 1:", mayoresQueUno);
} catch (err) {
  console.warn("7.2 error:", err.message);
}
console.groupEnd();

// 7.3 Iteración y búsqueda
console.group("7.3 Iteración y búsqueda");
try {
  const frutas = ["Manzana", "Banana", "Naranja"];
  frutas.forEach(f => console.log(f)); 

  console.log("find('Banana'):", frutas.find(f => f === "Banana")); 
  console.log("findIndex('Manzana'):", frutas.findIndex(f => f === "Manzana")); 
} catch (err) {
  console.warn("7.3 error:", err.message);
}
console.groupEnd();

console.groupEnd();



console.group("8. Objetos y Clases");

// 8.1 Métodos en objetos
console.group("8.1 Métodos en Objetos");
try {
  const libro = {
    titulo: "Neverland Peter Pan",
    autor: "Mariana",
    mostrarInfo() {
      console.log(`${this.titulo} por ${this.autor}`);
    }
  };
  libro.mostrarInfo();
} catch (err) {
  console.warn("8.1 error:", err.message);
}
console.groupEnd();

class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }

    saludar() {
        return `Hola, soy ${this.nombre}`;
    }
}
const perro = new Animal("Menta");
console.log(perro.saludar()); 

// 8.3 (Herencia):
class Perro extends Animal {
    constructor(nombre, raza) {
        super(nombre);
        this.raza = raza;
    }

    describir() {
        return `${this.saludar()} y soy un ${this.raza}`;
    }
}
const miPerro = new Perro("Menta", "Chihuahua");
console.log(miPerro.describir()); 




