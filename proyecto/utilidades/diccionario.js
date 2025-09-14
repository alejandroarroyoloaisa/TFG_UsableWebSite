$(document).ready(function () {
    $('#diccionario-list').hide();
    $('#diccionario-loading').show();
    // Cargar y mostrar la diccionario
    $.get('informacion/diccionario.txt', function (data) {
        let lineas = data.split('\n').filter(l => l.trim().length > 0);
        let terminos = lineas.map(l => {
            let [nombre, definicion] = l.split(';');
            return { nombre: nombre.trim(), definicion: (definicion || '').trim() };
        });
        // Ordenar A-Z
        terminos.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es', { sensitivity: 'base' }));

        // Obtener letras únicas
        let letras = [];
        terminos.forEach(t => {
            let letra = t.nombre.charAt(0).toUpperCase();
            if (!letras.includes(letra)) letras.push(letra);
        });

        // Crear índice de letras
        let indiceHtml = `<div id="indice-letras" style="text-align:center;margin-bottom:32px;">`;
        letras.forEach(letra => {
            indiceHtml += `<a href="#letra-${letra}" style="display:inline-block;margin:0 8px;font-size:1.5em;color:#30297f;text-decoration:none;font-weight:bold;transition:.2s;">${letra}</a>`;
        });
        indiceHtml += `</div><hr class="hr-diccionario">`;

        let html = `<div class="diccionario-contenedor" style="padding-left:5%;padding-right:5%;">` + indiceHtml;
        let letraActual = '';
        terminos.forEach((t, idx) => {
            let primeraLetra = t.nombre.charAt(0).toUpperCase();
            if (primeraLetra !== letraActual) {
                letraActual = primeraLetra;
                html += `<div id="letra-${letraActual}" style="font-size:4em;font-weight:bold;color:#30297f;margin-top:32px;margin-bottom:8px;">${letraActual}</div>`;
            }
            html += `
                    <div class="diccionario-card" style="border:1px solid #ccc;border-radius:8px;padding:18px 18px 18px 24px;margin:18px 0;display:flex;align-items:flex-start;justify-content:space-between;gap:24px;background:#f9f9fc;">
                        <div>
                        <div style="font-size:1.3em;font-weight:bold;color:#30297f;">${t.nombre}</div>
                        <div style="margin-top:8px;color:#222;">${t.definicion}</div>
                        </div>
                        <div>
                        <button class="btn-coincidencias" data-termino="${encodeURIComponent(t.nombre)}" style="background:#30297f;color:#fff;padding:8px 16px;border:none;border-radius:6px;cursor:pointer;transition:background 0.2s;">Ver coincidencias</button>
                        <div class="coincidencias-list" style="display:none;margin-top:10px;max-width:350px;"></div>
                        </div>
                    </div>
                    `;
        });
        html += `</div>`;
        $('#diccionario-list').html(html);

        // Comprobar coincidencias para cada término 
        const paginas = [
            "mascotas.html", "perros.html", "gatos.html", "exoticos.html", "serviciosmedicos.html", "ecografia.html", "hospital.html", "cirugia.html", "radiologia.html", "laboratorio.html", "consulta.html", "prevencion.html", "cuidadobienestar.html", "contacto.html", "privacidad.html"
        ];
        let totalBotones = $('.btn-coincidencias').length;
        let botonesComprobados = 0;

        $('.btn-coincidencias').each(function () {
            const $btn = $(this);
            const termino = decodeURIComponent($btn.data('termino'));
            let coincidencias = 0;
            let pendientes = paginas.length;
            paginas.forEach(function (pagina) {
                $.get(pagina, function (data) {
                    let contenido = data;
                    const inicio = contenido.indexOf('<!-- CONTENIDO PRINCIPAL -->');
                    const fin = contenido.indexOf('<!-- FIN CONTENIDO PRINCIPAL -->');
                    if (inicio !== -1 && fin !== -1 && fin > inicio) {
                        contenido = contenido.substring(inicio, fin);
                    }
                    let textoPlano = contenido.replace(/<[^>]*>/g, ' ');
                    let textoPlanoSinAcentos = textoPlano.normalize('NFD').replace(/[\u0300-\u036f]/g, "");
                    let terminoSinAcentos = termino.normalize('NFD').replace(/[\u0300-\u036f]/g, "");
                    const regex = new RegExp(terminoSinAcentos.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), "gi");
                    if (regex.test(textoPlanoSinAcentos)) {
                        coincidencias++;
                    }
                }).always(function () {
                    pendientes--;
                    if (pendientes === 0) {
                        if (coincidencias === 0) {
                            $btn.prop('disabled', true)
                                .css({ 'background': '#ccc', 'color': '#fff', 'cursor': 'not-allowed' })
                                .text('No hay coincidencias en la página');
                        } else {
                            $btn.addClass('coincidencias-disponibles');
                        }
                        botonesComprobados++;
                        // Cuando todos los botones estén comprobados, mostrar el índice y ocultar el loading
                        if (botonesComprobados === totalBotones) {
                            $('#diccionario-loading').hide();
                            $('#diccionario-list').show();
                        }
                    }
                });
            });
        });

        // Manejar el botón de coincidencias solo si hay coincidencias
        $(document).on('click', '.btn-coincidencias.coincidencias-disponibles', function () {
            let $btn = $(this);
            let $list = $btn.siblings('.coincidencias-list');
            if ($list.is(':visible')) {
                $list.slideUp();
                $btn.text('Ver coincidencias');
                return;
            }
            $btn.text('Ocultar coincidencias');
            $list.html('Buscando...');
            $list.slideDown();

            // Buscar coincidencias en el sitio (como en busqueda.html)
            const paginas = [
                "mascotas.html", "perros.html", "gatos.html", "exoticos.html", "serviciosmedicos.html", "ecografia.html", "hospital.html", "cirugia.html", "radiologia.html", "laboratorio.html", "consulta.html", "prevencion.html", "cuidadobienestar.html", "contacto.html", "privacidad.html"
            ];
            let termino = decodeURIComponent($btn.data('termino'));
            let terminoSinAcentos = termino.normalize('NFD').replace(/[\u0300-\u036f]/g, "");
            let resultados = [];
            let pendientes = paginas.length;

            paginas.forEach(function (pagina) {
                $.get(pagina, function (data) {
                    let contenido = data;
                    const inicio = contenido.indexOf('<!-- CONTENIDO PRINCIPAL -->');
                    const fin = contenido.indexOf('<!-- FIN CONTENIDO PRINCIPAL -->');
                    if (inicio !== -1 && fin !== -1 && fin > inicio) {
                        contenido = contenido.substring(inicio, fin);
                    }
                    let titulo = pagina;
                    const headerMatch = data.match(/<header[^>]*>[\s\S]*?<h1[^>]*>(.*?)<\/h1>/i);
                    if (headerMatch) {
                        titulo = headerMatch[1].replace(/<[^>]*>/g, '').trim();
                    }
                    let textoPlano = contenido.replace(/<[^>]*>/g, ' ');
                    let textoPlanoSinAcentos = textoPlano.normalize('NFD').replace(/[\u0300-\u036f]/g, "");
                    const regex = new RegExp("(.{0,50})(" + terminoSinAcentos.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ")(.{0,50})", "gi");
                    let match;
                    while ((match = regex.exec(textoPlanoSinAcentos)) !== null) {
                        let start = match.index;
                        let end = start + match[0].length;
                        let contextoOriginal = textoPlano.substring(start, end);
                        function escapeRegExp(str) { return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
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
                            `<div class="diccionario-card" style="border:1px solid #ccc;border-radius:8px;padding:16px 18px 16px 24px;margin:16px 0;display:block;background:#fafaff;">
                                <div style="font-weight:bold;margin-bottom:8px;">
                                    <a href="${pagina}" target="_blank" style="color:#30297f;text-decoration:underline;font-size:1.1em;">${titulo}</a>
                                </div>
                                <div style="color:#222;font-size:0.98em;">...${contextoResaltado}...</div>
                            </div>`
                        );
                    }
                }).always(function () {
                    pendientes--;
                    if (pendientes === 0) {
                        if (resultados.length > 0) {
                            $list.html(resultados.join(''));
                        } else {
                            $list.html('<span style="color:#888;">No se encontraron coincidencias en el sitio.</span>');
                        }
                    }
                });
            });
        });
    });
});




document.addEventListener('DOMContentLoaded', function () {
    // Espera a que el índice y los términos estén generados y visibles
    function scrollToHashIfNeeded() {
        if (window.location.hash && window.location.hash.startsWith('#letra-')) {
            var target = document.querySelector(window.location.hash);
            if (target) {
                // Eliminar animación previa si existe
                target.classList.remove('letra-animada');
                // Calcular posición y hacer scroll con offset de 10px arriba
                var rect = target.getBoundingClientRect();
                var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                var offset = rect.top + scrollTop - 60;
                window.scrollTo({ top: offset, behavior: "smooth" });
                // Añadir animación
                setTimeout(function () {
                    target.classList.add('letra-animada');
                    setTimeout(function () {
                        target.classList.remove('letra-animada');
                    }, 1200);
                }, 400); // Espera a que termine el scroll suave
            }
        }
    }
    // Si se usa jQuery para mostrar el índice, espera a que esté visible
    if (window.$ && $('#diccionario-list').length) {
        var observer = new MutationObserver(function () {
            if ($('#diccionario-list').is(':visible')) {
                scrollToHashIfNeeded();
                observer.disconnect();
            }
        });
        observer.observe(document.body, { childList: true, subtree: true });
    } else {
        // Si no se usa jQuery, intenta tras un pequeño retardo
        setTimeout(scrollToHashIfNeeded, 600);
    }
});


$(document).ready(function () {
    // Interceptar clics en el índice de letras
    $('#diccionario-list').on('click', '#indice-letras a', function (e) {
        e.preventDefault();
        var targetId = $(this).attr('href').replace('#', '');
        var $target = $('#' + targetId);
        if ($target.length) {
            // Eliminar animación previa si existe
            $target.removeClass('letra-animada');
            // Calcular posición y hacer scroll con offset de 10px arriba
            var offset = $target.offset().top - 100;
            $('html, body').animate({ scrollTop: offset }, 400, function () {
                // Añadir animación
                $target.addClass('letra-animada');
                setTimeout(function () {
                    $target.removeClass('letra-animada');
                }, 1200);
            });
        }
    });
});