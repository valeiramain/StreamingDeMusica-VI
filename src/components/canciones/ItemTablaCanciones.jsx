
import { Button } from "react-bootstrap";
import { Link } from "react-router";
import Swal from "sweetalert2";

const ItemTablaCanciones = ({ cancion, fila }) => {

    const eliminarCancion = () => {
        console.log('eliminar cancion')
    }

    return (
        <tr>
            <td className="text-center">{fila}</td>
            <td className="text-center d-none d-md-table-cell">
                <img
                    src={cancion.urlImgCancion}
                    alt="Imagen canción"
                    className="imgTablaCanciones"
                />
            </td>
            <td className="text-center">{cancion.nombreCancion}</td>
            <td className="text-center d-none d-md-table-cell">{cancion.nombreAlbum}</td>
            <td className="text-center">{cancion.artistaGrupo}</td>
            <td className="text-center d-none d-md-table-cell">{cancion.categoriaCancion}</td>
            <td className="text-center d-none d-md-table-cell">{cancion.duracionCancion}</td>
            <td className="text-center d-none d-md-table-cell">{cancion.urlCancion}</td>
            <td className="d-flex justify-content-center align-items-center">
                <Link className='btn btn-warning btn-sm me-2' to={`/administrador/editar/${cancion.id}`}><i className="bi bi-pencil-fill"></i></Link>
                <Button variant='danger' size="sm" onClick={eliminarCancion}><i className="bi bi-trash3-fill"></i></Button>
            </td>
        </tr>
    );
};

export default ItemTablaCanciones;