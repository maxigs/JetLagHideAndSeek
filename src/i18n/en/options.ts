const options = {
    optionDrawers: {
        saveFile: "Save File",
        saveFileTitle: "Download current hiding zone as a JSON file",
        loadFile: "Load File",
        loadFileTitle: "Load a hiding zone from a JSON file",
        share: "Share",
        tutorial: "Tutorial",
        options: "Options",
        copyHidingZone: "Copy Hiding Zone",
        pasteHidingZone: "Paste Hiding Zone",
        defaultUnit: "Default Unit",
        newCustomQuestionDefaults: "New Custom Question Defaults",
        newCustomDefaultTrigger: "New custom default",
        customInit: {
            ask: "Ask each time",
            blank: "Start blank",
            prefill: "Copy from current",
        },
        baseMapStyle: "Base map style",
        thunderforestApiKey: "Thunderforest API Key",
        thunderforestApiKeyPlaceholder: "Enter your Thunderforest API key",
        thunderforestHelpBefore:
            "Needed for Thunderforest map styles. Create a key",
        thunderforestHelpLink: "here.",
        thunderforestHelpAfter: "Don't worry, it's free.",
        overpassApiHost: "Overpass API Host",
        overpassApiHostTrigger: "Overpass API host",
        /** Display labels for OVERPASS_HOSTS, keyed by host URL. */
        overpassHostLabels: {
            "https://overpass-api.de/api/interpreter":
                "overpass-api.de (official; often slow)",
            "https://overpass.private.coffee/api/interpreter":
                "private.coffee (unofficial; backup)",
            "https://maps.mail.ru/osm/tools/overpass/api/interpreter":
                "maps.mail.ru (unofficial; fast but sometimes unavailable)",
        } as Record<string, string>,
        overpassCustomUrl: "Custom URL",
        overpassCustomFallbackNote:
            "The other hosts will be used as fallbacks if this one fails.",
        overpassFallbackNote:
            "The remaining hosts will be tried as fallbacks if the selected one fails.",
        permanentMapOverlay: "Permanent Map Overlay",
        removeOverlay: "Remove",
        pasteGeoJSON: "Paste GeoJSON",
        animateMapMovements: "Animate map movements?",
        enablePlanningMode: "Enable planning mode?",
        autoSave: "Auto save?",
        autoZoom: "Auto zoom?",
        followMe: "Follow Me (GPS)?",
        defaultToCustomQuestions: "Default to custom questions?",
        allowGooglePlusCodes: "Allow Google Plus codes?",
        hiderMode: "Hider mode?",
        hiderLocation: "Hider Location",
        importedPresetName: "Imported preset",
    },
    toasts: {
        invalidHidingZone: (error: unknown) =>
            `Invalid hiding zone settings: ${error}`,
        urlLoaded: (url: string) => `Successfully loaded data from ${url}`,
        invalidUrlData: (url: string, error: unknown) =>
            `Invalid data from ${url}: ${error}`,
        urlLoadFailed: (url: string, message: string) =>
            `Failed to load from ${url}: ${message}`,
        presetsImported: (count: number) => `Imported ${count} preset(s)`,
        hidingZoneLoaded: "Hiding zone loaded successfully",
        savedToFile: "Hiding zone saved to file",
        saveFileFailed: (error: unknown) => `Failed to save file: ${error}`,
        pastebinRemoved:
            "Pastebin links are no longer supported. Ask for a new link or the game file.",
        dataTooLarge: "The game data is too large (over 20 MB).",
        readFileFailed: "Failed to read file",
        sharePrepareFailed: "Failed to prepare data for sharing",
        tooLargeForUrl: "Data is too large for a URL — saving to file instead.",
        clipboardManualCopy: (url: string) =>
            `Clipboard not supported. Try manually copying/pasting: ${url}`,
        urlCopied: "Hiding zone URL copied to clipboard",
        clipboardNotSupported: "Clipboard not supported",
        hidingZoneCopied: "Hiding zone copied successfully",
        invalidOverlay: (error: unknown) => `Invalid GeoJSON overlay: ${error}`,
    },
    presets: {
        useTrigger: "Use presets",
        dialogTitle: "Custom Presets",
        saveAsPreset: "Save as preset",
        applyFromClipboard: "Apply from clipboard",
        noPresets: "No presets saved.",
        load: "Load",
        edit: "Edit",
        share: "Share",
        namePrompt: "Name for this preset",
        renamePrompt: "New preset name",
        deleteConfirm: (name: string) => `Delete preset "${name}"?`,
        saved: (name: string) => `Saved preset "${name}"`,
        loaded: (name: string) => `Loaded preset "${name}"`,
        renamed: (name: string) => `Renamed preset to "${name}"`,
        deleted: (name: string) => `Deleted preset "${name}"`,
        copied: "Preset JSON copied to clipboard",
        copyFailed: "Could not copy to clipboard",
        clipboardEmpty: "Clipboard is empty",
        notAPreset: "Clipboard JSON is not a preset (missing data)",
        invalidPreset: "This preset doesn't fit this question.",
        applied: (name: string) => `Applied preset "${name}"`,
        appliedFromClipboard: "Applied preset from clipboard",
        parseFailed: "Could not read or parse clipboard JSON",
    },
    customInitDialog: {
        title: "New Custom Question",
        description:
            "Do you want the new question to start blank, or copy what the current question contains?",
        remember: "Remember my choice",
        startBlank: "Start blank",
        copyFromCurrent: "Copy from current",
    },
    unitSelect: {
        trigger: "Unit",
    },
    mapPrint: {
        title: "Print",
        currentSize: "Current Size",
        a4Landscape: "A4 Landscape",
        a4Portrait: "A4 Portrait",
    },
};

export default options;
