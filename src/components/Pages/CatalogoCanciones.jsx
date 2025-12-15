import { Carousel, Row, Col, Card } from 'react-bootstrap';
import CarouselImage1 from '../../assets/imgInicio/pexels-caricatte-2231754.jpg'
import CarouselImage2 from '../../assets/imgInicio/pexels-pixabay-210887.jpg';
import CarouselImage3 from '../../assets/imgInicio/pexels-rdne-7502184.jpg';
import CarouselImage4 from '../../assets/imgInicio/pexels-whitegold4tography-2345342.jpg';



const CatalogoCanciones = () => {
    const images = [CarouselImage1, CarouselImage2, CarouselImage3, CarouselImage1, CarouselImage2];

    return (
        <>
            <section className='mb-4'>
                <Carousel className='text-light'>
                    <Carousel.Item interval={3000}>
                        <img
                            className="d-block w-100 carousel-img"
                            src={CarouselImage1}
                            alt="First slide"
                        />
                        <Carousel.Caption className='text-light'>
                            <h3>First slide label</h3>
                            <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
                        </Carousel.Caption>
                    </Carousel.Item>
                    <Carousel.Item interval={3000}>
                        <img
                            className="d-block w-100 carousel-img"
                            src={CarouselImage2}
                            alt="First slide"
                        />
                        <Carousel.Caption className='text-light'>
                            <h3>Second slide label</h3>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                        </Carousel.Caption>
                    </Carousel.Item>
                    <Carousel.Item interval={3000}>
                        <img
                            className="d-block w-100 carousel-img"
                            src={CarouselImage3}
                            alt="First slide"
                        />
                        <Carousel.Caption className='text-light'>
                            <h3>Third slide label</h3>
                            <p>
                                Praesent commodo cursus magna, vel scelerisque nisl consectetur.
                            </p>
                        </Carousel.Caption>
                    </Carousel.Item>
                    <Carousel.Item interval={3000}>
                        <img
                            className="d-block w-100 carousel-img"
                            src={CarouselImage4}
                            alt="First slide"
                        />
                        <Carousel.Caption className='text-light'>
                            <h3>Forth slide label</h3>
                            <p>
                                Praesent commodo cursus magna, vel scelerisque nisl consectetur.
                            </p>
                        </Carousel.Caption>
                    </Carousel.Item>
                </Carousel>
            </section>

            {/* Grilla Canciones en tendencia */}
            <section className='container mb-4'>
                <h2 className='text-warning'>Canciones en Tendencia</h2>

                <Row xs={2} md={5} className="g-4">
                    {Array.from({ length: 5 }).map((_, idx) => (
                        <Col key={idx}>
                            <Card>
                                <Card.Img variant="top" src={CarouselImage4} />
                                <Card.Body>
                                    <Card.Title>Card title</Card.Title>
                                    <Card.Text>
                                        This is a longer card with supporting
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </section>

            {/* Grilla de imagenes circulares de Artistas Populares */}
            <section className='container mb-4'>
                <h2 className='text-warning'>Artistas Populares</h2>
                <Row xs={2} md={5} className="g-4">
                    {images.map((img, idx) => (
                        <Col key={idx}>
                            <Card className="text-center border-0">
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


        </>
    );
}

export default CatalogoCanciones;