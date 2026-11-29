/* ==========================================================================
   WEDDING ITINERARY & CALENDAR DATA
   ========================================================================== */

const WEDDING_DAYS = [
  {
    dayId: "day-1",
    label: "8 Feb",
    weekday: "Monday",
    fullDate: "Monday, 8 February 2027",
    events: [
      {
        title: "Mehendi & Bhajan Sandhya",
        icon: "bi-flower1",
        theme: "Henna, Devotion & Sangeet",
        time: "5:00 PM – 8:00 PM",
        venue:
          "Surabhi Bungalow, 29 B Ashtavinayak Nagar, Phase 2, Wadel Road, Dhule",
        startIso: "20270208T170000",
        endIso: "20270208T200000",
      },
    ],
  },
  {
    dayId: "day-2",
    label: "9 Feb",
    weekday: "Tuesday",
    fullDate: "Tuesday, 9 February 2027",
    events: [
      {
        title: "Lagan, Matapujan & Khanmatti",
        icon: "bi-sun-fill",
        theme: "Sacred Rituals & Blessings",
        time: "9:00 AM onwards",
        venue: VENUE_SHORT,
        address: VENUE_FULL_ADDRESS,
        startIso: "20270209T090000",
        endIso: "20270209T120000",
      },
      {
        title: "Haldi & Carnival",
        icon: "bi-droplet-half",
        theme: "Sunshine Yellow, Colors & Music",
        time: "3:00 PM onwards",
        venue: VENUE_SHORT,
        address: VENUE_FULL_ADDRESS,
        startIso: "20270209T150000",
        endIso: "20270209T180000",
      },
      {
        title: "Grand Sangeet Night",
        icon: "bi-music-note-beamed",
        theme: "Dance, Glamour & Musical Gala",
        time: "8:00 PM onwards",
        venue: VENUE_SHORT,
        address: VENUE_FULL_ADDRESS,
        startIso: "20270209T200000",
        endIso: "20270209T233000",
      },
    ],
  },
  {
    dayId: "day-3",
    label: "10 Feb",
    weekday: "Wednesday",
    fullDate: "Wednesday, 10 February 2027",
    events: [
      {
        title: "Mantripujan & Tel Mayan",
        icon: "bi-fire",
        theme: "Auspicious Vedic Ceremonies",
        time: "10:00 AM onwards",
        venue: VENUE_SHORT,
        address: VENUE_FULL_ADDRESS,
        startIso: "20270210T100000",
        endIso: "20270210T130000",
      },
      {
        title: "Baraat Aagman & Dwarchar",
        icon: "bi-bell-fill",
        theme: "Grand Welcome with Dhol & Festivities",
        time: "8:00 PM onwards",
        venue: VENUE_SHORT,
        address: VENUE_FULL_ADDRESS,
        startIso: "20270210T200000",
        endIso: "20270210T220000",
      },
      {
        title: "Royal Wedding Reception",
        icon: "bi-stars",
        theme: "Celebratory Dinner & Felicitation",
        time: "8:00 PM onwards",
        venue: VENUE_SHORT,
        address: VENUE_FULL_ADDRESS,
        startIso: "20270210T200000",
        endIso: "20270210T233000",
      },
    ],
  },
  {
    dayId: "day-4",
    label: "11 Feb",
    weekday: "Thursday",
    fullDate: "Thursday, 11 February 2027",
    events: [
      {
        title: "Mangal Pheras & Saat Vachan",
        icon: "bi-heart-fill",
        theme: "Sacred Seven Vows Around Holy Fire",
        time: "3:00 AM (night after 10 Feb)",
        venue: VENUE_SHORT,
        address: VENUE_FULL_ADDRESS,
        startIso: "20270211T030000",
        endIso: "20270211T050000",
      },
      {
        title: "Bidaai Ceremony",
        icon: "bi-heartbreak",
        theme: "Warm Farewells & Cherished Blessings",
        time: "7:00 AM onwards",
        venue: VENUE_SHORT,
        address: VENUE_FULL_ADDRESS,
        startIso: "20270211T070000",
        endIso: "20270211T083000",
      },
    ],
  },
];

const getGoogleCalendarUrl = (title, dates, location, details) => {
  return (
    "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
    encodeURIComponent(title) +
    "&dates=" +
    dates +
    "&ctz=Asia%2FKolkata&location=" +
    encodeURIComponent(location) +
    "&details=" +
    encodeURIComponent(
      details || "Maurya & Chourasiya Families warmly invite you.",
    )
  );
};

const SAVE_ALL_CALENDAR_URL = getGoogleCalendarUrl(
  "Dr. Surabhi & Dr. Nityanand Wedding Celebrations",
  "20270208/20270212",
  VENUE_FULL_ADDRESS,
  "Wedding celebrations 8 to 11 February 2027, Dhule. Maurya & Chourasiya Families cordially invite you.",
);
