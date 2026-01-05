import { Link } from "react-router";
import Table from 'react-bootstrap/Table';
import ItemTablaCanciones from '../canciones/ItemTablaCanciones'

const Administrador = ({ canciones }) => {
    return (
        <main className='container my-4'>
            <section className='d-flex justify-content-around align-items-center container shadow-yellow py-3 my-3'>
                <h1>Administrar Canciones</h1>
                <Link className='btn btn-outline-warning px-5' to={'/administrador/crear'}>Crear</Link>
            </section>
            <section className="shadow-light">
                <Table striped bordered hover responsive>
                    <thead className="text-center">
                        <tr>
                            <th className="text-warning">#</th>
                            <th className="text-warning text-center d-none d-md-table-cell">Portada</th>
                            <th className="text-warning">Título</th>
                            <th className="text-warning text-center d-none d-md-table-cell ">Album</th>
                            <th className="text-warning">Artista/Grupo</th>
                            <th className="text-warning text-center d-none d-md-table-cell">Categoría</th>
                            <th className="text-warning text-center d-none d-md-table-cell">Duración</th>
                            <th className="text-warning text-center d-none d-md-table-cell"><i className="bi bi-play-btn"></i></th>
                            <th className="text-warning">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            canciones.map((cancion, indice) => <ItemTablaCanciones key={cancion.id} cancion={cancion} fila={indice + 1} ></ItemTablaCanciones>)
                        }
                    </tbody>
                </Table>
            </section>
        </main>
    );
};

export default Administrador;