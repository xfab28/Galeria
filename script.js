"use strict";

const fileInput = document.getElementById('fileInput');

fileInput.addEventListener('change', (e) => {
    leerArchivo(e.target.files);
});

const leerArchivo = Ar => {
    for (let i = 0; i < Ar.length; i++) {
        const reader = new FileReader();
        reader.readAsDataURL(Ar[i]);
        reader.addEventListener("load", () => {
            let contenido = `<img src="${reader.result}" alt="Imagen cargada">`;
            document.querySelector(".resultado").innerHTML += contenido;
        });
    }
};
