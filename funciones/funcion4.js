// ==================================================
// ============ FUNCIONES PARTE #4 ==================
// ==================================================
// Finalizado

async function postExiste(postId) {
    const res = await fetch(`http://localhost:3000/posts/${postId}`);
    return res.ok;
}

async function postTieneComentarios(postId) {
    const res = await fetch(`http://localhost:3000/comments?postId=${postId}`);
    const comentarios = await res.json();
    return comentarios.length > 0;
}

// -------- Solicitud 8 --------
async function eliminarPost(postId) {

    // validar que el post exista
    const existe = await postExiste(postId);
    if (!existe) {
        return { ok: false, mensaje: "La publicación no existe" };
    }

    // validar si tiene comentarios
    const tieneComentarios = await postTieneComentarios(postId);
    if (tieneComentarios) {
        return {
            ok: false,
            mensaje: "No se puede eliminar la publicación porque tiene comentarios"
        };
    }

    // eliminar el post
    await fetch(`http://localhost:3000/posts/${postId}`, {
        method: "DELETE"
    });

    return {
        ok: true,
        mensaje: "Publicación eliminada correctamente"
    };
}

export {
    eliminarPost
};
