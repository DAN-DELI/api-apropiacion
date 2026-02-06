// ==================================================
// ============ EJERCICIO PARTE #2 ==================
// ==================================================
// Finalizado

import {
    actualizarPostPut,
    actualizarPostPatch,
    postExiste
} from "../funciones/index.js";



// ========== FUNCION SOLICITUD 6 ==========
const uploadDataPut = (postId, datos) => {
    
    postExiste(postId).then(existe => {
        if (existe) {
            actualizarPostPut(postId, datos).then(resultado => {
                console.log("Post actualizado con PUT:\n", resultado);
            });
        } else {
            console.log("El post no existe");
        }
    })
};


// ========== FUNCION SOLICITUD 7 ==========
const uploadDataPatch = (postIdPatch, datos) => {
    postExiste(postIdPatch).then(existe => {
        if (existe) {
            actualizarPostPatch(postIdPatch, datos).then(resultado => {
                console.log("Post actualizado con PATCH:\n", resultado);
            });
        } else {
            console.log("El post no existe");
        }
    })
};






// -------- Solicitud 6 --------

let postIdPut = 1; // Cambia el ID del post que deseas actualizar
    
// Creamos los datos que queremos actualizar
let datosPut = {
    id: postIdPut,
    userId: postIdPut,
    title: "Título actualizado con PUT",
    body: "Contenido actualizado con PUT"
};

// Llamamos a la función para actualizar el post
uploadDataPut(postIdPut, datosPut);




// -------- Solicitud 7 --------

let postIdPatch = 3; // Cambia el ID del post que deseas actualizar

// Creamos los datos que queremos actualizar
let datos = {
    title: "Título actualizado con PATCH",
};
uploadDataPatch(postIdPatch, datos);