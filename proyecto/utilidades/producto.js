
$(document).ready(function () {
    var urlParams = new URLSearchParams(window.location.search);
    var id_producto = urlParams.get('id_producto');

    $.get('http://localhost:3000/productos/' + id_producto, function (producto) {
        $('#productos').append('<div class="producto">' +
            '<img src="' + producto.imageroute + '" alt="' + producto.nombre + '">' +
            '<div class="producto-info">' +
            '<h2>' + producto.nombre + '</h2>' +
            '<hr>' +
            '<p>Descripción: ' + producto.descripcion + '</p>' +
            '<div class="product-actions">' +
            '<div class="precio">Precio: ' + producto.precio + '</div>' +
            '<div class="product-quantity-container">' +
            '<label for="product-quantity">Cantidad</label>' +
            '<input type="number" id="product-quantity" min="1" value="1" class="product-quantity">' +
            '</div>' +
            '<button class="add-to-cart-btn">' +
            '<svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="#30297f" class="bi bi-cart2" viewBox="0 0 16 16">' +
            '<path d="M0 2.5A.5.5 0 0 1 .5 2H2a.5.5 0 0 1 .485.379L2.89 4H14.5a.5.5 0 0 1 .485.621l-1.5 6A.5.5 0 0 1 13 11H4a.5.5 0 0 1-.485-.379L1.61 3H.5a.5.5 0 0 1-.5-.5M3.14 5l1.25 5h8.22l1.25-5zM5 13a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0m9-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0"/>' +
            '</svg>' +
            '</button>' +
            '</div></div>');
        $('.breadcrumb').append('<li>' + producto.categoria + '</li>'
            + '<li>' + producto.nombre + '</li>'
        );
    });
});


// Función para obtener el valor de una cookie
function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
}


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



$(document).ready(function () {
    // Añade un evento click al botón .add-to-cart-btn
    $(document).on('click', '.add-to-cart-btn', function (event) {
        event.preventDefault(); // Evita el comportamiento predeterminado del evento de clic

        // Obtén el id del producto de la URL
        var urlParams = new URLSearchParams(window.location.search);
        var id_producto = urlParams.get('id_producto');

        // Obtén la cantidad del input .product-quantity
        var cantidad = $('.product-quantity').val();

        // Hacer una solicitud AJAX a la API de carrito de usuario
        $.ajax({
            url: 'http://localhost:3000/usuarios/carrito',
            type: 'POST',
            data: {
                username: getCookie('username'),
                id_producto: id_producto,
                cantidad: cantidad
            },
            success: function (data) {
                alert('Producto añadido al carrito');
            },
            error: function () {
                alert('Debes iniciar sesión para añadir productos al carrito.');
            }
        });
    });
});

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
        }
    });
});