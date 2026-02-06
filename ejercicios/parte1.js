// ==================================================
// ============ EJERCICIO PARTE #1 ==================
// ==================================================
// Finalizado

import {
    obtenerUsuarios,
    obtenerUsuarioPorId,
    obtenerPostsPorUsuario
} from "../funciones/funcion1.js";

const getUsers = await obtenerUsuarios()
console.log("\nTODOS LOS USUARIOS: ")
console.log(getUsers)

async function ejecutar() {
    // Asignamos el ID del usuario a buscar
    const usuarioId = 9;

    const usuario = await obtenerUsuarioPorId(usuarioId);

    if (!usuario) {
        console.log("\nUSUARIO NO ENCONTRADO");
        return;
    }

    console.log("\nUSUARIO ENCONTRADO: ", usuario);

    const posts = await obtenerPostsPorUsuario(usuarioId);
    console.log("\nPOST DE " + usuario.name, posts);
}

// EJECUTAMOS LA FUNCION DE BUSCAR/MOSTRAR USUARIO POR ID
ejecutar();
