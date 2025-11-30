
function greet(name: string): string {
    return `Hola ${name}`
}

// const greet2 = (name: string): string => {
//     return `Hola ${name}`
// } Forma larga de hacer una función flecha

const greet2 = (name: string): string => `Hola ${name}` 
// Forma corta de hacer una función flecha

const message = greet("Lucas");
const message2 = greet2("Fernando");

console.log(message);
console.log(message2);

interface User {
    uid: string;
    username: string;
}

function getUser(): User{
    return {
        uid: 'ABC123',
        username: 'El_Papi1502'
    }
}

const user = getUser();

// const getUser2 = () => {
//     return {
//         uid: 'ABC123',
//         username: 'El_Papi1502'
//     }
// } Forma larga de hacer una función flecha

const getUser2 = () => ({
    uid: 'ABC123',
    username: 'El_Papi1502'
}) // Forma corta de hacer una función flecha

const user2 = getUser2();
console.log(user, user2);

const myNumber:number[] = [1, 2, 3, 4, 5];

// myNumber.forEach(function (number) {
//     console.log({ number });
// });

// myNumber.forEach( (number) => {
//     console.log({ number })
// });

myNumber.forEach(console.log);

