import { Link } from 'react-router-dom';

function Home() {
    return (
        <div className="home-page">

            <section className="hero">

                <span className="badge">
                    ✦ PROYECTO REACT + VITE
                </span>

                <h1>
                    Gestiona usuarios y
                    <br />
                    publicaciones fácilmente
                </h1>

                <p>
                    Explora información, consulta publicaciones y
                    administra contenido desde una interfaz moderna
                    conectada a JSONPlaceholder.
                </p>

                <div className="hero-buttons">

                    <Link to="/usuarios" className="btn-primary">
                        👥 Explorar usuarios →
                    </Link>

                    <Link to="/publicaciones" className="btn-secondary">
                        Ver publicaciones ↗
                    </Link>

                </div>

            </section>

            <section className="features">

                <h2>¿Qué puedes hacer?</h2>

                <div className="features-grid">

                    <div className="feature-card">
                        <div className="feature-icon">👥</div>

                        <h3>Usuarios</h3>

                        <p>
                            Consulta nombres, correos electrónicos
                            y empresas de los usuarios.
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">📝</div>

                        <h3>Publicaciones</h3>

                        <p>
                            Explora, crea, edita y elimina
                            publicaciones fácilmente.
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">🔎</div>

                        <h3>Detalles por usuario</h3>

                        <p>
                            Encuentra las publicaciones
                            asociadas a cada usuario.
                        </p>
                    </div>

                </div>

            </section>

            <footer className="footer">
                Proyecto académico · React.js · JSONPlaceholder API
            </footer>

        </div>
    );
}

export default Home;