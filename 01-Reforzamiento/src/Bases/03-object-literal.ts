interface person {
    firstName: string;
    lastName: string;
    age: number;

    address: address;
}

interface address {
    postalCode: string;
    city: string;
}

const iroman: person = {
    firstName: 'Lucas',
    lastName: 'Zaracho',
    age: 30,
    address: {
    postalCode: 'ABC-123',
    city: 'New York',
    },
};

console.log({iroman});

// const spiderman = structuredClone(iroman); //{...iroman};

// spiderman.firstName = 'Juan';
// spiderman.lastName = 'Perez';
// spiderman.age = 40;
// spiderman.adrress.city = 'Los Angeles';