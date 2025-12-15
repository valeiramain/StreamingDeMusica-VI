

const Footer = () => {
    return (
        <footer className="text-center text-dark py-4 bg-warning">
            <div className="container text-start">
                <div className="row">
                    <div className="col">
                        <strong>Empresa</strong>
                        <ul className="list-unstyled">
                            <li>Acerca de</li>
                            <li>Empleo</li>
                            <li>For the Record</li>
                        </ul>
                    </div>
                    <div className="col">
                        <strong>Comunidades</strong>
                        <ul className="list-unstyled">
                            <li>Para Artistas</li>
                            <li>Desarrolladores</li>
                            <li>Publicidad</li>
                            <li>Inversores</li>
                            <li>Proveedores</li>
                        </ul>
                    </div>
                    <div className="col">
                        <strong>Enlaces Útiles</strong>
                        <ul className="list-unstyled">
                            <li>Asistencia</li>
                            <li>App gratis para móvil</li>
                            <li>Popular por País</li>
                            <li>Import your music</li>
                        </ul>
                    </div>
                    <div className="col">
                        <strong>Planes Spotify</strong>
                        <ul className="list-unstyled">
                            <li>Premiun Individual</li>
                            <li>Premiun Dúo</li>
                            <li>Premiun Familiar</li>
                            <li>Premiun para estudiantes</li>
                            <li>Spotify Free</li>
                        </ul>
                    </div>
                    <div className="col">
                        <i className="bi bi-instagram me-3"></i>
                        <i className="bi bi-twitter-x me-3"></i>
                        <i className="bi bi-facebook"></i>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;