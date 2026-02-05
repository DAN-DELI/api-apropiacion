// ==================================================
// ============ FUNCIONES PARTE #1 ==================
// ==================================================

async function obtenerUsuarios() {
    const res = await fetch("http://localhost:3000/users");
    return await res.json();
}

async function obtenerUsuarioPorId(id) {
    const res = await fetch(`http://localhost:3000/users/${id}`);

    if (!res.ok) {
        return null; // 👈 control total
    }

    return await res.json();
}

async function obtenerPostsPorUsuario(id) {
    const res = await fetch(`http://localhost:3000/posts?userId=${id}`);
    return await res.json();
}

export {
    obtenerUsuarios,
    obtenerUsuarioPorId,
    obtenerPostsPorUsuario
};
