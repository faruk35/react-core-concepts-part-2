import Counter from './Counter.jsx';
import Batsman from './Batsman.jsx';
import './App.css'

function App() {
  function handleclick () {
    alert ('I am clicked')
  }
  const handleclick3 = () => alert('clicked 3')

  const handleAddNum5 = (num) => {
    let newNumber = num + 5
    alert(newNumber, 'that was')
  }

  return (
    <>
      <h3>Vite + React</h3>

      <Batsman></Batsman>

      <Counter></Counter>
      <button onClick={handleclick}>Click Me</button>
      <button onClick={handleclick3}>Click Me</button>
      <button onClick={() => alert('clicked 4')}>Click 4</button>
      <button onClick={() => handleAddNum5(5)}>Click Add 5</button>
    </>
  )
}

export default App
