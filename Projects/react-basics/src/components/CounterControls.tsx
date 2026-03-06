import { useEffect, useState } from "react"

export const CounterControls = () => {

    const incrementToTen = () => {
        const [count, setCount] = useState(0);
        useEffect(() => {
            if (count == 10) {
                console.log('termine');
                setCount(0);
            }
        }, [count])

    }


    return (
        <>
            <h1>Contador</h1>
            <button onClick={incrementToTen}>Incrementar hasta 10</button>
        </>
    )
}