import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
// usar NavLink de React-router, NO de bootstrap
import { Navigate, NavLink, useNavigate } from "react-router";



const Menu = ({ usuarioLogueado, setUsuarioLogueado }) => {
    const navegacion = useNavigate()
    const logout = () => {
        setUsuarioLogueado(false)
        navegacion('/')
    }
    return (

        <Navbar expand="lg" className="bg-body-tertiary">
            <Container>
                <Navbar.Brand>
                    <div className="logo">
                        <i className="bi bi-soundwave"></i>
                        <span>Beat<span className="accent">Box</span></span>
                    </div>
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="navbarScroll" />
                <Navbar.Collapse id="navbarScroll">
                    <Nav className="ms-auto">
                        <NavLink className='nav-link' to={'/'}>Inicio</NavLink>
                        {
                            usuarioLogueado ? <>
                                <NavLink className='nav-link' to={'/administrador'}>Administrador</NavLink>
                                <Button className='nav-link' onClick={logout}>Logout</Button>
                            </> :
                                <NavLink className='nav-link' to={'/login'}>Login</NavLink>
                        }
                    </Nav>
                    <Form className="d-flex ms-4">
                        <Form.Control
                            type="search"
                            placeholder="Artista, Album, Canción, ..."
                            className="me-2"
                            aria-label="Search"
                        />
                        <Button variant="btn-outline-warning" className='btn btn-outline-warning' type="submit"><i className="bi bi-search text-warning"></i></Button>

                    </Form>
                </Navbar.Collapse>
            </Container>
        </Navbar>

    );
};

export default Menu;