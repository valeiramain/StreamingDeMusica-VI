import { useEffect, useState } from "react";
import { Button, Col, Row, Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router";
import Swal from "sweetalert2";


const FormularioCancion = ({ titulo, crearCancion, editarCancion, buscarCancion, canciones }) => {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
        reset,
        setValue
    } = useForm();
    
    // id pasado en el path. id es un objeto que devuelve useParams
    const {id} = useParams();
    console.log(id)
    const navegacion = useNavigate()

    
    useEffect(()=>{
        // solo en montaje
        // EDITAR cancion, busco el objeto para mostrar en el formulario
        if (titulo === 'Editar Canción') {
            const cancionBuscada = buscarCancion(id)
            console.log(cancionBuscada)
            //react-hook-form agrega el value a un input con set value
            setValue('anioCancion',cancionBuscada.anioCancion)
            setValue('artistaGrupo',cancionBuscada.artistaGrupo)
            setValue('categoriaCancion',cancionBuscada.categoriaCancion)
            setValue('duracionCancion',cancionBuscada.duracionCancion)
            setValue('nombreAlbum',cancionBuscada.nombreAlbum)
            setValue('nombreCancion',cancionBuscada.nombreCancion)
            setValue('urlCancion',cancionBuscada.urlCancion)
            setValue('urlImgCancion',cancionBuscada.urlImgCancion)
        }
    }, [])

    const onSubmit = (data) => {
        if (titulo === "Cargar Canción") {
            // verificar que la CANCION Y ARTISTA no este repetida
            const cancionBuscada = canciones.find((cancion) => (cancion.nombreCancion.toLowerCase() === data.nombreCancion.toLowerCase().trim()) && (cancion.artistaGrupo.toLowerCase() ===data.artistaGrupo.toLowerCase().trim()));

            if (cancionBuscada) {
                Swal.fire({
                    title: "Canción Ya Existente!",
                    text: `La Canción ${data.nombreCancion} ya existe.`,
                    icon: "error",
                });
                return;
            } else {
                crearCancion(data);
                Swal.fire({
                    title: "Canción Creada!",
                    text: `La Canción ${data.nombreCancion} fue creada correctamente.`,
                    icon: "success",
                });
                reset();
            }
        }else{
            //editar cancion
            editarCancion(id,data)
            Swal.fire({
                title: "Canción Editada!",
                text: `La Canción ${data.nombreCancion} fue editada correctamente.`,
                icon: "success"
            });

            //volver a pagina del administrador
            navegacion('/administrador')
        }
    };

    return (
        <main className="container mb-3">
            <h1 className="py-3 text-warning text-center">
                <i className="bi bi-music-note-list"></i> {titulo}
            </h1>

            <Form
                onSubmit={handleSubmit(onSubmit)}
                className="container shadow-light mb-3"
            >
                {/* Fila 1: Artista/Grupo */}
                <Row>
                    <Col xs={12}>
                        <Form.Group
                            controlId="exampleForm.ControlArtistaGrupo"
                            className="text-light my-3"
                        >
                            <Form.Label>Artista/Grupo:</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Nombre del Artista o Grupo"
                                {...register("artistaGrupo", {
                                    required: "El artista o Grupo es un dato obligatorio",
                                    minLength: {
                                        value: 2,
                                        message:
                                            "El artista o Grupo debe contener como mínimo 2 caracteres",
                                    },
                                    maxLength: {
                                        value: 50,
                                        message:
                                            "El artista debe contener como máximo 50 caracteres",
                                    },
                                })}
                                isInvalid={!!errors.artistaGrupo}
                                isValid={!!watch("artistaGrupo") && !errors.artistaGrupo}
                            />
                            <Form.Text className="text-danger">
                                {errors.artistaGrupo?.message}
                            </Form.Text>
                        </Form.Group>
                    </Col>
                </Row>

                {/* Fila 2: Título Canción y Album */}
                <Row>
                    <Col xs={12} md={6} lg={6}>
                        <Form.Group
                            controlId="exampleForm.ControlTituloCancion"
                            className="text-light mb-3"
                        >
                            <Form.Label>Título Canción:</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Nombre de la canción"
                                {...register("nombreCancion", {
                                    required: "El nombre de la canción es un dato obligatorio",
                                    minLength: {
                                        value: 2,
                                        message:
                                            "El nombre de la canción debe contener como mínimo 2 caracteres",
                                    },
                                    maxLength: {
                                        value: 50,
                                        message:
                                            "El nombre de la canción debe contener como máximo 50 caracteres",
                                    },
                                })}
                                isInvalid={!!errors.nombreCancion}
                                isValid={!!watch("nombreCancion") && !errors.nombreCancion}
                            />
                            <Form.Text className="text-danger">
                                {errors.nombreCancion?.message}
                            </Form.Text>
                        </Form.Group>
                    </Col>
                    <Col xs={12} md={6} lg={6}>
                        <Form.Group
                            controlId="exampleForm.ControlAlbumCancion"
                            className="text-light mb-3"
                        >
                            <Form.Label>Album:</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Nombre del Album"
                                {...register("nombreAlbum", {
                                    required: "El nombre del Album es un dato obligatorio",
                                    minLength: {
                                        value: 2,
                                        message:
                                            "El nombre del Album debe contener como mínimo 2 caracteres",
                                    },
                                    maxLength: {
                                        value: 30,
                                        message:
                                            "El nombre del Album debe contener como máximo 30 caracteres",
                                    },
                                })}
                                isInvalid={!!errors.nombreAlbum}
                                isValid={!!watch("nombreAlbum") && !errors.nombreAlbum}
                            />
                            <Form.Text className="text-danger">
                                {errors.nombreAlbum?.message}
                            </Form.Text>
                        </Form.Group>
                    </Col>
                </Row>

                {/* Fila 3: Año Canción y Categoría (Select) y duracion */}
                <Row>
                    <Col xs={12} md={4} lg={4}>
                        <Form.Group
                            controlId="exampleForm.ControlAnioCancion"
                            className="text-light mb-3"
                        >
                            <Form.Label>Año Canción:</Form.Label>
                            <Form.Control
                                type="text"
                                maxLength={4}
                                inputMode="numeric"
                                placeholder="YYYY"
                                {...register("anioCancion", {
                                    required: "El año de la canción es un dato obligatorio",
                                    pattern: {
                                        value: /^\d{4}$/,
                                        message: "Debe ingresar un año válido de 4 dígitos",
                                    },
                                    min: {
                                        value: 1900,
                                        message:
                                            "El año de la canción debe ser igual o mayor a 1900",
                                    },
                                    max: {
                                        value: 2025,
                                        message:
                                            "El año de la canción debe ser igual o mayor a 2025",
                                    },
                                    pattern: {
                                        value: /^\d{4}$/, // Asegura que sean 4 dígitos exactos
                                        message: "Por favor, ingresa un año válido (4 dígitos).",
                                    },
                                })}
                                isInvalid={!!errors.anioCancion}
                                isValid={!!watch("anioCancion") && !errors.anioCancion}
                            />
                            <Form.Text className="text-danger">
                                {errors.anioCancion?.message}
                            </Form.Text>
                        </Form.Group>
                    </Col>
                    <Col xs={12} md={4} lg={4}>
                        <Form.Group
                            controlId="exampleForm.ControlCategoriaCancion"
                            className="text-light mb-3"
                        >
                            <Form.Label>Categoría:</Form.Label>
                            <Form.Select
                                aria-label="Seleccionar Categoría"
                                {...register("categoriaCancion", {
                                    required: "Debe seleccionar una Categoría",
                                })}
                            >
                                <option value="">Seleccione una Categoría</option>
                                <option value="Rock">Rock</option>
                                <option value="Pop">Pop</option>
                                <option value="Electronica">Electrónica</option>
                                <option value="Cuarteto">Cuarteto</option>
                                <option value="Rap">Rap</option>
                                <option value="Folclore">Folclore</option>
                                <option value="Reggae">Reggae</option>
                                <option value="Clasica">Clásica</option>
                                <option value="Tango">Tango</option>
                                <option value="Jazz">Jazz</option>
                                <option value="Blues">Blues</option>
                                <option value="Country">Country</option>
                            </Form.Select>
                            <Form.Text className="text-danger">
                                {errors.categoriaCancion?.message}
                            </Form.Text>
                        </Form.Group>
                    </Col>

                    <Col xs={12} md={4} lg={4}>
                        <Form.Group
                            controlId="exampleForm.ControlduracionCancion"
                            className="text-light mb-3"
                        >
                            <Form.Label>Duración Canción:</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="MM:SS"
                                {...register("duracionCancion", {
                                    required: "La duración de la canción es un dato obligatorio",
                                    minLength: {
                                        value: 1,
                                        message: "La duración de la canción como mínimo 1 caracter",
                                    },
                                    maxLength: {
                                        value: 5,
                                        message:
                                            "La duración de la canción debe contener como máximo 5 caracteres, incluyendo los :",
                                    },
                                    pattern: {
                                        value: /^[0-5]?\d:[0-5]\d$/,
                                        message: "Formato inválido. Debe ser MM:SS (ej. 03:45)",
                                    },
                                })}
                                isInvalid={!!errors.duracionCancion}
                                isValid={!!watch("duracionCancion") && !errors.duracionCancion}
                            />
                            <Form.Text className="text-danger">
                                {errors.duracionCancion?.message}
                            </Form.Text>
                        </Form.Group>
                    </Col>
                </Row>

                {/* Fila 5: URL Portada y URL Canción */}
                <Row>
                    <Col xs={12}>
                        <Form.Group
                            controlId="exampleForm.ControlUrlImgCancion"
                            className="text-light mb-3"
                        >
                            <Form.Label>URL Imágen portada:</Form.Label>

                            <Form.Control
                                type="url"
                                placeholder="http://ejemplo.com/imagen.jpg"
                                accept="image/*"  // permite jpg, png, gif, etc.
                                {...register("urlImgCancion", {
                                    required:
                                        "La URL de la imágen de portada de la canción es un dato obligatorio",
                                    pattern: {
                                        value: /^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)$/i,
                                        message:
                                            "Debe ingresar una URL válida de imagen (.jpg, .jpeg, .png, .gif, .webp)",
                                    },
                                })}
                                isInvalid={!!errors.urlImgCancion}
                                isValid={!!watch("urlImgCancion") && !errors.urlImgCancion}
                            />

                            <Form.Text className="text-danger">
                                {errors.urlImgCancion?.message}
                            </Form.Text>
                        </Form.Group>
                    </Col>

                    <Col xs={12}>
                        <Form.Group
                            controlId="exampleForm.ControlUrlCancion"
                            className="text-light mb-3"
                        >
                            <Form.Label>URL ó mp3 para reproducir canción:</Form.Label>

                            <Form.Control
                                type="url"
                                accept="audio/mpeg"  // solo mp3
                                placeholder="http://ejemplo.com/cancion.mp3"
                                {...register("urlCancion", {
                                    required: "La URL de la canción es un dato obligatorio",
                                    pattern: {
                                        value: /^https?:\/\/.+\.mp3$/i,
                                        message: "Debe ingresar una URL válida de archivo .mp3",
                                    },
                                })}
                                isInvalid={!!errors.urlCancion}
                                isValid={!!watch("urlCancion") && !errors.urlCancion}
                            />

                            <Form.Text className="text-danger">
                                {errors.urlCancion?.message}
                            </Form.Text>
                        </Form.Group>
                    </Col>
                </Row>

                <div className="text-center py-3">
                    <Button variant="outline-warning px-5" type="submit">
                        Enviar
                    </Button>
                </div>
            </Form>
        </main>
    );
};

export default FormularioCancion;
