import '../css/style.scss';

function initMap() {
  const mapElement = document.getElementById('portfolio-map');

  if (mapElement) {
    const myLocation = { lat: 43.642567, lng: -79.387054 };

    const map = new google.maps.Map(mapElement, {
      zoom: 13,
      center: myLocation,
    });

    new google.maps.Marker({
      position: myLocation,
      map: map,
      title: 'CN Tower, Toronto, Ontario, Canada',
    });
  }
}

window.addEventListener('load', initMap);
