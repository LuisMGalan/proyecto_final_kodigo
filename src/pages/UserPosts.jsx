import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPostsByUser } from '../services/api';
import { traducciones } from '../data/traducciones';

function UserPosts() {

    // Obtener ID del usuario desde la URL
    const { id } = useParams();

    // Estados
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        let active = true;

        const fetchPosts = async () => {

            try {
                setLoading(true);
                setError(null);

                const data = await getPostsByUser(id);

                if (active) {
                    setPosts(data);
                }

            } catch (error) {

                if (active) {
                    setError(error.message);
                }

            } finally {

                if (active) {
                    setLoading(false);
                }

            }
        };

        fetchPosts();

        return () => {
            active = false;
        };

    }, [id]);

    if (loading) {
        return (
            <div className="container">
                <p className="loading-message">
                    Cargando publicaciones...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container">
                <p className="error-message">
                    {error}
                </p>
            </div>
        );
    }

    return (
        <div className="container">

            <div className="page-header">

                <Link to="/usuarios" className="back-link">
                    ← Volver a usuarios
                </Link>

                <h1>📝 Publicaciones del usuario {id}</h1>

                <p>
                    Explora las publicaciones realizadas
                    por este usuario.
                </p>

            </div>

            {posts.length === 0 ? (

                <p className="empty-message">
                    Este usuario no tiene publicaciones disponibles.
                </p>

            ) : (

                <div className="posts-grid">

                    {posts.map((post) => (

                        <div className="post-card" key={post.id}>

                            <div className="post-number">
                                Publicación #{post.id}
                            </div>

                            <h3>{traducciones[post.id]?.title ?? post.title}</h3>

                            <p>{traducciones[post.id]?.body ?? post.body}</p>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}

export default UserPosts;