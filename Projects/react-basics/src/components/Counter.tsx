// export function Counter() {

//     const Counter = () => {

//     }

// }
import { useState } from "react";

export const Counter = () => {



    const [counter, setCounter] = useState(0);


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