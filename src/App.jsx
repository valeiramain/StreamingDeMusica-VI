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
import ProtectorRutas from './components/routes/ProtectorRutas'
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

  //funciones del administrador:
  // CREATE objeto que devuelve react-hook-form
  const crearCancion = (nuevaCancion) => {
    //crear ID y agregarlo al objeto
    nuevaCancion.id = crypto.randomUUID()
    // agrego la nueva cancion al array que existe
    setCanciones([...canciones, nuevaCancion])
  }


  // UPDATE: objeto con los datos de la cancion a editar
  const editarCancion = (idCancion, cancionEditar) => {

    // buscar en el array el objeto con el idCancion para actualizar valores
    const cancionesEditadas = canciones.map((itemCancion) => {
      //buscar el objeto a editar
      if (itemCancion.id === idCancion) {
        return {
          ...itemCancion,
          ...cancionEditar
        }
      }
      return itemCancion
    })
    //guardar el array con los datos modificados
    setCanciones(cancionesEditadas)
  }


  // BUSCAR cancion
  const buscarCancion = (idCancion) => {
    const cancionEncontrada = canciones.find((item) => item.id === idCancion)
    return cancionEncontrada
  }

  
  //BORRAR cancion
  const borrarCancion = (idCancion)=>{
    const cancionesFiltradas = canciones.filter((itemCancion)=>itemCancion.id!==idCancion)
    setServicios(cancionesFiltradas)
  }




  return (
    // administrador de rutas
    <BrowserRouter>
      <Menu usuarioLogueado={usuarioLogueado} setUsuarioLogueado={setUsuarioLogueado}></Menu>

      {/* listado de rutas */}
      <Routes>

        {/* Ruta principal */}
        <Route path='/' element={<Inicio></Inicio>} />
        <Route path='/canciones' element={<CatalogoCanciones canciones={canciones}></CatalogoCanciones>} />
        <Route path='/login' element={<Login setUsuarioLogueado={setUsuarioLogueado}></Login>} />
        {/* <Route path='/detalle/:id' element={<DetalleCancion></DetalleCancion>} /> */}

        {/* protector de rutas */}
        <Route path='/administrador' element={<ProtectorRutas usuarioLogueado={usuarioLogueado}></ProtectorRutas>}>
          <Route index element={<Administrador canciones={canciones} ></Administrador>} />
          <Route path='crear' element={<FormularioCancion titulo={'Cargar Canción'} canciones={canciones} crearCancion={crearCancion}></FormularioCancion>} />
          <Route path='editar/:id' element={<FormularioCancion titulo={'Editar Canción'} canciones={canciones} buscarCancion={buscarCancion} editarCancion={editarCancion}></FormularioCancion>} />
        </Route>

        {/* error404 va siempre al final */}
        <Route path='*' element={<Error404></Error404>} />
      </Routes>

      <Footer></Footer>
    </BrowserRouter>
  )
}

export default App
