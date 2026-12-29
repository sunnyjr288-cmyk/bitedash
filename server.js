const USD_NGN_RATE = Number(process.env.USD_NGN_RATE) || 1384; // keep in sync with script.js

// Dollar prices from script.js.
const USD_PRICES = {
  "green-bowl:featured": 12.99,
  "casa-mia:featured": 14.99,
  "stack-shack:featured": 11.99,
  "sandies:featured": 9.99,
  "song-pad-thai:featured": 13.99,
  "sweet-corner:featured": 7.99
};

const DELIVERY_USD = {
  "green-bowl": 1.99,
  "casa-mia": 0,
  "stack-shack": 0.99,
  "sandies": 1.99,
  "song-pad-thai": 0,
  "sweet-corner": 0.99
};