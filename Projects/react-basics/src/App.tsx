import { ComponentProps } from './components/ComponentProps'
import './components/Counter'
import { Counter } from './components/Counter'
import { CounterControls } from './components/CounterControls'
import { CounterLog } from './components/CounterLog'
import { CountToTen } from './components/CountToTen'

function App() {

  return (
    <>
      <h1>Progra IV Session 3</h1>
      <CounterControls />
    </>
  )
}

export default App

// Tarea: Mostrar el resultado en el componente A pero dando click desde el componente B
