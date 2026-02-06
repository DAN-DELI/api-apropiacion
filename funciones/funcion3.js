// ==================================================
// ============ FUNCIONES PARTE #3 ==================
// ==================================================
// Finalizado

// -------- Solicitud 6 --------
async function actualizarPostPut(postIdPatch, datos) {
    const res = await fetch(`http://localhost:3000/posts/${postIdPatch}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    });

    return await res.json();
}

// -------- Solicitud 7 --------
async function actualizarPostPatch(postIdPatch, datos) {
    const res = await fetch(`http://localhost:3000/posts/${postIdPatch}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    });

    return await res.json();
}


// FUNCION OBTENER POSTS
async function obtenerPosts() {
    const res = await fetch(`http://localhost:3000/posts/1`);
    return await res.json();
}



export {
    actualizarPostPut,
    actualizarPostPatch,
    obtenerPosts
};


