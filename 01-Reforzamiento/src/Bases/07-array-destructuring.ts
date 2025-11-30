const charactersNames = ['Goku', 'Vegeta', 'Trunks'];

const [ , , Trunks] = charactersNames;
console.log({ Trunks });

const returnArrayFn = () => {
    return ['ABC', 123] as const;
}

const [ letters, numbers ] = returnArrayFn();
console.log({ letters, numbers });