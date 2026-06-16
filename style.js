/* CONTROL DEL MENÚ Y SOLICITUDES API */
function xhttpRequest(e){
    let pedido = e.target.name; 
    let respuesta = document.querySelector("#resultado");
    let homeSection = document.querySelector(".home"); 
    let loading = document.querySelector("#loading");
    let url = "https://api.attackontitanapi.com/" + pedido;

    if (homeSection) homeSection.style.display = "none";
    if (loading) loading.style.display = "block";
    if (respuesta) respuesta.innerHTML = ""; 

    let xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function(){
        if(this.readyState == 4) {
            if (loading) loading.style.display = "none";

            if(this.status == 200) {
                let response = JSON.parse(this.responseText);
                let html = ""; 

                response.results.forEach(elemento => {
                    // Codificamos el objeto a Base64 seguro para evitar conflictos de comillas en el HTML
                    let elementoString = btoa(unescape(encodeURIComponent(JSON.stringify(elemento))));
                    let titulo = elemento.name || elemento.episode || "Registro Desconocido";

                    html += `
                        <div class="tarjeta" onclick="abrirModal('${elementoString}')" style="cursor:pointer;">
                            <h3>${titulo}</h3>
                            ${elemento.img ? `<img src="${elemento.img}" alt="${titulo}">` : '<div class="no-img">⚔️</div>'}
                        </div>
                    `;
                });
                respuesta.innerHTML = html;
            }
        }
    }
    xhttp.open("GET", url, true);
    xhttp.send();
}

/* LÓGICA DE CONTROL DEL MODAL */
function abrirModal(elementoCodificado) {
    let elemento = JSON.parse(decodeURIComponent(escape(atob(elementoCodificado))));
    const modal = document.getElementById('miModal');
    const modalBody = document.getElementById('modal-body');

    let titulo = elemento.name || elemento.episode || "Información Oculta";

    let detallesHtml = `
        <h2 style="margin-bottom:15px; color:#fff; border-bottom:1px solid #333; padding-bottom:10px;">${titulo}</h2>
        ${elemento.img ? `<img src="${elemento.img}" alt="${titulo}" style="max-width:100%; max-height:260px; border-radius:4px; margin-bottom:15px; object-fit: cover; border:1px solid #333;">` : ''}
        <div style="text-align: left; line-height: 1.6; font-size:15px; color:#ccc;">
    `;

    // Validaciones de propiedades según la categoría
    if (elemento.gender) detallesHtml += `<p><strong>Género:</strong> ${elemento.gender}</p>`;
    if (elemento.status) detallesHtml += `<p><strong>Estado:</strong> ${elemento.status}</p>`;
    if (elemento.occupation) detallesHtml += `<p><strong>Ocupación:</strong> ${elemento.occupation}</p>`;
    if (elemento.alias) detallesHtml += `<p><strong>Alias:</strong> ${elemento.alias}</p>`;
    
    // Especiales para Titanes
    if (elemento.height) detallesHtml += `<p><strong>Altura/Clase:</strong> ${elemento.height}</p>`;
    if (elemento.current_inheritor) detallesHtml += `<p><strong>Portador actual:</strong> ${elemento.current_inheritor}</p>`;
    if (elemento.abilities) {
        let habilidades = Array.isArray(elemento.abilities) ? elemento.abilities.join(', ') : elemento.abilities;
        detallesHtml += `<p><strong>Habilidades:</strong> ${habilidades}</p>`;
    }

    // Especiales para Capítulos, Organizaciones o lugares
    if (elemento.released) detallesHtml += `<p><strong>Lanzamiento:</strong> ${elemento.released}</p>`;
    if (elemento.description) detallesHtml += `<p><strong>Descripción:</strong> ${elemento.description}</p>`;
    if (elemento.leader) detallesHtml += `<p><strong>Líder:</strong> ${elemento.leader}</p>`;

    detallesHtml += `</div>`;
    modalBody.innerHTML = detallesHtml;
    
    // Mostramos el modal usando la clase activa
    modal.classList.add('activo');
}

function cerrarModal() {
    document.getElementById('miModal').classList.remove('activo');
}

// Cerrar si hacen clic fuera de la caja negra
window.addEventListener('click', (e) => {
    const modal = document.getElementById('miModal');
    if (e.target === modal) cerrarModal();
});

/* BOTÓN DE INICIO ("EREH") */
function ereh(){
    let respuesta = document.querySelector("#resultado");
    let homeSection = document.querySelector(".home");
    if (respuesta) respuesta.innerHTML = "";
    if (homeSection) homeSection.style.display = "flex";
}

/* BOTÓN VOLVER ARRIBA */
const botonSubir = document.querySelector('#btnVolverArriba');
window.addEventListener('scroll', () => {
    if (document.documentElement.scrollTop > 300 || window.pageYOffset > 300) {
        botonSubir.style.display = "block";
    } else {
        botonSubir.style.display = "none";
    }
});

function subirAlInicio() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}