document.getElementById('toggle-360').addEventListener('click', function () {
    var mapDiv = document.getElementById('map-widget');
    var btn = this;
    if (btn.dataset.state !== "360") {
        mapDiv.innerHTML = `<iframe src="https://www.google.com/maps/embed?pb=!4v1748105220373!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJRDQ5NS1wRnc.!2m2!1d38.09064584084346!2d-3.641074294249791!3f220!4f0!5f0.7820865974627469" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
        btn.textContent = "Ocultar visita 360º";
        btn.dataset.state = "360";
    } else {
        mapDiv.innerHTML = `<iframe id="google-map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3140.121512624482!2d-3.6438501245431523!3d38.09083529389154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd6e84cab8bb00e5%3A0x885f86a567be503a!2sCl%C3%ADnica%20Veterinaria%20La%20Florida!5e0!3m2!1ses-419!2ses!4v1713632878628!5m2!1ses-419!2ses" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
        btn.textContent = "Ver visita 360º";
        btn.dataset.state = "";
    }
});