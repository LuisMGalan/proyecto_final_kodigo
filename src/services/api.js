const API_URL = "https://jsonplaceholder.typicode.com";

import { traducciones } from '../data/traducciones';

export const adaptarPublicacion = (post) => ({
    ...post,
    title: traducciones[post.id]?.title ?? post.title,
    body: traducciones[post.id]?.body ?? post.body
});


// Obtener todos los usuarios
export const getUsers = async () => {
    const response = await fetch(`${API_URL}/users`);

    if (!response.ok) {
        throw new Error("Error al obtener los usuarios");
    }

    return response.json();
};

// Obtener todas las publicaciones
export const getPosts = async () => {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
    );

    if (!response.ok) {
        throw new Error("Error al obtener las publicaciones");
    }

    const data = await response.json();

    return data.map(adaptarPublicacion);
};

// Obtener publicaciones de un usuario
export const getPostsByUser = async (userId) => {
    const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts?userId=${encodeURIComponent(userId)}`
    );

    if (!response.ok) {
        throw new Error("Error al obtener las publicaciones del usuario");
    }

    const data = await response.json();

    return data.map(adaptarPublicacion);
};

// CREAR PUBLICACIÓN
export const createPost = async (post) => {

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(post)
        }
    );

    if (!response.ok) {
        throw new Error("Error al crear la publicación");
    }

    return response.json();
};


// EDITAR PUBLICACIÓN
export const updatePost = async (id, post) => {

    const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(post)
        }
    );

    if (!response.ok) {
        throw new Error("Error al editar la publicación");
    }

    return response.json();
};


// ELIMINAR PUBLICACIÓN
export const deletePost = async (id) => {

    const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
        {
            method: "DELETE"
        }
    );

    if (!response.ok) {
        throw new Error("Error al eliminar la publicación");
    }

    return true;
};