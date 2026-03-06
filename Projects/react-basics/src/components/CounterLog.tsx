import { useState, useEffect } from "react"
export const CounterLog = () => {

    const [counter, setCounter] = useState(0);

    // Listen the load of this componene
    // Si dejamos el arreglo vacío solo se ejecuta una vez
    useEffect(() => {
        console.log('Probando el useEffect', 'Actualizando contador...')
    }, [counter]);  // ListeningUpdate: Se ejecuta el console log cada vez que se ejecuta el contador



    const increment = () => {
        setCounter(counter + 1);
    }

    const decrement = () => {
        setCounter(counter - 1);
    }

    const reset = () => {
        setCounter(0);
    }


    return (
        <div>
            {/* Tu código del contador aquí */}
            <p> El valor del contador es: </p>
            <h1>{counter}</h1>

            <button onClick={increment}>Incrementar</button>
            <button onClick={decrement}>Decrementar</button>
            <button onClick={reset}>Reset</button>

        </div>
    );
}