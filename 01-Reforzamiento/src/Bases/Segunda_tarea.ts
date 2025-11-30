import { heroes, type Hero, type Owner } from "./data/heroes.data"

export const getHeroesByOwner = (owner: Owner): Hero[] => {

     const hero = heroes.filter( (hero) => {
        return hero.owner === owner;
     });
     
     return hero;
}

// export const getHeroesByOwner = (owner: Owner): Hero[] => 
//    heroes.filter( (hero) => hero.owner === owner);