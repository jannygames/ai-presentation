import './App.css'
import { Calculator } from './components/Calculator'

function App() {
  return (
    <div className="app-root">
      <header className="app-header">
        <h1>Simple Calculator</h1>
        <p>React + Vite demo app</p>
      </header>
      <main className="app-main">
        <Calculator />
      </main>
      <footer className="app-footer">
        <small>Supports +, -, *, / and decimals</small>
      </footer>
    </div>
  )
}

export default App
