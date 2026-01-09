// le hook useState
// projet counter
import { useState } from "react"

// initialiser
let counter = 0


function App() {
  //premier paramètre est la variable,
  //le second est le setter à ne pas changer pour changer la valeur
  const [counter , set ] = useState(0)

  const increment = () => {
    set(counter + 1)
  }
  const decrement = () => {
    set(counter - 1)
  }
  const reset = () => {
    set(0)
  }

  return <>
    <p>Compteur: {counter}</p>
    <button onClick={increment}>Increase</button>
    <button onClick={decrement}>Decrease</button>
    <button onClick={reset}>Reset</button>


  </>
}
export default App