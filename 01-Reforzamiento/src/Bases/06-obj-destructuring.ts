const person = {
    name: 'Tony',
    age: 45,
    key: 'Ironman'
};

const { name: IronmanName, age, key } = person;

// const name = person.name;
// const age = person.age;
// const key = person.key;

console.log({IronmanName, age, key});

interface Hero {
    name: string;
    age: number;
    key: string;
    rank?: string;
}

const userContext = ({ name, age, key, rank }: Hero) => {
    return {
        KeyName: key,
        user: {
            name,
            age,
        },
        rank: rank,
    }
}

const { KeyName, rank, user } = userContext(person);
const { name } = user;
console.log( rank, name, KeyName );

