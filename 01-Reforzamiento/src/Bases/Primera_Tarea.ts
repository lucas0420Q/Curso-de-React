
function useState(name: string) {
    return [
        name,
        (newName:string) => {
            console.log({ newName} );
        },
    ] as const;
};

const [name, setName] = useState('Goku');
console.log( {name} );
setName('Vegeta');

// Solucion de Fernando Herrera:

// const useState = (value:string) => {
//     return[
//         value,
//         (newValue:string) => {
//             console.log(newValue)
//         }
//     ] as const
// }

// const [value, setName] = useState('Goku');
// console.log(value);       // Goku
// setName('Vegeta');       // Imprime "Vegeta"