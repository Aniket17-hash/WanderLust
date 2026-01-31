mapboxgl.accessToken = mapToken;
const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/streets-v12',
    center: [73.88, 18.52], //[longitu, latitu]
    zoom: 9
});

const marker = new mapboxgl.Marker({color: "red"})
    .setLngLat([12.554729, 55.70651]) //listing.geometry.coordinates
    .setPopup(new mapboxgl.popup({offset: 25})
    .setHTML(`<h4> ${listing.title} </h4><p>Exact Location provided after booking</p>`))
    .addTo(map);
