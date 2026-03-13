import { useRef, useState } from "react";

const UseRefTest = () => {
    const myInput = useRef<HTMLInputElement>(null);
    const [text, setText] = useState('');
    const [keys, setKeys] = useState<string[]>([]);

    const palabrasClave: string[] = ['UNA', 'Campus', 'Nicoya', '504100479'];

    const handleChange = () => {
        // 1. Capturamos lo que se escribe directamente desde tu useRef
        const valor = myInput.current!.value;

        console.log("Escribiendo:", valor);

        // 2. Actualizamos el estado para que se vea en el <p>
        setText(valor);

        // 3. Validamos si la palabra es una de las "clave"
        if (palabrasClave.includes(valor)) {
            setKeys([...keys, valor]);     // Guardamos el acierto
            setText("");                   // Limpiamos el estado text
            myInput.current!.value = "";   // Limpiamos el input físico en la pantalla
        }
    };

    return (
        <>
            <div style={{ padding: '20px' }}>
                <input type="text" onChange={handleChange} ref={myInput} placeholder="Escribe aquí..." />
                <p>Texto actual: {text}</p>

                <hr />
                <h4>Palabras capturadas:</h4>
                {/* Agrego esta lista para que puedas ver visualmente que tu código sí está guardando las palabras */}
                <ul>
                    {keys.map((llave, index) => (
                        <li key={index}>{llave}</li>
                    ))}
                </ul>
            </div>
        </>
    )
}

export default UseRefTest;