// 1. Importamos el componente (fíjate en las llaves porque es un named export)
import { CounterChild } from './components/CounterChild';
import UseRefTest from './useRef/UseRefTest';
;


function App() {
  return (
    <div className="container mt-5">
      <h1>Mi Aplicación de Contador</h1>
      <hr />

      {/* 2. Renderizamos el componente aquí */}
      <CounterChild />
      <UseRefTest />


    </div>
  )
}

export default App;

// Clase 4: Jueves 10 de Marzo, 2026.
/**
 * Terminando el contador
 * renderizado condicional
 * useRef
 * onChange = evento del input
 * 
 * Lab 1: Definir un array con palabras claves
 *        Llenar un arreglo vacío cuando en el input se escriban algunas de esas palabras
 *        Creo que la clave es settear en el text, osea tengo que usar setText
 */