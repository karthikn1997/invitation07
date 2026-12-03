export const WEDDING = {
  groom: 'K. Aravind',
  groomDegree: 'B.E., MBA.',
  bride: 'S. Nivetha',
  brideDegree: 'B.Tech., (CSE)',
  monogram: ['A', 'N'] as const,
  invitationTa: 'திருமண வரவேற்பு அழைப்பிதழ்',
  dateDisplay: 'Sunday · 24 January 2027',
  dateShort: '24 Jan 2027',
  isoDate: '2027-01-24',
  receptionStart: '2027-01-24T18:00:00+05:30',
  receptionEnd: '2027-01-24T22:00:00+05:30',
  timeDisplay: '6:00 PM onwards',
  city: 'Coimbatore',
  musicSrc: '/weddingsong2.mpeg',
  shareImage: '/images/share-card.jpg',
  whatsappNumber: '919876543210',
  venue: {
    nameTa: 'ஸ்ரீ அபிராமி திருமண மண்டபம்',
    cityTa: 'கோயம்புத்தூர், தமிழ்நாடு',
    addressLines: ['45, அவிநாசி சாலை', 'கோயம்புத்தூர் - 641018'],
    mapQuery: 'Sri Abirami Thirumana Mandapam, Avinashi Road, Coimbatore 641018',
    mapLink: 'https://maps.google.com/?q=Coimbatore',
    photo: '/images/venue-mandapam.jpg',
  },
  story: {
    quote: 'What started as a secret feeling became our favourite story',
    milestones: [
      {
        step: '01 · First Glance',
        text: 'A quiet spark that turned into an unforgettable feeling.',
      },
      {
        step: '02 · Forever Promise',
        text: 'Two families, two hearts, united in love and blessings.',
      },
      {
        step: '03 · 24 January 2027',
        text: '“What started as a secret feeling became our favourite story”',
      },
    ],
  },
  events: {
    introTa:
      'இனிய இசையுடனும் அறுசுவை இரவு விருந்துடனும் நடைபெறும் திருமண வரவேற்பு விழாவில் கலந்துகொண்டு மணமக்களை வாழ்த்த அன்புடன் அழைக்கிறோம்.',
    receptionTitleTa: 'திருமண வரவேற்பு',
    receptionTitleEn: 'Wedding Reception',
    receptionTextTa:
      'இவர்களது திருமண வரவேற்பு விழாவில் தாங்கள் தங்கள் சுற்றமும் நட்பும் சூழ வருகை தந்து மணமக்களை வாழ்த்தியருள அன்புடன் அழைக்கின்றோம்.',
  },
  families: [
    {
      role: 'The Groom',
      name: 'K. Aravind',
      degree: 'B.E., MBA.',
      relation: 'அன்பு மகன் (Son of)',
      parents: 'K. ராஜேந்திரன் & R. மீனாட்சி',
      city: 'காந்திபுரம், கோயம்புத்தூர்',
      photo: '/images/groom-demo.jpg',
      parentsPhoto: '/images/parents-groom.webp',
    },
    {
      role: 'The Bride',
      name: 'S. Nivetha',
      degree: 'B.Tech., (CSE)',
      relation: 'அன்பு மகள் (Daughter of)',
      parents: 'S. சுந்தர்ராஜன் & S. கலா',
      city: 'ஆர்.எஸ். புரம், கோயம்புத்தூர்',
      photo: '/images/bride-demo.jpg',
      parentsPhoto: '/images/parents-bride.webp',
    },
  ],
  familyNoteTa:
    'இவர்களது திருமண வரவேற்பு விழாவில் தாங்கள் தங்கள் சுற்றமும் நட்பும் சூழ வருகை தந்து மணமக்களை வாழ்த்தியருள அன்புடன் அழைக்கின்றோம்.',
  familySignature: 'With love, Rajendran & Sundarrajan Families',
};

export function buildCalendarUrl() {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Wedding Reception · ${WEDDING.groom} & ${WEDDING.bride}`,
    dates: '20270124T123000Z/20270124T163000Z',
    details: WEDDING.events.receptionTextTa,
    location: `${WEDDING.venue.nameTa}, ${WEDDING.venue.addressLines.join(', ')}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
