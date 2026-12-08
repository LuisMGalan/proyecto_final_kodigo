import { useEffect, useState } from 'react';

import {
    getPosts,
    createPost,
    updatePost,
    deletePost
} from '../services/api';

import PostForm from '../components/PostForm';

function Posts() {

    // Estados principales
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Mensajes
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    // Formulario
    const [showForm, setShowForm] = useState(false);
    const [postToEdit, setPostToEdit] = useState(null);

    // Buscador
    const [search, setSearch] = useState('');

    // Obtener publicaciones
    useEffect(() => {

        let active = true;

        const loadPosts = async () => {

            try {

                const data = await getPosts();

                if (active) {
                    setPosts(data);
                }

            } catch (err) {

                if (active) {
                    setError(err.message);
                }

            } finally {

                if (active) {
                    setLoading(false);
                }

            }

        };

        loadPosts();

        return () => {
            active = false;
        };

    }, []);


    // Abrir formulario de creación
    const openCreate = () => {

        setPostToEdit(null);
        setShowForm(true);
        setMessage('');
        setError('');

    };


    // Abrir formulario de edición
    const openEdit = (post) => {

        setPostToEdit(post);
        setShowForm(true);
        setMessage('');
        setError('');

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    };


    // Crear o actualizar
    const handleSave = async (formData) => {

        if (saving) return;

        setSaving(true);
        setError('');
        setMessage('');

        try {

            if (postToEdit) {

                // Actualizar publicación existente
                const updated = postToEdit.id > 100
                    ? formData
                    : await updatePost(postToEdit.id, formData);

                setPosts((current) =>
                    current.map((post) =>
                        post.id === postToEdit.id
                            ? {
                                ...post,
                                ...updated,
                                ...formData,
                                id: postToEdit.id
                            }
                            : post
                    )
                );

                setMessage('Publicación actualizada correctamente.');

            } else {

                // Crear publicación
                const created = await createPost(formData);

                setPosts((current) => {

                    const newId = Math.max(
                        100,
                        ...current.map((post) => Number(post.id))
                    ) + 1;

                    return [
                        {
                            ...created,
                            ...formData,
                            id: newId
                        },
                        ...current
                    ];

                });

                setMessage('Publicación creada correctamente.');

            }

            setShowForm(false);
            setPostToEdit(null);

        } catch (err) {

            setError(err.message);

        } finally {

            setSaving(false);

        }

    };


    // Eliminar publicación
    const handleDelete = async (post) => {

        if (saving) return;

        const confirmDelete = window.confirm(
            '¿Estás seguro de eliminar esta publicación?'
        );

        if (!confirmDelete) return;

        setSaving(true);
        setError('');
        setMessage('');

        try {

            // Las publicaciones nuevas solo existen localmente
            if (post.id <= 100) {
                await deletePost(post.id);
            }

            setPosts((current) =>
                current.filter((item) => item.id !== post.id)
            );

            setMessage('Publicación eliminada correctamente.');

        } catch (err) {

            setError(err.message);

        } finally {

            setSaving(false);

        }

    };


    // Filtrar publicaciones
    const filteredPosts = posts.filter((post) => {

        const text = search.toLowerCase().trim();

        return (
            post.title.toLowerCase().includes(text) ||
            post.body.toLowerCase().includes(text)
        );

    });


    // Mostrar carga
    if (loading) {

        return (
            <div className="container">
                <p className="loading-message">
                    Cargando publicaciones...
                </p>
            </div>
        );

    }


    return (

        <div className="container">

            {/* ENCABEZADO */}

            <div className="posts-header">

                <div>
                    <h1>📝 Publicaciones</h1>

                    <p>
                        Consulta, crea, edita y elimina publicaciones.
                    </p>
                </div>

                <button
                    className="btn-primary"
                    onClick={openCreate}
                    disabled={saving}
                >
                    + Nueva publicación
                </button>

            </div>


            {/* MENSAJES */}

            {message && (
                <div className="success-message" role="status">
                    ✅ {message}
                </div>
            )}

            {error && (
                <div className="error-message" role="alert">
                    {error}
                </div>
            )}


            {/* FORMULARIO */}

            {showForm && (

                <PostForm
                    key={postToEdit?.id ?? 'new'}
                    postToEdit={postToEdit}
                    onSave={handleSave}
                    saving={saving}
                    onCancel={() => {
                        setShowForm(false);
                        setPostToEdit(null);
                    }}
                />

            )}


            {/* BUSCADOR */}

            <div className="search-box">

                <input
                    type="search"
                    placeholder="Buscar publicaciones..."
                    aria-label="Buscar publicaciones"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>


            {/* LISTADO */}

            {filteredPosts.length === 0 ? (

                <p className="empty-message">
                    No hay publicaciones disponibles.
                </p>

            ) : (

                <div className="posts-grid">

                    {filteredPosts.map((post) => (

                        <div className="post-card" key={post.id}>

                            <div className="post-number">
                                Publicación #{post.id}
                            </div>

                            <h3>{post.title}</h3>

                            <p>{post.body}</p>

                            <div className="post-actions">

                                <button
                                    className="edit-button"
                                    onClick={() => openEdit(post)}
                                    disabled={saving}
                                >
                                    ✏️ Editar
                                </button>

                                <button
                                    className="delete-button"
                                    onClick={() => handleDelete(post)}
                                    disabled={saving}
                                >
                                    🗑️ Eliminar
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );
}

export default Posts;