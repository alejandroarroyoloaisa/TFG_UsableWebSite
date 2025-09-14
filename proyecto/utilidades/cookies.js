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
            $('#loginbutton1').text('Regresar al perfil');
            $('#loginbutton2').attr('href', 'dashboard.html');
        }
    });
});