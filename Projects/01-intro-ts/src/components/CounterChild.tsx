import { useState } from "react";
// CORRECCIÓN: Al estar en la misma carpeta, solo usamos './'
import { CounterChildB } from './CounterChildB';

export const CounterChild = () => {
    const [contador, setContador] = useState(0);

    const incrementar = () => {
        setContador(prev => prev + 1);
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Componente Padre</h2>

            {/* Lógica: Muestra el número solo cuando sea exactamente 10 */}
            {contador === 10 ? (
                <h1 style={{ color: 'green' }}>¡Llegaste al {contador}!</h1>
            ) : (
                <p>Sigue incrementando... (actual: {contador})</p>
            )}

            <hr />

            {/* Pasamos el estado y la función al hijo */}
            <CounterChildB
                contador={contador}
                incrementar={incrementar}
            />
        </div>
    );
};