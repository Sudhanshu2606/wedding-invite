/* ==========================================================================
   CONFIG & SETTINGS - WEDDING DETAILS & PERSONALIZATION
   ========================================================================== */
const { useState, useEffect, useRef, useMemo, Fragment } = React;
const html = htm.bind(React.createElement);

const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;

const WEDDING_TITLE = "Dr. Surabhi & Dr. Nityanand Wedding Celebrations";
const VENUE_NAME = "Krishna Resort";
const VENUE_FULL_ADDRESS =
  "Near GuruDwara, Mohadi Upnagar, Dhule, Maharashtra 424311";
const VENUE_SHORT = "Krishna Resort, Dhule";
const GANESHA_IMAGE = "assets/ganesha.png";
const GOOGLE_MAPS_LINK =
  "https://www.google.com/maps/search/?api=1&query=Krishna+Resort+Mohadi+Upnagar+Dhule";

// Optional settings: custom music URL or photo gallery
const SETTINGS = {
  musicUrl: "", // e.g. 'assets/music.mp3' (if empty, Web Audio plays a peaceful tune)
  photos: [],
  story: [],
};

// URL Guest param, e.g. index.html?to=Sharma%20Family
let GUEST_PARAM = "";
try {
  GUEST_PARAM = (
    new URLSearchParams(window.location.search).get("to") || ""
  ).slice(0, 60);
} catch (e) {
  GUEST_PARAM = "";
}
