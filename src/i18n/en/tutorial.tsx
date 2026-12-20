import type { ReactNode } from "react";

interface TutorialStepText {
    title: string;
    content: ReactNode;
}

/** Steps that show a sample question card between `intro` and `content`. */
interface TutorialSampleStepText extends TutorialStepText {
    intro: ReactNode;
}

const step = (text: TutorialStepText): TutorialStepText => text;
const sampleStep = (text: TutorialSampleStepText): TutorialSampleStepText =>
    text;

const tutorial = {
    skipTutorial: "Skip Tutorial",
    keyboardHint: "Use arrow keys to navigate",
    stepCounter: (current: number, total: number) => `${current} of ${total}`,
    previous: "Previous",
    next: "Next",
    getStarted: "Get Started!",
    steps: {
        welcome: step({
            title: "Welcome to the Jet Lag Hide and Seek Map Generator!",
            content: (
                <>
                    Welcome to the the Hide and Seek map generator designed for
                    the Jet Lag Home Game! This detailed tutorial will walk you
                    through every feature, option, and question type available
                    in this powerful tool.
                    <br />
                    <br />
                    This tool is designed for those who have purchased the Jet
                    Lag Hide and Seek Home Game, though it&apos;s not officially
                    affiliated with the creators. It supports over 48 question
                    variations found in the game!
                    <br />
                    <br />
                    If you&apos;re already familiar with the basics, feel free
                    to <strong>skip this tutorial by scrolling down</strong>.
                    However, this guide covers advanced features you might not
                    know about. To support this free tool, please consider{" "}
                    <a
                        href="https://github.com/taibeled/JetLagHideAndSeek"
                        className="text-link underline cursor-pointer"
                        target="_blank"
                        rel="noreferrer"
                    >
                        starring the repository on GitHub
                    </a>{" "}
                    or sharing it with fellow Jet Lag fans! Both are free ways
                    to show your support.
                </>
            ),
        }),
        overview: step({
            title: "Overview: Game Setup Process",
            content: (
                <>
                    Before diving into specifics, here&apos;s the typical
                    workflow:
                    <br />
                    <br />
                    <strong>1. Location Setup:</strong> Define your play area
                    using preset locations or custom polygon drawing
                    <br />
                    <br />
                    <strong>2. Question Creation:</strong> Add and configure the
                    5 question types (Radar, Thermometer, Tentacles, Matching,
                    Measuring)
                    <br />
                    <br />
                    <strong>3. Sharing:</strong> Share the questions and game
                    boundaries with other players
                    <br />
                    <br />
                    <strong>4. Hider Mode:</strong> Let the hider automatically
                    answer questions based on their location
                    <br />
                    <br />
                    <strong>5. Zone Analysis:</strong> View potential hiding
                    zones and their constraints
                    <br />
                    <br />
                    Let&apos;s explore each step in detail!
                </>
            ),
        }),
        placePicker: step({
            title: "Location Setup: Place Picker",
            content: (
                <>
                    The Place Picker allows you to define the game area based on
                    presets. Click the search box to begin exploring locations.
                    <br />
                    <br />
                    <strong>Supported Location Types:</strong>
                    <br />• Cities, towns, and neighborhoods
                    <br />• Administrative regions (countries, states,
                    prefectures)
                    <br />• Geographic features (islands, parks)
                </>
            ),
        }),
        locationManagement: step({
            title: "Location Management: Add, Subtract, Remove",
            content: (
                <>
                    Once you search for locations, this menu shows powerful
                    management options:
                    <br />
                    <br />
                    <strong>Adding Locations (+ button):</strong> Expands your
                    play area by including the selected region
                    <br />
                    <br />
                    <strong>Subtracting Locations (- button):</strong> Creates
                    &ldquo;holes&rdquo; in your play area by excluding specific
                    regions. Perfect for removing water bodies, restricted
                    areas, or creating complex boundaries.
                    <br />
                    <br />
                    <strong>Removing Locations (X button):</strong> Completely
                    removes the location from your game
                    <br />
                    <br />
                    <strong>
                        &ldquo;Clear Questions &amp; Cache&rdquo; button:
                    </strong>{" "}
                    Resets all questions and clears cached data when changing
                    locations significantly
                    <br />
                    <br />
                    <strong>
                        &ldquo;Reuse Preset Locations&rdquo; button:
                    </strong>{" "}
                    Appears when custom polygons exist, allowing you to return
                    to the preset location mode
                </>
            ),
        }),
        polygonDrawing: step({
            title: "Advanced Location Setup: Custom Polygon Drawing",
            content: (
                <>
                    For custom play areas, the Polygon Tool allows you to draw:
                    <br />
                    <br />
                    <strong>Polygon Tool:</strong> Draw custom boundaries that
                    perfectly match your intended play area. Great for irregular
                    shapes or when preset locations don&apos;t quite fit your
                    needs.
                    <br />
                    <br />
                    <strong>Drawing Tips:</strong>
                    <br />• Click to start, continue clicking to add points
                    <br />• Click the first point again to close the polygon
                    <br />• Use multiple polygons to create complex areas
                    <br />
                    <br />
                    <strong>Use Cases:</strong> University campuses, specific
                    neighborhoods, custom game boundaries, or areas that cross
                    multiple administrative regions.
                </>
            ),
        }),
        openSidebar: step({
            title: "Opening the Question Sidebar",
            content: (
                <>
                    Adding questions can be done in two fashions, either through
                    the sidebar, or on the map. To open the sidebar, you must
                    click the highlighted button or proceed to the next step.
                    Furthermore, to add a question on the map, you must either
                    right-click on desktop or long-press on mobile. A question
                    will be added at the clicked location, and you can then
                    select the question type.
                </>
            ),
        }),
        questionInterface1: step({
            title: "Question Creation Interface (Part 1)",
            content: (
                <>
                    This sidebar is your question command center. Each button
                    creates a different question type. Proceed to the next step
                    to learn about each question type in detail.
                    {/* Scrolling does not function for the tutorial when the sidebar dialog is open. */}
                </>
            ),
        }),
        questionInterface2: step({
            title: "Question Creation Interface (Part 2)",
            content: (
                <>
                    Here are the sample questions:
                    <br />
                    <br />
                    <strong>1. RADIUS:</strong> &ldquo;Is the hider within X
                    distance of this point?&rdquo;
                    <br />
                    <br />
                    <strong>2. THERMOMETER:</strong> &ldquo;Is the hider closer
                    to point A or point B?&rdquo;
                    <br />
                    <br />
                    <strong>3. TENTACLES:</strong> &ldquo;What specific location
                    within X distance of the seekers is the hider closest
                    to?&rdquo;
                    <br />
                    <br />
                    <strong>4. MATCHING:</strong> &ldquo;Does the hider share
                    the same property as this reference point?&rdquo;
                    <br />
                    <br />
                    <strong>5. MEASURING:</strong> &ldquo;Is the hider
                    closer/farther than the seeker to this feature?&rdquo;
                    <br />
                    <br />
                    Furthermore, here are the additional buttons:
                    <br />
                    <br />
                    <strong>&ldquo;Paste Question&rdquo;:</strong> Feature to
                    import questions from clipboard (JSON format)
                    <br />
                    <br />
                    <strong>&ldquo;Save&rdquo; button:</strong> Appears when
                    auto-save is disabled, allowing manual saves
                </>
            ),
        }),
        radius: sampleStep({
            title: "Radar Questions: The Foundation",
            intro: (
                <>
                    Radar questions are the simplest question type. Here&apos;s
                    a sample question interface:
                </>
            ),
            content: (
                <>
                    <strong>Radius Control:</strong> Set any distance (supports
                    decimals)
                    <br />
                    <br />
                    <strong>Units:</strong> Miles, kilometers, or meters
                    <br />
                    <br />
                    <strong>Position:</strong> Drag the marker on the map or
                    input exact coordinates. Alternatively, you can use your
                    current location or paste a location
                    <br />
                    <br />
                    <strong>Inside/Outside:</strong> Toggle whether the hider is
                    within or outside the radius
                    <br />
                    <br />
                    <strong>Lock/Unlock:</strong> Prevents accidental
                    modifications when locked
                </>
            ),
        }),
        thermometer: sampleStep({
            title: "Thermometer Questions: Relative Positioning",
            intro: (
                <>
                    Thermometer questions partition the map into two regions,
                    both containing all points that are closer to either the
                    start or end:
                </>
            ),
            content: (
                <>
                    <strong>Two-Point System:</strong> Point A (the start point)
                    and Point B (the end point), each with independent
                    coordinates and colors
                    <br />
                    <br />
                    <strong>&ldquo;Warmer&rdquo; Logic:</strong>
                    <br />• Warmer = Hider is closer to Point B (the end point)
                    <br />• Colder = Hider is closer to Point A (the start
                    point)
                    <br />
                    <br />
                    <strong>Coordinate Input:</strong> Set precise locations or
                    drag markers visually
                    <br />
                    <br />
                    <strong>Color Coding:</strong> Different colors help
                    distinguish between points on the map
                </>
            ),
        }),
        tentacles: sampleStep({
            title: "Tentacles Questions: Location Discovery",
            intro: (
                <>
                    Tentacles questions identify specific locations within a
                    radius, perfect for narrowing down exact hiding spots:
                </>
            ),
            content: (
                <>
                    <strong>Location Types:</strong>
                    <br />• <strong>15-Mile Radius:</strong> Theme Parks, Zoos,
                    Aquariums
                    <br />• <strong>1-Mile Radius:</strong> Museums, Hospitals,
                    Cinemas, Libraries
                    <br />• <strong>Custom:</strong> Define your own points of
                    interest
                    <br />
                    <br />
                    <strong>Radius Control:</strong> Adjusts the search area for
                    finding locations
                    <br />
                    <br />
                    <strong>Smart Detection:</strong> Automatically finds all
                    qualifying locations within the radius using OpenStreetMap
                    data
                    <br />
                    <br />
                    <strong>Custom Mode:</strong> Enable drawing mode to
                    manually place or edit location points
                </>
            ),
        }),
        matching1: sampleStep({
            title: "Matching Questions: Property Comparison (Part 1)",
            intro: (
                <>
                    Matching questions compare properties between the
                    hider&apos;s location and a reference point. This is the
                    most complex question type with numerous variations:
                </>
            ),
            content: (
                <>
                    <strong>Zone-Based Matching:</strong>
                    <br />• <strong>Same Zone:</strong> Administrative regions
                    (prefectures, states, etc.)
                    <br />• <strong>Same First Letter of Zone:</strong> Zones
                    starting with the same letter
                    <br />• <strong>Zone Levels:</strong> OSM administrative
                    levels 3-10 for different granularities
                    <br />
                    <br />
                    <strong>Airport Matching:</strong>
                    <br />• Compares nearest commercial airports (those with
                    IATA codes)
                    <br />• Uses Voronoi diagrams to determine airport catchment
                    areas
                    <br />
                    <br />
                    <strong>City Matching:</strong>
                    <br />• Compares nearest major cities (1,000,000+
                    population)
                    <br />• Useful for large-scale geographic questions
                </>
            ),
        }),
        matching2: step({
            title: "Matching Questions: Property Comparison (Part 2)",
            content: (
                <>
                    <strong>Full Game Variations (Small/Medium Games):</strong>
                    <br />
                    These require the game area to be relatively small
                    (alternatives also exist that function with Hiding Zone Mode
                    for larger games):
                    <br />• Aquariums, Zoos, Theme Parks
                    <br />• Mountains, Museums, Hospitals, Cinemas
                    <br />• Libraries, Golf Courses, Foreign Consulates, Parks
                    <br />
                    <br />
                    <strong>Hiding Zone Mode Variations:</strong>
                    <br />
                    These work specifically with train station data:
                    <br />• <strong>Same First Letter of Station:</strong>{" "}
                    Station names starting with the same letter
                    <br />• <strong>Same Length Station Name:</strong> Station
                    names with identical character counts
                    <br />• <strong>Same Train Line:</strong> Stations connected
                    by rail lines
                    <br />
                    <br />
                    <strong>Custom Matching:</strong>
                    <br />• <strong>Custom Zone:</strong> Draw your own zones
                    for comparison
                    <br />• <strong>Custom Points:</strong> Define your own
                    point categories
                </>
            ),
        }),
        measuring1: sampleStep({
            title: "Measuring Questions: Distance Comparison (Part 1)",
            intro: (
                <>
                    Measuring questions compare the hider&apos;s distance to
                    features against the seeker&apos;s distance:
                </>
            ),
            content: (
                <>
                    <strong>Geographic Features:</strong>
                    <br />• <strong>Coastline:</strong> Distance to nearest
                    coast using detailed coastline data
                    <br />• <strong>Commercial Airports:</strong> Distance to
                    nearest airport with IATA code
                    <br />• <strong>Major Cities:</strong> Distance to cities
                    with 1M+ population
                    <br />• <strong>High-Speed Rail:</strong> Distance to
                    high-speed rail lines (like Shinkansen)
                    <br />
                    <br />
                    <strong>Full Game Variations:</strong>
                    <br />
                    Same location types as Matching questions but focused on
                    distance rather than categorization:
                    <br />• Aquariums, Zoos, Theme Parks, Mountains,
                    <br />• Museums, Hospitals, Cinemas, Libraries
                    <br />• Golf Courses, Foreign Consulates, Parks
                    <br />
                    <br />
                    <strong>Closer/Farther Logic:</strong> Toggle whether the
                    hider was closer or farther from where the seeker was
                </>
            ),
        }),
        measuring2: step({
            title: "Measuring Questions: Distance Comparison (Part 2)",
            content: (
                <>
                    <strong>Hiding Zone Mode Variations:</strong>
                    <br />
                    These work with the zone analysis system:
                    <br />• <strong>McDonald&apos;s:</strong> Distance to
                    nearest McDonald&apos;s location
                    <br />• <strong>7-Eleven:</strong> Distance to nearest
                    7-Eleven convenience store
                    <br />• <strong>Train Station:</strong> Distance to nearest
                    railway station
                    <br />
                    <br />
                    <strong>Custom Measuring:</strong>
                    <br />• <strong>Custom Measure:</strong> Draw your own
                    features to measure distance to
                    <br />• Enable drawing mode to create custom points or areas
                    <br />• Perfect for game-specific features or local
                    landmarks
                    <br />
                    <br />
                    <strong>Implementation Details:</strong>
                    <br />• Uses geodesic distance calculations for accuracy
                    <br />• Buffers around features create zones of equal
                    distance
                    <br />• Results show which areas are closer/farther than the
                    reference point
                </>
            ),
        }),
        sharing: step({
            title: "Sharing and Collaboration Features",
            content: (
                <>
                    Seamless sharing is crucial for multiplayer games. The
                    sharing system offers multiple methods:
                    <br />
                    <br />
                    <strong>URL Sharing:</strong>
                    <br />• <strong>Direct Links:</strong> Embed entire game
                    state in URL
                    <br />• <strong>Compressed Links:</strong> Smaller URLs for
                    complex games
                    <br />• <strong>Game Files:</strong> Games too large for a
                    link are saved as a file to send
                    <br />
                    <br />
                    <strong>What Gets Shared:</strong>
                    <br />• All location boundaries (preset and custom)
                    <br />• Complete question configurations
                    <br />• Question answers/results
                    <br />• Game options and settings
                    <br />• Visual customizations (colors, units)
                    <br />
                    <br />
                    <strong>What Doesn&apos;t Get Shared:</strong>
                    <br />• Hider&apos;s actual location (when using Hider Mode)
                    <br />• Personal API keys
                </>
            ),
        }),
        hiderMode: step({
            title: "Hider Mode: Automated Question Answering",
            content: (
                <>
                    Hider Mode is the most powerful feature for streamlining
                    gameplay:
                    <br />
                    <br />
                    <strong>How It Works:</strong>
                    <br />
                    1. Hider receives game link from seekers
                    <br />
                    2. Enables Hider Mode and inputs their exact location
                    <br />
                    3. All questions are automatically answered based on their
                    position
                    <br />
                    4. Hider shares the updated link with answers back to
                    seekers
                    <br />
                    <br />
                    <strong>Privacy:</strong> The hider&apos;s exact coordinates
                    are never shared, only the question answers.
                </>
            ),
        }),
        options: step({
            title: "Advanced Options and Settings",
            content: (
                <>
                    The options menu contains powerful customization features
                    that significantly impact your gameplay experience:
                    <br />
                    <br />
                    <strong>Display Options:</strong>
                    <br />• <strong>Auto-zoom:</strong> Automatically fits map
                    to relevant areas when adding questions or analyzing zones.
                    Disable for manual zoom control.
                    <br />• <strong>Animate Map Movements:</strong> Smooth
                    transitions between map positions vs instant jumps.
                    <br />• <strong>Highlight Train Lines:</strong> Visual
                    emphasis on railway networks. Requires Thunderforest API key
                    but provides crucial visual context for train-related
                    questions.
                    <br />• <strong>Follow Me:</strong> GPS tracking for mobile
                    use. Adds a marker that follows your location in real-time.
                    <br />
                    <br />
                    <strong>Unit Preferences:</strong>
                    <br />• <strong>Default Unit:</strong> Miles, kilometers, or
                    meters for new questions. This becomes the default for all
                    new questions. Choose based on your region&apos;s
                    conventions.
                    <br />• Affects all distance-based questions and
                    measurements throughout the entire game
                    <br />
                    <br />
                    <strong>Automation:</strong>
                    <br />• <strong>Auto-save:</strong> Continuous saving vs
                    manual save control. When disabled, you&apos;ll see
                    &ldquo;Save&rdquo; buttons appear on question cards for
                    manual control.{" "}
                    <strong>
                        I highly recommend disabling this as I find that it
                        makes changing data easier.
                    </strong>
                    <br />• <strong>Planning Mode:</strong> Preview question
                    effects before finalizing.{" "}
                    <strong>
                        I highly recommend enabling this as it let&apos;s you
                        see all potential outcomes of a question, better
                        improving your strategy.
                    </strong>
                    <br />
                    <br />
                    <strong>API Integration:</strong>
                    <br />• <strong>Thunderforest API Key:</strong> Enhanced map
                    tiles
                </>
            ),
        }),
        dataSources: step({
            title: "Data Sources, Accuracy, and Limitations",
            content: (
                <>
                    Understanding the underlying data sources helps set
                    appropriate expectations:
                    <br />
                    <br />
                    <strong>OpenStreetMap (OSM) Foundation:</strong>
                    <br />• All geographic data comes from OpenStreetMap
                    <br />• Community-driven mapping with varying completeness
                    <br />• Generally excellent in urban areas, more sparse in
                    rural regions
                    <br />• Data quality depends on local mapping community
                    activity
                    <br />• Updated regularly but may lag behind real-world
                    changes
                    <br />
                    <br />
                    <strong>Administrative Boundaries:</strong>
                    <br />• Official government boundaries imported from
                    authoritative sources
                    <br />• High accuracy for major administrative divisions
                    <br />• Simplified to ±100 meters for browser performance
                    <br />• Some disputed or changing boundaries may be outdated
                    <br />
                    <br />
                    <strong>Transportation Data:</strong>
                    <br />• Train stations: Good coverage in developed regions
                    <br />• Commercial airports: Limited to those with IATA
                    codes
                    <br />• High-speed rail: Covers major systems (Shinkansen,
                    TGV, etc.)
                    <br />• Business data (McDonald&apos;s, 7-Eleven) depends on
                    local mapping
                    <br />
                    <br />
                    <strong>Points of Interest:</strong>
                    <br />• Museums, hospitals, cinemas: Urban bias in coverage
                    <br />• Theme parks, zoos: Major attractions
                    well-represented
                    <br />• Libraries, golf courses, mountains: Completeness
                    varies by region
                    <br />• Always verify critical locations for your specific
                    area
                    <br />
                    <br />
                    <strong>Coordinate Accuracy:</strong>
                    <br />• Distance calculations use geodesic formulas
                    <br />• Accounts for Earth&apos;s curvature and ellipsoid
                    shape
                    <br />• Typical accuracy within 1-2 meters for positioning
                    <br />• Coastline data accuracy approximately ±100 meters
                    <br />• Administrative boundary simplification may affect
                    precision
                    <br />
                    <br />
                    <strong>Performance Limitations:</strong>
                    <br />• Large datasets may cause browser slowdowns
                    <br />• Memory usage increases with game area size
                    <br />• Complex polygons simplified for rendering
                    performance
                    <br />• API rate limits may affect real-time data loading
                    <br />• Mobile devices have additional memory constraints
                </>
            ),
        }),
        ready: step({
            title: "You're Ready to Master Hide and Seek!",
            content: (
                <>
                    Congratulations! You now have comprehensive knowledge of all
                    48+ question variations and advanced features in this tool.
                    <br />
                    <br />
                    <strong>Quick Start Checklist:</strong>
                    <br />✓ Set up your game area using Place Picker or custom
                    polygons
                    <br />✓ Add and configure questions using the five main
                    types
                    <br />✓ Test your setup with Planning Mode if desired
                    <br />✓ Configure options for optimal performance and
                    experience
                    <br />✓ Share the game link with all players using Share
                    button
                    <br />✓ Use Hider Mode for automatic question answering
                    <br />✓ Analyze results
                    <br />
                    <br />
                    <strong>Master the Five Question Types:</strong>
                    <br />• <strong>Radar:</strong> Distance-based circles
                    (inside/outside)
                    <br />• <strong>Thermometer:</strong> Relative distance
                    comparison (warmer/colder)
                    <br />• <strong>Tentacles:</strong> Specific location
                    identification by category
                    <br />• <strong>Matching:</strong> Property comparison (same
                    zone, nearest airport, etc...)
                    <br />• <strong>Measuring:</strong> Distance comparison
                    relative to seekers
                    <br />
                    <br />
                    <strong>Need Help?</strong> This tutorial is always
                    available via the Tutorial button. Feel free to{" "}
                    <a
                        href="https://github.com/taibeled/JetLagHideAndSeek/issues"
                        className="text-link underline cursor-pointer"
                        target="_blank"
                        rel="noreferrer"
                    >
                        report issues or request features on GitHub
                    </a>
                    . Your feedback helps improve the tool for everyone!
                    <br />
                    <br />
                    <strong>Support the Project:</strong> If this tool enhances
                    your Jet Lag games, please consider{" "}
                    <a
                        href="https://github.com/taibeled/JetLagHideAndSeek"
                        className="text-link underline cursor-pointer"
                        target="_blank"
                        rel="noreferrer"
                    >
                        leaving a GitHub star
                    </a>{" "}
                    and sharing with fellow fans. Every star helps motivate
                    continued development! As of writing this, this project
                    contains over 12,002 lines of code. At a liberal estimate of
                    50 lines per hour, us developers have collectively put over
                    240 hours into this project! Giving us a free star is a
                    great way to show your appreciation for our work.
                    <br />
                    <br />
                    Happy hiding and seeking!
                </>
            ),
        }),
    },
    /** Shorter tour shown in the phone layout */
    mobileSteps: {
        welcome: step({
            title: "Welcome!",
            content: (
                <>
                    This map shows where the hider can still be. Every question
                    you ask cuts away part of the map, until only a small area
                    is left.
                    <br />
                    <br />
                    This is a free fan-made tool for the Jet Lag Hide and Seek
                    home game. It is not affiliated with its creators. You can
                    open this tour again from the gear icon.
                </>
            ),
        }),
        placePicker: step({
            title: "1. Choose the play area",
            content:
                "Search for your city, region or country here. Only that area stays on the map.",
        }),
        locationManagement: step({
            title: "Combine areas",
            content:
                "You can add several places or remove them again. For an exact shape, draw your own area with the draw tool on the left edge of the map.",
        }),
        ask: step({
            title: "2. Ask a question",
            content:
                "Tap Ask to open the question menu. Pick a category and a tile: the question starts at your location. If your location isn't available, it starts at the map centre.",
        }),
        questionsTab: step({
            title: "3. Enter the answer",
            content:
                "Your questions are in the Questions tab. Enter the hider's answer there, for example whether they are within the Radar. If you asked from somewhere else, drag the pin on the map. Tap the lock when a question is done.",
        }),
        readMap: step({
            title: "4. Read the map",
            content:
                "Shaded areas are ruled out. The hider is somewhere in the clear part, and it gets smaller with every answer.",
        }),
        stationsTab: step({
            title: "Hiding zones",
            content:
                "The Stations tab shows the hiding zones around stations and which of them are still possible. Station questions, like train line or name length, need hiding zones turned on.",
        }),
        roomTab: step({
            title: "Play together",
            content:
                "In the Room tab you share the game as a link, so everyone sees the same map and questions. Live game rooms are coming next.",
        }),
        hiderMode: step({
            title: "For the hider",
            content:
                "In hider mode (in the options), the hider enters their own location. The app then answers every question automatically, so you can check your answers.",
        }),
        options: step({
            title: "Options",
            content:
                "The gear opens the options: language, bright or dark mode, units, this tour, and saving or loading a game file.",
        }),
        ready: step({
            title: "Ready to play",
            content:
                "Choose the play area and ask the first question. Good luck finding the hider!",
        }),
    },
};

export default tutorial;
