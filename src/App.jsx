// para definir sistema de rutas
import { BrowserRouter, Route, Routes } from 'react-router'

import Menu from './components/shared/Menu'
import Footer from './components/shared/Footer'
import Inicio from './components/Pages/Inicio'
import Login from './components/Pages/Login'
import Administrador from './components/Pages/Administrador'
import FormularioCancion from './components/shared/FormularioCancion'
import Error404 from './components/Pages/Error404'
import CatalogoCanciones from './components/Pages/CatalogoCanciones'
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  //login del usuario
  const usuarioSessionStorage = JSON.parse(sessionStorage.getItem('usuarioKey')) || false
  const [usuarioLogueado, setUsuarioLogueado] = useState(usuarioSessionStorage)

  //canciones
  const cancionesLocalStorage = JSON.parse(localStorage.getItem('cancionesKey')) || []
  const [canciones, setCanciones] = useState(cancionesLocalStorage)

  
  useEffect(() => {
    // cuando cambia el login guardar el dato 
    sessionStorage.setItem('usuarioKey', JSON.stringify(usuarioLogueado))
  }, [usuarioLogueado])


  useEffect(() => {
    localStorage.setItem('cancionesKey', JSON.stringify(canciones))
  }, [canciones])

 //funciones del administrador: objeto que devuelve react-hook-form
  const crearCancion = (nuevaCancion) => {
    //crear ID y agregarlo al objeto
    nuevaCancion.id = crypto.randomUUID()
    // agrego el nuevo servicio al array que existe
    setCanciones([...canciones, nuevaCancion])
  }


  return (
    // administrador de rutas
    <BrowserRouter>
      <Menu usuarioLogueado={usuarioLogueado} setUsuarioLogueado={setUsuarioLogueado}></Menu>

      {/* listado de rutas */}
      <Routes>

        {/* Ruta principal */}
        <Route path='/' element={<Inicio></Inicio>} />
        <Route path='/canciones' element={<CatalogoCanciones></CatalogoCanciones>} />
        <Route path='/login' element={<Login setUsuarioLogueado={setUsuarioLogueado}></Login>} />

        <Route path='/administrador' element={<Administrador usuarioLogueado={usuarioLogueado} canciones={canciones}></Administrador>} />
        <Route path='/administrador/crear' element={<FormularioCancion titulo={'Cargar Canción'} canciones={canciones} crearCancion={crearCancion}></FormularioCancion>} />
        <Route path='/administrador/editar' element={<FormularioCancion></FormularioCancion>} />

        {/* error404 va siempre al final */}
        <Route path='*' element={<Error404></Error404>} />
      </Routes>

      <Footer></Footer>
    </BrowserRouter>
  )
}

export default App
