
import Button from 'react-bootstrap/Button';
import { Form, InputGroup } from 'react-bootstrap';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import imgLogin from '../../assets/login/pexels-vojtech-okenka-127162-392018.jpg'
import { useForm } from "react-hook-form";
import { Navigate, useNavigate } from 'react-router';
import Swal from 'sweetalert2'
import { useState } from 'react';

const Login = ({ setUsuarioLogueado }) => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    const [showPassword, setShowPassword] = useState(false); // mostrar/ocultar password
    const navegacion = useNavigate()

    const onSubmit = (data) => {
        if ((data.emailLogin === import.meta.env.VITE_EMAIL) && (data.passwordLogin === import.meta.env.VITE_PASSWORD)) {
            // actualizat el state de la sesion del usuario
            setUsuarioLogueado(true)
            //mostrar cartel de bienvenido
            Swal.fire({
                title: "Bienvenido Administrador!",
                text: "Ingresando al Sistema!",
                icon: "success"
            });
            // redireccionar a la pagina del administrador
            navegacion('/administrador')
        } else {
            // mostrar cartel con credenciales incorrectas
            Swal.fire({
                title: "Ocurrió un error!",
                text: "Credenciales incorrectas!",
                icon: "error"
            });
            reset()
        }

    }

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
                    <Form className='container shadow-yellow py-3 my-3' onSubmit={handleSubmit(onSubmit)}>
                        <h2 className='text-center text-warning mb-3'>Login</h2>
                        <Form.Group className="mb-3" controlId="formBasicEmail">
                            <Form.Label>Email:</Form.Label>
                            <Form.Control type="email" placeholder="juanperez@email.com" {...register("emailLogin", {
                                required: "El email es obligatorio",
                                pattern: {
                                    value: /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/,
                                    message: 'el email debe cumplir con el siguiente formato: email@dominio.extensión'
                                }
                            })} />
                            <Form.Text className="text-danger">
                                {errors.emailLogin?.message}
                            </Form.Text>
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="formBasicPassword">
                            <Form.Label>Contraseña:</Form.Label>
                            <InputGroup>
                                <Form.Control type={showPassword ? "text" : "password"} placeholder="Contraseña"  {...register("passwordLogin", {
                                    required: 'La contraseña es un dato obligatorio.',
                                    minLength: {
                                        value: 8,
                                        message: "Debe tener mínimo 8 caracteres de longitud"
                                    },

                                    maxLength: {
                                        value: 16,
                                        message: "Debe tener máximo 16 caracteres de longitud"
                                    },
                                    pattern: {
                                        value: /^(?=.*\d)(?=.*[\u0021-\u002b\u003c-\u0040])(?=.*[A-Z])(?=.*[a-z])\S{8,16}$/,
                                        message: 'La contraseña debe tener entre 8 y 16 caracteres, al menos un dígito, una minúscula, una mayúscula y un caracter especial.'
                                    }
                                })} />
                                <Button
                                    variant="outline-secondary"
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <i className="bi bi-eye-slash-fill"></i> : <i className="bi bi-eye-fill"></i>}
                                </Button>
                            </InputGroup>
                            <Form.Text className="text-danger">
                                {errors.passwordLogin?.message}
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
        </main >
    );
};

export default Login;