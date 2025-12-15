

const Menu = () => {
    return (
        <>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid">
                <div className="logo">
                    <i className="bi bi-soundwave"></i>
                    <span>Beat<span className="accent">Box</span></span>
                </div>

                    {/* <a className="navbar-brand fs-3  text-warning" href="#"><i className="bi bi-file-music" ></i>BeatBox</a> */}
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav ms-md-5 mb-2 mb-lg-0">
                            <li className="nav-item">
                                <a className="nav-link active" aria-current="page" href="#">Inicio</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">Administrador</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">Login</a>
                            </li><li className="nav-item">
                                <a className="nav-link" href="#">Logout</a>
                            </li>
                        </ul>
                        <form className="d-flex justify-content-end" role="search">
                            <input className="form-control me-2 border-warning" type="search" placeholder="Artista, Album, Canción, ..." aria-label="Search" />
                            <button className="btn btn-outline-warning" type="submit"><i className="bi bi-search text-warning"></i></button>
                        </form>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Menu;