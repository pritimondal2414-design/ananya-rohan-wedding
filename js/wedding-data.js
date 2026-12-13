/**
 * ============================================================================
 * WEDDING INVITATION CONFIGURATION — ANANYA & ROHAN
 * ============================================================================
 * Edit any detail below to personalize names, dates, story chapters, events,
 * family blessings, gallery photos, audio, or RSVP submission settings.
 */
window.WEDDING_DATA = {
  couple: {
    brideFirst: "Ananya",
    brideLast: "Chatterjee",
    groomFirst: "Rohan",
    groomLast: "Sen",
    namesCombined: "Ananya & Rohan",
    bengaliNames: "অনন্যা ও রোহন",
    monogram: "A & R",
    bengaliBlessing: "শুভ বিবাহ",
    tagline: "Two Hearts, One Beautiful Journey",
    weddingDateDisplay: "14 · February · 2027",
    weddingTimeDisplay: "6:45 PM IST (Shubho Drishti 7:30 PM)",
    cityDisplay: "Kolkata, India",
    heroInviteNote:
      "With the blessings of our elders and the warmth of cherished memories, we invite you to celebrate the union of our hearts in timeless Kolkata splendour.",
    heroImage: "assets/images/hero-couple.jpg",
    doorImage: "assets/images/door.jpg",
    garlandImage: "assets/images/garland.jpg",
    countdownTarget: "2027-02-14T18:45:00+05:30",
  },

  scrollInvitation: {
    invocation: "প্রজাপতয়ে নমঃ · শুভ বিবাহ",
    heading: "প্রীতি ও শুভেচ্ছার আমন্ত্রণ",
    body:
      "With the blessings of our elders and boundless joy in our hearts, we cordially invite you and your family to grace the auspicious wedding of Ananya and Rohan.",
  },

  story: [
    {
      chapter: "Chapter I",
      date: "October 2021",
      title: "How We Met",
      bengaliTitle: "প্রথম দেখা",
      location: "Indiranagar, Bengaluru",
      image: "assets/images/story-met.jpg",
      imageAlt: "Two cups of Darjeeling tea beside vintage books near a rain-kissed window",
      summary:
        "An unexpected October downpour trapped us both beneath the striped awning of a quiet independent bookshop. What began as a polite exchange over a misplaced volume of Tagore turned into an hour of sheltering from the rain and discovering we shared the same hometown lanes in South Kolkata.",
    },
    {
      chapter: "Chapter II",
      date: "November 2021",
      title: "Our First Conversation",
      bengaliTitle: "প্রথম আলাপ",
      location: "Tea Room on 12th Main",
      image: "assets/images/gallery-haldi.jpg",
      imageAlt: "Warm sunlit heritage courtyard with brass vessels and marigold blossoms",
      summary:
        "A promised twenty-minute coffee turned into three unhurried hours over Darjeeling first-flush tea. We spoke of childhood Durga Pujo pandals, vintage vinyl records, architectural sketches, and the quiet comfort of belonging—until the café staff gently began dimming the lamps.",
    },
    {
      chapter: "Chapter III",
      date: "2022 — 2025",
      title: "Our Journey Together",
      bengaliTitle: "আমাদের পথচলা",
      location: "Bengaluru · Kolkata · Santiniketan",
      image: "assets/images/gallery-mehendi.jpg",
      imageAlt: "Artistic close-up of bridal alta and jasmine blooms on deep burgundy silk",
      summary:
        "Across four monsoons, late-night studio deadlines, Sunday fish curries cooked from handwritten family recipes, and early morning flights home for Bijoya Dashami, we learned that home was never an address—it was simply wherever we stood side by side.",
    },
    {
      chapter: "Chapter IV",
      date: "December 2025",
      title: "The Proposal",
      bengaliTitle: "চিরসাথীর প্রতিশ্রুতি",
      location: "Prinsep Ghat, Kolkata",
      image: "assets/images/story-proposal.jpg",
      imageAlt: "Couple walking hand in hand beneath a heritage riverside pavilion at twilight",
      summary:
        "As dusk settled in amber over the Hooghly and river ferries drifted past the neoclassical columns of Prinsep Ghat, Rohan pulled out a small velvet box holding his grandmother's heirloom ring—and asked if we could write every remaining chapter together.",
    },
  ],

  profiles: {
    bride: {
      role: "The Bride",
      name: "Ananya Chatterjee",
      lineage: "Daughter of Sri Subrata & Smt. Nandini Chatterjee",
      portrait: "assets/images/bride-ananya.jpg",
      bio: "Ananya is a heritage restoration architect with a soft spot for old Kolkata verandahs, classical Odissi rhythm, and handwoven Jamdani sarees. She believes every good afternoon deserves strong cha and a well-worn sketchbook.",
      facts: [
        { label: "Hometown", value: "Ballygunge, Kolkata" },
        { label: "Morning Ritual", value: "Makaibari tea & Rabindra Sangeet" },
        { label: "Can't Travel Without", value: "A 35mm film camera & linen scarf" },
        { label: "What She Adores in Rohan", value: "His unshakeable calm & terrible puns" },
      ],
    },
    groom: {
      role: "The Groom",
      name: "Rohan Sen",
      lineage: "Son of Sri Debashis & Smt. Moumita Sen",
      portrait: "assets/images/groom-rohan.jpg",
      bio: "Rohan is an acoustic engineer who spends his weekends hunting down rare Bengali vinyl pressings, perfecting slow-cooked kosha mangsho, and convincing Ananya that every road trip needs an analog detour.",
      facts: [
        { label: "Hometown", value: "Salt Lake, Kolkata" },
        { label: "Midnight Craving", value: "Nolen gurer sandesh & black coffee" },
        { label: "Hidden Talent", value: "Plays classical sarod by ear" },
        { label: "What He Adores in Ananya", value: "Her radiant laugh & fearless kindness" },
      ],
    },
  },

  events: [
    {
      id: "engagement",
      motif: "rings",
      name: "Engagement & Ashirbaad",
      bengaliSub: "আশীর্বাদ ও বাগদান",
      date: "Thursday, 11 February 2027",
      time: "5:30 PM Onwards",
      isoStart: "20270211T173000",
      isoEnd: "20270211T213000",
      venue: "The Oberoi Grand · Burdwan Suite",
      address: "15 Jawaharlal Nehru Road, New Market Area, Kolkata 700013",
      dressCode: "Ivory & Antique Gold",
      bgImage: "assets/images/story-met.jpg",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=The+Oberoi+Grand+Kolkata",
      description:
        "An intimate evening of elders' blessings with paddy and durva grass, exchange of rings, and warm acoustic melodies.",
    },
    {
      id: "haldi",
      motif: "haldi",
      name: "Gaye Holud (Haldi)",
      bengaliSub: "গায়ে হলুদ",
      date: "Friday, 12 February 2027",
      time: "10:00 AM — 2:00 PM",
      isoStart: "20270212T100000",
      isoEnd: "20270212T140000",
      venue: "Rajbari Bawali · Courtyard",
      address: "Bawali, South 24 Parganas, Kolkata 700137",
      dressCode: "Marigold Yellow & Handloom",
      bgImage: "assets/images/gallery-haldi.jpg",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Rajbari+Bawali+Kolkata",
      description:
        "Sun-drenched morning rituals with fragrant turmeric, conch shell uludhwani, marigold showers, and traditional Bengali brunch.",
    },
    {
      id: "mehendi",
      motif: "mehendi",
      name: "Mehendi & Sangeet",
      bengaliSub: "মেহেন্দি সন্ধ্যা",
      date: "Saturday, 13 February 2027",
      time: "4:30 PM Onwards",
      isoStart: "20270213T163000",
      isoEnd: "20270213T223000",
      venue: "Taj Bengal · Mandapam Lawns",
      address: "34B Belvedere Road, Alipore, Kolkata 700027",
      dressCode: "Emerald, Rose & Festive Silks",
      bgImage: "assets/images/gallery-mehendi.jpg",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Taj+Bengal+Alipore+Kolkata",
      description:
        "Artisanal henna, floral alta, folk fusion rhythms, and twilight storytelling under a canopy of jasmine and lanterns.",
    },
    {
      id: "ceremony",
      motif: "topor",
      name: "Shubho Bibaho (Wedding)",
      bengaliSub: "শুভ বিবাহ",
      date: "Sunday, 14 February 2027",
      time: "6:45 PM · Shubho Drishti 7:30 PM",
      isoStart: "20270214T184500",
      isoEnd: "20270215T003000",
      venue: "PC Chandra Garden · Maple Lawns",
      address: "144 Eastern Metropolitan Bypass, Kolkata 700105",
      dressCode: "Traditional Silk Sarees & Dhuti-Panjabi",
      bgImage: "assets/images/gallery-ceremony.jpg",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=PC+Chandra+Garden+Kolkata",
      description:
        "The sacred Bengali ceremony: Bor Boron, Saat Paak, Shubho Drishti behind betel leaves, Mala Badal, and Sindoor Daan under the stars.",
    },
    {
      id: "reception",
      motif: "lotus",
      name: "Bou Bhaat (Reception)",
      bengaliSub: "বৌভাত ও প্রীতিভোজ",
      date: "Tuesday, 16 February 2027",
      time: "7:30 PM Onwards",
      isoStart: "20270216T193000",
      isoEnd: "20270216T233000",
      venue: "ITC Royal Bengal · Grand Ballroom",
      address: "1 JBS Haldane Avenue, Tangra, Kolkata 700046",
      dressCode: "Evening Elegance · Champagne & Maroon",
      bgImage: "assets/images/story-proposal.jpg",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ITC+Royal+Bengal+Kolkata",
      description:
        "A grand candlelit banquet celebrating the newlyweds with royal Bengali gastronomy, toasts, and a string quartet.",
    },
  ],

  venue: {
    name: "PC Chandra Garden · Maple Lawns",
    address: "144 Eastern Metropolitan Bypass, Kolkata, West Bengal 700105",
    mapsLink: "https://www.google.com/maps/search/?api=1&query=PC+Chandra+Garden+Kolkata",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=PC+Chandra+Garden+Kolkata&output=embed",
  },

  gallery: [
    {
      src: "assets/images/hero-couple.jpg",
      alt: "Ananya and Rohan beneath a heritage Kolkata verandah at golden hour",
      caption: "Golden hour at the colonnade · Ballygunge",
      size: "tall",
    },
    {
      src: "assets/images/gallery-mehendi.jpg",
      alt: "Delicate bridal alta and henna with white jasmine over burgundy Banarasi silk",
      caption: "Alta, henna & midnight jasmine",
      size: "standard",
    },
    {
      src: "assets/images/story-met.jpg",
      alt: "Two cups of Darjeeling tea beside vintage books and handwritten journal",
      caption: "Where every conversation began",
      size: "standard",
    },
    {
      src: "assets/images/gallery-ceremony.jpg",
      alt: "Traditional Bengali wedding mandap lit with diyas and tuberose garlands",
      caption: "Rajnigandha & crimson rose mandap",
      size: "wide",
    },
    {
      src: "assets/images/bride-ananya.jpg",
      alt: "Portrait of the bride in deep maroon Banarasi silk saree",
      caption: "Six yards of heirloom Banarasi",
      size: "tall",
    },
    {
      src: "assets/images/gallery-haldi.jpg",
      alt: "Brass urli with turmeric paste and marigold garlands in a sunlit courtyard",
      caption: "Morning light at Gaye Holud",
      size: "standard",
    },
    {
      src: "assets/images/groom-rohan.jpg",
      alt: "Portrait of the groom in ivory silk panjabi and burgundy shawl",
      caption: "Ivory silk & quiet anticipation",
      size: "standard",
    },
    {
      src: "assets/images/story-proposal.jpg",
      alt: "Couple walking hand in hand under a heritage white pavilion at dusk",
      caption: "Twilight promises along the Hooghly",
      size: "wide",
    },
  ],

  family: {
    salutation: "প্রজাপতয়ে নমঃ · With Joy & Reverence",
    invitationHeadline: "Together with their families",
    brideFamily: {
      title: "Bride's Family",
      parents: "Sri Subrata Chatterjee & Smt. Nandini Chatterjee",
      elders: "Blessings of Late Sri Amalendu & Smt. Pratima Chatterjee",
      siblings: "With love from Arka & Sohini Chatterjee",
      residence: "Ballygunge Place, Kolkata",
    },
    groomFamily: {
      title: "Groom's Family",
      parents: "Sri Debashis Sen & Smt. Moumita Sen",
      elders: "Blessings of Sri Mihir Ranjan & Smt. Kalpana Sen",
      siblings: "With love from Rwitwik & Priya Sen",
      residence: "Salt Lake Sector I, Kolkata",
    },
    cardMessage:
      "Cordially solicit your gracious presence and blessings on the auspicious occasion of the marriage of Ananya and Rohan. Your warmth and shared laughter will make our celebration truly complete.",
    rsvpDeadline: "Kindly respond by 15 January 2027",
  },

  audio: {
    // Optional: point to a local MP3 (e.g., "assets/audio/shehnai.mp3").
    // When omitted or unavailable, a warm Web Audio tanpura chord plays cleanly.
    src: "",
    volume: 0.35,
  },

  rsvp: {
    submitEndpoint: "",
    whatsappNumber: "919830041208",
    contactEmail: "celebrations@ananyaandrohan.in",
    contactPhone: "+91 98300 41208",
  },
};
