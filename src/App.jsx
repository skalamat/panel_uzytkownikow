import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router,Routes,Route, Link } from 'react-router-dom'
import Uzytkownicy from './pages/Uzytkownicy'
import ProfilUzytkownika from './pages/ProfilUzytkownika'
import Notatki from './pages/Notatki'
import NotFound from './pages/NotFound'

function App() {

const uzytkownicy = ["Jan", "Adam", "Ewa", "Katarzyna", "Marek"]

  return (
    <>
      <Router>
        <nav>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/uzytkownicy">uzytkownicy</Link></li> 
          <li><Link to="/notatki">Notatki</Link></li>
        </nav>
              <Routes>
                <Route path="/" element={<h1>Home Page</h1>} /> 
                <Route path="/uzytkownicy" element={<Uzytkownicy uzytkownicy={uzytkownicy} />} />
                <Route path="/uzytkownik/:nazwa" element={<ProfilUzytkownika />} />
                <Route path="/notatki" element={<Notatki />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
      </Router>

    </>
  )
}

export default App
