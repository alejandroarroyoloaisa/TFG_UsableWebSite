// Lista de páginas a buscar
const paginas = [
    "mascotas.html",
    "perros.html",
    "gatos.html",
    "exoticos.html",
    "serviciosmedicos.html",
    "ecografia.html",
    "hospital.html",
    "cirugia.html",
    "radiologia.html",
    "laboratorio.html",
    "consulta.html",
    "prevencion.html",
    "cuidadobienestar.html",
    "contacto.html",
    "privacidad.html"
];

$('#searchBtn').click(function () {
    let termino = $('#searchInput').val().toLowerCase();
    if (!termino) return;

    // Elimina acentos del término de búsqueda solo para comparar
    const terminoSinAcentos = termino.normalize('NFD').replace(/[\u0300-\u036f]/g, "");

    $('#searchStatus').text('Buscando...');
    let resultados = [];
    let pendientes = paginas.length;

    paginas.forEach(function (pagina) {
        $.get(pagina, function (data) {
            // Extraer solo el contenido principal
            let contenido = data;
            const inicio = contenido.indexOf('<!-- CONTENIDO PRINCIPAL -->');
            const fin = contenido.indexOf('<!-- FIN CONTENIDO PRINCIPAL -->');
            if (inicio !== -1 && fin !== -1 && fin > inicio) {
                contenido = contenido.substring(inicio, fin);
            }

            // Obtener el título del header (h1 dentro de <header>)
            let titulo = pagina;
            if (pagina === "contacto.html") {
                titulo = "Información de Contacto";
            } else if (pagina === "privacidad.html") {
                titulo = "Privacidad y Términos de Uso";
            } else {
                const headerMatch = data.match(/<header[^>]*>[\s\S]*?<h1[^>]*>(.*?)<\/h1>/i);
                if (headerMatch) {
                    titulo = headerMatch[1].replace(/<[^>]*>/g, '').trim();
                }
            }

            // Eliminar etiquetas HTML para quedarnos solo con el texto
            let textoPlano = contenido.replace(/<[^>]*>/g, ' ');

            // Elimina acentos del texto para buscar
            let textoPlanoSinAcentos = textoPlano.normalize('NFD').replace(/[\u0300-\u036f]/g, "");

            // Buscar todas las coincidencias del término sin acentos
            const regex = new RegExp("(.{0,50})(" + terminoSinAcentos.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ")(.{0,50})", "gi");
            let match;
            while ((match = regex.exec(textoPlanoSinAcentos)) !== null) {
                // Obtener el contexto original (con acentos) usando el índice de la coincidencia
                let start = match.index;
                let end = start + match[0].length;
                let contextoOriginal = textoPlano.substring(start, end);

                // Resaltar SOLO la palabra buscada en el contexto original (con acentos)
                // Creamos una expresión regular que ignore acentos para resaltar el término en el contexto original
                // Para esto, usamos una función auxiliar:
                function escapeRegExp(str) {
                    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                }
                function acentosRegex(str) {
                    // Convierte vocales a clases de equivalencia con y sin acento
                    return escapeRegExp(str)
                        .replace(/a/g, '[aá]')
                        .replace(/e/g, '[eé]')
                        .replace(/i/g, '[ií]')
                        .replace(/o/g, '[oó]')
                        .replace(/u/g, '[uúü]')
                        .replace(/n/g, '[nñ]');
                }
                const palabraRegex = new RegExp(acentosRegex(termino), "gi");
                let contextoResaltado = contextoOriginal.replace(
                    palabraRegex,
                    '<span style="color:#dc3545;font-weight:bold;">$&</span>'
                );

                resultados.push(
                    `<div class="search-card" style="border:1px solid #ccc;border-radius:8px;padding:16px;margin:16px 0;background:#fafaff;">
                                    <div style="font-weight:bold;margin-bottom:8px;">
                                        <a href="${pagina}" target="_blank" style="color:#30297f;text-decoration:underline;font-size:1.3em;">${titulo}</a>
                                    </div>
                                    <div style="color:#222;font-size:1em;">...${contextoResaltado}...</div>
                                </div>`
                );
            }
        }).always(function () {
            pendientes--;
            if (pendientes === 0) {
                if (resultados.length > 0) {
                    $('#searchStatus').html(resultados.join(''));
                } else {
                    $('#searchStatus').text('No se encontró el término en el sitio.');
                }
            }
        });
    });
});

// Permitir buscar con Enter
$('#searchInput').keypress(function (e) {
    if (e.which === 13) $('#searchBtn').click();
});


// Función para buscar en el diccionario
function buscarEnDiccionario(termino, callback) {
    // Normaliza el término buscado
    const terminoNorm = termino.normalize('NFD').replace(/[\u0300-\u036f]/g, "").toLowerCase();
    $.get('informacion/diccionario.txt', function (data) {
        let lineas = data.split('\n').filter(l => l.trim().length > 0 && l.includes(';'));
        let resultado = null;
        for (let l of lineas) {
            let [palabra, definicion] = l.split(';');
            if (palabra) {
                let palabraNorm = palabra.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, "").toLowerCase();
                // Coincidencia parcial (incluye el término en cualquier parte)
                if (palabraNorm.includes(terminoNorm)) {
                    resultado = {
                        palabra: palabra.trim(),
                        definicion: (definicion || '').trim()
                    };
                    break; // Solo la primera coincidencia
                }
            }
        }
        callback(resultado);
    });
}


// Offscreen search form: redirige a busqueda.html?q=termino
document.addEventListener('DOMContentLoaded', function () {
    var offscreenForm = document.getElementById('offscreen-search-form');
    if (offscreenForm) {
        offscreenForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var valor = document.getElementById('offscreen-search-input').value.trim();
            if (valor) {
                window.location.href = 'busqueda.html?q=' + encodeURIComponent(valor);
            }
        });
    }
});


// Footer search form: redirige a busqueda.html?q=termino
document.addEventListener('DOMContentLoaded', function () {
    var footerForm = document.getElementById('footer-search-form');
    if (footerForm) {
        footerForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var valor = document.getElementById('footer-search-input').value.trim();
            if (valor) {
                window.location.href = 'busqueda.html?q=' + encodeURIComponent(valor);
            }
        });
    }

    // Si hay un parámetro q en la URL, rellena el input y lanza la búsqueda
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    if (q) {
        const input = document.getElementById('searchInput');
        if (input) {
            input.value = q;
            setTimeout(function () {
                document.getElementById('searchBtn').click();
            }, 100); // Espera a que todo esté cargado
        }
    }
});


function mostrarResultados(termino) {
    // Elimina acentos del término de búsqueda solo para comparar
    const terminoSinAcentos = termino.normalize('NFD').replace(/[\u0300-\u036f]/g, "");

    $('#searchStatus').text('Buscando...');
    let resultados = [];
    let pendientes = paginas.length;

    // Primero busca en la diccionario
    buscarEnDiccionario(termino, function (diccionarioCoincidencia) {
        // Ahora busca en el resto de páginas
        paginas.forEach(function (pagina) {
            $.get(pagina, function (data) {
                // Extraer solo el contenido principal
                let contenido = data;
                const inicio = contenido.indexOf('<!-- CONTENIDO PRINCIPAL -->');
                const fin = contenido.indexOf('<!-- FIN CONTENIDO PRINCIPAL -->');
                if (inicio !== -1 && fin !== -1 && fin > inicio) {
                    contenido = contenido.substring(inicio, fin);
                }

                // Obtener el título del header (h1 dentro de <header>)
                let titulo = pagina;
                if (pagina === "contacto.html") {
                    titulo = "Información de Contacto";
                } else if (pagina === "privacidad.html") {
                    titulo = "Privacidad y Términos de Uso";
                } else {
                    const headerMatch = data.match(/<header[^>]*>[\s\S]*?<h1[^>]*>(.*?)<\/h1>/i);
                    if (headerMatch) {
                        titulo = headerMatch[1].replace(/<[^>]*>/g, '').trim();
                    }
                }

                // Eliminar etiquetas HTML para quedarnos solo con el texto
                let textoPlano = contenido.replace(/<[^>]*>/g, ' ');

                // Elimina acentos del texto para buscar
                let textoPlanoSinAcentos = textoPlano.normalize('NFD').replace(/[\u0300-\u036f]/g, "");

                // Buscar todas las coincidencias del término sin acentos
                const regex = new RegExp("(.{0,50})(" + terminoSinAcentos.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ")(.{0,50})", "gi");
                let match;
                while ((match = regex.exec(textoPlanoSinAcentos)) !== null) {
                    // Obtener el contexto original (con acentos) usando el índice de la coincidencia
                    let start = match.index;
                    let end = start + match[0].length;
                    let contextoOriginal = textoPlano.substring(start, end);

                    // Resaltar SOLO la palabra buscada en el contexto original (con acentos)
                    function escapeRegExp(str) {
                        return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                    }
                    function acentosRegex(str) {
                        return escapeRegExp(str)
                            .replace(/a/g, '[aá]')
                            .replace(/e/g, '[eé]')
                            .replace(/i/g, '[ií]')
                            .replace(/o/g, '[oó]')
                            .replace(/u/g, '[uúü]')
                            .replace(/n/g, '[nñ]');
                    }
                    const palabraRegex = new RegExp(acentosRegex(termino), "gi");
                    let contextoResaltado = contextoOriginal.replace(
                        palabraRegex,
                        '<span style="color:#dc3545;font-weight:bold;">$&</span>'
                    );

                    resultados.push(
                        `<div class="search-card" style="border:1px solid #ccc;border-radius:8px;padding:16px;margin:16px 0;background:#fafaff;">
                                        <div style="font-weight:bold;margin-bottom:8px;">
                                        <a href="${pagina}" target="_blank" style="color:#30297f;text-decoration:underline;font-size:1.3em;">${titulo}</a>
                                        </div>
                                        <div style="color:#222;font-size:1em;">...${contextoResaltado}...</div>
                                    </div>`
                    );
                }
            }).always(function () {
                pendientes--;
                if (pendientes === 0) {
                    let html = '';
                    // Si hay coincidencia en la diccionario, mostrar primero la tarjeta especial
                    if (diccionarioCoincidencia) {
                        let letra = diccionarioCoincidencia.palabra.trim().charAt(0).normalize('NFD').replace(/[\u0300-\u036f]/g, "").toUpperCase();
                        html += `
                                <div class="search-card diccionario-card-destacada" style="border:2px solid #30297f;background:#e7eaff;border-radius:12px;padding:24px 18px 18px 24px;margin:24px 0 32px 0;box-shadow:0 2px 16px #30297f22;">
                                    <div style="font-size:2em;font-weight:bold;color:#30297f;margin-bottom:8px;">${diccionarioCoincidencia.palabra}</div>
                                    <div style="font-size:1.1em;color:#222;margin-bottom:8px;">${diccionarioCoincidencia.definicion}</div>
                                    <div style="font-size:0.95em;color:#666;">
                                    <a href="diccionario.html#letra-${letra}" style="color:#30297f;text-decoration:underline;font-weight:bold;pointer-events:auto;cursor:pointer;">
                                        Definición del <b>Diccionario Veterinario</b>
                                    </a>
                                    </div>
                                </div>
                `;
                    }
                    if (resultados.length > 0) {
                        html += resultados.join('');
                    } else if (!diccionarioCoincidencia) {
                        html = 'No se encontró el término en el sitio.';
                    }
                    $('#searchStatus').html(html);
                }
            });
        });
    });
}


$('#searchBtn').click(function () {
    let termino = $('#searchInput').val().toLowerCase();
    if (!termino) return;
    mostrarResultados(termino);
});


// Si hay un parámetro q en la URL, rellena el input y lanza la búsqueda
document.addEventListener('DOMContentLoaded', function () {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    if (q) {
        const input = document.getElementById('searchInput');
        if (input) {
            input.value = q;
            setTimeout(function () {
                $('#searchBtn').click();
            }, 100);
        }
    }
});