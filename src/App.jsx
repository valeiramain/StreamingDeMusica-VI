// para definir sistema de rutas
import { BrowserRouter, Route, Routes } from 'react-router'

import Menu from './components/shared/Menu'
import Footer from './components/shared/Footer'
import Inicio from './components/Pages/Inicio'
import Login from './components/Pages/Login'
import Administrador from './components/Pages/Administrador'
import FormularioCancion from './components/Pages/FormularioCancion'
import Error404 from './components/Pages/Error404'

import './App.css'
import CatalogoCanciones from './components/Pages/CatalogoCanciones'

function App() {
  return (
    // administrador de rutas
    <BrowserRouter>
      <Menu></Menu>

      {/* listado de rutas */}
      <Routes>

        {/* Ruta principal */}
        <Route path='/' element={<Inicio></Inicio>} />
        <Route path='/canciones' element={<CatalogoCanciones></CatalogoCanciones>} />
        <Route path='/login' element={<Login></Login>} />

        <Route path='/administrador' element={<Administrador></Administrador>} />
        <Route path='/administrador/crear' element={<FormularioCancion></FormularioCancion>} />
        <Route path='/administrador/editar' element={<FormularioCancion></FormularioCancion>} />

        {/* error404 va siempre al final */}
        <Route path='*' element={<Error404></Error404>} />
      </Routes>

      <Footer></Footer>
    </BrowserRouter>
  )
}

export default App
