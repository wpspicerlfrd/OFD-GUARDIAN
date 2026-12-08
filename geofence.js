const districtConfig = {
  agencyName: "Okolona Fire Protection District",
  shortName: "OFD Guardian",
  center: { lat: 38.1250, lng: -85.6750 },
  defaultZoom: 12,
  strokeColor: "#dc2626",
  fillColor: "#dc2626"
};

const districtStations = [
  { id: "76", name: "OFD Station 76 (HQ)", address: "8501 Preston Hwy", lat: 38.1288, lng: -85.6815 },
  { id: "77", name: "OFD Station 77", address: "10508 Preston Hwy", lat: 38.0977, lng: -85.6672 },
  { id: "78", name: "OFD Station 78", address: "1714 Rangeland Rd", lat: 38.1518, lng: -85.6669 }
];

// Replace placeholder ring with Okolona FPD boundary coordinates ({ lat, lng })
const geofenceCoords = [
  { lat: 38.1650, lng: -85.7050 },
  { lat: 38.1650, lng: -85.6450 },
  { lat: 38.0850, lng: -85.6450 },
  { lat: 38.0850, lng: -85.7050 }
];
