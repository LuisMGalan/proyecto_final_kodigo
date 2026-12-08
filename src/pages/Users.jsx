import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getUsers } from '../services/api';

function Users() {

    // Estado para almacenar los usuarios
    const [users, setUsers] = useState([]);

    // Estado para controlar la carga
    const [loading, setLoading] = useState(true);

    // Estado para manejar errores
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        const fetchUsers = async () => {
            try {
                setLoading(true);

                const data = await getUsers();

                if (!controller.signal.aborted) {
                    setUsers(data);
                    setError(null);
                }

            } catch (error) {
                if (!controller.signal.aborted) {
                    setError(error.message);
                }

            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchUsers();

        return () => controller.abort();

    }, []);

    // Mensaje mientras carga
    if (loading) {
        return (
            <div className="container">
                <p className="loading-message">
                    Cargando usuarios...
                </p>
            </div>
        );
    }

    // Mensaje si ocurre un error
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
                <h1>👥 Usuarios</h1>

                <p>
                    Consulta la información de los usuarios
                    registrados en JSONPlaceholder.
                </p>
            </div>

            {users.length === 0 ? (

                <p className="empty-message">
                    No hay usuarios disponibles.
                </p>

            ) : (

                <div className="users-grid">

                    {users.map((user) => (

                        <div className="user-card" key={user.id}>

                            <div className="user-avatar">
                                {user.name.charAt(0)}
                            </div>

                            <h3>{user.name}</h3>

                            <p className="user-email">
                                ✉️ {user.email}
                            </p>

                            <p className="user-company">
                                🏢 {user.company.name}
                            </p>

                            <Link
                                to={`/usuarios/${user.id}/publicaciones`}
                                className="user-button"
                            >
                                Ver publicaciones →
                            </Link>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}

export default Users;