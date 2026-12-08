import { useState } from 'react';

function PostForm({ postToEdit, onSave, onCancel, saving }) {

    const [title, setTitle] = useState(postToEdit?.title ?? '');

    const [body, setBody] = useState(postToEdit?.body ?? '');

    const [userId, setUserId] = useState(
        String(postToEdit?.userId ?? 1)
    );

    const [error, setError] = useState('');

    // Validar y enviar formulario
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!title.trim() || !body.trim()) {
            setError('Todos los campos son obligatorios.');
            return;
        }

        const selectedUser = Number(userId);

        if (!Number.isInteger(selectedUser) ||
            selectedUser < 1 ||
            selectedUser > 10) {
            setError('Selecciona un usuario válido.');
            return;
        }

        setError('');

        await onSave({
            title: title.trim(),
            body: body.trim(),
            userId: selectedUser
        });

    };


    return (

        <form className="post-form" onSubmit={handleSubmit}>

            <h2>
                {postToEdit
                    ? '✏️ Editar publicación'
                    : '➕ Nueva publicación'}
            </h2>

            {/* SELECCIONAR USUARIO */}

            <label htmlFor="post-user">Usuario</label>

            <select
                id="post-user"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                required
            >

                {Array.from({ length: 10 }, (_, i) => i + 1)
                    .map((id) => (

                        <option key={id} value={id}>
                            Usuario {id}
                        </option>

                    ))}

            </select>


            {/* TITULO */}

            <label htmlFor="post-title">Título</label>

            <input
                id="post-title"
                type="text"
                placeholder="Escribe el título"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />


            {/* CONTENIDO */}

            <label htmlFor="post-body">Contenido</label>

            <textarea
                id="post-body"
                rows="5"
                placeholder="Escribe el contenido"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                required
            />


            {/* MENSAJE DE ERROR */}

            {error && (
                <p className="form-error" role="alert">
                    {error}
                </p>
            )}


            {/* BOTONES */}

            <div className="form-actions">

                <button
                    type="submit"
                    className="btn-primary"
                    disabled={saving}
                >
                    {saving
                        ? 'Guardando...'
                        : postToEdit
                            ? 'Guardar cambios'
                            : 'Crear publicación'}
                </button>

                <button
                    type="button"
                    className="btn-secondary"
                    onClick={onCancel}
                    disabled={saving}
                >
                    Cancelar
                </button>

            </div>

        </form>

    );
}

export default PostForm;