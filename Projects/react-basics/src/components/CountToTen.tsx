import { useEffect, useState } from "react";
export const CountToTen = () => {
    // Un contador que solo incremente
    // Cuando llegue a 10 que imprima console.log('termine')
    // Resetea a 0
    const [count, setCount] = useState(0);


    const incrementToTen = () => {
        useEffect(() => {
            if (count == 10) {
                console.log('termine');
                setCount(0);
            }
        }, [count])

    }


    return (
        <>
            <h1>Contador hasta 10</h1>
            <button onClick={incrementToTen}>Incrementar hasta 10</button>
        </>
    )
}