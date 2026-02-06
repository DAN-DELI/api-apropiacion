// ==================================================
// ============ EJERCICIO PARTE #2 ==================
// ==================================================
// Finalizado

import {
    crearPost,
    crearComentario
} from "../funciones/funcion2.js";

async function ejecutarParte2() {

    const nuevoPost = await crearPost(
        1,                    // userID
        "Post de prueba",     // titulo
        "Contenido de prueba" // contenido
    );

    // Prueba para cuando la funcion "nuevoPost" retorna vacio
    if (!nuevoPost) {
        console.log("No se puede crear el post: el usuario no existe");
        return;
    }

    console.log("Post creado:", nuevoPost);

    // Crear comentario asociado al post
    const comentario = await crearComentario(
        nuevoPost.id,                       // userID
        "Comentario creado correctamente"   // contenido
    );

    if (!comentario) {
        console.log("No se puede crear el comentario: el post no existe");
        return;
    }

    console.log("Comentario creado:", comentario);
}

ejecutarParte2();
