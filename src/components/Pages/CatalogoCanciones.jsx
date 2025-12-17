import { Row, Col, Card } from 'react-bootstrap';
import CarouselImage1 from '../../assets/imgInicio/pexels-caricatte-2231754.jpg'
import CarouselImage2 from '../../assets/imgInicio/pexels-pixabay-210887.jpg';
import CarouselImage3 from '../../assets/imgInicio/pexels-rdne-7502184.jpg';
import CarouselImage4 from '../../assets/imgInicio/pexels-whitegold4tography-2345342.jpg';



const CatalogoCanciones = () => {
    const images = [CarouselImage1, CarouselImage2, CarouselImage3, CarouselImage1, CarouselImage2];

    return (
        <main>
            {/* Grilla Canciones en tendencia */}
            <section className='container mb-4'>
                <h2 className='text-warning mb-3'>Canciones en Tendencia</h2>

                <Row xs={2} md={5} className="g-4">
                    {Array.from({ length: 5 }).map((_, idx) => (
                        <Col key={idx}>
                            <Card className='shadow-yellow'>
                                <Card.Img variant="top" src={CarouselImage4} />
                                <Card.Body>
                                    <Card.Title>Nombre canción</Card.Title>
                                    <Card.Text>
                                        Artista - Album
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </section>

            {/* Grilla de imagenes circulares de Artistas Populares */}
            <section className='container mb-4'>
                <h2 className='text-warning mb-3'>Artistas Populares</h2>
                <Row xs={2} md={5} className="g-4">
                    {images.map((img, idx) => (
                        <Col key={idx}>
                            <Card className="text-center border-0 shadow-light">
                                <Card.Img
                                    variant="top"
                                    src={img}
                                    className="img-circular mx-auto d-block"
                                />
                                <Card.Body>
                                    <Card.Title>Card title</Card.Title>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </section>


        </main>
    );
}

export default CatalogoCanciones;