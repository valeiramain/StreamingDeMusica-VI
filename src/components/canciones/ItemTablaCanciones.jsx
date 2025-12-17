
import { Button } from "react-bootstrap";
import { Link } from "react-router";
import Swal from "sweetalert2";

const ItemTablaCanciones = ({ cancion, fila, borrarCancion }) => {
    return (
        <tr>
            <td className="text-center">{fila}</td>
            <td>{servicio.servicio}</td>
            <td className="text-center">{formatoPrecio(servicio.precio)}</td>
            <td className="text-center">
                <Link className='btn btn-warning btn-sm me-md-2' to={`/administrador/editar/${servicio.id}`}><i className="bi bi-pencil-fill"></i></Link>
                <Button variant='danger' size="sm" onClick={eliminarServicio}><i className="bi bi-trash3-fill"></i></Button>
            </td>
        </tr>
    );
};

export default ItemTablaCanciones;