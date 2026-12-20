import type { Messages } from "@/i18n/en";

const tutorial: Messages["tutorial"] = {
    skipTutorial: "Tutorial überspringen",
    keyboardHint: "Mit den Pfeiltasten navigieren",
    stepCounter: (current: number, total: number) => `${current} von ${total}`,
    previous: "Zurück",
    next: "Weiter",
    getStarted: "Los geht’s!",
    steps: {
        welcome: {
            title: "Willkommen beim Kartengenerator für Jet Lag Hide and Seek!",
            content: (
                <>
                    Willkommen beim Hide-and-Seek-Kartengenerator für das Jet
                    Lag Home Game! Dieses ausführliche Tutorial führt dich durch
                    alle Funktionen, Optionen und Fragetypen dieses
                    leistungsstarken Tools.
                    <br />
                    <br />
                    Das Tool richtet sich an alle, die das Jet Lag Hide and Seek
                    Home Game gekauft haben, ist aber nicht offiziell mit den
                    Machern verbunden. Es unterstützt über 48 Fragevarianten aus
                    dem Spiel!
                    <br />
                    <br />
                    Wenn du die Grundlagen schon kennst, kannst du{" "}
                    <strong>
                        dieses Tutorial überspringen, indem du nach unten
                        scrollst
                    </strong>
                    . Diese Anleitung behandelt aber auch fortgeschrittene
                    Funktionen, die du vielleicht noch nicht kennst. Wenn du
                    dieses kostenlose Tool unterstützen möchtest,{" "}
                    <a
                        href="https://github.com/taibeled/JetLagHideAndSeek"
                        className="text-link underline cursor-pointer"
                        target="_blank"
                        rel="noreferrer"
                    >
                        gib dem Repository auf GitHub einen Stern
                    </a>{" "}
                    oder teile es mit anderen Jet-Lag-Fans! Beides kostet nichts
                    und zeigt deine Unterstützung.
                </>
            ),
        },
        overview: {
            title: "Überblick: So bereitest du ein Spiel vor",
            content: (
                <>
                    Bevor wir ins Detail gehen, hier der typische Ablauf:
                    <br />
                    <br />
                    <strong>1. Spielgebiet festlegen:</strong> Lege dein
                    Spielgebiet über Vorlagen oder ein selbst gezeichnetes
                    Polygon fest
                    <br />
                    <br />
                    <strong>2. Fragen erstellen:</strong> Füge die 5 Fragetypen
                    hinzu und stelle sie ein (Radar, Thermometer, Tentakel,
                    Abgleich, Messung)
                    <br />
                    <br />
                    <strong>3. Teilen:</strong> Teile die Fragen und die
                    Spielgrenzen mit den anderen Spielern
                    <br />
                    <br />
                    <strong>4. Versteckermodus:</strong> Lass die Fragen
                    automatisch anhand des Standorts des Versteckers beantworten
                    <br />
                    <br />
                    <strong>5. Zonenanalyse:</strong> Sieh dir mögliche
                    Versteckzonen und ihre Einschränkungen an
                    <br />
                    <br />
                    Schauen wir uns jeden Schritt genauer an!
                </>
            ),
        },
        placePicker: {
            title: "Spielgebiet festlegen: Ortsauswahl",
            content: (
                <>
                    Mit der Ortsauswahl legst du das Spielgebiet anhand von
                    Vorlagen fest. Klicke in das Suchfeld, um nach Orten zu
                    suchen.
                    <br />
                    <br />
                    <strong>Unterstützte Ortstypen:</strong>
                    <br />• Städte, Gemeinden und Stadtteile
                    <br />• Verwaltungsgebiete (Länder, Bundesländer bzw.
                    -staaten, Präfekturen)
                    <br />• Geografische Gebiete (Inseln, Parks)
                </>
            ),
        },
        locationManagement: {
            title: "Orte verwalten: Hinzufügen, Abziehen, Entfernen",
            content: (
                <>
                    Sobald du nach Orten suchst, bietet dir dieses Menü
                    praktische Verwaltungsoptionen:
                    <br />
                    <br />
                    <strong>Orte hinzufügen (+-Button):</strong> Erweitert dein
                    Spielgebiet um die ausgewählte Region
                    <br />
                    <br />
                    <strong>Orte abziehen (−-Button):</strong> Schneidet
                    „Löcher“ in dein Spielgebiet, indem bestimmte Regionen
                    ausgeschlossen werden. Ideal, um Gewässer oder Sperrgebiete
                    zu entfernen oder komplexe Grenzen zu bauen.
                    <br />
                    <br />
                    <strong>Orte entfernen (X-Button):</strong> Entfernt den Ort
                    komplett aus deinem Spiel
                    <br />
                    <br />
                    <strong>Button „Fragen &amp; Cache leeren“:</strong> Setzt
                    alle Fragen zurück und leert zwischengespeicherte Daten –
                    sinnvoll, wenn du die Orte stark veränderst
                    <br />
                    <br />
                    <strong>
                        Button „Vorlagen-Orte wiederverwenden“:
                    </strong>{" "}
                    Erscheint, wenn eigene Polygone vorhanden sind, und bringt
                    dich zurück zur Auswahl über Vorlagen
                </>
            ),
        },
        polygonDrawing: {
            title: "Für Fortgeschrittene: Eigene Polygone zeichnen",
            content: (
                <>
                    Für eigene Spielgebiete kannst du mit dem Polygon-Werkzeug
                    zeichnen:
                    <br />
                    <br />
                    <strong>Polygon-Werkzeug:</strong> Zeichne eigene Grenzen,
                    die genau zu deinem geplanten Spielgebiet passen. Ideal für
                    unregelmäßige Formen oder wenn die Vorlagen nicht ganz
                    passen.
                    <br />
                    <br />
                    <strong>Tipps zum Zeichnen:</strong>
                    <br />• Klicke zum Starten und dann weiter, um Punkte
                    hinzuzufügen
                    <br />• Klicke erneut auf den ersten Punkt, um das Polygon
                    zu schließen
                    <br />• Kombiniere mehrere Polygone für komplexe Gebiete
                    <br />
                    <br />
                    <strong>Anwendungsfälle:</strong> Uni-Campus, bestimmte
                    Stadtteile, eigene Spielgrenzen oder Gebiete, die sich über
                    mehrere Verwaltungsgebiete erstrecken.
                </>
            ),
        },
        openSidebar: {
            title: "Die Fragen-Seitenleiste öffnen",
            content: (
                <>
                    Fragen kannst du auf zwei Arten hinzufügen: über die
                    Seitenleiste oder direkt auf der Karte. Um die Seitenleiste
                    zu öffnen, klicke auf den hervorgehobenen Button oder geh
                    zum nächsten Schritt. Um eine Frage auf der Karte
                    hinzuzufügen, klicke am Computer mit der rechten Maustaste
                    oder tippe auf dem Handy lange auf die Karte. Die Frage wird
                    an der gewählten Stelle hinzugefügt und du kannst danach den
                    Fragetyp auswählen.
                </>
            ),
        },
        questionInterface1: {
            title: "Fragen erstellen (Teil 1)",
            content: (
                <>
                    Diese Seitenleiste ist deine Kommandozentrale für Fragen.
                    Jeder Button erstellt einen anderen Fragetyp. Im nächsten
                    Schritt erfährst du mehr über die einzelnen Fragetypen.
                    {/* Scrolling does not function for the tutorial when the sidebar dialog is open. */}
                </>
            ),
        },
        questionInterface2: {
            title: "Fragen erstellen (Teil 2)",
            content: (
                <>
                    Hier ein paar Beispielfragen:
                    <br />
                    <br />
                    <strong>1. RADIUS:</strong> „Ist der Verstecker innerhalb
                    von X Entfernung zu diesem Punkt?“
                    <br />
                    <br />
                    <strong>2. THERMOMETER:</strong> „Ist der Verstecker näher
                    an Punkt A oder an Punkt B?“
                    <br />
                    <br />
                    <strong>3. TENTAKEL:</strong> „Welchem bestimmten Ort im
                    Umkreis von X um die Sucher ist der Verstecker am nächsten?“
                    <br />
                    <br />
                    <strong>4. ABGLEICH:</strong> „Hat der Verstecker dieselbe
                    Eigenschaft wie dieser Referenzpunkt?“
                    <br />
                    <br />
                    <strong>5. MESSUNG:</strong> „Ist der Verstecker näher an
                    diesem Merkmal oder weiter weg als der Sucher?“
                    <br />
                    <br />
                    Außerdem gibt es diese zusätzlichen Buttons:
                    <br />
                    <br />
                    <strong>„Frage einfügen“:</strong> Importiert Fragen aus der
                    Zwischenablage (JSON-Format)
                    <br />
                    <br />
                    <strong>Button „Speichern“:</strong> Erscheint, wenn
                    automatisches Speichern ausgeschaltet ist, und ermöglicht
                    manuelles Speichern
                </>
            ),
        },
        radius: {
            title: "Radarfragen: Die Grundlage",
            intro: (
                <>
                    Radarfragen sind der einfachste Fragetyp. So sieht eine
                    Beispielfrage aus:
                </>
            ),
            content: (
                <>
                    <strong>Radius:</strong> Lege eine beliebige Entfernung fest
                    (auch mit Nachkommastellen)
                    <br />
                    <br />
                    <strong>Einheiten:</strong> Meilen, Kilometer oder Meter
                    <br />
                    <br />
                    <strong>Position:</strong> Zieh die Markierung auf der Karte
                    oder gib genaue Koordinaten ein. Alternativ kannst du deinen
                    aktuellen Standort verwenden oder einen Ort einfügen
                    <br />
                    <br />
                    <strong>Innerhalb/außerhalb:</strong> Lege fest, ob der
                    Verstecker innerhalb oder außerhalb des Radius ist
                    <br />
                    <br />
                    <strong>Sperren/entsperren:</strong> Verhindert
                    versehentliche Änderungen, solange die Frage gesperrt ist
                </>
            ),
        },
        thermometer: {
            title: "Thermometerfragen: Relative Position",
            intro: (
                <>
                    Thermometerfragen teilen die Karte in zwei Bereiche: alle
                    Punkte, die näher am Start liegen, und alle, die näher am
                    Ziel liegen:
                </>
            ),
            content: (
                <>
                    <strong>Zwei-Punkte-System:</strong> Punkt A (Startpunkt)
                    und Punkt B (Endpunkt), jeweils mit eigenen Koordinaten und
                    Farben
                    <br />
                    <br />
                    <strong>„Wärmer“-Logik:</strong>
                    <br />• Wärmer = Der Verstecker ist näher an Punkt B
                    (Endpunkt)
                    <br />• Kälter = Der Verstecker ist näher an Punkt A
                    (Startpunkt)
                    <br />
                    <br />
                    <strong>Koordinateneingabe:</strong> Lege genaue Orte fest
                    oder zieh die Markierungen auf der Karte
                    <br />
                    <br />
                    <strong>Farbcodierung:</strong> Unterschiedliche Farben
                    helfen, die Punkte auf der Karte zu unterscheiden
                </>
            ),
        },
        tentacles: {
            title: "Tentakelfragen: Orte aufspüren",
            intro: (
                <>
                    Tentakelfragen bestimmen konkrete Orte innerhalb eines
                    Radius – ideal, um genaue Verstecke einzugrenzen:
                </>
            ),
            content: (
                <>
                    <strong>Ortstypen:</strong>
                    <br />• <strong>15-Meilen-Radius:</strong> Freizeitparks,
                    Zoos, Aquarien
                    <br />• <strong>1-Meilen-Radius:</strong> Museen,
                    Krankenhäuser, Kinos, Bibliotheken
                    <br />• <strong>Eigene Orte:</strong> Lege deine eigenen
                    interessanten Orte fest
                    <br />
                    <br />
                    <strong>Radius:</strong> Passt den Suchbereich für die Orte
                    an
                    <br />
                    <br />
                    <strong>Automatische Erkennung:</strong> Findet mithilfe von
                    OpenStreetMap-Daten automatisch alle passenden Orte
                    innerhalb des Radius
                    <br />
                    <br />
                    <strong>Eigener Modus:</strong> Aktiviere den Zeichenmodus,
                    um Orte manuell zu setzen oder zu bearbeiten
                </>
            ),
        },
        matching1: {
            title: "Abgleichsfragen: Eigenschaften vergleichen (Teil 1)",
            intro: (
                <>
                    Abgleichsfragen vergleichen Eigenschaften des Standorts des
                    Versteckers mit einem Referenzpunkt. Das ist der komplexeste
                    Fragetyp mit zahlreichen Varianten:
                </>
            ),
            content: (
                <>
                    <strong>Abgleich nach Zonen:</strong>
                    <br />• <strong>Gleiche Zone:</strong> Verwaltungsgebiete
                    (Präfekturen, Bundesländer usw.)
                    <br />•{" "}
                    <strong>Zone beginnt mit demselben Buchstaben:</strong>{" "}
                    Zonen mit demselben Anfangsbuchstaben
                    <br />• <strong>Zonenebenen:</strong> OSM-Verwaltungsebenen
                    3–10 für unterschiedlich feine Einteilungen
                    <br />
                    <br />
                    <strong>Abgleich nach Flughafen:</strong>
                    <br />• Vergleicht die nächstgelegenen Verkehrsflughäfen
                    (mit IATA-Code)
                    <br />• Bestimmt die Einzugsgebiete der Flughäfen mit
                    Voronoi-Diagrammen
                    <br />
                    <br />
                    <strong>Abgleich nach Stadt:</strong>
                    <br />• Vergleicht die nächstgelegenen Großstädte (über
                    1.000.000 Einwohner)
                    <br />• Nützlich für großräumige Fragen
                </>
            ),
        },
        matching2: {
            title: "Abgleichsfragen: Eigenschaften vergleichen (Teil 2)",
            content: (
                <>
                    <strong>
                        Varianten fürs ganze Spiel (kleine/mittlere Spiele):
                    </strong>
                    <br />
                    Diese setzen ein relativ kleines Spielgebiet voraus (für
                    größere Spiele gibt es Alternativen, die mit dem
                    Versteckzonen-Modus funktionieren):
                    <br />• Aquarien, Zoos, Freizeitparks
                    <br />• Berge, Museen, Krankenhäuser, Kinos
                    <br />• Bibliotheken, Golfplätze, ausländische Konsulate,
                    Parks
                    <br />
                    <br />
                    <strong>Varianten für den Versteckzonen-Modus:</strong>
                    <br />
                    Diese arbeiten speziell mit Bahnhofsdaten:
                    <br />•{" "}
                    <strong>
                        Stationsname beginnt mit demselben Buchstaben:
                    </strong>{" "}
                    Stationsnamen mit demselben Anfangsbuchstaben
                    <br />• <strong>Stationsname gleich lang:</strong>{" "}
                    Stationsnamen mit gleich vielen Zeichen
                    <br />• <strong>
                        Station an derselben Bahnlinie:
                    </strong>{" "}
                    Stationen, die durch eine Bahnlinie verbunden sind
                    <br />
                    <br />
                    <strong>Eigener Abgleich:</strong>
                    <br />• <strong>Eigene Zone:</strong> Zeichne eigene Zonen
                    zum Vergleichen
                    <br />• <strong>Eigene Punkte:</strong> Lege eigene
                    Punktkategorien fest
                </>
            ),
        },
        measuring1: {
            title: "Messfragen: Entfernungen vergleichen (Teil 1)",
            intro: (
                <>
                    Messfragen vergleichen die Entfernung des Versteckers zu
                    einem Merkmal mit der Entfernung des Suchers:
                </>
            ),
            content: (
                <>
                    <strong>Geografische Merkmale:</strong>
                    <br />• <strong>Küste:</strong> Entfernung zur nächsten
                    Küste anhand detaillierter Küstendaten
                    <br />• <strong>Verkehrsflughäfen:</strong> Entfernung zum
                    nächsten Flughafen mit IATA-Code
                    <br />• <strong>Großstädte:</strong> Entfernung zu Städten
                    mit über 1 Mio. Einwohnern
                    <br />• <strong>Hochgeschwindigkeitsstrecke:</strong>{" "}
                    Entfernung zu Hochgeschwindigkeitsstrecken (z. B.
                    Shinkansen)
                    <br />
                    <br />
                    <strong>Varianten fürs ganze Spiel:</strong>
                    <br />
                    Dieselben Ortstypen wie bei Abgleichsfragen, aber mit Fokus
                    auf die Entfernung statt auf die Zuordnung:
                    <br />• Aquarien, Zoos, Freizeitparks, Berge,
                    <br />• Museen, Krankenhäuser, Kinos, Bibliotheken
                    <br />• Golfplätze, ausländische Konsulate, Parks
                    <br />
                    <br />
                    <strong>Näher/weiter weg:</strong> Lege fest, ob der
                    Verstecker näher dran oder weiter weg war als der Sucher
                </>
            ),
        },
        measuring2: {
            title: "Messfragen: Entfernungen vergleichen (Teil 2)",
            content: (
                <>
                    <strong>Varianten für den Versteckzonen-Modus:</strong>
                    <br />
                    Diese arbeiten mit der Zonenanalyse:
                    <br />• <strong>McDonald&apos;s:</strong> Entfernung zur
                    nächsten McDonald&apos;s-Filiale
                    <br />• <strong>7-Eleven:</strong> Entfernung zum nächsten
                    7-Eleven
                    <br />• <strong>Bahnhof:</strong> Entfernung zum nächsten
                    Bahnhof
                    <br />
                    <br />
                    <strong>Eigene Messung:</strong>
                    <br />• <strong>Eigene Messung:</strong> Zeichne eigene
                    Merkmale, zu denen die Entfernung gemessen wird
                    <br />• Aktiviere den Zeichenmodus, um eigene Punkte oder
                    Flächen zu erstellen
                    <br />• Ideal für spielspezifische Merkmale oder lokale
                    Wahrzeichen
                    <br />
                    <br />
                    <strong>Technische Details:</strong>
                    <br />• Nutzt geodätische Entfernungsberechnungen für hohe
                    Genauigkeit
                    <br />• Puffer um die Merkmale bilden Zonen gleicher
                    Entfernung
                    <br />• Das Ergebnis zeigt, welche Gebiete näher oder weiter
                    weg sind als der Referenzpunkt
                </>
            ),
        },
        sharing: {
            title: "Teilen und Zusammenspielen",
            content: (
                <>
                    Unkompliziertes Teilen ist für Spiele mit mehreren Spielern
                    entscheidend. Dafür gibt es mehrere Möglichkeiten:
                    <br />
                    <br />
                    <strong>Teilen per URL:</strong>
                    <br />• <strong>Direkte Links:</strong> Der gesamte
                    Spielstand steckt in der URL
                    <br />• <strong>Komprimierte Links:</strong> Kürzere URLs
                    für komplexe Spiele
                    <br />• <strong>Spieldateien:</strong> Spiele, die für einen
                    Link zu groß sind, werden als Datei gespeichert
                    <br />
                    <br />
                    <strong>Was geteilt wird:</strong>
                    <br />• Alle Gebietsgrenzen (aus Vorlagen und eigene)
                    <br />• Alle Einstellungen der Fragen
                    <br />• Antworten und Ergebnisse der Fragen
                    <br />• Spieloptionen
                    <br />• Darstellung (Farben, Einheiten)
                    <br />
                    <br />
                    <strong>Was nicht geteilt wird:</strong>
                    <br />• Der echte Standort des Versteckers (im
                    Versteckermodus)
                    <br />• Persönliche API-Schlüssel
                </>
            ),
        },
        hiderMode: {
            title: "Versteckermodus: Fragen automatisch beantworten",
            content: (
                <>
                    Der Versteckermodus ist die mächtigste Funktion, um das
                    Spiel zu beschleunigen:
                    <br />
                    <br />
                    <strong>So funktioniert’s:</strong>
                    <br />
                    1. Der Verstecker bekommt den Spiel-Link von den Suchern
                    <br />
                    2. Er aktiviert den Versteckermodus und gibt seinen genauen
                    Standort ein
                    <br />
                    3. Alle Fragen werden automatisch anhand seiner Position
                    beantwortet
                    <br />
                    4. Der Verstecker schickt den aktualisierten Link mit den
                    Antworten an die Sucher zurück
                    <br />
                    <br />
                    <strong>Privatsphäre:</strong> Die genauen Koordinaten des
                    Versteckers werden nie geteilt, nur die Antworten auf die
                    Fragen.
                </>
            ),
        },
        options: {
            title: "Erweiterte Optionen",
            content: (
                <>
                    Im Menü „Optionen“ findest du leistungsstarke Einstellungen,
                    die dein Spielerlebnis deutlich beeinflussen:
                    <br />
                    <br />
                    <strong>Anzeige:</strong>
                    <br />• <strong>Automatisch zoomen:</strong> Passt die Karte
                    beim Hinzufügen von Fragen oder bei der Zonenanalyse
                    automatisch an die relevanten Bereiche an. Schalte es aus,
                    wenn du selbst zoomen möchtest.
                    <br />• <strong>Kartenbewegungen animieren:</strong> Weiche
                    Übergänge zwischen Kartenpositionen statt direkter Sprünge.
                    <br />• <strong>Bahnlinien hervorheben:</strong> Hebt
                    Schienennetze visuell hervor. Benötigt einen
                    Thunderforest-API-Schlüssel, liefert aber wichtigen Kontext
                    für Fragen rund um Bahnlinien.
                    <br />• <strong>Mir folgen:</strong> GPS-Ortung für die
                    Nutzung am Handy. Fügt eine Markierung hinzu, die deinem
                    Standort in Echtzeit folgt.
                    <br />
                    <br />
                    <strong>Einheiten:</strong>
                    <br />• <strong>Standardeinheit:</strong> Meilen, Kilometer
                    oder Meter für neue Fragen. Diese Einheit wird für alle
                    neuen Fragen voreingestellt. Wähle sie passend zu den
                    Gepflogenheiten in deiner Region.
                    <br />• Wirkt sich auf alle entfernungsbasierten Fragen und
                    Messungen im gesamten Spiel aus
                    <br />
                    <br />
                    <strong>Automatisierung:</strong>
                    <br />• <strong>Automatisch speichern:</strong> Laufendes
                    Speichern statt manueller Kontrolle. Wenn es ausgeschaltet
                    ist, erscheinen auf den Fragekarten „Speichern“-Buttons zum
                    manuellen Speichern.{" "}
                    <strong>
                        Ich empfehle dringend, das auszuschalten, weil sich
                        Daten so meiner Erfahrung nach leichter ändern lassen.
                    </strong>
                    <br />• <strong>Planungsmodus:</strong> Zeigt die Wirkung
                    einer Frage an, bevor du sie festlegst.{" "}
                    <strong>
                        Ich empfehle dringend, ihn einzuschalten, weil du so
                        alle möglichen Ergebnisse einer Frage siehst und deine
                        Strategie verbessern kannst.
                    </strong>
                    <br />
                    <br />
                    <strong>API-Anbindung:</strong>
                    <br />• <strong>Thunderforest-API-Schlüssel:</strong>{" "}
                    Bessere Kartenkacheln
                </>
            ),
        },
        dataSources: {
            title: "Datenquellen, Genauigkeit und Grenzen",
            content: (
                <>
                    Wenn du die zugrunde liegenden Datenquellen kennst, kannst
                    du die Ergebnisse besser einschätzen:
                    <br />
                    <br />
                    <strong>Grundlage OpenStreetMap (OSM):</strong>
                    <br />• Alle geografischen Daten stammen von OpenStreetMap
                    <br />• Von der Community kartiert, unterschiedlich
                    vollständig
                    <br />• In Städten meist hervorragend, auf dem Land eher
                    lückenhaft
                    <br />• Die Datenqualität hängt davon ab, wie aktiv die
                    lokale Mapping-Community ist
                    <br />• Wird regelmäßig aktualisiert, kann der Realität aber
                    hinterherhinken
                    <br />
                    <br />
                    <strong>Verwaltungsgrenzen:</strong>
                    <br />• Offizielle Grenzen, importiert aus verlässlichen
                    Quellen
                    <br />• Hohe Genauigkeit bei größeren Verwaltungseinheiten
                    <br />• Für bessere Performance im Browser auf ±100 Meter
                    vereinfacht
                    <br />• Manche umstrittenen oder geänderten Grenzen sind
                    eventuell veraltet
                    <br />
                    <br />
                    <strong>Verkehrsdaten:</strong>
                    <br />• Bahnhöfe: gute Abdeckung in entwickelten Regionen
                    <br />• Verkehrsflughäfen: nur solche mit IATA-Code
                    <br />• Hochgeschwindigkeitsstrecken: die großen Systeme
                    (Shinkansen, TGV usw.)
                    <br />• Geschäfte (McDonald&apos;s, 7-Eleven): abhängig von
                    der lokalen Kartierung
                    <br />
                    <br />
                    <strong>Interessante Orte:</strong>
                    <br />• Museen, Krankenhäuser, Kinos: in Städten besser
                    erfasst
                    <br />• Freizeitparks, Zoos: große Attraktionen gut erfasst
                    <br />• Bibliotheken, Golfplätze, Berge: Vollständigkeit
                    variiert je nach Region
                    <br />• Prüfe wichtige Orte in deinem Gebiet immer selbst
                    nach
                    <br />
                    <br />
                    <strong>Genauigkeit der Koordinaten:</strong>
                    <br />• Entfernungen werden mit geodätischen Formeln
                    berechnet
                    <br />• Berücksichtigt die Erdkrümmung und die Form des
                    Ellipsoids
                    <br />• Positionen sind typischerweise auf 1–2 Meter genau
                    <br />• Küstendaten sind auf etwa ±100 Meter genau
                    <br />• Die vereinfachten Verwaltungsgrenzen können die
                    Genauigkeit beeinträchtigen
                    <br />
                    <br />
                    <strong>Leistungsgrenzen:</strong>
                    <br />• Große Datenmengen können den Browser verlangsamen
                    <br />• Der Speicherbedarf wächst mit der Größe des
                    Spielgebiets
                    <br />• Komplexe Polygone werden für die Darstellung
                    vereinfacht
                    <br />• API-Ratenlimits können das Laden von Daten verzögern
                    <br />• Mobilgeräte haben zusätzlich weniger Speicher
                </>
            ),
        },
        ready: {
            title: "Du bist bereit für Hide and Seek!",
            content: (
                <>
                    Glückwunsch! Du kennst jetzt alle 48+ Fragevarianten und die
                    erweiterten Funktionen dieses Tools.
                    <br />
                    <br />
                    <strong>Checkliste für den Schnellstart:</strong>
                    <br />✓ Lege dein Spielgebiet mit der Ortsauswahl oder
                    eigenen Polygonen fest
                    <br />✓ Füge Fragen der fünf Haupttypen hinzu und stelle sie
                    ein
                    <br />✓ Teste deine Einstellungen bei Bedarf im
                    Planungsmodus
                    <br />✓ Passe die Optionen für die beste Leistung und
                    Bedienung an
                    <br />✓ Teile den Spiel-Link über den Button „Teilen“ mit
                    allen Spielern
                    <br />✓ Nutze den Versteckermodus, um Fragen automatisch zu
                    beantworten
                    <br />✓ Werte die Ergebnisse aus
                    <br />
                    <br />
                    <strong>Die fünf Fragetypen im Überblick:</strong>
                    <br />• <strong>Radar:</strong> Kreise nach Entfernung
                    (innerhalb/außerhalb)
                    <br />• <strong>Thermometer:</strong> Relativer
                    Entfernungsvergleich (wärmer/kälter)
                    <br />• <strong>Tentakel:</strong> Bestimmte Orte einer
                    Kategorie ermitteln
                    <br />• <strong>Abgleich:</strong> Eigenschaften vergleichen
                    (gleiche Zone, nächster Flughafen usw.)
                    <br />• <strong>Messung:</strong> Entfernung im Vergleich zu
                    den Suchern
                    <br />
                    <br />
                    <strong>Brauchst du Hilfe?</strong> Dieses Tutorial
                    erreichst du jederzeit über den Button „Tutorial“. Du kannst
                    gerne{" "}
                    <a
                        href="https://github.com/taibeled/JetLagHideAndSeek/issues"
                        className="text-link underline cursor-pointer"
                        target="_blank"
                        rel="noreferrer"
                    >
                        auf GitHub Fehler melden oder Funktionen vorschlagen
                    </a>
                    . Dein Feedback hilft, das Tool für alle zu verbessern!
                    <br />
                    <br />
                    <strong>Unterstütze das Projekt:</strong> Wenn dieses Tool
                    deine Jet-Lag-Spiele bereichert,{" "}
                    <a
                        href="https://github.com/taibeled/JetLagHideAndSeek"
                        className="text-link underline cursor-pointer"
                        target="_blank"
                        rel="noreferrer"
                    >
                        gib uns einen Stern auf GitHub
                    </a>{" "}
                    und teile es mit anderen Fans. Jeder Stern motiviert uns,
                    weiterzuentwickeln! Zum Zeitpunkt dieses Textes umfasst das
                    Projekt über 12.002 Zeilen Code. Bei großzügig geschätzten
                    50 Zeilen pro Stunde haben wir Entwickler zusammen über 240
                    Stunden in dieses Projekt gesteckt! Ein kostenloser Stern
                    ist eine tolle Möglichkeit, unsere Arbeit zu würdigen.
                    <br />
                    <br />
                    Viel Spaß beim Verstecken und Suchen!
                </>
            ),
        },
    },
    mobileSteps: {
        welcome: {
            title: "Willkommen!",
            content: (
                <>
                    Diese Karte zeigt, wo sich die versteckte Person noch
                    aufhalten kann. Jede Frage schneidet einen Teil der Karte
                    weg, bis nur noch ein kleines Gebiet übrig ist.
                    <br />
                    <br />
                    Das ist ein kostenloses Fan-Tool für das Jet Lag Hide and
                    Seek Home Game und nicht mit dessen Machern verbunden. Du
                    kannst diese Tour jederzeit über das Zahnrad wieder öffnen.
                </>
            ),
        },
        placePicker: {
            title: "1. Spielgebiet wählen",
            content:
                "Suche hier nach deiner Stadt, Region oder deinem Land. Nur dieses Gebiet bleibt auf der Karte.",
        },
        locationManagement: {
            title: "Gebiete kombinieren",
            content:
                "Du kannst mehrere Orte hinzufügen oder wieder entfernen. Für eine genaue Form zeichnest du dein eigenes Gebiet mit dem Zeichenwerkzeug am linken Kartenrand.",
        },
        ask: {
            title: "2. Eine Frage stellen",
            content:
                "Tippe auf „Frage stellen“, um das Fragenmenü zu öffnen. Wähle eine Kategorie und eine Kachel: Die Frage startet an deinem Standort. Ist dein Standort nicht verfügbar, startet sie in der Kartenmitte.",
        },
        questionsTab: {
            title: "3. Antwort eintragen",
            content:
                "Deine Fragen findest du im Tab „Fragen“. Trage dort die Antwort ein, zum Beispiel ob die Person innerhalb des Radars ist. Hast du von woanders gefragt, ziehe die Nadel auf der Karte. Tippe auf das Schloss, wenn eine Frage fertig ist.",
        },
        readMap: {
            title: "4. Die Karte lesen",
            content:
                "Schattierte Flächen sind ausgeschlossen. Die Person ist irgendwo im freien Teil, und der wird mit jeder Antwort kleiner.",
        },
        stationsTab: {
            title: "Versteckzonen",
            content:
                "Der Tab „Stationen“ zeigt die Versteckzonen um Stationen und welche davon noch möglich sind. Stationsfragen wie Bahnlinie oder Namenslänge brauchen eingeschaltete Versteckzonen.",
        },
        roomTab: {
            title: "Gemeinsam spielen",
            content:
                "Im Tab „Raum“ eröffnest du einen Spielraum und lädst die anderen per Link oder QR-Code ein, oder du teilst das Spiel als Link oder Datei.",
        },
        hiderMode: {
            title: "Für die versteckte Person",
            content:
                "Im Versteckermodus (in den Optionen) gibt die versteckte Person ihren eigenen Standort ein. Die App beantwortet dann jede Frage automatisch, so könnt ihr eure Antworten prüfen.",
        },
        options: {
            title: "Optionen",
            content:
                "Das Zahnrad öffnet die Optionen: Sprache, heller oder dunkler Modus, Einheiten, diese Tour sowie Speichern und Laden einer Spieldatei.",
        },
        ready: {
            title: "Bereit zum Spielen",
            content:
                "Wähle das Spielgebiet und stelle die erste Frage. Viel Erfolg bei der Suche!",
        },
    },
};

export default tutorial;
