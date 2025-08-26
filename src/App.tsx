/**
* Главный компонент приложения
* Отображает портфолио с фильтрами
*
* @component
* @returns {JSX.Element} JSX разметка приложения
*/
import './App.css'
import Portfolio from './components/portfolio/Portfolio'

function App() {
  return (
    <>
      <div className="container">
        <Portfolio />
      </div>
    </>
  )
}

export default App
