// ==================================================
// ============ FUNCIONES PARTE #2 ==================
// ==================================================
// Finalizado

async function usuarioExiste(userId) {
    const res = await fetch(`http://localhost:3000/users/${userId}`);
    return res.ok;
}

async function postExiste(postId) {
    const res = await fetch(`http://localhost:3000/posts/${postId}`);
    return res.ok;
}

// -------- Solicitud 4 --------
async function crearPost(userId, titulo, contenido) {
    const existe = await usuarioExiste(userId);

    // Si no existe, retorna vacio
    if (!existe) {
        return null;
    }

    const res = await fetch("http://localhost:3000/posts", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            userId,
            title: titulo,
            body: contenido
        })
    });

    return await res.json();
}

// -------- Solicitud 5 --------
async function crearComentario(postId, contenido) {
    const existe = await postExiste(postId);

    if (!existe) {
        return null; // post no existe
    }

    const res = await fetch("http://localhost:3000/comments", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            postId,
            body: contenido
        })
    });

    return await res.json();
}

export {
    crearPost,
    crearComentario,
    postExiste,
};
