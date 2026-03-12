import { useState } from "react"
import { CounterChildB } from './CounterChildB';

export const CounterChild = () => {
    const [contador, setContador] = useState(0);

    const incrementar = () => {
        setContador(contador + 1);
    };


    return (
        <>
            {contador}
            <CounterChildB incrementar={incrementar} />

        </>
    )
}



// Qué contador muestre el numero cuando sea 10