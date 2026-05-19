import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import 'bootstrap/dist/css/bootstrap.min.css'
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
        <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
          <div className="container">
            <Link className="navbar-brand fw-bold" to="/">Panel</Link>
            <div className="collapse navbar-collapse">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/uzytkownicy">uzytkownicy</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/notatki">Notatki</Link></li>
              </ul>
            </div>
          </div>
        </nav>
        <main className="container py-4">
          <Routes>
            <Route path="/" element={<h1>Home Page</h1>} /> 
            <Route path="/uzytkownicy" element={<Uzytkownicy uzytkownicy={uzytkownicy} />} />
            <Route path="/uzytkownik/:nazwa" element={<ProfilUzytkownika />} />
            <Route path="/notatki" element={<Notatki />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </Router>
    </>
  )
}

export default App
