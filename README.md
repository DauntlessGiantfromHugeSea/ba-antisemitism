# ZEICHEN LESEN

> Hass sagt nicht mehr, wie er heißt.

Interaktiver Decoder für antisemitische Codes und Chiffren.
Website der Kampagne „Gegen den Strich“, Teil einer **Bachelorarbeit Mediendesign**.

**Kein Angebot einer Behörde. Keine Rechtsberatung.**

---

## Worum es geht

Antisemitismus wird heute selten offen ausgesprochen. Er wird codiert — in
Begriffe, die harmlos klingen, Zahlen, die leer wirken, und Bilder, die man
schon einmal gesehen zu haben glaubt. Codes funktionieren wie eine Hundepfeife:
Wer sie hören kann, versteht sofort; alle anderen überlesen sie.

Die Seite baut **nichts nach**. Sie **markiert** — und macht damit sichtbar, was
ein Code leistet und warum er wirkt.

Gestalterische Leitidee: *Mechanismen entlarven, nicht Codes feiern.*

## Plakate und QR-Codes

Die vier A3-Plakate (Druck-PDF vom 01.12.2026) haben je eine eigene Seite.
Auf diese Adressen sollen die QR-Codes zeigen:

| Plakat | Label | Adresse für den QR-Code |
|--------|-------|-------------------------|
| Saftpäckchen 🧃 | Begriffsersetzung | `https://www.zeichenlesen.de/saftpaeckchen/` |
| Ratte 🐀 | Abwertendes Bild | `https://www.zeichenlesen.de/ratte/` |
| Geldsack 💰 | Optisches Zeichen | `https://www.zeichenlesen.de/geldsack/` |
| Schlange 🐍 | Abwertendes Bild | `https://www.zeichenlesen.de/schlange/` |

Die Adressen tragen keine Tracking-Parameter. Jede Seite ist ein Ordner mit
`index.html` und funktioniert auch ohne JavaScript. Aufbau wie das Plakat:
Wortmarke links, `www.zeichenlesen.de` rechts, das große gestrichene Emoji,
darunter Label und Satz wörtlich wie auf dem Plakat. Danach folgen
„Warum?“ mit Quelle, „Und wann nicht?“ mit der harmlosen Bedeutung,
„Was tun?“ mit Meldeknopf zu report-antisemitism.de, der Weg zurück zum
Lexikon, die anderen drei Plakate und die Quellen. Die Texte sind aus den
Einträgen in `assets/codes.js` abgeleitet, es gibt keine neuen Belege.
Label, Satz und Belege der Plakate stehen zusätzlich in `PLAKATE` in
`assets/codes.js`.

## Aufbau der Startseite (seit 02.12.2026)

Am 02.12.2026 ist die Startseite ruhiger geworden, weil sie zu voll und an
zu vielen Stellen Lexikon war. Die Abschnitte stehen jetzt in einer klaren
Reihenfolge, die Navigation im Kopf folgt ihr. Gelöscht wurde kein Inhalt,
nur das Laufband ist ganz weg.

| # | Abschnitt | Anker | Was passiert |
|---|-----------|-------|--------------|
| Start | **Kopf** | `#top` | Schlagzeile „HASS SAGT NICHT MEHR, WIE ER HEISST.“, ein Satz, ein Knopf „Lexikon öffnen“ (seit 03.12.2026). Zum Test führt seit dem 09.12.2026 der Eintrag „Test“ in der Navigation. |
| Start | **Die vier Plakate** | `#plakate` | Überschrift und vier Kacheln mit gestrichenem Emoji, Label und Plakatsatz, jede führt auf ihre Plakatseite. |
| 01 | **So geht’s** | `#so` | Drei Schritte, wie ein Code funktioniert, je eine Zeile mit Quelle. |
| 02 | **Scan** | `#scan` | Vier ausgedachte Posts im TikTok-Stil im Karussell mit 14 Codes. Aus jeder Sprechblase führt „Im Lexikon: …“ zur passenden Karte. |
| 03 | **Lexikon** | `#lexikon` | Ein Bereich aus Lexikon und Erzählungen (siehe unten). |
| 04 | **Und jetzt?** | `#tun`, `#melden` | Fünf Handlungsschritte als Ablaufgrafik, je eine Zeile mit Quelle, direkt darunter Melden mit BfV-Hinweistelefon und RIAS-Meldestelle. |
| + | **Mehr wissen** | `#mehr` | Der Test „Code oder nicht?“ (`#test`), „Wie das funktioniert.“ mit den sechs Werkzeugen, je Zeichen, Name und eine Zeile (`#mechanik`), zwei Zahlen zur Verbreitung (`#zahlen`) und drei offene Fragen (`#fragen`). Den Kapitelkopf gibt es seit dem 09.12.2026 nicht mehr, die Überschriften der Teile sind deshalb h2 in der bisherigen Größe. |

**Lexikon und Erzählungen zusammengelegt.** Vorher gab es das Lexikon mit
Suche und Filterleiste (Abschnitt 02) und weiter unten die sieben Kacheln der
Erzählungen mit eigener Codeliste. Jetzt sind die Kacheln der Einstieg ins
Lexikon. Seit dem 03.12.2026 sitzt die Suche direkt über den Kacheln und ist
so breit wie ihr Raster, ihre Treffer erscheinen an derselben Stelle wie die
Codes einer Kachel. Wer tippt, hebt die Kachelauswahl auf, und ein Klick auf
eine Kachel leert die Suche. Ein Klick auf eine Kachel zeigt darunter Satz und Quelle der
Erzählung und ihre Codes als Lexikonkarten, ein zweiter Klick oder
„Schließen“ macht sie wieder zu. Die Suche findet über alle 74 Einträge, auch
über die Art („Emoji“) und den Namen der Erzählung. Ohne Auswahl steht keine
Karte da. Der Knopf „Alle 74 Einträge zeigen“ öffnet die ganze Liste, die
Plakat-Codes vorn, danach nach dem Alphabet. Die Filterleiste nach Art ist
weg, das Werkzeug mit Zeichen steht weiter auf jeder Karte. Der Hinweis
„Das hier ist keine vollständige Liste“ steht klein unter dem Lexikon. Der Sprung aus dem Scan öffnet die Erzählung der
Karte, rückt die Karte unter die Kopfzeile und gibt ihr den Fokus. Die
Plakatseiten verlinken weiter auf `../#lexikon`.

**Mehr Weißraum.** Größere Abstände zwischen den Abschnitten (`--sec-y`
5,5 bis 10 rem statt 4 bis 7,5 rem) und unter den Köpfen, kürzere Zeilen im
Fließtext (`--measure` 54ch statt 60ch), der Hinweis zum Brückennarrativ
steht im Zahlenband statt zwischen Kacheln und Kopf.

**Entfernt am 02.12.2026:** das Laufband (`#ticker` mit Knopf, Skript und
Stilen), die Filterleiste im Lexikon, die zweite Codeliste unter den Kacheln
(`#drill`, Stile `.lex` und `.card`), der Linkblock „Mehr“ mitten auf der
Seite (`.mehr-links`) und die hochzählende Zahl im Kopf. Alles steht in der
Git-Historie. Die Übersicht („72 Einträge. Sechs Formen. Sechs Werkzeuge.“)
ist schon seit dem Vormittag des 02.12.2026 weg.

Die Kurzbedeutungen im Lexikon sind die vorhandenen Sätze aus `KURZ`,
`KURZ_LEXIKON` oder der erste Satz der Erklärung, bei den vier Plakat-Codes
der Plakatsatz. Sie sind nicht neu geschrieben.

**Jede Aussage trägt eine Quellenangabe.**

### Gekürzt am 2026-12-03

Die Startseite soll für Jugendliche ab 14 übersichtlich sein. Alles, was
bleibt, ist direkt sichtbar, aufgeklappt wird nur „Erklärung und Quelle“ auf
den Lexikonkarten. Gekürzt wurde nur durch Weglassen oder knapperes Sagen
vorhandener, belegter Sätze. Neue Aussagen gibt es nicht. Die vollständigen
Texte von Werkzeugen, Schritten, Zahlen und Fragen stehen weiter in
`assets/codes.js`, die Startseite zeigt jeweils das Feld `kurz`. Die sichtbare
Startseite hatte bei 1280 px vorher 2154 Wörter und hat jetzt 1234
(`document.body.innerText`, mit Quellenliste im Fuß).

Gestrichen oder gekürzt:

- Kopf: die zwei Beispiele „Marionetten“ und Geldsack-Emoji mit Erklärung, „Wer Bescheid weiß, versteht es sofort.“ (steht bei So geht’s), „Lies das Zeichen.“ und der Knopf „Test starten“ (steht in der Kopfleiste). Aus „solche Codes“ wird „Codes“.
- Die vier Plakate: der Einleitungstext („Diese vier Zeichen stehen auf den Plakaten der Kampagne. Tipp eins an. Dann siehst du …“).
- So geht’s: „So funktioniert ein Code im Netz.“ und der Erklärtext unter jedem der drei Schritte. Überschrift und Quelle je Schritt bleiben.
- Scan: „Die vier Posts sind ausgedacht.“ (steht in der Quellzeile, im Hinweis vor dem Start und im Fuß), „Sie sind aber so gebaut wie Bildunterschriften und Kommentare …“ und „Auf den ersten Blick klingt jeder nach ganz normalem Gelaber.“
- Lexikon: „Die meisten Wörter sind für sich allein nicht antisemitisch. Es kommt auf den Zusammenhang an.“ (steht bei So geht’s und Und jetzt?) und der zweite Hinweis zum Zeichen auf den Feldern (die siebte Kachel sagt „Werkzeug, keine Erzählung“ selbst).
- Und jetzt?: je Schritt nur noch ein Satz aus dem vorhandenen Text (`ACTIONS.kurz`), gestrichen sind „Auch nicht, um dich aufzuregen. Jeder Repost bringt Reichweite …“, „Ohne Kontext kann später niemand etwas damit anfangen.“, „Ein einzelnes Wort beweist nichts.“, „Lass dich nicht in eine Diskussion ziehen. Reine Fakten helfen …“, „Du musst das nicht allein regeln.“ und „Wenn du selbst betroffen bist, kannst du dir Beratung holen.“
- Melden: „Schau nicht weg.“
- Mehr wissen: „Hier testest du dich selbst, liest, wie Codes funktionieren, und findest Antworten …“.
- Test: „Mit „Kommt auf den Kontext an“ drückst du dich nicht. Oft ist genau das richtig.“ wird zu „Oft ist „Kommt auf den Kontext an“ genau richtig.“
- Wie das funktioniert: „Wenn du sie kennst, erkennst du auch Codes, die in keiner Liste stehen.“ (ähnlich bei So geht’s), je Werkzeug der lange Text bis auf eine Zeile (`TOOLS.kurz`), die Beispiel-Codes je Werkzeug, die Nummer „Werkzeug 1“ bis „6“, die Quelle je Karte (steht einmal im Kopf) und die vier Wirkebenen (Emotional, Kognitiv, Moralisch, Handlung, BfV S. 73).
- Zahlen: der dritte Eintrag „Links wie rechts“ und der Hinweis „Nicht nur rechts.“ zum Brückennarrativ (dieselbe Aussage steht in der Frage „Problem von rechts?“), bei 22,7 % der Satz „Der Vergleich dreht Täter und Opfer um und soll von deutscher Schuld ablenken.“
- Fragen: offen statt aufklappbar, nur drei Fragen mit gekürzter Antwort (`FAQ.kurz`). Gestrichen sind die Fragen „Wird da nicht viel hineininterpretiert?“ (steht bei So geht’s und Kontext prüfen), „Warum reicht es nicht, einfach Fakten zu nennen?“ und „Woran erkenne ich einen Code, der in keiner Liste steht?“ (steht bei Wie das funktioniert), dazu in den Antworten „Das passiert ständig, auch in Israel selbst.“, der Satz zu „man darf ja nichts sagen“, Julia Bernsteins Begriff „Abwehrstrategie“ mit Erklärung und „Antisemitismus, der die Erinnerung an den Holocaust abwehrt, gibt es links wie rechts.“
- Fuß, „Zum Inhalt“: „Text und Grafiken erklären, wie Codes arbeiten.“, der Satz zu Lexikon und Plakaten mit Bedeutung, „Codes lassen sich nie mechanisch entschlüsseln. Es kommt immer auf den Kontext an.“ Der Hinweis zum Studienprojekt und die Quellenliste bleiben vollständig.

Gestaltung dazu (nur `body.start`, die Plakatseiten bleiben, wie sie sind):
`--sec-y` 7 bis 13 rem, `--head-gap` 2,75 bis 5 rem, Fließtext und Unterzeilen
etwas größer, keine Linien mehr über den Zahlen, zwischen den Fragen und über
dem Fußraster, die Werkzeuge ohne Kasten.

### Scan: Beispielposts im TikTok-Stil (seit 02.12.2026)

Dustyn wollte Beiträge, „die näher an der Realität dran sind, also eher so
Richtung TikTok“. Die vier Posts sind deshalb jetzt eine Bildunterschrift
und drei Kommentare, klein geschrieben, mit Emojis, Hashtags, Uhrzeit und
Herzen, und über jedem Post steht eine Kontextzeile, wo er zu finden wäre.
Sie bleiben ausgedacht, und das steht auch an jedem Post. Text, Handle,
Uhrzeit und Herzen sind erfunden, es gibt kein echtes Vorbild und keinen
Satz, der wörtlich aus einem Report stammt. Ein Logo, einen Markennamen
oder eine nachgebaute App gibt es nicht, die Karte bleibt die Karte aus
dem Plakatdesign.

Form und Sprache sind aus den Mustern abgeleitet, die die Bildungsstätte
Anne Frank beschreibt. Jeder Code steht im Lexikon, und der Scan holt
Werkzeug und Bedeutung direkt aus dem Lexikoneintrag (Feld `lex` in
`POSTS`). Aus der Sprechblase führt ein Link zur passenden Lexikonkarte.
Die vier Muster sind dieselben wie vorher, nur das rote Dreieck und
„Apartheidstaat“ sind nicht mehr dabei, weil die BSAF-Reports sie nicht
beschreiben und „Apartheidstaat“ allein noch kein Code ist.

| Nr. | Form und Muster | Abgeleitet aus (Quelle, Seite) | Codes |
|---|---|---|---|
| 1 | Bildunterschrift zu einem Fitness-Video, Verschwörungserzählung | Ideologie als „Beifang“ von Fitness und Ernährung, eine jüdisch markierte Elite mache die Leute mit Essen krank (BSAF 2026a, S. 14, 36); „offene Fragen“ nach dem „Just Asking Questions“-Prinzip (BSAF 2025, S. 12); Geldsack-Emojis und Rothschild in Kommentaren (Schnabel & Berendsen 2024, S. 26, 27); „Marionetten“ (BfV 2026, S. 35, 37; AAS 2021, S. 8 f.); Hashtags als Träger (BSAF 2026a, S. 28, 33) | 💰💰, marionetten, #greatreset, #rothschild |
| 2 | Kommentar unter dem Video einer KZ-Gedenkstätte, Schuldabwehr | „271K“ besonders häufig unter Gedenkstätten-Accounts, Streit bringt Reichweite (BSAF 2025, S. 10 f.); „Schuldkult“ im Netz (BSAF 2025, S. 6, 17); Leugnung mit Tränenlach-Emojis (BSAF 2025, S. 35); „war ja nur witzig gemeint“ (BSAF 2023, S. 29 f.) | schuldkult, schlussstrich, 271k |
| 3 | Kommentar unter einem Nachrichtenvideo zum Nahostkonflikt, israelbezogen | Formel „nichts gegen Juden, nur gegen Zionist*innen“ (BSAF 2026a, S. 50 f.); „Zios“ und „Israhell“ als Slang (BSAF 2026a, S. 25, 62); Kommentare spitzen das Video zu (BSAF 2026a, S. 20); unterstellte Kontrolle der Medien (Schnabel & Berendsen 2024, S. 15, 29); #KindermoerderIsrael (ebd., S. 14 f.) | zios, „die bestimmen doch eh, was in den news läuft“, #israhell, #kindermörderisrael |
| 4 | Kommentar unter einem Video über jüdisches Leben, Zahlen- und Zeichencodes | Codes und Emojis unter dem Video eines jüdischen Influencers (Schnabel & Berendsen 2024, S. 26); Kommentare als „Witz“ mit Emojis gegen Wortfilter (BSAF 2023, S. 29 f.); „juice“ als Algospeak (BSAF 2026a, S. 53); 🙋 als Hitlergruß (BSAF 2024a, S. 33); abstreitbare Anspielung (BSAF 2024a, S. 40) | 🧃, 109, 🙋 |

BSAF 2023 meint *Safer TikTok* (2023), die übrigen BSAF-Angaben stehen in
der Kürzeltabelle unten (BSAF-R = 2024a, BSAF-G = 2026a, BSAF = Schnabel &
Berendsen 2024). Der Holocaust-Meme-Bericht heißt überall BSAF 2025. Die Gegenreden unter den Posts stützen
sich auf dieselben Reports, auf BSAF 2023, S. 38 f. (Gegenrede, Melden,
Blockieren, Screenshots; seit dem 03.12.2026 endet jede Gegenrede mit dem
Hinweis, dass man nicht antworten muss) und für zwei Sätze auf nichts-gegen-juden.de. Alle Seiten sind
am 02.12.2026 am PDF-Text nachgelesen. Die Liste alt → neu steht im Vault:
„Website – Neue Beispielposts im TikTok-Stil (2026-12-02)“.

## Ausgeräumt am 2026-12-09

Dustyn hat am 09.12.2026 einen Figma-Prototyp nach dem Vorbild „Chit Chart“
gesehen und wollte am Ende doch lieber die bisherige Seite behalten, nur eben
noch ein bisschen leerer. Farben und Schriften sind dabei ausdrücklich gleich
geblieben, weggenommen wurden also nur Wiederholungen, Linien und Schmuck.
Inhalte mit Beleg sind nicht gestrichen, die lange Quellenliste im Fuß ist
lediglich eingeklappt. Bei 1280 px zeigt die Startseite jetzt 951 statt 1254
Wörter (`document.body.innerText`) und ist 10238 statt 12435 px hoch.

| Element | Vorher | Nachher | Warum |
|---------|--------|---------|-------|
| Kicker über den Abschnitten | Mono-Label mit Nummer über jeder Überschrift („01 So geht’s“, „02 Scan“, „Melden“, „Test“, „Werkzeuge“, „Fragen“, „Die vier Plakate“) | weg | Die große Überschrift darunter sagt im Grunde schon dasselbe, das Label hat sie also nur wiederholt. |
| Kicker im Eingangshinweis | „Hinweis vor dem Start“ über „Studienprojekt“ | weg | Der Dialog selbst ist ja schon der Hinweis, und der Text zum Studienprojekt bleibt vollständig stehen. |
| Zeile über der Schlagzeile | „Decoder für antisemitische Codes“ und „Kampagne „Gegen den Strich“ · BA Mediendesign“ mit Linie | weg | Kampagne und Studienprojekt stehen ohnehin im Hinweis und im Fuß, oben lenkt die Zeile eher von der Schlagzeile ab. |
| Navigation | sechs Einträge mit Nummern (Plakate, So geht’s, Scan, Lexikon, Und jetzt?, Mehr wissen) und roter Knopf „Test starten“ | fünf Einträge ohne Nummern (Plakate, Scan, Lexikon, Und jetzt?, Test), kein roter Knopf | Der Knopf und der neue Eintrag führen zum selben Ziel, und auf dem Handy war der Knopf sowieso ausgeblendet. |
| Plakatkacheln | Label, Satz und „Mehr dazu →“, Linie über jeder Kachel | Label und Satz, beim Überfahren wird der Satz unterstrichen | Die ganze Kachel ist der Link, deshalb hat „Mehr dazu“ viermal dasselbe gesagt. |
| Unterzeilen | „Wenn du das einmal verstanden hast …“, „Drück auf „Codes markieren“ …“, „Such nach einem Code oder wähl eine Erzählung.“, „Fünf Dinge, die du tun kannst.“, „Sätze, die du oft hörst …“ | weg | Diese Sätze haben nur angekündigt, was direkt darunter ohnehin zu sehen ist, etwa der Knopf oder das Suchfeld. |
| Kapitelkopf „Mehr wissen“ | eigener Bildschirm mit Label, Überschrift „Mehr wissen.“ und Unterzeile | weg, Test, Werkzeuge und Fragen sind jetzt h2 in der alten Größe | Der Kopf stand allein auf einer ganzen Fläche und hat bloß angekündigt, was danach kommt. |
| Trennlinien | schwarze Linie über jedem Abschnittskopf, über Melden, dem Zahlenband, dem Kopf der Erzählung und im Fuß | ohne Linie, der Abstand und der Flächenwechsel trennen | Die Abschnitte wechseln schon die Fläche, eine Linie obendrauf war also doppelt. |
| Zeichen auf Kacheln und bei den Werkzeugen | Zeichen auf grauer Scheibe, gewählte Kachel mit schwarzer Scheibe | Zeichen frei ohne Scheibe | Die Scheibe war eigentlich nur Schmuck, und die gewählte Kachel bleibt an Fläche und Kontur gut erkennbar. |
| Kopf der gewählten Erzählung | Zeichen auf Scheibe, Satz, Quelle, Schließen | Satz, Quelle, Schließen | Dasselbe Zeichen steht direkt darüber auf der gewählten Kachel. |
| Quellen im Fuß | lange Liste offen in der dritten Spalte | „Quellen anzeigen“ zum Aufklappen (`details`), Liste unverändert | Die Quellen bleiben vollständig unten auf der Seite, nur steht der Fuß nicht mehr als langer Block da. |
| Plakatseiten, Weiter | Label „Weiter“, Knöpfe „Zurück zum Lexikon“ und „Zur Startseite“ | nur „Zurück zum Lexikon“ | Zur Startseite führt ohnehin die Wortmarke oben links. |
| Plakatseiten, Abschnitte | schwarze Linie über Warum?, Und wann nicht?, Was tun? und Weiter | ohne Linie, etwas mehr Abstand | Die großen Überschriften gliedern die Seite schon allein. |
| Lexikon-Zeichen | Entwürfe vom 21.11.2026, viewBox 64, Strich 3 | in Illustrator 2027 neu gebaut, viewBox 24, Strich 1,5 (siehe Zeichen) | Dustyn wollte die Zeichen in Illustrator haben, und dabei sind sie auch einheitlicher geworden. |

Geblieben sind der Hinweis auf das Studienprojekt mit den Quellen, der
Meldelink, die Markierung „ausgedacht“ an den Posts, der rote Strich über den
Codes mit Bedeutung, der Weg zum Test und das ganze Lexikon mit Suche und
Kacheln. Der Cache-Bust steht seit diesem Stand auf `20261209a`, auch an den
Zeichen in `styles.css`.

## Gestaltung

### Stand 01.12.2026: wie die Plakate

Seit dem 01.12.2026 (Branch `claude/plakatdesign-2026-12-01`) übernimmt die
Website das Design der fertigen Plakate. Referenz ist die Druck-PDF
„Plakate Saftpäckchen, Ratte, Geldsack, Schlange, A3 (2026-12-01)“ im Vault.

- **Farben:** Grund Seidenweiß `#E2E1DF`, Schrift Tiefschwarz `#00020F`
  (aus der PDF abgenommen, sehr dunkel und leicht kühl), Schrift 2
  `#4A4B52`, Fläche `#D5D4D1`, Fläche 2 `#CAC9C6`, Karte `#EEEDEB`, Rot
  `#D73737`, beim Überfahren roter Knöpfe `#B3282B`. Im CD steht für
  Seidenweiß `#E3DFDF`, im Export der Plakate liegt es bei etwa `#E2E1DF`.
  Die Seite nimmt den Exportwert, damit Plakat und Bildschirm gleich wirken.
- **Kontrast (WCAG AA):** Schrift auf Seidenweiß 15,8 : 1, Schrift 2 auf
  Seidenweiß 6,6 : 1 und auf Fläche 5,9 : 1, Weiß auf Rot 4,7 : 1. Rot auf
  Seidenweiß hat nur 3,6 : 1 und steht deshalb nie als Schrift. Alle Werte
  stehen im Kommentar bei den Farbvariablen in `assets/styles.css`.
- **Rot-Regel:** Rot steht nur als Strich über einem Code und in der
  Wortmarke. Als Fläche steht Rot nur dort, wo gehandelt wird: Knöpfe wie
  „Test starten“ und „Vorfall melden“, die Pfeile bei Melden und der
  Fokusrahmen. Damit sind „Mehr Farbe“ vom 21.11.2026 (rote Tönungen,
  rote Zahlen, roter Anstrich an den Kopflinien, rotes „Haltung zeigen.“)
  und der rote Lesebalken abgelöst.
- **Schrift:** Schlagzeilen in Acumin Pro Condensed UltraBlack, Versalien,
  eng gesetzt, wie „HASS SAGT NICHT MEHR, WIE ER HEISST.“ auf den Plakaten.
  Text und kleine Überschriften in Acumin Pro, die Sätze unter den Emojis
  in Acumin Pro Bold. Labels, Nummern und Quellen in Source Code Pro,
  Versalien, gesperrt. Acumin kommt nur über Adobe Fonts (siehe unten),
  bis dahin springt Archivo ein. Für Schlagzeilen mit Gewicht 900 und
  Breite 62 %, für Text mit Breite 94 %. Diese Werte kommen der Laufweite
  von Acumin am nächsten, gemessen an „HASS SAGT NICHT“ und am Satz zum
  Saftpäckchen. Die Testsätze bleiben in normaler Schreibung.
- **Wortmarke:** „ZEICHEN LESEN“ in Acumin Pro Black, Versalien, mit einem
  dünnen roten Strich, leicht steigend, gerade Enden.
- **Der Strich:** Auf Kampagnenmedien steht jeder Code rot gestrichen und
  immer mit seiner Bedeutung im selben Blick. Über großen Emojis gilt die
  Plakatregel: gerade Enden, 32° steigend, deutlich über das Zeichen
  hinaus (Klasse `.code-x`). Über Wörtern im Fließtext bleibt der flache
  Strich, jetzt ebenfalls mit geraden Enden. Im Lexikon steht nichts
  gestrichen, jede Karte zeigt ihre Bedeutung.
- **Emojis** stehen als normaler Text in der Systemschrift. Es gibt keine
  Bilddateien der Emojis, weil die hochskalierten Bilder der Plakate mit KI
  bearbeitet sind und KI-Bilder im Produkt ausgeschlossen sind.
- **Bewegung:** Kommt ein Code in den Blick, wird der rote Strich darüber
  gezogen. Code und Strich erscheinen dabei gemeinsam, damit der Code nie
  ungestrichen dasteht, danach blenden Label und Satz ein. Die drei
  Schritte bei „So geht’s“ laufen als kleine Folge nacheinander ab.
  Abschnitte blenden ruhig ein. Das macht `assets/motion.js` mit GSAP und
  ScrollTrigger. Fehlt GSAP, läuft dieselbe Bewegung mit CSS. Bei
  `prefers-reduced-motion` und ohne JavaScript steht alles sofort fertig
  da.
- **Codes im Kopf:** Der Einstiegssatz nennt zwei auf TikTok belegte Codes
  mit zweiter Quelle, die Marionette und das Geldsack-Emoji. Beide stehen
  gestrichen und mit ihrer Bedeutung aus `codes.js` direkt im Satz. Danach
  steht der Claim „Lies das Zeichen.“
- **Infografiken statt Bilder:** die vier Wirkebenen, der Ablauf bei
  „Was tun“, die drei Schritte. Die Codes-Übersicht ist seit dem
  02.12.2026 weg.
- **Kein antisemitisches Bildmaterial**, keine echten Beiträge oder
  Accounts, keine Personen, keine jüdischen Symbole als Gestaltung.

### Frühere Stände

Seit dem Umbau vom 07.11.2026 (Branch `claude/neutral-infografik`) ist die
Seite neutral und infografisch. Collagen, KI-Bilder, Risskanten und
Papiertexturen sind entfernt. Die Bilddateien liegen weiter in `assets/img/`
als Nachweis, siehe `assets/img/BILDER.md`. Am 09.11.2026 kamen die
Rot-Regel und die Zeichen als Dateien, am 21.11.2026 der weiche Stil mit
Papier `#F3EFE7`, Signalrot `#E1251B`, Archivo in normaler Schreibung und
JetBrains Mono, im zweiten Durchgang „Mehr Farbe“. Diese Stände sind seit
dem 01.12.2026 abgelöst. Die Schriftdateien von JetBrains Mono liegen
noch im Repo, die Seite bindet sie nicht mehr ein.

### Abgrenzung zum Rechtsextremismus

Die Sammlung enthält **nur antisemitische** Codes. Rein rechtsextreme
Erkennungszeichen ohne Antisemitismusbezug (Zahlencodes wie 88 oder 18,
„14 Words“, das Hakenkreuz, die Blitz-Emojis) sind nicht aufgenommen.
Antisemitismus ist zudem kein Randphänomen des rechten Spektrums, sondern
ein Brückennarrativ über Milieus hinweg; darauf weist die Seite
ausdrücklich hin (BfV S. 15–17).

## Technik

Statische Seite, kein Build. Archivo, Source Code Pro und GSAP liegen
lokal im Repo. Externe Dienste fragt die Seite nicht an. Die einzige
geplante Ausnahme ist das Adobe-Fonts-Kit für Acumin.

```
index.html          Startseite
saftpaeckchen/      Plakatseite (Ziel des QR-Codes), ebenso
ratte/              ratte/, geldsack/ und schlange/,
geldsack/           je mit index.html
schlange/
assets/
  styles.css    Design-Tokens und Layout, Gestaltungskommentar oben
  codes.js      Datenbasis: 74 Einträge mit Form (f) und Werkzeug (w),
                Formen, Werkzeuge, Kurzbedeutungen (KURZ), die vier
                Plakate (PLAKATE), 7 Kacheln, Posts, Quiz, FAQ,
                Wirkebenen, Zahlen, Schritte
  app.js        Lexikon mit Kacheln und Suche, Scan, Test, Werkzeuge,
                Zahlen, Fragen, Kopfleiste, Menü
  motion.js     Bewegung: Strich ziehen, drei Schritte, Einblenden
  vendor/       gsap-3.12.5/ mit gsap.min.js und ScrollTrigger.min.js
  icons/        Zeichen: 7 Erzählungen, 7 Werkzeuge, 4 Wirkebenen
  fonts/        Archivo und Source Code Pro (variabel, WOFF2, SIL OFL 1.1),
                JetBrains Mono (nicht mehr eingebunden)
  img/          frühere Collagen, nicht mehr eingebunden (BILDER.md)
```

### Adobe Fonts eintragen (Acumin)

Acumin ist eine Adobe-Schrift. Sie darf nicht aus InDesign oder aus den
Plakatdateien ins Web kopiert werden. Sie kommt nur über ein
Adobe-Fonts-Webprojekt, das Dustyn selbst anlegt.

1. Auf fonts.adobe.com ein Webprojekt anlegen, zum Beispiel „Zeichen lesen“,
   und als Domain `zeichenlesen.de` eintragen (für Tests auch `localhost`).
2. Ins Projekt aufnehmen: **Acumin Pro Condensed** im Schnitt UltraBlack
   (Schlagzeilen) und **Acumin Pro** in Regular, Bold und Black (Text,
   Satz unter dem Emoji, Wortmarke).
3. Den Link aus dem Projekt (`<link rel="stylesheet" href="https://use.typekit.net/…css">`)
   an der markierten Stelle „ADOBE FONTS (Acumin)“ im `<head>` eintragen,
   in `index.html` und in den vier `index.html` der Plakatordner.
4. Im Projekt nachsehen, welche CSS-Namen und Gewichte Adobe vergibt. Die
   Seite erwartet `acumin-pro-condensed` mit Gewicht 900 und `acumin-pro`
   mit 400, 700 und 800. Weichen die Namen oder Gewichte ab, nur die
   Variablen `--display`, `--display-wt` und `--body` oben in
   `assets/styles.css` anpassen (Stelle „ADOBE FONTS: Familiennamen aus
   dem Kit“).

Bis das Kit eingetragen ist, zeigt die Seite Archivo mit angepasster Breite.

### Schriften und Lizenzen

- **Archivo:** SIL OFL 1.1, `assets/fonts/OFL-Archivo.txt`.
- **Source Code Pro:** SIL OFL 1.1, `assets/fonts/OFL-SourceCodePro.txt`.
  Die Datei `source-code-var.woff2` ist die unveränderte
  `SourceCodeVariable-Roman.otf` (Version 1.005) aus dem Schriftordner von
  InDesign, nur nach WOFF2 umverpackt, ohne Teilmenge und ohne Änderung
  der Namen. Deshalb darf der reservierte Name „Source“ bleiben.
- **GSAP 3.12.5 und ScrollTrigger 3.12.5:** GreenSock, unter der GSAP
  Standard License (https://gsap.com/standard-license). Von Dustyn am
  01.12.2026 freigegeben, unverändert von cdnjs geladen und lokal in
  `assets/vendor/gsap-3.12.5/` abgelegt, ohne CDN-Einbindung.
  SHA-256 von `gsap.min.js`:
  `28033e449a31ebcc396e5be8b13b63152bf03094288fb5867034321927bce087`,
  von `ScrollTrigger.min.js`:
  `ad33c2df9ada8a663c2147357828f980d0b7ca731ef33eb3c6e4f327c3b2cda5`.
  Der Lizenzhinweis steht im Kopf beider Dateien.

### Zeichen (Icons)

Alle Zeichen der Seite kommen aus einem System (Stand 21.11.2026). Seit dem
09.12.2026 sind die 14 Zeichen, die im Lexikon und bei den Werkzeugen stehen,
in Illustrator 2027 neu gebaut. Die Datei liegt im Vault unter
`5 Gestaltung/Icons Lexikon (2026-12-09)/Icons Lexikon.ai` mit einer
Zeichenfläche je Zeichen, die SVGs hier sind daraus exportiert.

- Dateien in `assets/icons/`: `<id>.svg` für die Kacheln (`geld`, `welt`,
  `bio`, `tier`, `schuld`, `israel`, `zeichen`), `werkzeug-<id>.svg` für
  die Werkzeuge (`anspielung`, `person`, `ersetzung`, `bild`, `zahl`,
  `zeichen`, `offen`) und `ebene-<name>.svg` für die vier Wirkebenen.
- Format seit dem 09.12.2026: `viewBox="0 0 24 24"` ohne feste Größe,
  2 px Innenabstand bis zur Strichmitte, Strich 1,5 px in Schwarz, runde
  Enden und Ecken, Punkte als gefüllte Kreise mit 2 px Durchmesser,
  Pfeilspitzen offen mit 90 Grad. Die `ebene-<name>.svg` zeigt die Seite
  nicht, sie haben noch das alte Format (`viewBox="0 0 64 64"`, Strich 3). Die Datei dient als Maske
  (Klasse `.ico` und `i-<name>` in `styles.css`), die Farbe kommt aus der
  Umgebung.
- Die Motive folgen dem Briefing und der Icon-Liste im Vault. Es sind
  Entwürfe von Claude, Dustyn kann jede Datei durch eine eigene mit
  demselben Namen ersetzen.
- Die alten Zeichen `alt-<id>.svg` zeigen selbst Codes (Münze, Marionette,
  Auge, Krake, Schlussstrich, Klammern). Sie sind nicht mehr eingebunden
  und liegen nur als Nachweis im Repo.

Lokal ansehen:

```bash
python3 -m http.server 8000
```

Dann `http://localhost:8000` öffnen. Alternativ per GitHub Pages
(Settings → Pages → Branch `main`, Ordner `/`).

**Barrierefreiheit & Robustheit:** Tastaturbedienbar mit sichtbarem Fokus
und Sprunglink, `prefers-reduced-motion` wird respektiert, Inhalte bleiben
ohne JavaScript sichtbar (die Navigation bleibt dann eine Zeile statt
Vollbild-Menü), kein horizontaler Scroll von 320 bis 2560 px.

## Datenbasis

73 der 74 Einträge stammen aus Fachpublikationen; die Zuordnung steht an jedem
Eintrag. Der Eintrag ~~„Admin“~~ (seit 03.12.2026) stützt sich auf eine
Beobachtung aus der Praxis, siehe unten. Die sechs Einträge vom 07.11.2026 aus dem TikTok-Bericht der
Bildungsstätte Anne Frank haben jeweils eine zweite, unabhängige Quelle.
Seit dem 16.11.2026 stehen im Lexikon nur noch Codes, die eine Quelle auf
Social Media belegt. Die 50 herausgenommenen Einträge liegen mit Grund in
assets/codes-archiv-2026-11-16.js, die Seite lädt diese Datei nicht.
Form und Werkzeug je Eintrag folgen der Zuordnung vom 07.11.2026
(Entwurf, Frage 5 zu Kofferwörtern und Akronymen noch offen). Auf der
Seite erscheint seit dem 02.12.2026 nur noch das Werkzeug, weil die
Codes-Übersicht mit den Formen entfernt ist. Sie zählte 72 Einträge, weil
die Parole „From the river to the sea“ in der Stufe „Kommt auf den
Kontext an“ steht und nicht als Code gilt.

| Kürzel | Quelle |
|--------|--------|
| BfV | Bundesamt für Verfassungsschutz: *Versteckte Botschaften – Antisemitische Codes und Chiffren.* Köln, Mai 2026 |
| AAS | Amadeu Antonio Stiftung: *deconstruct antisemitism! Antisemitische Codes und Metaphern erkennen.* Berlin 2021 |
| REG | Regishut: *Antisemitismus erkennen. Symbole, Codes und Parolen.* Berlin 2023, ISBN 978-3-00-077634-2 |
| BPB | Bundeszentrale für politische Bildung: Dossier Antisemitismus, Glossar |
| BSAF | Schnabel, D. & Berendsen, E.: *Die TikTok-Intifada.* Bildungsstätte Anne Frank 2024 |
| DA | Becker, M. J. u. a. (Hrsg.): *Decoding antisemitism.* Palgrave Macmillan 2024 |
| BfV-L | Bundesamt für Verfassungsschutz: *Lagebild Antisemitismus 2022/23.* 2024 |
| RIAS | Bundesverband RIAS: report-antisemitism.de; *Antisemitische Vorfälle in Deutschland 2025.* 2026 |
| LOR | Lorenz, A.: *Von Hashtags und Geschichte.* Publizistik 70 (1), 2025 |
| EH | Ebbrecht-Hartmann, T.: *Memefizierter Antisemitismus.* CARS Working Papers 21, 2024 |
| SG | Salhi, M. & Goldhorn, Y.: Memefication of antisemitism. In Becker, Scheiber & Jensen (Hrsg.): *Imagery of hate online.* Open Book Publishers 2025, S. 107–152 |
| BSAF-R | Bildungsstätte Anne Frank: *Das TikTok-Universum der (extremen) Rechten.* 2024 |
| BSAF-G | Bildungsstätte Anne Frank: *Zwischen Gym und Weltverschwörung.* 2026 |
| BSAF 2025 | Bildungsstätte Anne Frank: *Der Holocaust als Meme.* 2025 |
| CB | Chapelan, A. & Bolton, M.: Affirmation of Nazis, Hitler and the Holocaust. In *Decoding antisemitism.* 2024, S. 353–367 |
| ADL | Anti-Defamation League: *Coded Hate.* 2025 |
| Beobachtung aus der Praxis | Schriftliches Experteninterview vom November 2026 für die Bachelorarbeit, ohne Namen |

### ~~„Admin“~~ im Lexikon (03.12.2026)

Der Code ~~„Admin“~~ kann mit einem Wunsch oder einer Aufforderung unter
Beiträgen von meist orthodoxen Juden stehen und deutet dann die Lüge an, Juden hätten
Einfluss auf Geld, Politik und das Leben anderer. Meistens ist das Wort
harmlos und meint die Person, die einen Account oder eine Gruppe verwaltet.
Eine schriftliche Quelle gibt es dafür bisher nicht. Grundlage ist ein
schriftliches Experteninterview vom November 2026 für die Bachelorarbeit
(Kapitel 4.1), das die befragte Person am 03.12.2026 freigegeben hat. Die
Freigabe gilt den Passagen der Arbeit, deshalb steht auf der Website als
Quelle „Beobachtung aus der Praxis“ und kein Name. Die Bedeutung ist nur aus
der Erklärung der befragten Person formuliert und wurde fachlich
gegengeprüft. Der Eintrag gehört zur Erzählung Weltverschwörung mit der Form
Verschwörung, wie „Goy“ und die Strippenzieher, und zum Werkzeug „Vage
Anspielung“, weil das Wort mit einer Bitte wörtlich keinen Sinn ergibt. Die
Kurzbedeutung steht in `KURZ_LEXIKON`. Im Lexikon steht der Code wie alle
Einträge ungestrichen, überall sonst nur gestrichen und mit Bedeutung.

### Zusammengeführt am 2026-12-03

Die ruhige Startseite (Branch `claude/startseite-ruhig-2026-12-02`) ist mit
dem Stand von main (299e820) zusammengeführt. Fachliche Texte und Quellen
kommen von main, vom Umbau kommen Aufbau, Gestaltung und Kürzungen. Die
Kurzantwort zur Frage „Problem von rechts?“ nennt deshalb wie main
„Teile der linken Szene“ und die Quelle BfV-Lagebild 2022/23. Der Hinweis
„Nicht nur rechts.“ bleibt gestrichen, weil diese Frage dieselbe Aussage
trägt. Cache-Bust in allen fünf HTML-Dateien: `?v=20261203u`.

### Geändert am 2026-12-04

Die Kommentare in `assets/codes.js` und `assets/codes-archiv-2026-11-16.js`
nennen die Fachauskunft vom 15.11.2026 nur noch als Experteninterview, weil
die Freigabe des Namens allein für die schriftliche Arbeit gilt. Der Zähltext
der Suche lautet jetzt „74 Einträge, jeder mit Beleg.“ und rechnet die Zahl
weiter aus der Liste. Cache-Bust in allen fünf HTML-Dateien: `?v=20261204a`.

## Offen (Stand 01.12.2026)

- **Adobe-Fonts-Kit:** Webprojekt anlegen und den Link eintragen (siehe
  „Adobe Fonts eintragen“). Bis dahin steht Archivo als Ersatz da.
- **Belege Geldsack und Schlange:** Am 02.12.2026 am Original geprüft.
  Beide Plakatsätze sind belegt. Auf der Geldsack-Seite ist „typisches
  Bild“ abgeschwächt und die Seite genauer belegt (AAS S. 11, BfV
  S. 28 f.). Offen bleibt die Herkunftsangabe „Iran und arabische Welt“ im
  Lexikoneintrag Schlange (belegt durch bpb, aber im fachlichen Abgleich
  vom 25.10.2026 als Risiko markiert). Bericht im Vault: „Belegprüfung
  Geldsack, Schlange und Kurzbedeutungen (2026-12-02)“.
- **QR-Codes:** Die vier Adressen oben in die QR-Codes der Plakate
  übernehmen und nach dem Veröffentlichen einmal mit dem Handy prüfen.
- **Kurzbedeutungen im Lexikon:** Am 02.12.2026 für die 9. Klasse
  vereinfacht, 31 Einträge in `KURZ` und 24 neue in `KURZ_LEXIKON` (nur
  Lexikon, damit das Laufband gleich blieb; das Laufband ist seit dem
  Umbau vom 02.12.2026 weg). Die Liste alt → neu steht im
  Bericht im Vault und braucht noch Dustyns Durchsicht.
- **Beispielposts im TikTok-Stil (02.12.2026):** Die vier erfundenen Handles
  (@zuckerfrei.und.wach, @gestern.war.gestern_08, @ehrlich.gesagt.99,
  @nix.ernst.gemeint) sind nicht gegen echte Accounts geprüft. Vor dem
  Merge einmal suchen, ob es sie gibt, und sonst umbenennen.
- **Push und Merge** des Branches macht Dustyn.

## Grenzen

- Die Sammlung ist **keine Checkliste** und erhebt keinen Anspruch auf
  Vollständigkeit. Neue Codes entstehen laufend, alte verschwinden.
- Codes lassen sich **nie mechanisch entschlüsseln**. Entscheidend bleiben
  Gesamtzusammenhang, mediales und soziales Umfeld, Absender und Adressat.
- Einzelne Einträge sind **rechtlich relevant** (§ 86a StGB,
  Kennzeichenverbote). Die Angaben hier ersetzen keine juristische Prüfung.

## Hilfe

- **Hinweis an den Verfassungsschutz** — [verfassungsschutz.de](https://www.verfassungsschutz.de/DE/service/buerger-und-betroffene/hinweistelefon/hinweis-geben_node.html)
- **Antisemitischen Vorfall melden** — [report-antisemitism.de](https://report-antisemitism.de) (Bundesverband RIAS)
