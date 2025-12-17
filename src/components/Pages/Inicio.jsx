import { Carousel } from 'react-bootstrap';
import CarouselImage1 from '../../assets/imgInicio/pexels-caricatte-2231754.jpg'
import CarouselImage2 from '../../assets/imgInicio/pexels-pixabay-210887.jpg';
import CarouselImage3 from '../../assets/imgInicio/pexels-rdne-7502184.jpg';
import CarouselImage4 from '../../assets/imgInicio/pexels-whitegold4tography-2345342.jpg';
import CatalogoCanciones from './CatalogoCanciones';


const Inicio = () => {
    return (
        <main>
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
            <section>
                <CatalogoCanciones></CatalogoCanciones>
            </section>
        </main>
    );
};

export default Inicio;