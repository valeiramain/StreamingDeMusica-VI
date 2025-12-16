
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import imgLogin from '../../assets/login/pexels-vojtech-okenka-127162-392018.jpg'

const Login = () => {
    return (
        <main className='container my-4'>

            <Row className="align-items-center">
                {/* Columna imagen */}
                <Col md={6} className="text-center">
                    <img
                        src={imgLogin}
                        alt="imagen de Login"
                        className="imgLogin w-100 d-none d-md-block"
                    />
                </Col>

                {/* Columna formulario */}
                <Col md={6}>
                    <Form className='container shadow-yellow py-3 my-3'>
                        <h2 className='text-center text-warning mb-3'>Login</h2>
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

                        <div className='text-center'>
                        <Button variant="warning" type="submit">
                            Enviar
                        </Button>
                        </div>
                    </Form>
                </Col>
            </Row>
        </main>
    );
};

export default Login;