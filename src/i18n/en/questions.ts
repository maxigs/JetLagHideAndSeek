const questions = {
    sidebar: {
        title: "Questions",
        addQuestion: "Add Question",
        starOnGithub: "Star this on GitHub! It's free :)",
    },
    addDialog: {
        title: "Add Question",
        description: "Select which question type you would like to add.",
        addRadius: "Add Radius",
        addThermometer: "Add Thermometer",
        addTentacles: "Add Tentacles",
        addMatching: "Add Matching",
        addMeasuring: "Add Measuring",
        pasteQuestion: "Paste Question",
        clipboardUnsupported: "Clipboard API not supported in your browser",
        readingClipboard: "Reading from clipboard",
        pastedQuestion: "Question added from clipboard!",
        noValidQuestion: "No valid question found in clipboard",
    },
    card: {
        shareTitle: "Share this Question!",
        shareDescription:
            "Below you can access the JSON representing the question. Send this to another player for them to copy. They can then click \u201cPaste Question\u201d at the bottom of the \u201cQuestions\u201d sidebar.",
        copyToClipboard: "Copy to Clipboard",
        copied: "Copied!",
        copyFailed: "Failed to Copy",
        deleteTitle: "Are you absolutely sure?",
        deleteDescription:
            "This action cannot be undone. This will permanently delete the question.",
        deleteAll: "Delete All Questions",
        deleteQuestion: "Delete Question",
    },
    titles: {
        radius: "Radius",
        thermometer: "Thermometer",
        tentacles: "Tentacles",
        matching: "Matching",
        measuring: "Measuring",
    },
    result: "Result",
    enableDrawingSuffix: "and use the buttons at the bottom left of the map.",
    onlyOnHidingZoneClick:
        "This question will only influence the map when you click on a hiding zone in the hiding zone sidebar.",
    osmZone: {
        trigger: "OSM Zone",
        level: (level: number) =>
            level === 2
                ? "OSM Zone 2 (Country)"
                : level === 3
                  ? "OSM Zone 3 (region in Japan)"
                  : level === 4
                    ? "OSM Zone 4 (prefecture in Japan)"
                    : `OSM Zone ${level}`,
    },
    radius: {
        outside: "Outside",
        inside: "Inside",
    },
    thermometer: {
        start: "Start",
        end: "End",
        distance: "Distance:",
        unitMeters: "Meters",
        unitKilometers: "KM",
        unitMiles: "Miles",
        colder: "Colder",
        warmer: "Warmer",
    },
    tentacles: {
        locationType: "Location Type",
        location: "Location",
        notWithin: "Not Within",
        modifyLocations: "To modify tentacle locations, enable it:",
    },
    matching: {
        type: "Matching Type",
        letterZoneWarning:
            "Warning: The zone data has been simplified by \u00b1360 feet (100 meters) in order for the browser to not crash.",
        trainLineWarning:
            "Warning: The train line data is based on OpenStreetMap and may have fewer train stations than expected. If you are using this tool, ensure that the other players are also using this tool.",
        modifyCustom: (isZone: boolean) =>
            `To modify the matching ${isZone ? "zones" : "points"}, enable it:`,
        drawZone: "Please draw the zone on the map.",
        drawPoints: "Please draw the points on the map.",
        shorter: "Shorter",
        same: "Same",
        longer: "Longer",
        different: "Different",
    },
    measuring: {
        type: "Measuring Type",
        eliminatesZonesWarning:
            "This question will eliminate hiding zones that don't fit the criteria. When you click on a zone, the parts of that zone that don't satisfy the criteria will be eliminated.",
        modifyCustom: "To modify the measuring question, enable it:",
        hiderFurther: "Hider Further",
        hiderCloser: "Hider Closer",
        noZoneFound: "No zone found",
        zone: "Zone",
    },
};

export default questions;
