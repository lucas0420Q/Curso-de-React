import type { CSSProperties } from "react";

const firtsname = 'Lucas';
const lastName = 'Zaracho';

const favoriteGames = ['GTA', 'FIFA', 'MARIO BROS', 'ZELDA'];
const isActive = false;

const adreess = {
    zipCode: 'ABC-123',
    country: 'Paraguay',
}

const myStyle: CSSProperties = {
    backgroundColor: isActive ? 'steelblue' : 'tomato',
    borderRadius: '8px',
    padding: '1rem',
}

export const MyAwesomeApp = () => {


    return (
        <>
            <h1> {firtsname} </h1>
            <h3> {lastName} </h3>

            <p> {favoriteGames.join(', ')} </p>
            <p>{2 + 2}</p>

            <h1>{isActive ? 'Activo' : 'No activo'}</h1>

            <p style={myStyle}>
                {JSON.stringify(adreess)}</p>
        </>
    );
}





// export function MyAwesomeApp() {
//     return (
//         <>
//             <h1>Lucas</h1>
//             <h3>Zaracho</h3>
//         </>
//     );
// }