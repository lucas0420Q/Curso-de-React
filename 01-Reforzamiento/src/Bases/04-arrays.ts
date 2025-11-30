
const myArray: number[] = [1, 2, 3, 4, 5];
// const myArray: (number|string)[] = new Array(1,2,3,4,5); No recomendado es mejor tener solo un tipo de dato en el array.

const myArray2 = [...myArray]; // Esto es lo mas visto en los codigo.
// const myArray2 = structuredClone(myArray); lo recomendado es hacer esto pero no es tan usado aun.

myArray2.push(6);

// myArray.push(6);
// myArray.push(7);

console.log({myArray, myArray2});

// for (const num of myArray) {
//   console.log(num +10);
// }