// Función para obtener el valor de una cookie
function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
}

let productos = [];

$(document).ready(function () {
    $.get('http://localhost:3000/productos', function (data) {
        productos = data; // Almacena los productos
        renderProductos(productos); // Renderiza los productos
    });

});

$(document).ready(function () {
    // Hacer una solicitud AJAX a la API de perfil de usuario
    $.ajax({
        url: 'http://localhost:3000/usuarios/perfil',
        type: 'GET',
        data: {
            username: getCookie('username')
        },
        success: function (data) {
            // Cambiar el mensaje de bienvenida para incluir el nombre del usuario
            $('#mensajebienvenida').text('¡Bienvenido, ' + data.nombre + '!');
            $('#loginbutton1').text('Regresar al perfil');
            $('#loginbutton2').attr('href', 'dashboard.html');
        }
    });
});

function renderProductos(productos) {
    $('#productos').empty(); // Limpia el contenedor de productos
    productos.forEach(function (producto) {
        $('#productos').append(
            '<a href="producto.html?id_producto=' + producto.id_producto + '">' +
            '<div class="card">' +
            '<div class="card-img">' +
            '<img src="' + producto.imageroute + '" alt="' + producto.nombre + '">' +
            '</div>' +
            '<div class="card-info">' +
            '<p class="text-title">' + producto.nombre + '</p>' +
            '<p class="text-body">' + producto.descripcion + '</p>' +
            '</div>' +
            '<div class="card-footer">' +
            '<span class="text-title">' + producto.precio + '€</span>' +
            '<div class="card-button">' +
            '<svg class="svg-icon" fill="#30297f" viewBox="0 0 20 20">' +
            '<path d="M17.72,5.011H8.026c-0.271,0-0.49,0.219-0.49,0.489c0,0.271,0.219,0.489,0.49,0.489h8.962l-1.979,4.773H6.763L4.935,5.343C4.926,5.316,4.897,5.309,4.884,5.286c-0.011-0.024,0-0.051-0.017-0.074C4.833,5.166,4.025,4.081,2.33,3.908C2.068,3.883,1.822,4.075,1.795,4.344C1.767,4.612,1.962,4.853,2.231,4.88c1.143,0.118,1.703,0.738,1.808,0.866l1.91,5.661c0.066,0.199,0.252,0.333,0.463,0.333h8.924c0.116,0,0.22-0.053,0.308-0.128c0.027-0.023,0.042-0.048,0.063-0.076c0.026-0.034,0.063-0.058,0.08-0.099l2.384-5.75c0.062-0.151,0.046-0.323-0.045-0.458C18.036,5.092,17.883,5.011,17.72,5.011z"></path>' +
            '<path d="M8.251,12.386c-1.023,0-1.856,0.834-1.856,1.856s0.833,1.853,1.856,1.853c1.021,0,1.853-0.83,1.853-1.853S9.273,12.386,8.251,12.386z M8.251,15.116c-0.484,0-0.877-0.393-0.877-0.874c0-0.484,0.394-0.878,0.877-0.878c0.482,0,0.875,0.394,0.875,0.878C9.126,14.724,8.733,15.116,8.251,15.116z"></path>' +
            '<path d="M13.972,12.386c-1.022,0-1.855,0.834-1.855,1.856s0.833,1.853,1.855,1.853s1.854-0.83,1.854-1.853S14.994,12.386,13.972,12.386z M13.972,15.116c-0.484,0-0.878-0.393-0.878-0.874c0-0.484,0.394-0.878,0.878-0.878c0.482,0,0.875,0.394,0.875,0.878C14.847,14.724,14.454,15.116,13.972,15.116z"></path>' +
            '</svg>' +
            '</div>' +
            '</div></div></a>');
    });
}

function scrollToRegistroYAnimar() {
    var $registro = $('#registro-aviso-tienda');
    if ($registro.length) {
        // Scroll suave hasta el cuadro
        $('html, body').animate({
            scrollTop: $registro.offset().top - 100
        }, 1000, function () {
            // Detecta si está maximizado y aplica la animación adecuada
            if ($registro.hasClass('maximizado')) {
                $registro.css({
                    'animation': 'letra-movimiento-max 0.7s cubic-bezier(.36,1.56,.64,1) both'
                });
            } else {
                $registro.css({
                    'animation': 'letra-movimiento-min 0.7s cubic-bezier(.36,1.56,.64,1) both'
                });
            }
            setTimeout(function () {
                $registro.css('animation', 'none');
                $registro.css('box-shadow', '0 0 0 4px #f7b731, 0 2px 12px #0002');
                $registro.css('transition', 'box-shadow 0.2s');
                setTimeout(function () {
                    $registro.css('box-shadow', '0 0 0 0 #f7b731, 0 2px 12px #0002');
                }, 350);
                setTimeout(function () {
                    $registro.css('box-shadow', '0 0 0 4px #f7b731, 0 2px 12px #0002');
                }, 700);
                setTimeout(function () {
                    $registro.css('box-shadow', '0 0 0 0 #f7b731, 0 2px 12px #0002');
                }, 1050);
            }, 700);
        });
    }
}

$(document).ready(function () {

    // Añade un evento click a todos los botones .card-button
    $(document).on('click', '.card-button', function (event) {
        event.preventDefault(); // Evita el comportamiento predeterminado del evento de clic

        // Obtén el id del producto del elemento padre
        var id_producto = $(this).closest('a').attr('href').split('=')[1];

        // Hacer una solicitud AJAX a la API de carrito de usuario
        $.ajax({
            url: 'http://localhost:3000/usuarios/carrito',
            type: 'POST',
            data: {
                username: getCookie('username'),
                id_producto: id_producto,
                cantidad: 1 // Asume que la cantidad es 1
            },
            success: function (data) {
                alert('Producto añadido al carrito');
            },
            error: function () {
                alert('Debes iniciar sesión para añadir productos al carrito.');
                scrollToRegistroYAnimar();
            }
        });
    });

});
$('.button-value').click(function () {
    $('.button-value').removeClass('selected'); // Elimina la clase 'selected' de todos los botones
    $(this).addClass('selected'); // Agrega la clase 'selected' al botón clicado

    currentCategory = $(this).data('category'); // Actualiza la categoría actualmente seleccionada
    filterProductos(); // Filtra los productos
});

$('#search').click(function () {
    currentSearch = $('#search-input').val().toLowerCase(); // Actualiza el término de búsqueda actualmente ingresado
    filterProductos(); // Filtra los productos
});

$('#todosboton').click();

var currentCategory = ""; // Categoría actualmente seleccionada
var currentSearch = ""; // Término de búsqueda actualmente ingresado
function filterProductos() {
    var filteredProductos = productos;

    if (currentCategory !== "") { // Si se ha seleccionado una categoría
        filteredProductos = filteredProductos.filter(producto => producto.categoria === currentCategory);
    }

    if (currentSearch !== "") { // Si se ha ingresado un término de búsqueda
        filteredProductos = filteredProductos.filter(producto => producto.nombre.toLowerCase().includes(currentSearch));
    }

    renderProductos(filteredProductos); // Muestra los productos filtrados
}

$(document).ready(function () {
    // Añade un evento click al elemento .icon-wrapper
    $(document).on('click', '.icon-wrapper', function (event) {
        event.preventDefault(); // Evita el comportamiento predeterminado del evento de clic

        // Obtén la cookie del usuario
        const username = getCookie('username');

        // Si el usuario está logueado, redirige al dashboard
        if (username) {
            window.location.href = './dashboard.html?from=carrito';
        } else {
            alert('Debes iniciar sesión para acceder al carrito.');
            scrollToRegistroYAnimar();
        }
    });
});


$('#cerrar-registro-tienda').on('click', function () {
    const $box = $('#registro-aviso-tienda');
    $box.css('animation', 'slideOutLeft 0.5s cubic-bezier(.36,1.56,.64,1) both');
    // Espera a que termine la animación antes de ocultar el elemento
    $box.one('animationend webkitAnimationEnd oAnimationEnd MSAnimationEnd', function () {
        $box.hide();
    });
});
$(document).ready(function () {
    // Comprobar si el usuario está logueado
    if (!getCookie('username')) {
        // Caja minimizable de registro alineada a la izquierda
        const registroHtml = `
            <div id="registro-aviso-tienda" style="background:#white;padding:0;border-radius:10px;margin:24px 0 0px 47px;max-width:420px;box-shadow:0 2px 12px #0002; position:relative; left:0;">
                <div id="registro-header-tienda" style="display:flex;align-items:center;justify-content:space-between;cursor:pointer;padding:14px 18px;">
                    <span id="registro-header-texto-tienda" style="font-size:1.1em;font-weight:bold;cursor:pointer;">
                        ¿No tienes cuenta? Solicita tu registro
                    </span>
                    <button id="registro-toggle-tienda" aria-label="Mostrar/Ocultar" style="background:none;border:none;font-size:1.5em;line-height:1;cursor:pointer;">&#x25BC;</button>
                </div>
                <div id="registro-content-tienda" style="display:none;padding:18px 18px 10px 18px;">
                    <form id="registro-form-tienda">
                        <input type="text" name="nombre" placeholder="Nombre completo" required style="width:90%;margin-bottom:10px;">
                        <input type="email" name="email" placeholder="Correo electrónico" required style="width:90%;margin-bottom:10px;">
                        <input type="tel" name="telefono" placeholder="Teléfono" style="width:90%;margin-bottom:10px;">
                        <input type="text" name="direccion" placeholder="Dirección" style="width:90%;margin-bottom:10px;">
                        <button type="button" id="cerrar-registro-tienda" style="margin-left:10px;background:#ccc;color:#30297f;border:none;padding:8px 18px;border-radius:6px;cursor:pointer;">No, gracias</button>
                        <button type="submit" style="background:#30297f;color:#fff;border:none;padding:8px 18px;border-radius:6px;cursor:pointer;">Solicitar registro</button>
                        <div id="registro-mensaje-tienda" style="margin-top:10px;font-size:0.95em;text-align:center;"></div>
                        <hr style="border: none; border-top: 1px solid #ccc; opacity: 0.4; width: 80%; margin: 24px auto 24px auto;">
                        <p style="margin-top:0px;font-size:0.93em;color:#30297f;text-align:center;">
                            ¿Necesitas más información? Consulta nuestros
                            <a href="privacidad.html" target="_blank" style="color:#0a98f0;text-decoration:underline;">Términos de uso</a>.
                        </p>
                    </form>
                </div>
            </div>
        `;
        $('#titulotienda').after(registroHtml);

        // Maximizar/minimizar caja al hacer clic en el texto o el botón
        $('#registro-toggle-tienda, #registro-header-texto-tienda').on('click', function () {
            const content = $('#registro-content-tienda');
            const icon = $('#registro-toggle-tienda');
            const box = $('#registro-aviso-tienda');
            if (content.is(':visible')) {
                content.slideUp(200);
                icon.html('&#x25BC;');
                box.removeClass('maximizado');
            } else {
                content.slideDown(200);
                icon.html('&#x25B2;');
                box.addClass('maximizado');
            }
        });

        // Al iniciar, el contenido está oculto y la caja no está maximizada
        $('#registro-aviso-tienda').removeClass('maximizado');

        // Al cerrar, pastel y minimizado
        $('#cerrar-registro-tienda').on('click', function () {
            const content = $('#registro-content-tienda');
            const icon = $('#registro-toggle-tienda');
            const box = $('#registro-aviso-tienda');
            content.slideUp(200);
            icon.html('&#x25BC;');
            box.removeClass('maximizado');
        });
        // Enviar formulario
        $('#registro-form-tienda').on('submit', function (e) {
            e.preventDefault();
            var form = e.target;
            var datos = {
                nombre: form.nombre.value,
                email: form.email.value,
                telefono: form.telefono.value,
                direccion: form.direccion.value
            };
            fetch('http://localhost:3000/solicitar-registro', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos)
            })
                .then(res => res.json())
                .then(data => {
                    $('#registro-mensaje-tienda').text(
                        data.status === 'OK'
                            ? 'Solicitud enviada correctamente. Nos pondremos en contacto contigo.'
                            : 'No se pudo enviar la solicitud. Inténtalo más tarde.'
                    );
                    form.reset();
                })
                .catch(() => {
                    $('#registro-mensaje-tienda').text('No se pudo enviar la solicitud. Inténtalo más tarde.');
                });
        });
    }
});

