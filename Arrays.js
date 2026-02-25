//Tarea 1 - Arreglos

const numbers = [1,2,3,4,5];

// map
console.log("map:", numbers.map(n => n * 2));

// filter
console.log("filter:", numbers.filter(n => n > 2));

// reduce
console.log("reduce:", numbers.reduce((acc, n) => acc + n, 0));

// push
numbers.push(6);
console.log("push:", numbers);

// pop
numbers.pop();
console.log("pop:", numbers);

// find
console.log("find:", numbers.find(n => n > 3));

// includes
console.log("includes:", numbers.includes(3));

// forEach → recorrer array
numbers.forEach(n => console.log("forEach:", n));

// some → verificar si alguno cumple condición
console.log("some:", numbers.some(n => n > 4));

// every → verificar si todos cumplen condición
console.log("every:", numbers.every(n => n > 0));

// slice → copiar parte del array
console.log("slice:", numbers.slice(1,3));

// concat → unir arrays
const moreNumbers = [6,7];
console.log("concat:", numbers.concat(moreNumbers));

// indexOf → posición de un elemento
console.log("indexOf:", numbers.indexOf(3));

// join → convertir a string
console.log("join:", numbers.join("-"));

// reverse → invertir array
console.log("reverse:", [...numbers].reverse());

// sort → ordenar números
console.log("sort:", [...numbers].sort((a,b)=>b-a));