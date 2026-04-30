import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar/Navbar'
import Home from './pages/Home/Home'
import Sobre from './pages/Sobre/Sobre'
import Servicos from './pages/Servicos/Servicos'
import Contato from './pages/Contato/Contato'
import Extras from './pages/Extras/Extra'
import NotFound from './pages/NotFound/NotFound'
function App() {


  return (
    <>
      <BrowserRouter>
        <NavBar />
        <main style={{ minHeight: '80vh', padding: '20px' }}>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/sobre' element={<Sobre />} />
            <Route path='/servicos' element={<Servicos />} />
            <Route path='/contato' element={<Contato />} />
            <Route path='/extras' element={<Extras />} />
            <Route path='/notfound' element={<NotFound />} />
          </Routes>
        </main>
      </BrowserRouter>
    
    </>
  )
}

export default App
