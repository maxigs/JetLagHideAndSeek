const mobile = {
    tabs: {
        map: "Map",
        questions: "Questions",
        stations: "Stations",
        room: "Room",
        label: "Main sections",
    },
    ask: "Ask",
    openOptions: "Options",
    sheet: {
        expand: "Expand panel",
        collapse: "Shrink panel",
        close: "Close panel",
    },
    menu: {
        title: "Question menu",
        back: "Back to the map",
        intro: "Tap a tile. The question starts at your location, then you can adjust it on the map.",
        subs: {
            radius: "Pick a distance",
            thermometer: "Travel this far",
            matching: "Same as me?",
            measuring: "Closer or further?",
            tentacles: "Which one is nearest?",
        },
        needsHidingZones:
            "Station questions need hiding zones: turn them on in the Stations tab.",
        locating: "Getting your location…",
        locationFallback:
            "Couldn't get your location, so the question starts at the map centre.",
        noMap: "The map isn't ready yet. Try again in a moment.",
    },
    tiles: {
        custom: "Custom",
        airport: "Airport",
        bigCity: "Big city",
        zone: "Zone",
        zoneLetter: "Zone letter",
        trainLine: "Train line",
        nameLength: "Name length",
        firstLetter: "First letter",
        park: "Park",
        museum: "Museum",
        zoo: "Zoo",
        aquarium: "Aquarium",
        themePark: "Theme park",
        hospital: "Hospital",
        cinema: "Cinema",
        library: "Library",
        mountain: "Mountain",
        golfCourse: "Golf course",
        consulate: "Consulate",
        customZone: "Custom zone",
        customPoints: "Custom points",
        coastline: "Coastline",
        highSpeedRail: "High-speed rail",
        border: "Border",
        station: "Station",
        mcdonalds: "McDonald's",
        sevenEleven: "7-Eleven",
    } as Record<string, string>,
    room: {
        title: "Room",
        roomsTitle: "Game rooms",
        roomsText:
            "Soon you can host a room here and others join with a code. Until then, share the game as a link or file.",
        shareTitle: "Share this game",
        shareText:
            "Sends the play area and all questions. Whoever opens it gets a copy.",
    },
};

export default mobile;
