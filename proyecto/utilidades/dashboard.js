
function test() {
    var tabsNewAnim = $('#navbarSupportedContent');
    var selectorNewAnim = $('#navbarSupportedContent').find('li').length;
    var activeItemNewAnim = tabsNewAnim.find('.active');
    var activeWidthNewAnimHeight = activeItemNewAnim.innerHeight();
    var activeWidthNewAnimWidth = activeItemNewAnim.innerWidth();
    var itemPosNewAnimTop = activeItemNewAnim.position();
    var itemPosNewAnimLeft = activeItemNewAnim.position();
    $(".hori-selector").css({
        "top": itemPosNewAnimTop.top + "px",
        "left": itemPosNewAnimLeft.left + "px",
        "height": activeWidthNewAnimHeight + "px",
        "width": activeWidthNewAnimWidth + "px"
    });
    $("#navbarSupportedContent").on("click", "li", function (e) {
        $('#navbarSupportedContent ul li').removeClass("active");
        $(this).addClass('active');
        var activeWidthNewAnimHeight = $(this).innerHeight();
        var activeWidthNewAnimWidth = $(this).innerWidth();
        var itemPosNewAnimTop = $(this).position();
        var itemPosNewAnimLeft = $(this).position();
        $(".hori-selector").css({
            "top": itemPosNewAnimTop.top + "px",
            "left": itemPosNewAnimLeft.left + "px",
            "height": activeWidthNewAnimHeight + "px",
            "width": activeWidthNewAnimWidth + "px"
        });
    });
}
$(document).ready(function () {
    setTimeout(function () { test(); });
});
$(window).on('resize', function () {
    setTimeout(function () { test(); }, 500);
});
$(".navbar-toggler").click(function () {
    $(".navbar-collapse").slideToggle(300);
    setTimeout(function () { test(); });
});



jQuery(document).ready(function ($) {

    var path = window.location.pathname.split("/").pop();


    if (path == '') {
        path = 'index.html';
    }

    var target = $('#navbarSupportedContent ul li a[href="' + path + '"]');

    target.parent().addClass('active');
});



$(document).ready(function () {

    // Obtén el parámetro 'from' de la URL
    var urlParams = new URLSearchParams(window.location.search);
    var from = urlParams.get('from');

    // Elimina la clase 'active' del elemento de menú actualmente activo
    $('.nav-item.active').removeClass('active');

    // Si el usuario llegó desde el carrito, activa el elemento de menú del carrito
    if (from === 'carrito') {
        $('#carrito-link').parent('.nav-item').addClass('active');
    } else {
        // Si el usuario llegó desde cualquier otro lugar, activa el elemento de menú de mascotas
        $('#mascotas-link').parent('.nav-item').addClass('active');
    }
});


// Función para obtener el valor de una cookie
function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
}
// Función para borrar una cookie
function deleteCookie(name) {
    document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
}
// Obtener el valor de la cookie 'username'
const username = getCookie('username');

// Actualizar el nombre de usuario en el título de la página
document.getElementById('username').innerText = username;


// Agregar un controlador de eventos al botón de cerrar sesión
document.getElementById('logout-button').addEventListener('click', function () {
    deleteCookie('username');
    window.location.href = 'login.html';
});

document.getElementById('tienda-button').addEventListener('click', function () {
    window.location.href = 'tienda.html';
});

document.getElementById('regresar-button').addEventListener('click', function () {
    window.location.href = 'inicio.html';
});

// Función para borrar el contenido de todas las secciones
function clearSections() {
    $('#mascotas').html('');
    $('#pedidos').html('');
    $('#perfil').html('');
    $('#carrito').html('');
    $('#citas').html('');

    var calendarioScript = document.getElementById('calendario-script');
    if (calendarioScript) {
        calendarioScript.remove();
    }
    var selectedDayBox = document.getElementById('selected-day-box');
    if (selectedDayBox) {
        selectedDayBox.remove();
    }
    var leftbox = document.getElementById('left-box');
    if (leftbox) {
        leftbox.remove();
    }
}


document.getElementById('citas-link').addEventListener('click', function () {
    clearSections();
    var script = document.createElement('script');
    script.src = './utilidades/calendario.js';
    script.id = 'calendario-script';
    script.onload = function () {
        initCalendar();
    };
    document.body.appendChild(script);
    var citasDiv = document.getElementById('citas');
    citasDiv.innerHTML = `
        <div class="container">
            <div class="header">
                <div class="left-arrow">&nbsp;&nbsp;&nbsp;&nbsp;<</div>
                <div class="month-container">
                <div class="month-name"></div>
                </div>
                <div class="right-arrow">>&nbsp;&nbsp;&nbsp;&nbsp;</div>
            </div><!--close .header -->
            <div class="mon-sun-container">
                <div class="day-name"><p class="day-name-text">&nbsp;&nbsp;DOM</p></div>
                <div class="day-name"><p class="day-name-text">&nbsp;&nbsp;LUN</p></div>
                <div class="day-name"><p class="day-name-text">&nbsp;&nbsp;MAR</p></div>
                <div class="day-name"><p class="day-name-text">&nbsp;&nbsp;MIE</p></div>
                <div class="day-name"><p class="day-name-text">&nbsp;&nbsp;JUE</p></div>
                <div class="day-name"><p class="day-name-text">&nbsp;&nbsp;VIE</p></div>
                <div class="day-name"><p class="day-name-text">&nbsp;&nbsp;SÁB</p></div>
            </div>
            <div class="calendar-container">
                <!--     <div class="calender-day"></div>
                    <div class="calender-day"></div>
                    <div class="calender-day"></div>
                    <div class="calender-day">1</div>
                    <div class="calender-day">2</div>
                    <div class="calender-day">3</div>
                    <div class="calender-day">4</div>
                    <div class="calender-day">5</div>
                    <div class="calender-day">6</div>
                    <div class="calender-day">7</div>
                    <div class="calender-day">8</div>
                    <div class="calender-day">9</div>
                    <div class="calender-day">10</div>
                    <div class="calender-day">11</div>
                    <div class="calender-day">12</div>
                    <div class="calender-day">13</div>
                    <div class="calender-day">14</div>
                    <div class="calender-day">15</div>
                    <div class="calender-day">16</div>
                    <div class="calender-day">17</div>
                    <div class="calender-day">18</div>
                    <div class="calender-day">19</div>
                    <div class="calender-day">20</div>
                    <div class="calender-day">21</div>
                    <div class="calender-day">22</div>
                    <div class="calender-day">23</div>
                    <div class="calender-day">24</div>
                    <div class="calender-day">25</div>
                    <div class="calender-day">26</div>
                    <div class="calender-day">27</div>
                    <div class="calender-day">28</div>
                    <div class="calender-day">29</div>
                    <div class="calender-day">30</div>
                    <div class="calender-day">31</div> -->
            </div>
        </div>
        `;
});

document.getElementById('perfil-link').addEventListener('click', function () {
    clearSections();
    // Hacer una solicitud AJAX a la API de perfil de usuario
    $.ajax({
        url: 'http://localhost:3000/usuarios/perfil',
        type: 'GET',
        data: {
            username: getCookie('username')
        },
        success: function (data) {
            var table = $('<table class="table table-striped"></table>');
            var thead = $('<thead></thead>');
            var headerRow = $('<tr></tr>');
            headerRow.append('<th>Nombre</th>');
            headerRow.append('<th>Dirección</th>');
            headerRow.append('<th>Teléfono</th>');
            headerRow.append('<th>Número de mascotas</th>');
            headerRow.append('<th>Número de pedidos</th>');
            thead.append(headerRow);
            table.append(thead);

            var tbody = $('<tbody></tbody>');
            var row = $('<tr></tr>');
            row.append('<td>' + data.nombre + '</td>');
            row.append('<td>' + data.direccion + '</td>');
            row.append('<td>' + data.numero_telefono + '</td>');
            row.append('<td>' + data.mascotas.length + '</td>');
            row.append('<td>' + data.pedidos.length + '</td>');
            tbody.append(row);
            table.append(tbody);

            $('#perfil').html(table);
        }
    });
});
// Agregar un controlador de eventos al enlace "Mascotas"
document.getElementById('mascotas-link').addEventListener('click', function () {
    clearSections();
    // Hacer una solicitud AJAX a la API de mascotas
    $.ajax({
        url: 'http://localhost:3000/usuarios/mascotas',
        type: 'GET',
        data: {
            username: getCookie('username')
        },
        success: function (data) {
            var table = $('<table class="table table-striped"></table>');
            var thead = $('<thead></thead>');
            var headerRow = $('<tr></tr>');
            headerRow.append('<th>Nombre</th>');
            headerRow.append('<th>Tipo</th>');
            headerRow.append('<th>Edad</th>');
            headerRow.append('<th>Peso</th>');
            headerRow.append('<th>Citas</th>');
            thead.append(headerRow);
            table.append(thead);

            var tbody = $('<tbody></tbody>');
            data.forEach(function (pet) {
                if (pet.cita) {
                    pet.cita.forEach(function (cita, index) {
                        var row = $('<tr></tr>');
                        if (index === 0) {
                            row.append('<td rowspan="' + pet.cita.length + '">' + pet.nombre + '</td>');
                            row.append('<td rowspan="' + pet.cita.length + '">' + pet.tipo + '</td>');
                            row.append('<td rowspan="' + pet.cita.length + '">' + pet.edad + '</td>');
                            row.append('<td rowspan="' + pet.cita.length + '">' + pet.peso + '</td>');
                        }
                        var citaCell = $('<td style="max-width: 180px; min-width: 120px; word-break: break-word; white-space: normal;"></td>');
                        citaCell.append('ID: ' + cita.id_cita + '<br>Fecha: ' + cita.fecha + '<br>Descripción: ' + cita.descripcion);
                        row.append(citaCell);
                        tbody.append(row);
                    });
                } else {
                    var row = $('<tr></tr>');
                    row.append('<td>' + pet.nombre + '</td>');
                    row.append('<td>' + pet.tipo + '</td>');
                    row.append('<td>' + pet.edad + '</td>');
                    row.append('<td>' + pet.peso + '</td>');
                    var citaCell = $('<td></td>');
                    citaCell.append('<p>No hay citas disponibles</p>');
                    row.append(citaCell);
                    tbody.append(row);
                }
            });
            table.append(tbody);

            $('#mascotas').html(table);
        }
    });
});



document.getElementById('pedidos-link').addEventListener('click', function () {
    clearSections();
    // Hacer una solicitud AJAX a la API de pedidos
    $.ajax({
        url: 'http://localhost:3000/usuarios/pedidos',
        type: 'GET',
        data: {
            username: getCookie('username')
        },
        success: function (data) {
            var table = $('<table class="table table-striped"></table>');
            var thead = $('<thead></thead>');
            var headerRow = $('<tr></tr>');
            headerRow.append('<th>ID Pedido</th>');
            headerRow.append('<th>Fecha</th>');
            headerRow.append('<th>Precio Total</th>');
            headerRow.append('<th>Productos</th>');
            thead.append(headerRow);
            table.append(thead);

            var tbody = $('<tbody></tbody>');
            data.forEach(function (pedido) {
                var row = $('<tr></tr>');
                row.append('<td>' + pedido.id_pedido + '</td>');
                row.append('<td>' + pedido.fecha + '</td>');
                row.append('<td>' + pedido.precio_total + '</td>');
                var productosCell = $('<td></td>');
                var productosTable = $('<table></table>');
                pedido.productos.forEach(function (producto) {
                    // Hacer una solicitud AJAX a la API de productos para obtener la información del producto
                    $.ajax({
                        url: 'http://localhost:3000/productos/' + producto.id_producto,
                        type: 'GET',
                        success: function (productoData) {
                            var productoRow = $('<tr></tr>');
                            var productoInfo = $('<td></td>');
                            productoInfo.append('ID Producto: ' + productoData.id_producto + '<br>' + productoData.nombre + '<br>Cantidad: ' + producto.cantidad + '<br>Precio: ' + productoData.precio + '<br>');
                            var img = $('<td><a href="/producto.html?id_producto=' + productoData.id_producto + '" target="_blank"><img src="' + productoData.imageroute + '" alt="Imagen del producto" class="producto-imagen"></a></td>');
                            productoRow.append(productoInfo);
                            productoRow.append(img);
                            productosTable.append(productoRow);
                        }
                    });
                });
                productosCell.append(productosTable);
                row.append(productosCell);
                tbody.append(row);
            });
            table.append(tbody);

            $('#pedidos').html(table);
        },
        error: function (jqXHR, textStatus, errorThrown) {
            if (jqXHR.status === 404) {
                $('#pedidos').html('<p class="left-padding">Todavía no se realizaron pedidos en esta cuenta.</p>');
            } else {
                $('#pedidos').html('<p>Ha ocurrido un error al recuperar los pedidos.</p>');
            }
        }
    });
});


document.getElementById('carrito-link').addEventListener('click', function () {
    clearSections();
    // Hacer una solicitud AJAX a la API del carrito
    $.ajax({
        url: 'http://localhost:3000/usuarios/carrito',
        type: 'GET',
        data: {
            username: getCookie('username')
        },
        success: function (data) {
            if (data.length === 0) {
                // Si el carrito está vacío, muestra un mensaje en lugar de la tabla
                $('#carrito').html('<p class="left-padding">El carrito está vacío.</p>');
            } else {
                var table = $('<table class="table table-striped"></table>');
                var tbody = $('<tbody></tbody>');
                var total = 0;
                var requests = data.map(function (item) {
                    return $.ajax({
                        url: 'http://localhost:3000/productos/' + item.id_producto,
                        type: 'GET',
                        success: function (producto) {
                            var row = $('<tr></tr>');
                            var img = $('<td style="text-align: center;"><a href="/producto.html?id_producto=' + producto.id_producto + '" target="_blank"><img src="' + producto.imageroute + '" alt="Imagen del producto" class="producto-imagen"></a></td>');
                            row.append(img);
                            row.append('<td>' + producto.nombre + '</td>');
                            row.append('<td>' + producto.precio + '€' + '</td>');
                            var cantidadInput = $('<td><input type="number" value="' + item.cantidad + '" min="1" style="width: 50px;"></td>');
                            var precioTotalCell = $('<td>' + (item.cantidad * producto.precio) + '€' + '</td>');
                            total += item.cantidad * producto.precio;
                            cantidadInput.find('input').change(function () {
                                var oldQuantity = item.cantidad;
                                var newQuantity = $(this).val();
                                updateQuantity(item.id_producto, newQuantity);
                                precioTotalCell.text((newQuantity * producto.precio).toFixed(2) + '€');
                                total = total - (oldQuantity * producto.precio) + (newQuantity * producto.precio);
                                $('#totalValue').text(total.toFixed(2) + '€');
                                item.cantidad = newQuantity;
                            });
                            row.append(cantidadInput);
                            row.append(precioTotalCell);
                            var deleteButton = $('<td style="text-align: center;"><button class="btn btn-danger" style="background-color: #dc3545; border-color: #dc3545; color: white;">Eliminar</button></td>');
                            deleteButton.click(function () {
                                $.ajax({
                                    url: 'http://localhost:3000/usuarios/carrito',
                                    type: 'DELETE',
                                    data: {
                                        username: getCookie('username'),
                                        id_producto: item.id_producto
                                    },
                                    success: function () {
                                        row.remove();
                                        total -= item.cantidad * producto.precio;
                                        $('#totalValue').text(total + '€');
                                    },
                                    error: function () {
                                        alert('Error al eliminar el producto del carrito');
                                    }
                                });
                            });
                            row.append(deleteButton);
                            tbody.append(row);
                        }
                    });
                });
                $.when.apply($, requests).done(function () {
                    $('#totalValue').text(total.toFixed(2) + '€');
                });
                table.append(tbody);
                var tfoot = $('<tfoot></tfoot>');
                var totalRow = $('<tr></tr>');
                var totalCell = $('<td colspan="4">Total: </td>');
                var totalValueCell = $('<td id="totalValue">' + total + '€' + '</td>');
                var buyButtonCell = $('<td style="text-align: center;"><button id="buyButton" style="background-color: #4CAF50; color: white; border: none; padding: 15px 32px; text-align: center; text-decoration: none; display: inline-block; font-size: 16px;">Comprar</button></td>');
                totalRow.append(totalCell);
                totalRow.append(totalValueCell);
                totalRow.append(buyButtonCell);
                tfoot.append(totalRow);
                table.append(tfoot);
                $('#carrito').append(table);
            }
        },
        error: function () {
            $('#carrito').html('<p>Ha ocurrido un error al recuperar el carrito.</p>');
        }
    });
});

$(document).ready(function () {
    if ($('#carrito-link').parent('.nav-item').hasClass('active')) {
        document.getElementById('carrito-link').click();
    } else {
        document.getElementById('mascotas-link').click();
    }
});


function updateQuantity(id_producto, newQuantity) {
    $.ajax({
        url: 'http://localhost:3000/usuarios/carrito',
        type: 'PUT',
        data: {
            username: getCookie('username'),
            id_producto: id_producto,
            cantidad: newQuantity
        },
        success: function () {
            console.log('Cantidad actualizada');
        },
        error: function () {
            alert('Error al actualizar la cantidad del producto en el carrito');
        }
    });
}

$(document).ready(function () {
    $(document).on('click', '#buyButton', function () {
        var username = getCookie('username');
        var fecha = new Date().toISOString().slice(0, 10); // Obtiene la fecha actual en formato YYYY-MM-DD
        var productos = [];

        // Primero, obtenemos los productos del carrito
        $.ajax({
            url: 'http://localhost:3000/usuarios/carrito',
            type: 'GET',
            data: {
                username: username
            },
            success: function (carrito) {
                // Añadimos los productos del carrito al array productos
                var requests = carrito.map(function (item) {
                    return $.ajax({
                        url: 'http://localhost:3000/productos/' + item.id_producto,
                        type: 'GET',
                        success: function (producto) {
                            productos.push({
                                id_producto: item.id_producto,
                                cantidad: parseFloat(item.cantidad),
                                precio: parseFloat(producto.precio)
                            });
                        }
                    });
                });

                // Cuando todas las solicitudes se hayan completado
                $.when.apply($, requests).done(function () {
                    var total = 0;
                    $.each(productos, function (index, producto) {
                        total += parseFloat(producto.cantidad) * parseFloat(producto.precio);
                    });

                    // Luego, creamos el nuevo pedido
                    $.ajax({
                        url: 'http://localhost:3000/usuarios/pedidos',
                        type: 'POST',
                        data: {
                            username: username,
                            pedido: {
                                id_pedido: Date.now(), // Usamos el timestamp como id_pedido
                                fecha: fecha,
                                precio_total: total,
                                productos: productos
                            }
                        },
                        success: function () {
                            alert('Pedido realizado con éxito');

                            // Borramos el carrito
                            $.ajax({
                                url: 'http://localhost:3000/usuarios/carritocompleto',
                                type: 'DELETE',
                                data: {
                                    username: username
                                },
                                success: function () {
                                    alert('Carrito borrado con éxito');
                                    location.reload();
                                }
                            });
                        }
                    });
                });
            }
        });
    });
});

const isAdmin = username === 'admin';

function initChat() {
    // Header del chat con botón minimizar
    let chatHeader = `
                    <div id="chat-header">
                        <span id="chat-title">Chat</span>
                        <button id="chat-minimize-btn" title="Minimizar">&#8211;</button>
                    </div>
                    <div id="chat-body"></div>
                `;
    $('#chat-container').html(chatHeader);

    // Aparece minimizado por defecto
    $('#chat-container').addClass('minimized');

    // Evento minimizar/maximizar
    $('#chat-minimize-btn').off('click').on('click', function (e) {
        e.stopPropagation();
        $('#chat-container').toggleClass('minimized');
    });
    $('#chat-header').off('click').on('click', function (e) {
        if ($(e.target).attr('id') !== 'chat-minimize-btn') {
            $('#chat-container').toggleClass('minimized');
        }
    });

    function renderChatContent(html) {
        $('#chat-body').html(html);
    }

    if (isAdmin) {
        // Solo lista de conversaciones al inicio
        $.get('http://localhost:3000/usuarios', function (users) {
            let html = `<div id="chat-listasolo" style="min-width:120px;">
                                    <h3 style="font-size:1.1em;">Conversaciones</h3>
                                    <ul id="chat-user-list" style="list-style:none;padding:0;">`;
            users.forEach(u => {
                if (u.username !== 'admin') {
                    html += `<li style="margin-bottom:10px;">
                                        <button class="chat-user-btn" data-user="${u.username}" data-nombre="${u.nombre}" style="width:100%;padding:6px 8px;border-radius:6px;border:1px solid #ccc;background:#f5f5fa;cursor:pointer;font-size:0.95em;">${u.nombre} (${u.username})</button>
                                        </li>`;
                }
            });
            html += `</ul></div>`;
            renderChatContent(html);

            $('.chat-user-btn').click(function () {
                const otherUser = $(this).data('user');
                const nombre = $(this).data('nombre');
                // Cambia el título del chat
                $('#chat-title').text('Chat con ' + nombre);
                // Oculta la lista y muestra el chat-window
                $('#chat-body').html(`<div id="chat-window" style="width:100%;"></div>
                                                    <button id="volver-lista" style="margin:12px 0 0 0;float:right;background:#eee;border-radius:6px;border:1px solid #ccc;padding:6px 16px;cursor:pointer;">Volver a conversaciones</button>`);
                cargarMensajes(username, otherUser);

                // Botón para volver a la lista
                $('#volver-lista').off('click').on('click', function () {
                    $('#chat-title').text('Chat');
                    initChat();
                });
            });
        });
    } else {
        // Usuario normal: solo el chat, sin lista de conversaciones
        $('#chat-title').text('Chat con Veterinario');
        let html = `<div id="chat-window" style="width:100%;"></div>`;
        renderChatContent(html);
        cargarMensajes(username, 'admin');
    }
}

$(document).ready(function () {
    initChat();
});

function cargarMensajes(usuario1, usuario2) {
    $('#chat-window').html('<div style="padding:20px;">Cargando mensajes...</div>');
    $.get('http://localhost:3000/chat/mensajes', { usuario1, usuario2 }, function (mensajes) {
        // Añadimos un id al contenedor para poder hacer scroll
        let chatHtml = `<div id="chat-messages-scroll" style="border:1px solid #ccc;border-radius:8px;padding:12px 16px;min-height:180px;max-height:300px;overflow-y:auto;background:#fff;margin-bottom:12px;">`;
        let lastFecha = null;
        let newMsgSeparatorInserted = false;

        // Encuentra el índice del primer mensaje nuevo (no leído, recibido)
        const firstNuevoIdx = mensajes.findIndex(
            msg => msg.emisor === usuario2 && msg.receptor === usuario1 && msg.leido === false
        );

        mensajes.forEach((msg, idx) => {
            // Si cambia el día, añade un <hr> y la fecha centrada
            if (msg.fecha !== lastFecha) {
                if (lastFecha !== null) {
                    chatHtml += `<hr class="hr-chat-day">`;
                }
                chatHtml += `<div style="text-align:center;margin:18px 0 10px 0;color:#888;font-size:0.98em;font-weight:500;">${msg.fecha}</div>`;
                lastFecha = msg.fecha;
            }

            // Inserta el separador antes del primer mensaje nuevo
            if (!newMsgSeparatorInserted && idx === firstNuevoIdx && firstNuevoIdx !== -1) {
                chatHtml += `
                                <div id="scroll-nuevo" style="display:flex;align-items:center;justify-content:center;margin:18px 0;">
                                    <hr style="flex:1;border:none;border-top:2px solid #dc3545;opacity:0.5;">
                                    <span style="color:#dc3545;font-weight:bold;padding:0 16px;display:flex;align-items:center;gap:8px;">
                                        <span style="font-size:1.2em;">&#8595;&#8595;</span>
                                        MENSAJES NUEVOS
                                        <span style="font-size:1.2em;">&#8595;&#8595;</span>
                                    </span>
                                    <hr style="flex:1;border:none;border-top:2px solid #dc3545;opacity:0.5;">
                                </div>
                            `;
                newMsgSeparatorInserted = true;
            }

            const align = msg.emisor === usuario1 ? 'right' : 'left';
            let nombreEmisor = msg.emisor === 'admin' ? 'Veterinario' : (msg.emisor === usuario1 ? 'Tú' : msg.emisor);

            // Tics solo para los mensajes que yo envío
            let tics = '';
            if (msg.emisor === usuario1) {
                if (msg.leido) {
                    tics = `<span style="color:#2196f3;margin-left:6px;font-size:1.1em;">&#10003;&#10003;</span>`;
                } else {
                    tics = `<span style="color:#888;margin-left:6px;font-size:1.1em;">&#10003;</span>`;
                }
            }

            chatHtml += `<div style="margin-bottom:8px;text-align:${align};">
                                        <span style="display:inline-block;background:${align === 'right' ? '#e7eaff' : '#f5f5fa'};padding:6px 12px;border-radius:8px;">
                                            <b>${nombreEmisor}:</b> ${msg.mensaje}
                                            <span style="font-size:0.8em;color:#888;margin-left:8px;">${msg.fecha} ${msg.hora}</span>
                                            ${tics}
                                        </span>
                                    </div>`;
        });
        chatHtml += `</div>
            <form id="chat-send-form" style="display:flex;gap:8px;">
                <input id="chat-msg-input" type="text" placeholder="Escribe un mensaje..." style="flex:1;padding:8px;border-radius:6px;border:1px solid #ccc;">
                <button type="submit" style="border-radius:6px;background:#30297f;color:#fff;border:none;padding:8px 18px;">Enviar</button>
            </form>`;
        $('#chat-window').html(chatHtml);

        // Scroll automático tras renderizar
        setTimeout(function () {
            const scrollCont = document.getElementById('chat-messages-scroll');
            const nuevo = document.getElementById('scroll-nuevo');
            if (scrollCont) {
                if (nuevo) {
                    // Scroll hasta el separador de mensajes nuevos
                    scrollCont.scrollTop = nuevo.offsetTop - scrollCont.offsetTop;
                } else {
                    // Scroll hasta el final (último mensaje)
                    scrollCont.scrollTop = scrollCont.scrollHeight;
                }
            }
        }, 100);

        $('#chat-send-form').off('submit').on('submit', function (e) {
            e.preventDefault();
            const val = $('#chat-msg-input').val().trim();
            if (!val) return;
            const now = new Date();
            const fecha = now.toISOString().slice(0, 10);
            const hora = now.toTimeString().slice(0, 5);
            $.post('http://localhost:3000/chat/enviar', {
                emisor: usuario1,
                receptor: usuario2,
                mensaje: val,
                fecha: fecha,
                hora: hora,
                leido: false // Siempre enviar como no leído
            }, function () {
                cargarMensajes(usuario1, usuario2);
            });
            $('#chat-msg-input').val('');
        });

        // Marcar como leídos solo después de renderizar, para que se mantenga el separador hasta la próxima recarga
        const mensajesNoLeidos = mensajes.filter(
            msg => msg.emisor === usuario2 && msg.receptor === usuario1 && !msg.leido
        );
        if (mensajesNoLeidos.length > 0) {
            setTimeout(function () {
                $.ajax({
                    url: 'http://localhost:3000/chat/marcarleido',
                    type: 'POST',
                    data: {
                        usuario1: usuario1,
                        usuario2: usuario2
                    },
                    success: function () {
                        // No recargues aquí, así el separador se mantiene hasta la próxima renderización
                    }
                });
            }, 300);
        }
    });
}