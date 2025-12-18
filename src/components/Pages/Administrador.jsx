import { Link } from "react-router";
import Table from 'react-bootstrap/Table';

const Administrador = ({ canciones,borrarCancion }) => {
    return (
        <main className='container my-4'>
            <section className='d-flex justify-content-around align-items-center container shadow-yellow py-3 my-3'>
                <h1>Administrar Canciones</h1>
                <Link className='btn btn-outline-light px-5' to={'/administrador/crear'}>Crear</Link>
            </section>
            <section className="shadow-light">
                <Table striped bordered hover responsive>
                    <thead className="text-center">
                        <tr>
                            <th className="text-warning">#</th>
                            <th className="text-warning">Portada</th>
                            <th className="text-warning">Título</th>
                            <th className="text-warning">Artista/Grupo</th>
                            <th className="text-warning">Categoría</th>
                            <th className="text-warning">Duración</th>
                            <th className="text-warning"><i className="bi bi-play-btn"></i></th>
                            <th className="text-warning">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>1</td>
                            <td>Mark</td>
                            <td>Otto</td>
                            <td>@mdo</td>
                        </tr>
                    </tbody>
                </Table>
            </section>
        </main>
    );
};

export default Administrador;