// Definimos la "forma" de las props que recibe este componente
interface Props {
    contador: number;        // El número actual
    incrementar: () => void; // Una función que no devuelve nada
}

export const CounterChildB = ({ contador, incrementar }: Props) => {
    return (
        <div style={{ border: '1px solid grey', padding: '10px', marginTop: '10px' }}>
            <h3>Componente Hijo (B)</h3>
            <p>Valor recibido del padre: {contador}</p>
            <button className="btn btn-primary" onClick={incrementar}>
                +1 desde el Hijo
            </button>
        </div>
    );
};