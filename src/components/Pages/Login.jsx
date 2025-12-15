
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

const Login = () => {
    return (
        <main className='container my-4'>
            
            <Row className="align-items-center">
                {/* Columna imagen */}
                <Col md={6} className="text-center">
                    <img
                        src="/login.png"
                        alt="Login"
                        className="img-fluid"
                    />
                </Col>

                {/* Columna formulario */}
                <Col md={6}>
                <h2 className='text-center text-warning mb-3'>Login</h2>
                    <Form>
                        <Form.Group className="mb-3" controlId="formBasicEmail">
                            <Form.Label>Email:</Form.Label>
                            <Form.Control type="email" placeholder="Enter email" />
                            <Form.Text className="text-danger">
                                error validacion
                            </Form.Text>
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="formBasicPassword">
                            <Form.Label>Contraseña:</Form.Label>
                            <Form.Control type="password" placeholder="Conraseña" />
                            <Form.Text className="text-danger">
                                error validacion
                            </Form.Text>
                        </Form.Group>

                        <Button variant="warning" type="submit">
                            Enviar
                        </Button>
                    </Form>
                </Col>
            </Row>
        </main>
    );
};

export default Login;