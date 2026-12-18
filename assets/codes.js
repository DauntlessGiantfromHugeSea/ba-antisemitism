/* =========================================================
   Datenbasis
   Zusammengeführt aus:
   [BfV]  Bundesamt für Verfassungsschutz: „Versteckte Botschaften –
          Antisemitische Codes und Chiffren", Köln, Mai 2026
   [AAS]  Amadeu Antonio Stiftung: „deconstruct antisemitism!
          Antisemitische Codes und Metaphern erkennen", Berlin 2021
   [REG]  Regishut: „Antisemitismus erkennen. Symbole, Codes und
          Parolen", Berlin 2023 (ISBN 978-3-00-077634-2)
   [BPB]  bpb, Dossier Antisemitismus: Glossar / Tiermetaphern
   ========================================================= */

/* Jedes Narrativ bekommt ein Zeichen — abgeleitet aus dem
   Bildrepertoire, das es tatsächlich benutzt.
   Seit dem 07.11.2026 (abends) stehen die Zeichen wieder auf den Kacheln,
   rot gestrichen und mit einem Satz dazu. sign sagt, welchen Code das
   Zeichen zeigt (laut BA – Briefing Kategorie-Icons), die Bedeutung kommt
   aus KURZ. Die Münze ist laut Briefing selbst kein Code, steht aber nah
   am Code „Schekel“.
   Seit dem 09.11.2026 liegen die Zeichen als Dateien in assets/icons/
   (viewBox 0 0 64 64, Linien in Schwarz, app.js färbt sie per Maske ein).
   icon nennt die Datei, icon: null heißt Kachel ohne Zeichen. Das Dreieck
   der Kachel „Israelbezogen“ ist ausgeblendet (Entscheidung 09.11.2026).
   Die alten Zeichen zeigen selbst Codes und heißen alt-<id>.svg. Nur sie
   stehen rot gestrichen und mit dem Satz aus sign. Dustyns eigene
   Zeichen heißen <id>.svg (ids: geld, welt, bio, tier, schuld, israel,
   zeichen) und stehen immer ohne Strich und Satz. Zum Einschalten
   icon auf "<id>.svg" setzen. Zeichen für die Werkzeuge heißen später
   werkzeug-<id>.svg, damit sie nicht mit der Kachel „zeichen“ kollidieren.
   Seit dem 21.11.2026 stehen auf allen sieben Kacheln neue, neutrale
   Zeichen <id>.svg aus einem gemeinsamen System (viewBox 64, Strich 3,
   runde Enden, currentColor), dazu werkzeug-<id>.svg und ebene-<name>.svg.
   Es sind Entwürfe von Claude nach Briefing und Icon-Liste, die Dustyn
   durch eigene Dateien mit demselben Namen ersetzen kann. sign bleibt nur
   als Nachweis stehen, die Website zeigt es nicht mehr.
   Seit dem 09.12.2026 sind die sieben Zeichen der Erzählungen und die
   sieben werkzeug-<id>.svg in Illustrator neu gebaut (BA, 5 Gestaltung,
   Icons Lexikon (2026-12-09)). Regeln: viewBox 0 0 24 24, Innenabstand
   2 px, Strich 1,5 px, runde Enden und Ecken, nur Schwarz, Punkte als
   gefüllte Kreise mit 2 px Durchmesser, Pfeilspitzen offen mit 90 Grad.
   Das Zeichen „israel“ ist eine Waage ohne Dreieck. Die ebene-*.svg
   zeigt die Seite nicht und sind unverändert. */
const CATEGORIES = [
  { id: "geld", label: "Geldmacht", claim: "„Sie kontrollieren das Geld.“", catSrc: "BfV Kap. 2.1; AAS S. 10 f.",
    sign: { lead: "Das Zeichen zeigt eine Münze mit Währungszeichen, nah am Code", code: "Schekel" },
    icon: "geld.svg" },

  { id: "welt", label: "Welt\u00ADverschwörung", claim: "„Sie ziehen die Fäden.“", catSrc: "BfV Kap. 2.2; REG S. 30–39",
    sign: { lead: "Das Zeichen zeigt den Code", code: "Puppenspieler / Marionette" },
    icon: "welt.svg" },

  { id: "bio", label: "Krankheit & Blut", claim: "„Sie vergiften uns.“", catSrc: "BfV Kap. 2.3; REG S. 40–45",
    sign: { lead: "Das Zeichen zeigt den Code", code: "Das allsehende Auge" },
    icon: "bio.svg" },

  { id: "tier", label: "Ent\u00ADmenschlichung", claim: "„Sie sind keine Menschen.“", catSrc: "BfV Kap. 2.4; bpb, Tiermetaphern",
    sign: { lead: "Das Zeichen zeigt den Code", code: "Krake" },
    icon: "tier.svg" },

  { id: "schuld", label: "Schuldabwehr", claim: "„Schluss damit.“", catSrc: "BfV Kap. 2.5; AAS S. 30 f.",
    sign: { lead: "Das Zeichen zeigt den Code", code: "Schlussstrich" },
    icon: "schuld.svg" },

  { id: "israel", label: "Israelbezogen", claim: "„Der Staat ist das Böse.“", catSrc: "BfV Kap. 2.6; REG S. 64–74",
    sign: { lead: "Das Zeichen zeigt den Code", code: "Rotes Dreieck" },
    icon: "israel.svg" },

  { id: "zeichen", label: "Zeichen & Zahlen", tool: true, claim: "„Wer’s weiß, weiß es.“", catSrc: "BfV S. 71 f.",
    sign: { lead: "Das Zeichen zeigt den Code", code: "(((Echo)))" },
    icon: "zeichen.svg" }
];

/* Formen und Werkzeuge, ursprünglich für die Codes-Übersicht.
   Die Übersicht ist seit dem 02.12.2026 auf Dustyns Wunsch von der Seite
   genommen (Git-Historie). FORMS und das Feld f bleiben als Zuordnung
   stehen, werden aber nicht mehr angezeigt. WERKZEUGE und das Feld w
   braucht die Seite weiter für Lexikon, Scan und den Abschnitt Werkzeuge.
   Jeder Eintrag in CODES trägt seit dem 07.11.2026 zwei Felder:
   f  Hauptform nach Pfahl-Traughber (2007, S. 6–10) mit dem Label für Jugendliche
   w  Hauptwerkzeug nach BfV (2026, S. 71 f.)
   Grundlage ist die Zuordnung vom 07.11.2026 (Entwurf) mit Dustyns
   Entscheidungen 1 bis 4 vom selben Tag, für die sechs neuen Einträge der
   Vorschlag aus der Zwei-Quellen-Notiz. f: "kontext" steht für die reinen
   Markierer, die nur „jüdisch“ sagen (Entscheidung 4). w: "offen" steht für
   Einträge, die offen sagen, was sie meinen (Entscheidung 3).
   Einträge mit lvl: "kontext" gelten nicht als Code und zählten in der
   Übersicht nicht mit, auch wenn sie f und w haben. */
const FORMS = [
  { id: "glaube",        label: "Glaube",              fach: "religiös" },
  { id: "geld",          label: "Geld",                fach: "sozial" },
  { id: "verschwoerung", label: "Verschwörung",        fach: "politisch" },
  { id: "koerper",       label: "Körper und Herkunft", fach: "rassistisch" },
  { id: "schuld",        label: "Schuldabwehr",        fach: "sekundär" },
  { id: "israel",        label: "Israel",              fach: "israelbezogen" },
  { id: "kontext",       label: "je nach Kontext",     fach: "keine feste Form", rand: true }
];

const WERKZEUGE = [
  { id: "anspielung", n: "01",   label: "Vage Anspielung" },
  { id: "person",     n: "02",   label: "Personalisierung" },
  { id: "ersetzung",  n: "03",   label: "Begriffsersetzung" },
  { id: "bild",       n: "04",   label: "Abwertendes Bild" },
  { id: "zahl",       n: "05",   label: "Zahlencode" },
  { id: "zeichen",    n: "06",   label: "Optisches Zeichen" },
  { id: "offen",      n: "ohne", label: "offen gesagt", rand: true }
];

/* Umbau am 16.11.2026 (Dustyn: „mehr die codes rein, die auf social media
   sind“). Grundlage sind ein Experteninterview (E-Mail vom
   15.11.2026) und die Prüfung der Social-Media-Codes vom 16.11.2026
   im Vault. Im Lexikon bleibt nur, was eine Quelle auf Social
   Media belegt, also in Posts, Kommentaren, Memes, Emojis, Hashtags, Profilen
   oder Chats. 48 Einträge ohne diesen Beleg und die zwei lebenden Personen
   stehen unverändert und mit Grund in codes-archiv-2026-11-16.js. Neu sind
   neun Einträge mit schriftlicher Quelle, einzelne alte Einträge haben ihr
   Emoji und den Social-Media-Beleg dazubekommen (jeweils kommentiert).
   Kürzel neu: SG = Salhi & Goldhorn 2025, ADL = ADL 2025, BSAF-R = BSAF
   2024a, BSAF-G = BSAF 2026a, BSAF-M = BSAF 2025, CB = Chapelan & Bolton
   2024, RIAS wie bisher. BSAF meint weiter nur den TikTok-Bericht von 2024.
   02.12.2026: Der Holocaust-Meme-Bericht heißt jetzt überall „BSAF 2025“
   wie im Scan und in der Quellenliste im Fuß, das Kürzel BSAF-M gibt es
   nicht mehr. */
const CODES = [
  /* ---------- GELDMACHT ---------- */
  { t: "Hochfinanz", c: "geld", f: "geld", w: "ersetzung", src: "BfV; AAS",
    d: "Steht für eine angebliche „jüdische Weltfinanzkontrolle“ und zeichnet das Bild eines geheimen, staatenlenkenden Zirkels. Ähnelt dem NS-Terminus „internationales Finanzjudentum“." },
  /* Globalisten: 02.12.2026 Kurzbedeutung um den Judenbezug und die Weltherrschaft
     ergänzt (BfV, 2026, S. 26–27, 71; Chapelan, 2024, S. 176, 181). */
  { t: "Globalisten", c: "geld", f: "verschwoerung", w: "ersetzung", src: "BfV; REG; DA",
    d: "Chiffre für eine „kosmopolitische Elite“ ohne Bindung an Vaterland, Kultur oder Tradition, die nationale Souveränität zugunsten internationaler Organisationen untergrabe." },
  { t: "Ostküste", c: "geld", f: "geld", w: "ersetzung", src: "BfV; AAS",
    d: "Geografischer Verweis auf den angeblich jüdisch kontrollierten Finanzstandort New York, und damit auf Jüdinnen und Juden im Allgemeinen." },
  { t: "Wall Street", c: "geld", f: "geld", w: "ersetzung", src: "BfV; AAS",
    d: "Synonym für ein „wurzelloses“, internationales „Finanzjudentum“. Rahmt den Kapitalismus als fremde, feindselige Macht gegen die nationale Gemeinschaft." },
  { t: "Rothschild", c: "geld", f: "verschwoerung", w: "person", src: "BfV; AAS; REG",
    d: "Bankiersfamilie des 18./19. Jh. als Chiffre für eine geheime „jüdische Elite“, die Kriege, Krisen und Katastrophen orchestriere. Titel eines NS-Propagandafilms von 1940." },
  { t: "Rockefeller", c: "geld", f: "geld", w: "person", src: "BfV; AAS",
    d: "Die Familie hat keine jüdischen Wurzeln, wird aber mit den Rothschilds gleichgesetzt. Solche Personalisierungen markieren „das Judentum“ als globale Finanzelite." },
  { t: "BlackRock", c: "geld", f: "geld", w: "person", src: "BfV",
    d: "Fungiert als Code, der das Narrativ einer „jüdischen Weltfinanzkontrolle“ bedient. Sachliche Kritik am Einfluss von Vermögensverwaltern ist davon zu unterscheiden, der Kontext entscheidet." },
  { t: "Geldjude / Wucherer", c: "geld", f: "geld", w: "zeichen", src: "BfV; AAS",
    d: "Bildformel des sozialen Antisemitismus: Geldsäcke, Dollarzeichen, der dick-dünn-Kontrast zwischen Ausbeuter und Ausgebeutetem." },
  /* Schekel: 16.11.2026 Beleg auf TikTok ergänzt (Salhi & Goldhorn, 2025, S. 124). */
  { t: "Schekel", c: "geld", f: "geld", w: "ersetzung", src: "BfV; SG",
    d: "Israelische Währung als Code für „jüdisches“ Geld. Markiert Profit und Besitz als jüdisch." },
  { t: "Happy Merchant", c: "geld", f: "geld", w: "zeichen", src: "BfV; AAS",
    d: "Karikatur-Meme mit langer krummer Nase, unförmigen Zähnen, Buckel, Bart, Kippa und reibenden Händen. Extrem hoher Verbreitungsgrad in digitalen Räumen." },
  /* Neu 07.11.2026: auf TikTok belegt, mit zweiter Quelle bestätigt
     (Schnabel & Berendsen, 2024, S. 26; Bundesverband RIAS, 2026, S. 28; Lorenz, 2025, S. 273–274). */
  { t: "Geldsack- und Geldbündel-Emojis", c: "geld", f: "geld", w: "zeichen", src: "BSAF; RIAS; LOR",
    d: "Geldsäcke oder Geldbündel in Kommentaren zu Jüdinnen und Juden oder Israel spielen auf die alte Lüge an, Jüdinnen und Juden seien besonders gierig und reich." },

  /* ---------- WELTVERSCHWÖRUNG ---------- */
  { t: "Puppenspieler / Marionette", c: "welt", f: "verschwoerung", w: "anspielung", src: "BfV; AAS; REG",
    d: "Fäden, Stöcke und Hände von oben: Politische Akteure seien nur willenlose Werkzeuge eines „jüdischen Willens“. Delegitimiert jede sichtbare Politik als Fassade." },
  { t: "Strippenzieher / Drahtzieher", c: "welt", f: "verschwoerung", w: "anspielung", src: "BfV; AAS",
    d: "„Der Jude“ ziehe im Verborgenen die Fäden und lenke so das Weltgeschehen. Verbindet alle Verschwörungsnarrative miteinander." },
  { t: "Großer Austausch / Umvolkung", c: "welt", f: "verschwoerung", w: "anspielung", src: "AAS; REG",
    d: "Behauptet, eine, jüdisch gedachte, globale Elite wolle die weiße Bevölkerung durch Einwanderung ersetzen. Bezugspunkt der Attentäter von Christchurch und Halle 2019." },
  { t: "Great Reset", c: "welt", f: "verschwoerung", w: "anspielung", src: "BfV; AAS; REG; DA",
    d: "Ursprünglich ein WEF-Konzept für die Zeit nach der Coronapandemie, umgedeutet zum Plan einer jüdisch gedachten „Elite“ zur Versklavung oder Vernichtung der Menschheit." },
  { t: "New World Order (NWO)", c: "welt", f: "verschwoerung", w: "anspielung", src: "BfV; AAS; REG",
    d: "Sammelbegriff für eine drohende „totalitäre Weltregierung“, hinter der „jüdische Strippenzieher“ stünden, um Nationalstaaten aufzulösen." },
  { t: "Illuminati", c: "welt", f: "verschwoerung", w: "person", src: "BfV; REG",
    d: "1776 gegründeter, 1785 verbotener Geheimorden. Sein Name dient heute als Chiffre für eine fiktive, im Verborgenen agierende „Weltregierung“." },
  { t: "Protokolle der Weisen von Zion", c: "welt", f: "verschwoerung", w: "anspielung", src: "REG",
    d: "Anfang des 20. Jh. verbreitete Fälschung, die einen jüdischen Plan zur Weltherrschaft behauptet. Bis heute Grundtext antisemitischer Verschwörungsideologie." },
  { t: "QAnon / WWG1WGA", c: "welt", f: "verschwoerung", w: "anspielung", src: "AAS; REG",
    d: "Erzählung von einer satanistischen Elite, die Kinder entführe, foltere und töte. Strukturell die Ritualmordlegende in digitaler Form." },
  /* Kabale: 03.12.2026 „Kinderhandel“ ersetzt, weil die Quelle von Entführung
     und ritueller Folter spricht (BfV, 2026, S. 47); Mehrdeutigkeit von „cabal“
     ergänzt (Bolton et al., 2024, S. 154). Fachliche Gegenprüfung 02.12.2026. */
  { t: "Kabale", c: "welt", f: "verschwoerung", w: "ersetzung", src: "BfV; REG; DA",
    d: "Ursprünglich ein Begriff der jüdischen Mystik. In antisemitischen Kreisen markiert er Juden als bösartige „Drahtzieher“, die angeblich Kinder entführen und rituell foltern. Im Englischen meint „cabal“ aber oft einfach eine kleine, mächtige Gruppe, deshalb entscheidet erst der Zusammenhang." },
  /* Neu 07.11.2026: auf TikTok belegt, mit zweiter Quelle bestätigt
     (Schnabel & Berendsen, 2024, S. 11, 14, 15, 29; BfV S. 12; AAS S. 36–37; Becker, 2024a, S. 160–162). */
  { t: "„Israel kontrolliert die Medien“", c: "welt", f: "verschwoerung", w: "anspielung", src: "BSAF; BfV; AAS; DA",
    d: "Behauptet, Israel oder „die Zionisten“ steuerten heimlich Medien, Wirtschaft und Regierungen der Welt. Dahinter steckt der alte Mythos einer geheimen jüdischen Macht, nur mit Israel als neuem Namen." },
  /* (Schnabel & Berendsen, 2024, S. 18, 26; BfV, 2024, S. 52, 59; Chapelan, 2024, S. 181) */
  { t: "„Inside-Job“ / „falsche Flagge“", c: "welt", f: "verschwoerung", w: "anspielung", src: "BSAF; BfV-L; DA",
    d: "Behauptet, Israel habe den Angriff vom 7. Oktober selbst inszeniert. So werden die Opfer zu Tätern gemacht, und eine angeblich jüdische Macht soll hinter allem stecken." },
  /* Neu 16.11.2026: auf TikTok und in Memes belegt (Salhi & Goldhorn, 2025,
     S. 121, 124; Jensen, 2025, S. 26; Becker et al., 2024, S. 185), im Experteninterview
     als „goy“ und „guter goy“ genannt (E-Mail vom 15.11.2026). */
  /* 03.12.2026: „hebräisch und jiddisch“ nach BSAF (2026a, S. 36). */
  { t: "„Goy“ / „guter Goy“", c: "welt", f: "verschwoerung", w: "anspielung", src: "SG; DA; BSAF-G",
    d: "„Goy“ ist das hebräische und jiddische Wort für Nichtjuden. Im Netz wird es abwertend benutzt: Ein „guter Goy“ sei, wer sich von Juden lenken und täuschen lässt. Dahinter steckt die Erzählung einer heimlichen jüdischen Macht." },
  /* Neu 03.12.2026: Beobachtung aus der Praxis (siehe SOURCES), aus einem
     schriftlichen Experteninterview vom November 2026 für die Bachelorarbeit,
     dort in Kapitel 4.1. Eine schriftliche Quelle beschreibt den Code bisher
     nicht. Die Bedeutung steht nur so, wie sie die befragte Person selbst
     erklärt, ohne Namen, weil die Freigabe nur für die Arbeit gilt.
     Erzählung und Form wie bei „Goy“ und den Strippenziehern, weil der Code
     eine heimliche jüdische Macht über Leben, Geld und Politik unterstellt.
     Werkzeug vage Anspielung, weil „Admin“ mit einer Bitte wörtlich keinen
     Sinn ergibt und erst mit Vorwissen verständlich wird. Kein lvl, weil es
     in diesem Zusammenhang ein Code ist, harmlos ist es sonst (wie Feuer).
     Fachlich gegengeprüft am 03.12.2026: „Lüge“ wie bei Illuminati, „Wunsch
     oder Aufforderung“ wie in der Quelle, „fast überall im Netz“ für den
     harmlosen Gebrauch, langer Satz geteilt. */
  { t: "Admin", c: "welt", f: "verschwoerung", w: "anspielung", src: "Beobachtung aus der Praxis",
    d: "Unter Beiträgen von meist orthodoxen Juden findet sich „Admin“ zusammen mit einem Wunsch oder einer Aufforderung. Damit soll die Lüge angedeutet werden, Juden hätten Einfluss auf das Leben und das Geld anderer Menschen. Auch auf Entscheidungen in der Politik und auf die Wirtschaft sollen sie angeblich Einfluss haben. In den meisten Fällen ist „Admin“ aber harmlos und meint wirklich die Person, die einen Account oder eine Gruppe verwaltet. Ein Code kann es erst in diesem Zusammenhang sein, also unter solchen Beiträgen und zusammen mit einem Wunsch oder einer Aufforderung." },

  /* ---------- KRANKHEIT & BLUT ---------- */
  /* Ritualmordlegende: 03.12.2026 Antike-Bezug gestrichen, weil er nur auf
     Botsch (2014) steht und Botsch nicht in SOURCES ist. Jetzt „seit dem
     Mittelalter“ wie in der Gegenrede zu Post 3 (AAS, 2021, S. 18 f.) und
     Trient 1475 (BfV, 2026, S. 46). Fachliche Gegenprüfung 02.12.2026. */
  { t: "Ritualmordlegende", c: "bio", f: "glaube", w: "offen", src: "BfV; AAS; REG",
    d: "Vorwurf, Jüdinnen und Juden töteten christliche Kinder, um deren Blut zu verwenden. Die Legende gibt es seit dem Mittelalter, sie wurde über Jahrhunderte weitererzählt und taucht heute in neuen Formen wieder auf. Einer der bekanntesten Fälle ist Trient 1475. Dort wurden 14 Juden hingerichtet, nachdem man sie unter Folter zu Geständnissen gezwungen hatte." },
  { t: "Adrenochrom", c: "bio", f: "verschwoerung", w: "anspielung", src: "BfV; REG",
    d: "Fiktive Verjüngungsdroge, angeblich aus dem Blut gefolterter Kinder gewonnen. Die Ritualmordlegende in modernem Gewand." },
  { t: "Okkulte Kinderopfer", c: "bio", f: "glaube", w: "anspielung", src: "BfV",
    d: "Chiffre für die Behauptung, „jüdische Kreise“ folterten und töteten nicht jüdische Kinder in satanischen Ritualen." },
  { t: "Das allsehende Auge", c: "bio", f: "verschwoerung", w: "zeichen", src: "BfV; REG",
    d: "Popkulturell verankertes Symbol für Geheimgesellschaften. Erzeugt das Gefühl totaler Überwachung durch eine unsichtbare Macht." },
  /* 16.11.2026: Teufels-Emoji und Belege aus Kommentaren ergänzt
     (Bundesverband RIAS, 2026, S. 28; Lorenz, 2025, S. 274, Tab. 1). */
  { t: "Satan / Teufel / kleiner Satan / 😈", c: "bio", f: "glaube", w: "bild", src: "AAS; REG; RIAS; LOR",
    d: "Christlich tradierte Dämonisierung. Im Mittelalter galt ein Teufelspakt als Grundlage für Ritualmord- und Brunnenvergiftungsmythen. Heute steht das Teufels-Emoji in Kommentaren, etwa neben einem Davidstern, und setzt Jüdinnen und Juden mit dem Teufel gleich." },
  /* Pest bis Virus: 16.11.2026 Belege aus TikTok und Kommentaren ergänzt
     (Salhi & Goldhorn, 2025, S. 124; Lorenz, 2025, S. 273; Becker et al., 2024, S. 78). */
  { t: "Pest / Geschwür / Krebs", c: "bio", f: "koerper", w: "bild", src: "BfV; AAS; REG; SG; LOR",
    d: "Krankheitsmetaphern markieren jüdisches Leben als tödliche Gefahr im „Volkskörper“ und legen „Hygienemaßnahmen“ oder operative Entfernung nahe." },
  { t: "Virus / Bazillus / #Covid1948", c: "bio", f: "israel", w: "bild", src: "AAS; DA",
    d: "Israel als Virus dargestellt, unter Bezug auf das Gründungsjahr 1948. 2020 und 2021 tausendfach als Hashtag verbreitet." },

  /* ---------- ENTMENSCHLICHUNG ---------- */
  { t: "Krake", c: "tier", f: "verschwoerung", w: "bild", src: "BfV; AAS; BPB",
    d: "Einer der verbreitetsten Codes der Bildpropaganda: Tentakel umschlingen den Globus. Auch ohne jeden Judenbezug gilt das Motiv als strukturell antisemitisch." },
  /* Schlange: 16.11.2026 Schlangen-Emoji ergänzt (Becker et al., 2024, S. 101;
     Salhi & Goldhorn, 2025, S. 125). */
  { t: "Schlange / 🐍", c: "tier", f: "verschwoerung", w: "bild", src: "AAS; BPB; DA; SG",
    d: "Steht für Hinterlist, Täuschung und Gefahr. „Der Jude“ nehme die Völker in den Würgegriff und vergifte die Menschheit. In Kommentaren steht heute auch das Schlangen-Emoji für Juden." },
  /* Spinne: 16.11.2026 Beleg als Meme ergänzt (BSAF, 2026a, S. 46). */
  { t: "Spinne", c: "tier", f: "verschwoerung", w: "bild", src: "BfV; REG; BSAF-G",
    d: "Netz und lüsterner Blick verbinden das Motiv der Kontrolle mit einer unterstellten sexuellen Bedrohlichkeit." },
  /* Ratte: 16.11.2026 Ratten-Emoji ergänzt (Bundesverband RIAS, 2026, S. 28–29). */
  { t: "Ratte / 🐀", c: "tier", f: "koerper", w: "bild", src: "BfV; RIAS",
    d: "Kernmetapher der NS-Propaganda: Jüdinnen und Juden als Krankheitsüberträger und ekelerregende Schädlinge. Als Emoji steht die Ratte heute in Kommentaren und Drohnachrichten, etwa neben der Israelfahne." },
  /* Schwein: 16.11.2026 Schweine-Emoji ergänzt (Bundesverband RIAS, 2026, S. 28). */
  { t: "Schwein / Judensau / 🐷", c: "tier", f: "glaube", w: "bild", src: "AAS; BPB; REG; RIAS",
    d: "Nutzt die religiösen Speisegesetze zur Verhöhnung. Die älteste „Judensau“ am Brandenburger Dom stammt aus dem 13. Jahrhundert. Heute werden auch Schweine-Emojis verwendet, um antisemitische Aussagen zu transportieren." },
  /* Hund: 16.11.2026 Beleg aus Kommentaren ergänzt (Becker et al., 2024, S. 76). */
  { t: "Hund", c: "tier", f: "koerper", w: "bild", src: "BPB; DA",
    d: "Abwertung als minderwertig, mit langer Tradition; verwendet bei den Pogromen in Palästina der 1920er- und 1930er-Jahre." },
  /* Parasiten: 16.11.2026 Belege aus TikTok und Kommentaren ergänzt (BSAF, 2024a, S. 34; Becker et al., 2024, S. 77). */
  { t: "Parasiten / Flöhe / Ungeziefer", c: "tier", f: "koerper", w: "bild", src: "BfV; REG; BSAF-R; DA",
    d: "„Schmarotzer ohne eigene Schöpfungskraft“, die vom „Wirtsvolk“ lebten. Markiert jüdisches Leben als biologische Gefahr." },
  /* Neu 16.11.2026: auf TikTok belegt (Salhi & Goldhorn, 2025, S. 125), im
     Experteninterview als Emoji und Meme-Motiv genannt (E-Mail vom 15.11.2026). Die
     Bedeutung als Ungeziefer nach BfV S. 55. */
  { t: "Kakerlake / 🪳", c: "tier", f: "koerper", w: "bild", src: "SG",
    d: "Steht in Kommentaren statt des Wortes Juden. Wie Ratten und Ungeziefer setzt die Kakerlake Menschen mit Schädlingen gleich und spricht ihnen das Menschsein ab." },
  /* Neu 16.11.2026: Emoji-Code auf TikTok (BSAF, 2024a, S. 33). */
  { t: "Vampir / 🧛", c: "tier", f: "koerper", w: "bild", src: "BSAF-R",
    d: "Ruft das antisemitische Bild vom „Blutsauger“ auf, der von anderen lebt." },
  { t: "Gharqad-Baum", c: "tier", f: "glaube", w: "anspielung", src: "BfV; REG",
    d: "Aus einer Endzeit-Überlieferung: der „Baum der Juden“, der sie am Ende der Zeiten schütze. Wer davor platziert wird, gilt als Schutzschild „jüdischer Interessen“." },

  /* ---------- SCHULDABWEHR ---------- */
  /* Schuldkult und Schlussstrich: 16.11.2026 Belege aus Social Media ergänzt
     (BSAF, 2025, S. 6; Ebbrecht-Hartmann, 2024, S. 16). */
  { t: "Schuldkult", c: "schuld", f: "schuld", w: "anspielung", src: "BfV; AAS; REG; BSAF 2025",
    d: "Geschichtsrevisionistischer Kampfbegriff. Diffamiert das Gedenken an die NS-Verbrechen als aufgezwungen und übertrieben, um Verantwortung abzustreifen." },
  { t: "Schlussstrich", c: "schuld", f: "schuld", w: "anspielung", src: "AAS; REG; EH",
    d: "Forderung, die Auseinandersetzung mit der NS-Vergangenheit zu beenden. Zentrale Form des Post-Shoah-Antisemitismus." },
  { t: "Holocaust-Religion", c: "schuld", f: "schuld", w: "anspielung", src: "BfV; REG",
    d: "Rahmt die Erinnerungskultur als dogmatischen, faktenfreien Glauben und stellt damit den Holocaust selbst infrage." },
  { t: "Umerziehung", c: "schuld", f: "schuld", w: "anspielung", src: "BfV",
    d: "Kampfbegriff mit Gehirnwäsche-Assoziation: Die Deutschen würden bis heute manipuliert, um ihr „natürliches“ Nationalbewusstsein zu zerstören." },
  { t: "Psychologischer Völkermord", c: "schuld", f: "schuld", w: "anspielung", src: "BfV",
    d: "Erklärt das Erinnern zum eigentlichen Verbrechen, an „den Deutschen“. Klassische Täter-Opfer-Umkehr." },
  /* Muh 6 Gorillion: 16.11.2026 Beleg auf TikTok ergänzt (Salhi & Goldhorn, 2025, S. 136). */
  { t: "Muh 6 Gorillion", c: "schuld", f: "schuld", w: "zahl", src: "BfV; SG",
    d: "Auf Imageboards verbreitete Verhöhnung der rund sechs Millionen Ermordeten. Die bewusste Falschschreibung soll die Opferzahl lächerlich machen." },
  /* 271k: 16.11.2026 Schreibweisen und Belege ergänzt (Salhi & Goldhorn, 2025,
     S. 135–137; BSAF, 2025, S. 10–11; ADL, 2025). Im Experteninterview als 271,
     271000 und 271k genannt (E-Mail vom 15.11.2026). */
  { t: "271k / 271.000 / 271", c: "schuld", f: "schuld", w: "zahl", src: "BfV; SG; BSAF 2025; ADL",
    d: "Behauptet, in den Konzentrations- und Vernichtungslagern seien „nur“ 271.000 Menschen gestorben. Holocaustleugnung in Zahlenform. Auf TikTok steht die Zahl oft ohne Erklärung unter Beiträgen jüdischer Creator:innen." },
  /* 16.11.2026: „Holohoax“ als Schreibweise aus Telegram und TikTok ergänzt
     (Topor, 2025, S. 35; Salhi & Goldhorn, 2025, S. 136). */
  { t: "Holohoax / 6-Millionen-Lüge / Auschwitzlüge", c: "schuld", f: "schuld", w: "offen", src: "REG; SG",
    d: "Offene Leugnung des Holocaust. In Deutschland als Volksverhetzung strafbar." },
  /* Neu 07.11.2026: auf TikTok belegt, mit zweiter Quelle bestätigt
     (Schnabel & Berendsen, 2024, S. 19; Bundesverband RIAS, 2026, S. 25; Becker, 2024b, S. 375–377). */
  { t: "„Auschwitz = Gaza“", c: "schuld", f: "schuld", w: "offen", src: "BSAF; RIAS; DA",
    d: "Setzt Israel mit dem NS-Regime und Gaza mit dem Vernichtungslager gleich. Damit wird der Holocaust verharmlost, und Jüdinnen und Juden werden von Opfern zu Tätern gemacht." },

  /* ---------- ISRAELBEZOGEN ---------- */
  /* Zionisten bis Rotes Dreieck: 16.11.2026 Belege aus Social Media ergänzt
     (BSAF, 2026a, S. 20, 25; BSAF, 2024a, S. 34; Becker et al., 2024, S. 50, 54;
     Bundesverband RIAS, 2026, S. 29, 37). ZOG nennt auch das Experteninterview (E-Mail vom 15.11.2026). */
  /* 18.12.2026: Satz „Der Zionismus selbst ist eine legitime politische Bewegung …“ entfernt,
     weil die Arbeit dafür keinen Beleg hat. */
  { t: "Zionisten / ZiOS", c: "israel", f: "israel", w: "ersetzung", src: "BfV; AAS; REG; BSAF-G",
    d: "Herabwürdigender Ersatzbegriff für „die Israelis“ oder „die Juden“. Im Netz auch kurz „Zios“." },
  { t: "ZOG / ZORG / JOG", c: "israel", f: "verschwoerung", w: "ersetzung", src: "BfV; AAS; REG; BSAF-R",
    d: "„Zionist“ bzw. „Jewish Occupied Government“: Westliche Regierungen seien Marionetten einer zionistischen bzw. jüdischen Besatzung." },
  { t: "IsraHell", c: "israel", f: "israel", w: "bild", src: "BfV; BSAF-G; DA",
    d: "Kofferwort aus Israel und Hell. Dämonisiert den Staat als Ort des „absolut Bösen“." },
  /* Rotes Dreieck: 03.12.2026 Vorbehalt ergänzt (BfV, 2026, S. 68;
     Bundesverband RIAS, 2026, S. 29). */
  { t: "Rotes Dreieck", c: "israel", f: "israel", w: "zeichen", src: "BfV; RIAS; EH",
    d: "Seit Ende 2023 in HAMAS-Propaganda als Zielmarkierung verwendet. 2024 vom BMI als Kennzeichen in die Verbotsverfügung aufgenommen, die Verwendung kann strafbar sein. Als Emoji 🔻 steht es auch in Drohnachrichten an Jüdinnen und Juden. Manche benutzen es aber nur als Zeichen des Protests für die Palästinenser, weil es an deren Flagge erinnert. Deshalb kommt es auf den Zusammenhang an.", flag: "kennzeichenverbot" },
  { t: "Kindermörder Israel", c: "israel", f: "israel", w: "anspielung", src: "BfV; AAS; REG",
    d: "Aktualisiert die Ritualmordlegende: Israel vergieße das Blut palästinensischer Kinder mit Absicht. Aus dieser Vorstellung können Vernichtungswünsche folgen." },
  /* Neu 07.11.2026: auf TikTok belegt, mit zweiter Quelle bestätigt
     (Schnabel & Berendsen, 2024, S. 18; Placzynta, 2024a, S. 64–65; Chapelan, 2024, S. 181). */
  { t: "Organraub-Vorwurf", c: "israel", f: "israel", w: "anspielung", src: "BSAF; DA",
    /* 03.12.2026: „die extremste Form“ durch „eine der extremsten Formen“
       ersetzt, wie bei Placzynta (2024a, S. 64: „In its most extreme forms“). */
    d: "Behauptet, Israel habe es auf die Organe palästinensischer Kinder abgesehen. Das ist eine der extremsten Formen der alten Ritualmordlegende, nach der Juden Kindern etwas antun, um ihren Körper zu benutzen." },
  { t: "Apartheidstaat / Unrechtsstaat", c: "israel", f: "israel", w: "anspielung", src: "AAS; REG",
    d: "Spricht Israel Rechtsstaatlichkeit und demokratischen Charakter grundsätzlich ab. Der Begriff selbst ist nicht antisemitisch, entscheidend ist der Kontext." },
  /* Zionazis und Krebsgeschwür: 16.11.2026 Belege aus Social Media ergänzt
     (BSAF, 2026a, S. 25; Becker, 2024b, S. 376; Becker et al., 2024, S. 194, 474). */
  /* 03.12.2026: Kürzel BSAF (Schnabel & Berendsen 2024) durch BSAF-G
     (BSAF 2026a) ersetzt, der Beleg steht dort auf S. 25 und 62. */
  { t: "Zionazis", c: "israel", f: "israel", w: "ersetzung", src: "REG; BSAF-G; DA",
    d: "Gleichsetzung israelischer Politik mit dem Nationalsozialismus. Verharmlost die NS-Verbrechen und kehrt Täter und Opfer um." },
  { t: "Krebsgeschwür (auf Israel bezogen)", c: "israel", f: "israel", w: "bild", src: "REG; DA",
    d: "Von islamistischen Regimen und Gruppen zur Dämonisierung Israels genutzt: Der Staat müsse „entfernt“ werden." },
  /* Überarbeitet 07.11.2026: Stufe „kommt auf den Kontext an“, der Widerspruch
     der Quellen steht offen im Text (Schnabel & Berendsen, 2024, S. 15, 28;
     Vincent et al., 2024, S. 450–451; BfV, 2024, S. 71, Fn. 126, S. 84;
     Bundesverband RIAS, 2026, S. 20–21; Regishut, 2023). */
  { t: "From the river to the sea", c: "israel", f: "israel", w: "anspielung", lvl: "kontext", src: "BSAF; BfV-L; RIAS; DA; REG",
    d: "Viele Fachstellen lesen diese Parole als Absage an Israels Existenz, und deutsche Gerichte haben sie teils als strafbar bewertet. Ob es dabei auf den Zusammenhang ankommt, sehen die Quellen verschieden, denn BfV und RIAS ordnen sie nach dem Umfeld ein, etwa auf einer Demo, während Forschende um Vincent schreiben, ihre Bedeutung hänge nicht vom Kontext ab." },
  /* Stop doing …: 16.11.2026 fast wortgleich in Kommentaren belegt (Becker, 2024b, S. 375). */
  { t: "Stop doing what Hitler did to you", c: "israel", f: "israel", w: "offen", src: "REG; DA",
    d: "Täter-Opfer-Umkehr in Parolenform: Unterstellt Jüdinnen und Juden, aus der Shoah nichts gelernt zu haben und sie zu wiederholen." },

  /* ---------- ZEICHEN & ZAHLEN ---------- */
  /* (((Echo))): 21.11.2026 ausgebaut, weil die Website stärker über Zeichen wie
     die Klammern argumentieren soll (Konsultation 20.11.2026). Belege: BfV (2026,
     S. 32); Tuters & Hagen (2020) zu 4chan; Salhi & Goldhorn (2025, S. 124, 126)
     zu TikTok-Kommentaren. */
  { t: "(((Echo)))", c: "zeichen", f: "kontext", w: "zeichen", src: "BfV; TH; SG",
    d: "Dreifache Klammern markieren Personen, Firmen, Organisationen oder Gruppen als „jüdisch“, ohne es auszusprechen. Verbreitet hat sich das Zeichen in Foren wie 4chan, heute steht es auch in TikTok-Kommentaren, etwa als „(((they)))“ für „die Juden“." },
  /* Juice, 109 und 6MWE: 16.11.2026 Belege aus TikTok und Kommentaren ergänzt
     (Bundesverband RIAS, 2026, S. 28; Salhi & Goldhorn, 2025, S. 122–126, 135–136;
     ADL, 2025; Becker et al., 2024, S. 361). 🧃 und 6MWE nennt auch das Experteninterview
     (E-Mail vom 15.11.2026). */
  { t: "Saftpäckchen / Juice / 🧃", c: "zeichen", f: "kontext", w: "ersetzung", src: "BfV; RIAS; SG; ADL",
    d: "Phonetische Nähe zu „Jews“. Als Saftkarton-Emoji verschleiert der Code antisemitische Inhalte und umgeht automatische Moderation." },
  { t: "109 / 110", c: "zeichen", f: "koerper", w: "zahl", src: "BfV; SG",
    d: "Behauptet, Jüdinnen und Juden seien aus 109 Ländern vertrieben worden. Die 110 ist eine offene Aufforderung, das aktuelle Wohnland folgen zu lassen." },
  { t: "6MWE", c: "zeichen", f: "koerper", w: "zahl", src: "BfV; DA; SG",
    d: "„6 Million Wasn't Enough“. Verhöhnt die Opfer des Holocaust und fordert offen einen erneuten Genozid." },
  /* Neu 16.11.2026: im Experteninterview genannt (E-Mail vom 15.11.2026). Bedeutung nach
     Chapelan & Bolton (2024, S. 353–354), dort mit 88 als Zahlencode; online
     belegt bei Topor (2025, S. 44) und BSAF (2024a, S. 34). */
  { t: "88", c: "zeichen", f: "koerper", w: "zahl", src: "CB; BSAF-R",
    d: "Steht für „Heil Hitler“, weil H der achte Buchstabe des Alphabets ist. Wer Hitler unter Beiträgen zu Jüdinnen und Juden feiert, rechtfertigt damit den Völkermord an ihnen." },
  /* Neu 16.11.2026: auf TikTok belegt (Salhi & Goldhorn, 2025, S. 130–132;
     ADL, 2025), im Experteninterview als „der Maler“ genannt (E-Mail vom 15.11.2026). */
  { t: "„der Maler“ / „Austrian Painter“", c: "zeichen", f: "koerper", w: "ersetzung", src: "SG; ADL",
    d: "Deckname für Adolf Hitler, nach seiner frühen Tätigkeit als Maler. Er umgeht Filter, die den Namen erkennen würden, und wird auch als Emojis geschrieben, mit Österreich-Flagge und Malerpalette." },
  /* Neu 16.11.2026: Emoji-Code auf TikTok (BSAF, 2024a, S. 33; Lorenz, 2025,
     S. 274, Tab. 1), im Experteninterview als erhobene Hand und Personen-Emojis genannt
     (E-Mail vom 15.11.2026). */
  { t: "Person mit erhobener Hand / 🙋", c: "zeichen", f: "koerper", w: "zeichen", src: "BSAF-R; LOR",
    /* 03.12.2026: Vorbehalt „kann“ ergänzt, weil die Bedeutung von Emojis
       je nach Nutzung schwankt (Lorenz, 2025, S. 273). */
    d: "Die Person, die den rechten Arm hebt, kann in Kommentaren für den Hitlergruß stehen. Unter Beiträgen zu Jüdinnen und Juden feiert sie dann den Nationalsozialismus und damit den Holocaust. Was ein Emoji bedeutet, hängt aber vom Zusammenhang ab." },
  /* Neu 16.11.2026: auf TikTok belegt (Salhi & Goldhorn, 2025, S. 136, 141),
     im Experteninterview als Emoji und Meme-Motiv genannt (E-Mail vom 15.11.2026). */
  { t: "Seife / 🧼", c: "zeichen", f: "koerper", w: "zeichen", src: "SG",
    d: "Verhöhnt die Ermordeten des Holocaust. Das Emoji spielt auf die Behauptung an, aus den Leichen sei Seife gemacht worden, und macht die Opfer zum Witz." },
  /* Neu 16.11.2026: auf TikTok belegt (Salhi & Goldhorn, 2025, S. 136, 141),
     im Experteninterview genannt (E-Mail vom 15.11.2026). Nur im Zusammenhang ein Code,
     das BfV liest das Feuer-Emoji in anderen Posts als bloßes Warnzeichen (S. 26). */
  { t: "Feuer / 🔥", c: "zeichen", f: "koerper", w: "zeichen", src: "SG",
    d: "Unter Beiträgen zu Jüdinnen und Juden steht das Feuer für die Lager des Holocaust und ihre Öfen. Für sich allein ist das Emoji harmlos, erst der Zusammenhang macht es zum Code." },
  /* Neu 16.11.2026: Bundesverband RIAS (2026, S. 29) belegt die Israelfahne
     neben Ratte, Sarg und rotem Dreieck in einer Drohnachricht, das BfV-Lagebild
     (2024, S. A34) ein KI-Bild aus Israelfahne und Schweinen. Dass die Fahne als
     Emoji für Juden steht, schreiben Salhi & Goldhorn (2025, S. 122). Im Experteninterview
     als Flagge plus Emoji genannt (E-Mail vom 15.11.2026). Den Kothaufen neben
     dem Saftpäckchen belegt RIAS (S. 28), neben der Fahne nur Schnabel & Berendsen
     (2024, S. 13) ohne zweite Quelle, deshalb steht er hier nicht im Titel. */
  { t: "Israelfahne neben Ratte oder Schwein", c: "zeichen", f: "kontext", w: "zeichen", src: "RIAS; BfV-L",
    d: "Die Fahne steht in solchen Kommentaren für Jüdinnen und Juden, das Tier daneben wertet sie ab. Die Fahne allein ist kein Code, erst die Kombination macht sie dazu." },
  /* Hakennase: 16.11.2026 Nasen- und Pinocchio-Emoji ergänzt (Salhi & Goldhorn,
     2025, S. 122, 124–126; Lorenz, 2025, S. 274). */
  { t: "Hakennase / 👃 / 🤥", c: "zeichen", f: "koerper", w: "zeichen", src: "AAS; REG; SG; LOR",
    d: "Zentrales Merkmal fast jeder antisemitischen Darstellung, von Münzen des 17. Jh. bis zu Stürmer-Karikaturen und heutigen Memes. Macht zugeschriebene Minderwertigkeit körperlich sichtbar. In Kommentaren stehen dafür Nasen- und Pinocchio-Emojis, die auch das Bild vom lügenden Juden aufrufen." },
  /* Neu 07.11.2026: auf TikTok belegt, mit zweiter Quelle bestätigt
     (Schnabel & Berendsen, 2024, S. 14; Ebbrecht-Hartmann, 2024, S. 10). */
  { t: "Filter mit verlängerter Nase", c: "zeichen", f: "koerper", w: "zeichen", src: "BSAF; EH",
    d: "Ein TikTok-Filter verzerrt das Gesicht und verlängert die Nase, dazu läuft das Lied „If I Were a Rich Man“ aus dem Musical „Anatevka“. Zusammen ruft das die alten Bilder von der jüdischen Nase und vom angeblichen jüdischen Reichtum auf." },
  /* Davidstern: 16.11.2026 Belege aus Social Media ergänzt (BSAF, 2026a, S. 19, 22). */
  { t: "Davidstern als Feindmarkierung", c: "zeichen", f: "kontext", w: "zeichen", src: "BfV; REG; BSAF-G",
    d: "Auf Hüten, Stirnen, Flaggen oder Logos angebracht, markiert der Stern den angeblich „wahren Urheber“ hinter einem politischen Geschehen." }
];

/* Kurzbedeutungen für Laufband, Kacheln und Werkzeuge
   (07.11.2026, abends). Jede Kurzbedeutung ist wörtlich aus dem Feld d
   des Eintrags genommen, höchstens gekürzt, mit großem Anfangsbuchstaben
   und Punkt am Ende. Es gibt keine neue Aussage und keinen neuen Code.
   Regel aus dem fachlichen Abgleich vom 25.10.2026: kein Code ohne
   Erklärung. Ins Laufband kommen nur Einträge mit Kurzbedeutung, ohne
   Personennamen (w: "person"), ohne offen Gesagtes (w: "offen") und
   ohne die Kontextstufe.
   16.11.2026: Kurzbedeutungen der herausgenommenen Einträge liegen in
   codes-archiv-2026-11-16.js, die neuen Einträge haben eine Kurzbedeutung
   nach derselben Regel, umbenannte Einträge ihren neuen Schlüssel.
   02.12.2026: Schwere Kurzbedeutungen für 14-Jährige vereinfacht (kurze
   Sätze, Fremdwörter ersetzt oder erklärt). Sie sind damit nicht mehr
   wörtlich aus d, sagen aber dasselbe. Liste alt → neu im Vault:
   „Belegprüfung Geldsack, Schlange und Kurzbedeutungen (2026-12-02)“.
   02.12.2026, nach Ergänzung von Tabelle 5 im Theorieteil: Great Reset,
   das allsehende Auge und Zionazis hier sowie Illuminati, QAnon und Kabale
   in KURZ_LEXIKON sagen jetzt, dass bzw. wann Juden gemeint sind.
   03.12.2026, nach der fachlichen Gegenprüfung vom 02.12.2026: Auge,
   Globalisten, Rotes Dreieck, 🙋 und Goy hier sowie Großer Austausch,
   Illuminati, QAnon, Kabale, Gharqad-Baum und Zionisten in KURZ_LEXIKON
   haben einen Vorbehalt oder eine Korrektur bekommen. Liste alt → neu
   mit Beleg im Vault, im Abschnitt „Korrekturen Website (2026-12-03)“ des
   Berichts „Fachliche Gegenprüfung vor Schultest (2026-12-02)“. */
const KURZ = {
  "Hochfinanz": "Steht für die Behauptung, Juden würden das Geld der ganzen Welt kontrollieren.",
  "Globalisten": "Meint eine angebliche Elite ohne Bindung an Heimat und Kultur, die die einzelnen Staaten schwächen wolle. Als Code sind mit dieser Elite oft Juden gemeint. Ihnen wird unterstellt, sie wollten heimlich die Welt beherrschen.",
  "Ostküste": "Meint New York als Ort der großen Banken und behauptet, Juden würden ihn kontrollieren.",
  "Wall Street": "Das Finanzviertel von New York steht hier für eine angeblich heimatlose, jüdische Geldmacht in aller Welt.",
  "Rothschild": "Der Name einer Bankiersfamilie aus dem 18. und 19. Jahrhundert steht für eine geheime „jüdische Elite“. Sie lenke angeblich Kriege, Krisen und Katastrophen.",
  "Rockefeller": "Die Familie ist nicht jüdisch, wird aber mit den Rothschilds gleichgesetzt. So soll ihr Name für eine angebliche jüdische Geldmacht in der Welt stehen.",
  "Schekel": "So heißt das Geld in Israel. Als Code steht es für „jüdisches“ Geld.",
  "Geldsack- und Geldbündel-Emojis": "Spielen auf die alte Lüge an, Jüdinnen und Juden seien besonders gierig und reich.",
  "Puppenspieler / Marionette": "Behauptet, alle in der Politik seien nur Marionetten. Sie folgten einem „jüdischen Willen“.",
  "Strippenzieher / Drahtzieher": "„Der Jude“ ziehe im Verborgenen die Fäden und lenke so das Weltgeschehen.",
  "Great Reset": "So nannte das Weltwirtschaftsforum einen Plan für die Zeit nach Corona. Umgedeutet wird daraus der Plan einer jüdisch gedachten „Elite“, die Menschheit zu versklaven oder zu vernichten. Ohne Bezug auf Juden oder Israel ist das Wort aber noch nicht antisemitisch. Es kommt auf den Zusammenhang an.",
  "New World Order (NWO)": "Warnt vor einer angeblichen Weltregierung, die alles bestimmen will. Dahinter stünden „jüdische Strippenzieher“.",
  "„Israel kontrolliert die Medien“": "Behauptet, Israel oder „die Zionisten“ steuerten heimlich Medien, Wirtschaft und Regierungen der Welt.",
  "„Inside-Job“ / „falsche Flagge“": "Behauptet, Israel habe den Angriff vom 7. Oktober selbst inszeniert.",
  "„Goy“ / „guter Goy“": "„Goy“ ist das hebräische und jiddische Wort für Nichtjuden. Ein „guter Goy“ sei, wer sich von Juden lenken und täuschen lässt.",
  "Adrenochrom": "Gemeint ist eine erfundene Droge, die jung halten soll. Sie werde angeblich aus dem Blut gequälter Kinder gewonnen. Das ist die alte Ritualmordlegende in neuer Form.",
  "Das allsehende Auge": "Das Auge ist ein Zeichen für Geheimbünde. In antisemitischen Posts kann es für die Illuminati stehen und damit für die Lüge, Juden würden sich heimlich verschwören, um die Welt zu beherrschen. Für sich allein ist das Auge kein antisemitisches Zeichen. Es kommt auf den Zusammenhang an.",
  "Pest / Geschwür / Krebs": "Vergleicht Jüdinnen und Juden mit einer Krankheit. Sie sollen als tödliche Gefahr für das eigene Volk erscheinen.",
  "Virus / Bazillus / #Covid1948": "Stellt Israel als Virus dar. Die 1948 steht für das Jahr, in dem Israel gegründet wurde.",
  "Krake": "Die Krake ist eines der häufigsten Hetzbilder. Ihre Fangarme umschlingen die ganze Erde. So soll das Bild zeigen, Juden beherrschten heimlich die Welt.",
  "Ratte / 🐀": "Stellt Jüdinnen und Juden als ekelhafte Schädlinge dar, die Krankheiten übertragen.",
  "Parasiten / Flöhe / Ungeziefer": "Stellt Juden als Schmarotzer dar, die von anderen Völkern leben und ihnen schaden.",
  "Kakerlake / 🪳": "Steht in Kommentaren statt des Wortes Juden.",
  "Vampir / 🧛": "Ruft das antisemitische Bild vom „Blutsauger“ auf, der von anderen lebt.",
  "Schuldkult": "Macht das Erinnern an die Verbrechen der Nazis schlecht. Es sei aufgezwungen und übertrieben. Manchmal heißt es dazu, „die Juden“ würden von diesem „Schuldkult“ profitieren.",
  "Schlussstrich": "Fordert, dass man aufhört, sich mit der Zeit der Nazis zu beschäftigen. Manchmal heißt es sogar, „die Juden“ würden den Schlussstrich verhindern, weil sie vom „Schuldkult“ profitieren.",
  "Holocaust-Religion": "Stellt das Erinnern an den Holocaust als Glauben ohne Fakten dar, den niemand hinterfragen dürfe.",
  "Psychologischer Völkermord": "Behauptet, das Erinnern sei das eigentliche Verbrechen, begangen an „den Deutschen“. So werden Täter zu Opfern gemacht.",
  "Muh 6 Gorillion": "Verhöhnt die rund sechs Millionen Ermordeten. Die absichtlich falsche Schreibweise soll die Zahl lächerlich machen.",
  "271k / 271.000 / 271": "Behauptet, in den Konzentrations- und Vernichtungslagern seien „nur“ 271.000 Menschen gestorben. Das ist Holocaustleugnung, denn ermordet wurden rund sechs Millionen Jüdinnen und Juden.",
  "ZOG / ZORG / JOG": "Die Abkürzungen stehen für eine „zionistisch“ oder „jüdisch besetzte Regierung“. Sie behaupten, westliche Regierungen seien Marionetten von Juden.",
  "IsraHell": "Verbindet Israel mit „Hell“, dem englischen Wort für Hölle. So wird der Staat als das absolut Böse dargestellt.",
  "Rotes Dreieck": "Die Hamas markiert damit seit Ende 2023 in ihrer Propaganda, wen sie angreifen will. Im Netz steht es auch in Drohnachrichten an Jüdinnen und Juden und markiert sie so als Ziel. Manche benutzen es aber nur als Zeichen des Protests für die Palästinenser. Nicht jedes rote Dreieck ist also eine Drohung, es kommt auf den Zusammenhang an.",
  "Kindermörder Israel": "Überträgt die alte Ritualmordlegende auf Israel. Israel töte palästinensische Kinder mit Absicht.",
  "Organraub-Vorwurf": "Behauptet, Israel habe es auf die Organe palästinensischer Kinder abgesehen.",
  "Zionazis": "Setzt die Politik Israels mit der Politik der Nazis gleich. Das Wort meint dabei auch Jüdinnen und Juden insgesamt. So werden ausgerechnet die Opfer des Holocaust zu Tätern gemacht.",
  "(((Echo)))": "Dreifache Klammern markieren Personen, Firmen, Organisationen oder Gruppen als „jüdisch“, ohne es auszusprechen.",
  "Saftpäckchen / Juice / 🧃": "„Juice“ klingt fast wie „Jews“, das englische Wort für Juden. Deshalb steht das Saftpäckchen in Kommentaren für Jüdinnen und Juden, ohne dass das Wort dasteht. So kommt Hetze gegen sie leichter an den Filtern der Plattformen vorbei.",
  "109 / 110": "Behauptet, Jüdinnen und Juden seien aus 109 Ländern vertrieben worden. Die 110 fordert offen, sie auch aus dem Land zu vertreiben, in dem sie heute leben.",
  "88": "Steht für „Heil Hitler“, weil H der achte Buchstabe des Alphabets ist.",
  "„der Maler“ / „Austrian Painter“": "Deckname für Adolf Hitler, nach seiner frühen Tätigkeit als Maler.",
  "Person mit erhobener Hand / 🙋": "Die Person, die den rechten Arm hebt, kann in Kommentaren für den Hitlergruß stehen. Was ein Emoji bedeutet, hängt aber vom Zusammenhang ab.",
  "Seife / 🧼": "Verhöhnt die Ermordeten des Holocaust.",
  "Feuer / 🔥": "Unter Beiträgen zu Jüdinnen und Juden steht das Feuer für die Lager des Holocaust und ihre Öfen.",
  "Israelfahne neben Ratte oder Schwein": "Die Fahne steht in solchen Kommentaren für Jüdinnen und Juden, das Tier daneben wertet sie ab.",
  "Hakennase / 👃 / 🤥": "Eine große, krumme Nase in Hetzbildern soll Juden als minderwertig zeigen."
};

/* Einfache Kurzbedeutungen nur für das Lexikon (02.12.2026), für Einträge
   ohne Eintrag in KURZ. Bisher stand dort der erste Satz aus d. Sie sind
   für die 9. Klasse vereinfacht, die Bedeutung bleibt wie in d, es gibt
   keine neue Aussage. Sie stehen bewusst nicht in KURZ, damit das Laufband
   dieselben Codes zeigt wie bisher. Liste alt → neu im Vault: „Belegprüfung
   Geldsack, Schlange und Kurzbedeutungen (2026-12-02)“. */
const KURZ_LEXIKON = {
  "BlackRock": "Der Name einer großen Firma, die Geld anlegt, wird als Code benutzt. Er steht dann für die Behauptung, Juden würden das Geld der Welt kontrollieren.",
  "Geldjude / Wucherer": "Das Hetzbild zeigt Juden als gierige Ausbeuter. Dazu gehören Geldsäcke, Dollarzeichen und ein dicker Mann neben dünnen, ausgebeuteten Menschen.",
  "Großer Austausch / Umvolkung": "Behauptet, eine Elite wolle die weiße Bevölkerung durch Einwanderung ersetzen. Mit der Elite sind oft Juden gemeint.",
  "Illuminati": "Der Geheimbund wurde 1776 gegründet und 1785 verboten. Sein Name steht heute für eine erfundene, geheime Weltregierung. In antisemitischen Kreisen ist damit die Lüge gemeint, Juden würden sich heimlich verschwören, um die Welt zu beherrschen. Wer von Illuminati redet, meint aber nicht immer Juden. Es kommt auf den Zusammenhang an.",
  /* 03.12.2026: „Admin“ hier und nicht in KURZ, weil das Wort meistens
     harmlos ist und ohne Zusammenhang nicht in einem Laufband stehen soll. */
  "Admin": "Unter Beiträgen von meist orthodoxen Juden kann „Admin“ zusammen mit einer Bitte stehen. Damit wird die Lüge angedeutet, Juden hätten Einfluss auf Geld, Politik und das Leben anderer. Fast überall im Netz meint „Admin“ aber einfach die Person, die einen Account oder eine Gruppe verwaltet. Es kommt also auf den Zusammenhang an.",
  "Protokolle der Weisen von Zion": "Der gefälschte Text wurde Anfang des 20. Jahrhunderts verbreitet. Er behauptet, Juden hätten einen Plan, die Welt zu beherrschen.",
  "QAnon / WWG1WGA": "Die Erzählung behauptet, eine Elite bete den Teufel an und entführe, quäle und töte Kinder. Das ist die alte Lüge vom Ritualmord in neuer Form, und mit der Elite sind oft Juden gemeint. Viele Anhänger streiten das allerdings ab.",
  "Kabale": "Das Wort kommt aus der jüdischen Mystik. Heute meint es böse „Drahtzieher“, die angeblich Kinder entführen und quälen. Antisemiten meinen damit Juden. Im Deutschen heißt Kabale aber auch einfach Intrige, und im Englischen heißt „cabal“ eine kleine, mächtige Gruppe. Ob Juden gemeint sind, zeigt deshalb erst der Zusammenhang.",
  "Ritualmordlegende": "Der falsche Vorwurf lautet, Juden töteten christliche Kinder, um ihr Blut zu benutzen.",
  "Okkulte Kinderopfer": "Steht für die Behauptung, „jüdische Kreise“ quälten und töteten nichtjüdische Kinder bei Ritualen für den Teufel.",
  "Satan / Teufel / kleiner Satan / 😈": "Setzt Jüdinnen und Juden mit dem Teufel gleich. Dieses Bild kommt aus dem Christentum.",
  "Spinne": "Das Netz der Spinne steht für Kontrolle. Ihr Blick voller Begierde soll Juden außerdem als sexuelle Bedrohung zeigen.",
  "Schwein / Judensau / 🐷": "Verhöhnt Juden mit einem Tier, das sie nach ihren religiösen Regeln nicht essen dürfen.",
  "Hund": "Stellt Juden als minderwertig dar. Das Bild hat eine lange Geschichte und wurde bei Angriffen auf Juden in Palästina in den 1920er- und 1930er-Jahren benutzt.",
  "Gharqad-Baum": "Der Baum kommt aus einer religiösen Erzählung über das Ende der Welt. Dort heißt er „Baum der Juden“, weil er sie dann schütze. In der Erzählung kommt es am Ende zu einem Kampf, in dem sich Juden hinter Bäumen und Steinen verstecken, die sie aber verraten. Antisemitisch ist das Bild, weil es Juden als Feinde zeigt, denen ihr Untergang vorhergesagt ist. So kann es die Hemmschwelle für Gewalt gegen sie senken.",
  "Umerziehung": "Das Wort soll an Gehirnwäsche erinnern. Es behauptet, die Deutschen würden bis heute manipuliert, damit ihr „natürliches“ Gefühl für die eigene Nation verschwindet.",
  "Holohoax / 6-Millionen-Lüge / Auschwitzlüge": "Behauptet offen, den Holocaust habe es nicht gegeben.",
  "„Auschwitz = Gaza“": "Setzt Israel mit den Nazis und Gaza mit dem Vernichtungslager Auschwitz gleich.",
  "Zionisten / ZiOS": "Zionisten sind eigentlich Menschen, die einen jüdischen Staat befürworten. Als Code wird das Wort abwertend als Ersatz für „die Israelis“ oder „die Juden“ benutzt.",
  "Apartheidstaat / Unrechtsstaat": "Behauptet, Israel sei grundsätzlich kein Rechtsstaat und keine Demokratie. Der Begriff allein ist noch kein Antisemitismus, entscheidend ist der Zusammenhang.",
  "Krebsgeschwür (auf Israel bezogen)": "Islamistische Regierungen und Gruppen nennen Israel so. Gemeint ist, der Staat müsse wie ein Geschwür „entfernt“ werden.",
  "From the river to the sea": "Viele Fachstellen lesen die Parole so, dass es Israel nicht mehr geben soll. Deutsche Gerichte haben sie teils als strafbar bewertet.",
  "Stop doing what Hitler did to you": "Unterstellt Jüdinnen und Juden, sie hätten aus dem Holocaust nichts gelernt und täten heute dasselbe. So werden Opfer zu Tätern gemacht.",
  "6MWE": "Kurz für „6 Million Wasn't Enough“, also „6 Millionen waren nicht genug“. Das verhöhnt die Opfer des Holocaust und fordert offen einen neuen Völkermord.",
  "Davidstern als Feindmarkierung": "Der Stern wird auf Hüte, Stirnen, Flaggen oder Logos gesetzt. So soll er zeigen, wer angeblich wirklich hinter einem politischen Ereignis steckt."
};

/* Die vier Plakate (01.12.2026). Label und Satz stehen wörtlich wie auf
   den A3-Plakaten (PDF vom 01.12.2026). t verweist auf den Eintrag in
   CODES, seite auf den Ordner, auf den der QR-Code des Plakats zeigt.
   Das einfache Lexikon zeigt bei diesen Einträgen den Plakatsatz als
   Bedeutung und verlinkt die Plakatseite. Die Belege zu Geldsack und
   Schlange sind am 02.12.2026 am Original geprüft, beide Plakatsätze sind
   belegt (Bericht im Vault: „Belegprüfung Geldsack, Schlange und
   Kurzbedeutungen (2026-12-02)“). */
const PLAKATE = [
  { t: "Saftpäckchen / Juice / 🧃", seite: "saftpaeckchen/", emo: "🧃",
    label: "Begriffsersetzung",
    satz: "Im Netz kann das Saftpäckchen „Jews“ meinen, weil „juice“ fast gleich klingt.",
    src: "Bundesverband RIAS 2026, S. 28; Salhi & Goldhorn 2025, S. 125" },
  { t: "Ratte / 🐀", seite: "ratte/", emo: "🐀",
    label: "Abwertendes Bild",
    satz: "Im Netz kann die Ratte Jüdinnen und Juden als Schädlinge darstellen.",
    src: "BfV 2026, S. 55; Bundesverband RIAS 2026, S. 29; Becker et al. 2024, S. 77" },
  { t: "Geldsack- und Geldbündel-Emojis", seite: "geldsack/", emo: "💰",
    label: "Optisches Zeichen",
    satz: "Im Netz kann der Geldsack für das Bild von geldgierigen Jüdinnen und Juden stehen.",
    src: "Schnabel & Berendsen 2024, S. 26; Bundesverband RIAS 2026, S. 28; Lorenz 2025, S. 273–274" },
  { t: "Schlange / 🐍", seite: "schlange/", emo: "🐍",
    label: "Abwertendes Bild",
    satz: "Im Netz kann die Schlange Jüdinnen und Juden als hinterlistig darstellen.",
    src: "Becker et al. 2024, S. 101; Salhi & Goldhorn 2025, S. 125" }
];

/* Vier ausgedachte Beiträge im TikTok-Stil (02.12.2026).
   Dustyn: „Beiträge nehmen, die näher an der Realität dran sind, also eher
   so Richtung TikTok“. Jeder Beitrag ist AUSGEDACHT: Text, Handle, Uhrzeit
   und Herzen sind erfunden, es gibt kein echtes Vorbild und kein Zitat aus
   den Reports. Form und Sprache folgen den Mustern, die die Bildungsstätte
   Anne Frank (BSAF) beschreibt, die Codes stammen nur aus CODES.
   Felder:
   format   „Bildunterschrift“ oder „Kommentar“
   kontext  Zeile über dem Beitrag, wo er steht
   zeit     Uhrzeit wie in der App („vor 3 Std.“)
   herzen   Herz-Zähler, erfunden
   antw     Zahl der Antworten oder Kommentare, erfunden
   parts    Text und Codes. Jeder Code trägt lex, den Titel t seines
            Eintrags in CODES. app.js holt daraus Werkzeug und Bedeutung,
            damit der Scan genau das sagt, was im Lexikon steht. src nennt
            die Belege mit Seite.
   Die alte Fassung mit vier Fließtext-Posts und 19 Codes steht im Vault:
   „Website – Neue Beispielposts im TikTok-Stil (2026-12-02)“. */
const POSTS = [
  /* 1 Verschwörungserzählung. Abgeleitet aus: Ideologie als „Beifang“ von
     Fitness- und Ernährungsinhalten, eine jüdisch markierte Elite mache die
     Leute mit Essen krank (BSAF 2026a, S. 14, 36); „offene Fragen“, die
     keine sind, nach dem „Just Asking Questions“-Prinzip (BSAF 2025, S. 12);
     Geldsack-Emojis und Rothschild in Kommentaren (Schnabel & Berendsen 2024,
     S. 26, 27); „Marionetten“ (BfV 2026, S. 35, 37; AAS 2021, S. 8 f.,
     korrigiert am 03.12.2026, weil Schnabel & Berendsen 2024, S. 29 das Wort
     nur für linke Israelis nennt); Hashtags als Träger (BSAF 2026a, S. 28, 33).
     03.12.2026: Alle vier Gegenreden enden mit einem Sicherheitshinweis
     (BSAF 2023, S. 38 f.). */
  {
    handle: "@zuckerfrei.und.wach",
    meta: "Ausgedacht, Muster: Verschwörungserzählung",
    format: "Bildunterschrift",
    kontext: "Bildunterschrift zu einem Fitness-Video",
    zeit: "vor 2 Tagen",
    herzen: "8.412",
    antw: 316,
    reply: "Hier kommt eine Verschwörungserzählung als Beifang zum Fitness-Tipp. „Ich stell ja nur Fragen“ ist dabei ein bekannter Trick, weil die Frage den Verdacht schon mitliefert. Geldsäcke und der Name Rothschild zeigen dann, wer angeblich hinter allem steckt, nämlich Jüdinnen und Juden. Den Account überzeugst du wahrscheinlich nicht, die anderen unter dem Video lesen deine Antwort aber mit. Du musst trotzdem nicht antworten, denn Melden und Blockieren reicht auch.",
    replySrc: "BSAF 2026a, S. 14; BSAF 2025, S. 12; Schnabel & Berendsen 2024, S. 26 f.; BSAF 2023, S. 38 f.",
    parts: [
      { txt: "tag 47 ohne zucker 💪 mal ehrlich, wer verdient eigentlich an eurem fast food? 🤔 schaut mal nach, wem die großen konzerne gehören " },
      { mark: "💰💰", lex: "Geldsack- und Geldbündel-Emojis",
        src: "Schnabel & Berendsen 2024, S. 26; Bundesverband RIAS 2026, S. 28; Lorenz 2025, S. 273–274" },
      { txt: " die politiker sind eh nur " },
      { mark: "marionetten", lex: "Puppenspieler / Marionette",
        src: "BfV 2026, S. 35, 37; AAS 2021, S. 8 f." },
      { txt: ". ich stell ja nur fragen 🤷 " },
      { mark: "#greatreset", lex: "Great Reset",
        src: "BfV S. 39; AAS S. 8" },
      { txt: " " },
      { mark: "#rothschild", lex: "Rothschild",
        src: "BfV S. 34 f.; AAS S. 24; Schnabel & Berendsen 2024, S. 27" },
      { txt: " #wachbleiben" }
    ]
  },
  /* 2 Schuldabwehr. Abgeleitet aus: „271K“ besonders häufig in den
     Kommentarspalten von Gedenkstätten, Streit bringt Reichweite (BSAF 2025,
     S. 10 f.); „Schuldkult“ als Kampfbegriff im Netz (BSAF 2025, S. 6, 17);
     Holocaustleugnung mit Tränenlach-Emojis (BSAF 2025, S. 35); Abwehr als
     Witz, „war ja nur witzig gemeint“ (BSAF 2023, S. 29 f.). */
  {
    handle: "@gestern.war.gestern_08",
    meta: "Ausgedacht, Muster: Schuldabwehr",
    format: "Kommentar",
    kontext: "Kommentar unter dem Video einer KZ-Gedenkstätte",
    zeit: "vor 5 Std.",
    herzen: "214",
    antw: 12,
    reply: "Die Zahl 271k ist eine Lüge, die den Holocaust kleinrechnen soll, denn ermordet wurden rund sechs Millionen Jüdinnen und Juden. Solche Kommentare stehen besonders oft unter Videos von Gedenkstätten, weil Streit dort Reichweite bringt. Erinnern soll übrigens verhindern, dass so etwas wieder passiert. Und „war nur Spaß“ ändert daran gar nichts, auch Witze verschieben Grenzen. Du musst nicht antworten, denn Melden und Blockieren reicht auch.",
    replySrc: "BSAF 2025, S. 10 f.; Amadeu Antonio Stiftung, nichts-gegen-juden.de; AAS S. 31; BSAF 2023, S. 29, 38 f.",
    parts: [
      { txt: "schon wieder dieses thema 🙄 ich war nicht dabei, also hört auf mit dem " },
      { mark: "schuldkult", lex: "Schuldkult",
        src: "BfV S. 59; AAS S. 31; BSAF 2025, S. 6" },
      { txt: ". irgendwann braucht es auch mal nen " },
      { mark: "schlussstrich", lex: "Schlussstrich",
        src: "AAS S. 30 f.; Ebbrecht-Hartmann 2024, S. 16" },
      { txt: ". und rechnet mal selbst nach, waren eh nur " },
      { mark: "271k", lex: "271k / 271.000 / 271",
        src: "BfV S. 62; Salhi & Goldhorn 2025, S. 135; BSAF 2025, S. 10 f." },
      { txt: " 😂 chillt, war nur spaß" }
    ]
  },
  /* 3 Israelbezogen. Abgeleitet aus: die Formel „nichts gegen Juden, nur
     gegen Zionist*innen“ (BSAF 2026a, S. 50 f.); „Zios“ als Slang (ebd.,
     S. 25, 62) und Kommentare, die das Video zuspitzen (ebd., S. 20);
     den „Zionisten“ unterstellte Kontrolle der Medien (Schnabel & Berendsen
     2024, S. 15, 29); „Israhell“ als Slang (BSAF 2026a, S. 25);
     #KindermoerderIsrael als Hashtag (Schnabel & Berendsen 2024, S. 14 f.). */
  {
    handle: "@ehrlich.gesagt.99",
    meta: "Ausgedacht, Muster: israelbezogen",
    format: "Kommentar",
    kontext: "Kommentar unter einem Nachrichtenvideo zum Nahostkonflikt",
    zeit: "vor 1 Std.",
    herzen: "1.093",
    antw: 48,
    /* 18.12.2026: „passiert ständig, auch in Israel selbst“ und „ist schrecklich“ entfernt,
       weil die Arbeit dafür keinen Beleg hat. Kritik am militärischen Handeln Israels
       ist nach der Arbeit kein Code (BA, S. 2 und 19). */
    reply: "Israels Regierung zu kritisieren ist okay. Hier wird allerdings nur das Wort ausgetauscht, weil „Zios“ im Netz als Schimpfwort für Jüdinnen und Juden dient. Wer behauptet, sie würden heimlich die Nachrichten steuern, erzählt den alten Mythos von der geheimen jüdischen Macht weiter. Auch das militärische Handeln Israels darf man kritisieren. „Kindermörder“ unterstellt aber, Israel töte Kinder mit Absicht, und holt damit eine Lüge aus dem Mittelalter zurück, die Ritualmordlegende. Du musst nicht antworten, denn Melden und Blockieren reicht auch.",
    replySrc: "Amadeu Antonio Stiftung, nichts-gegen-juden.de; BSAF 2026a, S. 25, 50; Schnabel & Berendsen 2024, S. 14, 29; BfV S. 61, 67; AAS S. 18 f.; BSAF 2023, S. 38 f.",
    parts: [
      { txt: "bevor jemand heult: hab kein problem mit juden, nur mit den " },
      { mark: "zios", lex: "Zionisten / ZiOS",
        src: "BfV S. 65; AAS S. 14 f.; BSAF 2026a, S. 25, 62" },
      { txt: " 🙄 " },
      { mark: "die bestimmen doch eh, was in den news läuft", lex: "„Israel kontrolliert die Medien“",
        src: "Schnabel & Berendsen 2024, S. 15, 29; BfV S. 12" },
      { txt: " 📺 " },
      { mark: "#israhell", lex: "IsraHell",
        src: "BfV S. 69; BSAF 2026a, S. 25" },
      { txt: " " },
      { mark: "#kindermörderisrael", lex: "Kindermörder Israel",
        src: "BfV S. 67; AAS S. 18 f.; Schnabel & Berendsen 2024, S. 14 f." }
    ]
  },
  /* 4 Zahlen- und Zeichencodes. Abgeleitet aus: Codes und Emojis in den
     Kommentaren unter dem Video eines jüdischen Influencers, der zeigen will,
     dass Juden ganz normale Menschen sind (Schnabel & Berendsen 2024, S. 26);
     Kommentare als „Witz“ mit Emojis und Codes gegen Wortfilter (BSAF 2023,
     S. 29 f.); „juice“ und das Saftpäckchen als Algospeak (BSAF 2026a,
     S. 53); 🙋 als Hitlergruß (BSAF 2024a, S. 33); abstreitbare Anspielung,
     „plausible deniability“ (BSAF 2024a, S. 40). */
  {
    handle: "@nix.ernst.gemeint",
    meta: "Ausgedacht, Muster: Zahlen- und Zeichencodes",
    format: "Kommentar",
    kontext: "Kommentar unter einem Video über jüdisches Leben",
    zeit: "vor 3 Std.",
    herzen: "57",
    antw: 9,
    reply: "Auf solche Codes musst du nicht inhaltlich antworten, weil es da nichts zu widerlegen gibt. Das Saftpäckchen steht hier für „Jews“, und die Person mit erhobener Hand steht hier für den Hitlergruß. Die 109 stellt Juden so hin, als seien sie überall schädlich und deshalb zu Recht vertrieben worden. Die mitgedachte 110 ist eine Drohung. Mach einen Screenshot, dann reicht es, den Kommentar zu melden und den Account zu blockieren. Schreib der Person im Video ruhig etwas Nettes, das brauchen Betroffene nämlich zuerst.",
    replySrc: "BfV S. 19, 55; BSAF 2023, S. 38 f.; BSAF 2026a, S. 53; BSAF 2024a, S. 33",
    parts: [
      { txt: "omg die " },
      { mark: "🧃", lex: "Saftpäckchen / Juice / 🧃",
        src: "Bundesverband RIAS 2026, S. 28; Salhi & Goldhorn 2025, S. 125; BSAF 2026a, S. 53" },
      { txt: " sind echt überall 😂 " },
      { mark: "109", lex: "109 / 110",
        src: "BfV S. 55" },
      { txt: " länder können sich nicht irren 🤷 wer’s checkt, checkt’s " },
      { mark: "🙋", lex: "Person mit erhobener Hand / 🙋",
        src: "BSAF 2024a, S. 33; Lorenz 2025, S. 273 f." }
    ]
  }
];

/* Häufige Fragen. Kurz gehalten, jede Antwort belegt. */
/* 03.12.2026: Auf der Startseite stehen nur die drei Fragen mit „kurz“,
   offen und ohne Aufklappen. „kurz“ ist die lange Antwort, gekürzt, ohne
   neue Aussage. Die übrigen drei Fragen stehen nicht mehr auf der Seite,
   weil So geht's, Und jetzt? und Wie das funktioniert dasselbe sagen
   (siehe README, „Gekürzt am 2026-12-03“). */
const FAQ = [
  { q: "Darf man Israel denn nicht kritisieren?",
    kurz: "Doch. Antisemitisch wird es, wenn man den Staat angreift, nur weil es ihn gibt, alte Feindbilder auf ihn überträgt oder „die Juden“ insgesamt verantwortlich macht.",
    a: "Doch. Das passiert ständig, auch in Israel selbst. Antisemitisch wird es, wenn man den Staat angreift, nur weil es ihn gibt, alte Feindbilder auf ihn überträgt oder „die Juden“ insgesamt verantwortlich macht. Und „man darf ja nichts sagen“ ist ein alter Satz der radikalen Rechten. Wer ihn sagt, macht sich zum Opfer eines Redeverbots, das es nicht gibt.",
    src: "Amadeu Antonio Stiftung, nichts-gegen-juden.de" },

  { q: "Ich habe jüdische Freunde, dann bin ich doch kein Antisemit.",
    kurz: "Freundschaften sagen nichts darüber, was jemand denkt. Antisemitismus ist eine Ideologie und hängt nicht an einzelnen Menschen.",
    a: "Freundschaften sagen nichts darüber, was jemand denkt. Antisemitismus ist eine Ideologie und hängt nicht an einzelnen Menschen. Die Soziologin Julia Bernstein nennt den Satz eine Abwehrstrategie: Wer merkt, dass die eigene Aussage problematisch ist, schiebt vorher die jüdischen Freunde vor. So soll das Unsagbare sagbar werden.",
    src: "Julia Bernstein, zit. n. nichts-gegen-juden.de" },

  { q: "Ist Antisemitismus nicht vor allem ein Problem von rechts?",
    /* 03.12.2026, Zusammenführung mit main: „a“ und „src“ von main
       (fachliche Gegenprüfung, „Teile der linken Szene“, BfV-Lagebild
       2022/23). „kurz“ aus dem Redesign an main angeglichen, die
       „christlichen Fundamentalisten“ und „Linke“ sind gestrichen. */
    kurz: "Nein. Antisemitismus verbindet Rechtsextreme, Verschwörungsgläubige, Islamisten und Teile der linken Szene und reicht vom Rand bis in die Mitte.",
    a: "Nein. Antisemitismus verbindet Gruppen, die sonst wenig teilen: Rechtsextreme, Verschwörungsgläubige, Islamisten und Teile der linken Szene. Er reicht vom Rand bis in die Mitte. Antisemitismus, der die Erinnerung an den Holocaust abwehrt, gibt es links wie rechts.",
    src: "BfV S. 15–17; BfV, Lagebild Antisemitismus 2022/23, S. 7, 55, 101; Leipziger Autoritarismus-Studie 2024" },

  { q: "Wird da nicht viel hineininterpretiert?",
    a: "Berechtigte Frage. Deshalb entscheidet nie ein einzelnes Wort. Es kommt darauf an, wo etwas steht, wer es sagt, an wen und was vorausgesetzt wird. Ein starkes Zeichen ist, wenn mehrere Codes zusammenkommen. Allein kommen sie fast nie.",
    src: "BfV, „Codes erkennen und einordnen“, S. 21" },

  { q: "Warum reicht es nicht, einfach Fakten zu nennen?",
    a: "Weil Verschwörungserzählungen sich gegen Fakten abschotten: Jeder Gegenbeweis gilt als gefälscht. Mit Argumenten allein kommst du da nicht weiter.",
    src: "Amadeu Antonio Stiftung, nichts-gegen-juden.de" },

  { q: "Woran erkenne ich einen Code, der in keiner Liste steht?",
    a: "An der Machart. Es sind immer dieselben sechs Werkzeuge: vage Anspielung, ein Name für die ganze Gruppe, harmlos klingende Ersatzwörter, abwertende Bilder, Zahlencodes und optische Zeichen. Wer die kennt, braucht keine vollständige Liste. Die gibt es sowieso nicht, weil ständig neue Codes entstehen.",
    src: "BfV, „Werkzeugkasten der Umwegkommunikation“, S. 71 f." }
];

/* Wie Propaganda arbeitet — vier Mechanismen. */
const MECHANIK = [
  { h: "Verzerrung",
    p: "Eine komplizierte Lage wird auf eine einzige Ursache runtergebrochen. Fühlt sich wie Durchblick an, ist aber das Gegenteil.",
    src: "BfV, „Erklärungsfunktion“, S. 27 u. 51" },
  { h: "Emotion",
    p: "Zielt am Verstand vorbei. Löst Angst, Wut oder Ekel aus. Manchmal auch das gute Gefühl, mehr zu wissen als andere.",
    src: "BfV, „Was Codes mit den Rezipierenden machen“, S. 73" },
  { h: "Wiederholung",
    p: "Je öfter du etwas siehst, desto normaler wirkt es. Reichweite ist kein Nebeneffekt, sondern der Zweck.",
    src: "BfV, „Erhöhung der Reichweite“, S. 19" },
  { h: "Feindbild",
    p: "Eine Gruppe wird als schuldig markiert. Das schweißt die eigene Gruppe zusammen und senkt die Hemmschwelle für Angriffe.",
    src: "BfV S. 29; AAS S. 6" }
];

/* Zahlen, die die Relevanz belegen — jede mit Herkunft. */
/* 03.12.2026: Auf der Startseite stehen die zwei Zahlen. „kurz“ lässt die
   Deutung weg, „aus“ nimmt den Eintrag von der Startseite (die Aussage
   steht in der Frage „Problem von rechts?“). */
const FACTS = [
  { n: "15,6 %",
    p: "der Menschen in Deutschland übertragen ihre Ablehnung von Israels Politik auf „die Juden“.",
    src: "Leipziger Autoritarismus-Studie 2024, zit. n. BfV S. 16" },
  { n: "22,7 %",
    p: "stimmen zu, Israels Politik in Palästina sei so schlimm wie die der Nazis im Zweiten Weltkrieg. Der Vergleich dreht Täter und Opfer um und soll von deutscher Schuld ablenken.",
    kurz: "stimmen zu, Israels Politik in Palästina sei so schlimm wie die der Nazis im Zweiten Weltkrieg.",
    src: "Leipziger Autoritarismus-Studie 2024, zit. n. BfV S. 16" },
  { n: "Links wie rechts", aus: true,
    p: "Antisemitismus, der die Erinnerung an den Holocaust abwehrt, gibt es überall. Egal, ob sich jemand links oder rechts sieht. Das ist kein Randproblem.",
    src: "Decker/Kiess/Brähler 2024, zit. n. BfV S. 16" }
];

/* Was man konkret tun kann. Handlungswissen, keine Appelle. */
/* 03.12.2026: Auf der Startseite steht je Schritt nur „kurz“, ein Satz
   aus dem Text darunter. */
const ACTIONS = [
  { h: "Nicht weiterleiten", kurz: "Screenshot statt Teilen.",
    p: "Auch nicht, um dich aufzuregen. Jeder Repost bringt Reichweite, und genau darum geht es. Screenshot statt Teilen.",
    src: "BfV, „Erhöhung der Reichweite“, S. 19" },
  { h: "Belegen", kurz: "Screenshot mit Datum, Profilname und dem, was drumherum steht.",
    p: "Screenshot mit Datum, Profilname und dem, was drumherum steht. Ohne Kontext kann später niemand etwas damit anfangen.",
    src: "Bundesverband RIAS, report-antisemitism.de" },
  { h: "Kontext prüfen", kurz: "Schau, wo es steht, wer es schreibt, an wen und ob mehrere Codes zusammenkommen.",
    p: "Ein einzelnes Wort beweist nichts. Schau, wo es steht, wer es schreibt, an wen und ob mehrere Codes zusammenkommen.",
    src: "BfV, „Codes erkennen und einordnen“, S. 21" },
  { h: "Widersprechen, nicht diskutieren", kurz: "Sag kurz, was du siehst.",
    p: "Sag kurz, was du siehst. Lass dich nicht in eine Diskussion ziehen. Reine Fakten helfen gegen Verschwörungserzählungen nicht.",
    src: "Amadeu Antonio Stiftung, nichts-gegen-juden.de" },
  { h: "Hilfe holen", kurz: "Sprich mit einer Lehrkraft, einer Vertrauensperson oder einer Meldestelle.",
    p: "Du musst das nicht allein regeln. Sprich mit einer Lehrkraft, einer Vertrauensperson oder einer Meldestelle. Wenn du selbst betroffen bist, kannst du dir Beratung holen.",
    src: "RIAS; BfV-Hinweistelefon" }
];

const QUIZ = [
  {
    q: "Die Hochfinanz an der Ostküste zieht mal wieder die Fäden.",
    ctx: "Kommentar unter einem Zeitungsartikel zur Inflation",
    a: "code",
    why: "Drei Codes in einem Satz. „Hochfinanz“ und „Ostküste“ stehen verschlüsselt für „die Juden“, „die Fäden ziehen“ ruft das Bild vom Puppenspieler auf. Laut BfV ist genau diese Häufung ein starkes Zeichen. Codes kommen selten allein.",
    src: "BfV, Kap. 2.1; AAS S. 10 f."
  },
  {
    q: "Die Entscheidung der israelischen Regierung halte ich für falsch.",
    ctx: "Wortmeldung in einer Podiumsdiskussion",
    a: "ok",
    why: "Kritik an einer konkreten Entscheidung. Es geht nicht um „die Juden“, und es werden keine antisemitischen Bilder benutzt. Sachliche Kritik an israelischer Politik ist kein Antisemitismus.",
    src: "IHRA-Arbeitsdefinition; REG S. 8 f."
  },
  {
    q: "Interessant, wem die (((Medienhäuser))) so gehören.",
    ctx: "Antwort in einem Diskussionsforum",
    a: "code",
    why: "Die drei Klammern markieren eine Gruppe als jüdisch. Der Satz selbst behauptet nichts, wofür man belangt werden könnte. Die ganze Botschaft steckt in der Schrift. So funktioniert Kommunikation über Umwege.",
    src: "BfV, Exkurs „(((echoing)))“, S. 32"
  },
  {
    q: "109",
    ctx: "Kommentar unter dem Beitrag einer jüdischen Gemeinde",
    a: "code",
    why: "Die Zahl behauptet, Jüdinnen und Juden seien aus genau 109 Ländern vertrieben worden. Mitgemeint ist die 110: Das Land, in dem sie jetzt leben, soll das nächste sein. Das ist eine Drohung.",
    src: "BfV, S. 55"
  },
  {
    q: "NIE WIEDER … FÜR WEN?",
    ctx: "Aufschrift auf einem Demonstrationsplakat",
    a: "grau",
    why: "Das BfV nennt genau dieses Motiv einen Graubereich. Antisemitisch gelesen benutzt es den Holocaust gegen Israel und stellt Erinnerung als Heuchelei hin. Anders gelesen kritisiert es, dass manche Opfer mehr zählen als andere. Es kommt darauf an, wo es steht, wer es zeigt und was sonst noch zu sehen ist.",
    src: "BfV, Kap. 2.5, Fallbeispiel 2, S. 60 f."
  },
  {
    /* 16.11.2026: „JDN LGN“ (T-Shirt auf einer Demo) und „Wir sind die neuen
       Juden.“ (Kundgebung) durch zwei auf Social Media belegte Codes ersetzt. */
    q: "271k",
    ctx: "Kommentar unter dem TikTok-Video einer jüdischen Creatorin",
    a: "code",
    why: "Die Zahl behauptet, im Holocaust seien „nur“ 271.000 Menschen gestorben. Das ist Holocaustleugnung in Zahlenform. Auf TikTok steht sie oft ohne jede Erklärung unter Beiträgen jüdischer Creator:innen, wer Bescheid weiß, versteht sie trotzdem.",
    src: "Salhi & Goldhorn 2025, S. 135–137; BfV S. 62"
  },
  {
    q: "Guter Goy. Macht genau, was man ihm sagt.",
    ctx: "Kommentar unter dem Post eines Politikers, der sich gegen Antisemitismus ausspricht",
    a: "code",
    why: "„Goy“ ist das hebräische und jiddische Wort für Nichtjuden. Im Netz wird es abwertend benutzt: Ein „guter Goy“ sei, wer sich von Juden lenken und täuschen lässt. Dahinter steckt die Erzählung einer heimlichen jüdischen Macht.",
    src: "Jensen 2025, S. 26; Salhi & Goldhorn 2025, S. 124; BSAF 2026a, S. 36"
  },
  {
    q: "BlackRock hat enormen Einfluss auf die Finanzmärkte.",
    ctx: "Satz aus einer Wirtschaftssendung",
    a: "grau",
    why: "Als Tatsache kein Problem. Zum Code wird der Name erst, wenn er in einer Geschichte über geheime Steuerung steht, neben Wörtern wie „Globalisten“ oder „Hochfinanz“. Kapitalismuskritik wird antisemitisch, wenn sie alles auf eine Gruppe schiebt.",
    src: "BfV Kap. 2.1; AAS S. 10 f."
  }
];

/* 03.12.2026: Auf der Startseite steht je Werkzeug nur „kurz“, eine Zeile
   aus dem Text darunter. Text und Beispiele bleiben hier stehen. */
const TOOLS = [
  { n: "Werkzeug 1", h: "Vage Anspielung", kurz: "Andeutungen, die man nur mit Vorwissen versteht.",
    p: "Andeutungen, die man nur mit Vorwissen versteht. Wörtlich ergeben sie oft keinen Sinn. Aber sie machen Stimmung und säen Verdacht.",
    codes: ["Psychologischer Völkermord", "Schuldkult"] },
  { n: "Werkzeug 2", h: "Personalisierung", kurz: "Ein Name steht für die ganze Gruppe.",
    p: "Ein Name steht für die ganze Gruppe. So wirkt es, als gäbe es eine „jüdische Macht“. Ständig kommen neue Namen dazu.",
    codes: ["Rothschild", "Rockefeller"] },
  /* 16.11.2026: Beispiele auf Social-Media-Codes umgestellt (Soros, Fink
     und JDN LGN sind im Archiv). */
  { n: "Werkzeug 3", h: "Begriffsersetzung", kurz: "Ein belastetes Wort wird durch ein harmlos klingendes ersetzt.",
    p: "Ein belastetes Wort wird durch ein harmlos klingendes ersetzt. Der Satz wirkt unauffällig. Wer widerspricht, bekommt zu hören, er interpretiere zu viel hinein.",
    codes: ["Globalisten", "Saftpäckchen / Juice / 🧃"] },
  { n: "Werkzeug 4", h: "Abwertendes Bild", kurz: "Tier- und Krankheitsbilder sprechen Menschen das Menschsein ab.",
    p: "Tier- und Krankheitsbilder sprechen Menschen das Menschsein ab und machen Angst. Sie legen nahe, man müsse sie „beseitigen“.",
    codes: ["Krake", "Ratte / 🐀", "Kakerlake / 🪳"] },
  { n: "Werkzeug 5", h: "Zahlencode", kurz: "Für Außenstehende bedeuten Zahlen nichts, für Eingeweihte sind sie ein Erkennungszeichen.",
    p: "Zahlen lösen erst mal keine Bilder im Kopf aus. Genau das macht sie wirksam: Für Außenstehende bedeuten sie nichts, für Eingeweihte sind sie ein Erkennungszeichen.",
    codes: ["109 / 110", "271k / 271.000 / 271", "88"] },
  { n: "Werkzeug 6", h: "Optisches Zeichen", kurz: "Verzerrte Körpermerkmale, veränderte Schrift oder Emojis tarnen die Botschaft.",
    p: "Verzerrte Körpermerkmale, veränderte Schrift oder Emojis. Sie tarnen die Botschaft und markieren zugleich. Gleichgesinnte erkennen sich daran.",
    codes: ["(((Echo)))", "Geldsack- und Geldbündel-Emojis", "Seife / 🧼"] }
];

/* Die vier Wirkebenen (BfV S. 73). Seit dem Umbau vom 07.11.2026 als
   Grafik im Abschnitt Werkzeuge. Gedankenstriche durch Satzzeichen ersetzt,
   Inhalt unverändert. Die Zeichen zeigen den Vorgang, kein Motiv aus den
   Codes-Listen (Grundsatz aus dem Briefing für die Icons). */
const LEVELS = [
  { h: "Emotional", p: "Zieht am Verstand vorbei und löst im Unterbewusstsein eine instinktive Reaktion aus: Angst, Wut, Ekel oder das gute Gefühl, ein „Wissender“ zu sein.",
    icon: "ebene-emotional.svg" },
  { h: "Kognitiv", p: "Setzt Deutungsrahmen. Konstruiert Feindbilder, reduziert Komplexität auf gut und böse und untergräbt das Vertrauen in Institutionen.",
    icon: "ebene-kognitiv.svg" },
  { h: "Moralisch", p: "Höhlt demokratische Werte schleichend aus. Entmenschlichung senkt die Hemmschwelle für Beleidigungen und Angriffe und normalisiert Antisemitismus.",
    icon: "ebene-moralisch.svg" },
  { h: "Handlung", p: "Fordert dazu auf, die passive Rolle zu verlassen: Solidarisierung, Parteinahme, im Extremfall Mobilisierung zu unmittelbarer Gewalt.",
    icon: "ebene-handlung.svg" }
];

const SOURCES = [
  { k: "BfV", t: "Versteckte Botschaften – Antisemitische Codes und Chiffren",
    d: "Bundesamt für Verfassungsschutz, Köln, Mai 2026. 80 Seiten, Fallbeispiele aus der Fachpraxis, Systematik der „Umwegkommunikation“." },
  { k: "AAS", t: "deconstruct antisemitism! Antisemitische Codes und Metaphern erkennen",
    d: "Amadeu Antonio Stiftung, Berlin 2021. Publikation der Bildungs- und Aktionswochen gegen Antisemitismus." },
  { k: "REG", t: "Antisemitismus erkennen. Symbole, Codes und Parolen",
    d: "Regishut, Berlin 2023. Nach politischen Spektren gegliedert, mit umfangreichem Register und Angaben zur Strafbarkeit." },
  { k: "BPB", t: "Dossier Antisemitismus – Glossar",
    d: "Bundeszentrale für politische Bildung. Herkunft und heutige Verwendung einzelner Metaphern, u. a. Tiermetaphern." },
  { k: "LAS", t: "Leipziger Autoritarismus-Studie 2024",
    d: "Decker/Kiess/Brähler, zitiert nach BfV." },
  { k: "NGJ", t: "nichts-gegen-juden.de",
    d: "Amadeu Antonio Stiftung." },
  { k: "RIAS", t: "report-antisemitism.de; Antisemitische Vorfälle in Deutschland 2025",
    d: "Bundesverband RIAS. Jahresbericht 2025, erschienen 2026." },
  { k: "BSAF", t: "Die TikTok-Intifada. Der 7. Oktober & die Folgen im Netz",
    d: "Schnabel, D. & Berendsen, E., Bildungsstätte Anne Frank, 2024. Codes daraus nur mit zweiter, unabhängiger Quelle." },
  { k: "DA", t: "Decoding antisemitism. A guide to identifying antisemitism online",
    d: "Becker, M. J., Troschke, H., Bolton, M. & Chapelan, A. (Hrsg.), Palgrave Macmillan, 2024. Kapitel von Becker, Chapelan, Placzynta und Vincent et al." },
  { k: "BfV-L", t: "Lagebild Antisemitismus 2022/23",
    d: "Bundesamt für Verfassungsschutz, 2024." },
  { k: "LOR", t: "Von Hashtags und Geschichte",
    d: "Lorenz, A., Publizistik 70 (1), 2025, S. 261–287." },
  { k: "EH", t: "Memefizierter Antisemitismus",
    d: "Ebbrecht-Hartmann, T., CARS Working Papers Nr. 21, 2024." },
  /* Neu 16.11.2026 mit dem Umbau auf Social-Media-Codes. */
  { k: "SG", t: "Memefication of antisemitism. Antisemitic content on TikTok",
    d: "Salhi, M. & Goldhorn, Y., in Becker, M. J., Scheiber, M. & Jensen, U. (Hrsg.), Imagery of hate online, Open Book Publishers, 2025, S. 107–152." },
  { k: "BSAF-R", t: "Das TikTok-Universum der (extremen) Rechten",
    d: "Bildungsstätte Anne Frank, Report #RechteJugend, 2024." },
  { k: "BSAF-G", t: "Zwischen Gym und Weltverschwörung",
    d: "Bildungsstätte Anne Frank, IV. Digital-Report, 2026." },
  { k: "BSAF 2025", t: "Der Holocaust als Meme",
    d: "Bildungsstätte Anne Frank, Report #revisionismus40, 2025." },
  { k: "CB", t: "Affirmation of Nazis, Hitler and the Holocaust",
    d: "Chapelan, A. & Bolton, M., in Decoding antisemitism, Palgrave Macmillan, 2024, S. 353–367." },
  { k: "ADL", t: "Coded Hate: Extremists weaponize seemingly innocuous content to promote bigotry",
    d: "Anti-Defamation League, Center on Extremism, 07.08.2025, aktualisiert 2026." },
  /* Neu 03.12.2026 für „Admin“. Ohne Namen, weil die befragte Person nur
     die Passagen der Bachelorarbeit freigegeben hat, keine Nennung hier. */
  { k: "Beobachtung aus der Praxis", t: "Schriftliches Experteninterview",
    d: "Schriftliches Experteninterview vom November 2026 für die Bachelorarbeit „Gegen den Strich. Antisemitismus sichtbar machen“. Erfahrungsbericht aus der Praxis, ohne Namen." },
];
