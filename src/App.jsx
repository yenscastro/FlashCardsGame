import './App.css'
import FlashCards from './components/FlashCards'

function App() {
  return (
    <div className="App">
      <header className='header'> 
        <h1>Flash Card Games</h1> 
        <p>Learn something new!</p>
      </header> 
      <FlashCards/>
    </div>
  )
}

export default App