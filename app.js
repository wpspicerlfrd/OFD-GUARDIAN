let map;
let districtPolygon;
let activeMarker;
let geocoder;

function initMap() {
  map = new google.maps.Map(document.getElementById('map'), {
    center: districtConfig.center,
    zoom: districtConfig.defaultZoom,
    mapTypeControl: true,
    streetViewControl: false,
    fullscreenControl: false
  });

  geocoder = new google.maps.Geocoder();

  districtPolygon = new google.maps.Polygon({
    paths: geofenceCoords,
    strokeColor: districtConfig.strokeColor,
    strokeOpacity: 0.95,
    strokeWeight: 2.5,
    fillColor: districtConfig.fillColor,
    fillOpacity: 0.22,
    clickable: false
  });
  districtPolygon.setMap(map);

  // Plot Okolona stations
  districtStations.forEach((station) => {
    new google.maps.Marker({
      position: { lat: station.lat, lng: station.lng },
      map: map,
      title: `${station.name} - ${station.address}`,
      label: {
        text: station.id,
        color: "#ffffff",
        fontWeight: "bold",
        fontSize: "11px"
      }
    });
  });

  // Bias autocomplete to Okolona / Jefferson County
  const input = document.getElementById('address-input');
  const autocomplete = new google.maps.places.Autocomplete(input, {
    bounds: new google.maps.LatLngBounds(
      { lat: 38.0700, lng: -85.7300 },
      { lat: 38.1800, lng: -85.6200 }
    ),
    componentRestrictions: { country: 'us' },
    fields: ['geometry', 'formatted_address']
  });

  autocomplete.addListener('place_changed', () => {
    const place = autocomplete.getPlace();
    if (!place.geometry || !place.geometry.location) return;
    evaluateLocation(place.geometry.location, place.formatted_address);
  });

  document.getElementById('locate-btn').addEventListener('click', () => {
    if (!navigator.geolocation) {
      updateBanner('Geolocation not supported on this device.', '');
      return;
    }
    updateBanner('Acquiring GPS fix...', '');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const latLng = new google.maps.LatLng(pos.coords.latitude, pos.coords.longitude);
        evaluateLocation(latLng, 'Current GPS Location');
      },
      () => updateBanner('Unable to retrieve GPS location.', ''),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });
}

function evaluateLocation(latLng, label) {
  if (activeMarker) activeMarker.setMap(null);

  activeMarker = new google.maps.Marker({
    position: latLng,
    map: map,
    title: label
  });

  map.panTo(latLng);
  if (map.getZoom() < 15) map.setZoom(15);

  const isInside = google.maps.geometry.poly.containsLocation(latLng, districtPolygon);
  if (isInside) {
    updateBanner(`IN DISTRICT (OKOLONA FPD) — ${label}`, 'inside');
  } else {
    updateBanner(`OUTSIDE DISTRICT — ${label}`, 'outside');
  }
}

function updateBanner(text, stateClass) {
  const banner = document.getElementById('status-banner');
  banner.textContent = text;
  banner.className = stateClass;
}
