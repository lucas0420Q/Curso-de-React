import { useState } from "react";


// import './ItemCounter.css'
import styles from './ItemCounter.module.css'

interface Props {
    name: string;
    quantity?: number;
}

export const ItemCounter = ({ name, quantity = 1 }: Props) => {

    const [count, setCount] = useState(quantity)

    // const handlerClick = () => {
    //     console.log(`click en ${name}`)
    // }

    const hendleAdd = () => {
        setCount(count + 1)
    }

    const handleSubtract = () => {
        if (count === 1) return;

        setCount(count - 1)
    }

    return (
        <section
            className={styles.itemRow}
        // style={{
        //     display: 'flex',
        //     gap: 10,
        //     alignItems: 'center',
        //     marginTop: 20,
        // }}
        >
            <span
                className={styles['item-text']}
                style={{
                    color: count === 1 ? 'red' : 'black',
                }}>
                {name}</span>
            <button
                onClick={hendleAdd}
            // onMouseEnter={() => {
            //     console.log(`Mouse enter ${name}`)
            // }}
            >+1</button>
            <span>{count}</span>
            <button onClick={handleSubtract}>-1</button>
        </section>
    )
}


