import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'

import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import LandingPage from './pages/LandingPage.jsx'
import AddLostPetPage from './pages/AddLostPetPage.jsx'
import AddFoundPetPage from './pages/AddFoundPetPage.jsx'

function App() {
  return (
    <Router>
      <Header />
      <main className="App">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/add-lost-pet" element={<AddLostPetPage />} />
          <Route path="/add-found-pet" element={<AddFoundPetPage />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  )
}

export default App
