/*
CHALLENGE 1

Las regular functions (funciones normales) son la forma tradicional de crear funciones en JavaScript y se escriben 
usando la palabra function. Estas funciones tienen su propio contexto this, lo que significa que el valor de this 
depende de cómo se llama la función. Además, pueden usarse antes de ser declaradas en el código gracias al hoisting. 
Son la forma más clásica y completa de trabajar con funciones en JavaScript.

Por otro lado, las arrow functions (funciones flecha) son una forma más moderna y corta de escribir funciones. Se 
escriben usando el símbolo =>, lo que hace que el código sea más simple y fácil de leer. A diferencia de las funciones 
normales, las arrow functions no tienen su propio this, sino que toman el del lugar donde fueron creadas. Por eso se 
usan mucho en frameworks como React o en funciones pequeñas.

*/

// Función regular
function esParOImpar(numero) {
  if (numero % 2 === 0) {
    console.log("El número " + numero + " es PAR");
  } else {
    console.log("El número " + numero + " es IMPAR");
  }
}
esParOImpar(4);
esParOImpar(7);

// Función de flecha

const esParOImparFlecha = (numero) => {
  if (numero % 2 === 0) {
    console.log("El número " + numero + " es PAR");
  } else {
    console.log("El número " + numero + " es IMPAR");
  }
};


esParOImparFlecha(10);
esParOImparFlecha(3);