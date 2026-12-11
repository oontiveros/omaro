// Phase 6 - Interactive Leaflet Map

document.addEventListener("DOMContentLoaded", function () {

    const latitude = 30.27555;
    const longitude = -98.8727;

    const map = L.map("map").setView(
        [latitude, longitude], 15
    );

    L.tileLayer(
        "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            maxZoom: 19,
            attribution: "&copy; OpenStreetMap contributors"
        }
    ).addTo(map);

    L.marker([latitude, longitude])
        .addTo(map)
        .bindPopup(
            "<strong>The Stay Inn</strong><br>Fredericksburg, Texas"
        )
        .openPopup();

});