const districtConfig = {
  agencyName: "Okolona Fire Protection District",
  shortName: "OFD Guardian",
  center: { lat: 38.1280, lng: -85.6850 },
  defaultZoom: 12,
  strokeColor: "#dc2626",
  fillColor: "#dc2626"
};

const districtStations = [
  { id: "76", name: "OFD Station 76 (HQ)", address: "8501 Preston Hwy", lat: 38.1288, lng: -85.6815 },
  { id: "77", name: "OFD Station 77", address: "10508 Preston Hwy", lat: 38.0977, lng: -85.6672 },
  { id: "78", name: "OFD Station 78", address: "1714 Rangeland Rd", lat: 38.1518, lng: -85.6669 }
];

// Rough-draft Okolona FPD boundary traced from district map (70 vertices)
const geofenceCoords = [
  { lat: 38.177665, lng: -85.639254 }, // NE corner on Fegenbush Ln
  { lat: 38.160676, lng: -85.640654 }, // Fegenbush Ln & Fern Valley Rd
  { lat: 38.158837, lng: -85.642699 },
  { lat: 38.157749, lng: -85.647605 },
  { lat: 38.158323, lng: -85.652347 },
  { lat: 38.155368, lng: -85.652693 },
  { lat: 38.155381, lng: -85.655760 },
  { lat: 38.151873, lng: -85.656318 },
  { lat: 38.149853, lng: -85.659062 },
  { lat: 38.144864, lng: -85.658850 },
  { lat: 38.142643, lng: -85.657812 },
  { lat: 38.138022, lng: -85.657144 }, // Outer Loop & Shepherdsville Rd
  { lat: 38.135246, lng: -85.655847 },
  { lat: 38.132666, lng: -85.657388 },
  { lat: 38.131551, lng: -85.655689 },
  { lat: 38.126752, lng: -85.656665 },
  { lat: 38.125820, lng: -85.654738 },
  { lat: 38.124350, lng: -85.656562 },
  { lat: 38.121742, lng: -85.651263 },
  { lat: 38.115644, lng: -85.650767 }, // Crossing I-265
  { lat: 38.109925, lng: -85.652647 },
  { lat: 38.108550, lng: -85.632776 },
  { lat: 38.104486, lng: -85.632603 },
  { lat: 38.104498, lng: -85.635670 },
  { lat: 38.100064, lng: -85.635481 },
  { lat: 38.095995, lng: -85.634365 },
  { lat: 38.093971, lng: -85.636166 },
  { lat: 38.089903, lng: -85.635285 },
  { lat: 38.086588, lng: -85.637738 },
  { lat: 38.086607, lng: -85.642456 },
  { lat: 38.084020, lng: -85.642111 },
  { lat: 38.083460, lng: -85.640672 },
  { lat: 38.081428, lng: -85.640821 }, // SE corner at Bullitt County line
  { lat: 38.082423, lng: -85.658081 },
  { lat: 38.083531, lng: -85.658128 },
  { lat: 38.082825, lng: -85.666117 }, // Crossing Preston Hwy (KY-61)
  { lat: 38.083749, lng: -85.666157 },
  { lat: 38.083813, lng: -85.681726 },
  { lat: 38.085317, lng: -85.687922 },
  { lat: 38.087264, lng: -85.712299 }, // SW corner west of I-65
  { lat: 38.114242, lng: -85.714154 },
  { lat: 38.114459, lng: -85.721946 },
  { lat: 38.116491, lng: -85.722033 }, // Crossing KY-841
  { lat: 38.120741, lng: -85.722214 },
  { lat: 38.120750, lng: -85.724573 },
  { lat: 38.123891, lng: -85.724706 },
  { lat: 38.130957, lng: -85.735856 }, // Crossing Outer Loop
  { lat: 38.134265, lng: -85.731752 },
  { lat: 38.144759, lng: -85.723235 },
  { lat: 38.145235, lng: -85.748964 }, // Crossing Grade Ln to rail corridor
  { lat: 38.168709, lng: -85.752321 }, // NW corner east of National Tpke
  { lat: 38.172566, lng: -85.746825 },
  { lat: 38.157916, lng: -85.733229 }, // UPS / Airport perimeter
  { lat: 38.172113, lng: -85.726522 },
  { lat: 38.170615, lng: -85.721741 },
  { lat: 38.158042, lng: -85.718847 },
  { lat: 38.157080, lng: -85.709608 },
  { lat: 38.166688, lng: -85.710017 },
  { lat: 38.166696, lng: -85.711904 },
  { lat: 38.170576, lng: -85.712069 },
  { lat: 38.169267, lng: -85.708239 },
  { lat: 38.172565, lng: -85.701776 },
  { lat: 38.173480, lng: -85.699692 },
  { lat: 38.175504, lng: -85.697655 },
  { lat: 38.177329, lng: -85.692308 }, // Crossing Poplar Level Rd
  { lat: 38.180251, lng: -85.684177 },
  { lat: 38.185169, lng: -85.667169 }, // Northern apex
  { lat: 38.178305, lng: -85.660037 }, // Crossing Shepherdsville Rd
  { lat: 38.177665, lng: -85.639254 }  // Close ring at NE corner
];
