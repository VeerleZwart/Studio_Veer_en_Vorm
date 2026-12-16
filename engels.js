/* =========================================================
   ENGELS – taalknop NL | EN voor de hele site
   Dit bestand moet op elke pagina VOOR projecten.js geladen worden.
   1. PROJECTEN_EN : Engelse teksten per project (zelfde sleutel als in projecten.js)
   2. VERTALINGEN  : alle losse teksten op de pagina's (menu, koppen, knoppen, formulier)
   3. De knop en het vertalen zelf (hoef je niet aan te passen)

   Nieuw project? Zet het Engels hier in PROJECTEN_EN met dezelfde sleutel.
   Nieuwe tekst op een pagina? Zet hem in VERTALINGEN: "Nederlands": "English",
   ========================================================= */

window.taalEN = localStorage.getItem('taal') === 'en';

/* ---------- 1. Projecten in het Engels ----------
   Alleen wat je hier invult wordt vervangen; wat je weglaat blijft Nederlands.
   onderschriften: bestandsnaam van de foto -> Engels onderschrift
   (algemene onderschriften zoals "Uit het rapport" staan onder VERTALINGEN). */
const PROJECTEN_EN = {

  'giraffe': {
    kaartTitel: "Shifting Shapes: stylising a giraffe",
    kaartTekst: "How much can I leave out before a giraffe is no longer a giraffe? A geometric and an organic stylisation, 30 icons and a combination logo.",
    titel: "Shifting Shapes",
    ondertitel: "Stylisation of a giraffe · Design dossier",
    meta: [
      ["Programme", "CrossMedia Design · Artevelde University of Applied Sciences"],
      ["Course", "Graphic Design 1 · assignment 3"],
      ["Period", "November 2026"],
      ["Software", "Adobe Illustrator"],
      ["Grade", '24,75 / 30']
    ],
    tekst: [
      ["The brief", "Stylise an animal without losing its recognisability. Starting from one photo, I analysed the lines of force, centre of gravity and balance, and built a geometric and an organic stylisation. Then I let go of the photo to design 30 icons and used one stylisation in a combination logo."],
      ["Why a giraffe?", "The giraffe has been my favourite animal all my life: there was one on my birth announcement card, and my first cuddly toy ‘Raf’ is a giraffe too. I chose a photo of a walking reticulated giraffe in profile: the long neck, the shoulder as pivot point and four legs, each in a different phase of the step."],
      ["Analysis and geometric", "On the photo I drew the bone segments as straight lines and kept only the lines that carry the pose, such as the neck axis at about 42°. On top of that I built the body from triangles and quadrilaterals. The final version is black with equally wide 4 pt white seams."],
      ["Organic and one-line", "My first organic lines stayed too close to the outline of the animal. So I started experimenting with one-line drawing: a single flowing line of even weight that draws the giraffe in one movement."],
      ["Icons and logo", "For the 30 icons I tested one feature at a time, such as the neck, the ossicones or the spot pattern, in line, shape, pixels and negative space. The geometric giraffe became the symbol of the combination logo ‘Hoog Bezoek’, in positive and negative and on a billboard for a B&B."]
    ],
    tags: ["Stylisation", "Illustrator", "Icons", "Logo"],
    onderschriften: {
      "giraffe-mockup.jpg": "Mock-up: the combination logo ‘Hoog Bezoek’ on a billboard",
      "giraffe-logo.jpg": "Combination logo in positive and negative",
      "giraffe-geometrisch.jpg": "Final result: the geometric and organic stylisation of a giraffe",
      "giraffe-organisch.jpg": "Final version of the organic stylisation",
      "giraffe-krachtlijnen.jpg": "Analysis: lines of force and balance on the source photo",
      "giraffe-geometrisch-stappen.jpg": "Geometric in three steps: on the photo, without the photo, coloured in",
      "giraffe-one-line.jpg": "One-line studies",
      "giraffe-icons.jpg": "30 icons challenge"
    }
  },

  'poster-stickit': {
    titel: "Together we look up",
    ondertitel: "Poster Student Challenge 2026 · Stick it!",
    kaartTitel: "Poster StickIt: Together we look up",
    kaartTekst: "Event poster for the Graphic Matters Student Challenge about the solar eclipse of 12 August 2026, when everyone looked up together.",
    meta: [
      ["Programme", "CrossMedia Design · Artevelde University of Applied Sciences"],
      ["Course", "Graphic Design 1 · assignment 2"],
      ["Client", "Graphic Matters (Breda)"],
      ["Period", "October 2026"],
      ["Deliverable", "A0 poster, portrait"],
      ["Grade", "14.2 / 20"]
    ],
    tekst: [
      ["The brief", "Graphic Matters asked for a bold event poster about a moment from 2026 that should stay in our memory, with the title, date and location on it. The kick-off also raised a question: do we still really look at all the images around us?"],
      ["My choice", "I chose the solar eclipse of 12 August 2026. In Spain it was total, in Breda a large part was visible. I watched it with my family in our garden. What stayed with me most were the people: everyone was outside looking up, young and old, and nobody was looking at their phone. So my poster is about looking up together."],
      ["The process", "My first versions mostly showed what an eclipse looks like: a black circle, eclipse glasses and the words ‘Solar Eclipse’. The feedback was that this was too literal. So I started over and looked for metaphors, such as something being covered or a light switching off. That led to five directions. I chose people looking up, because it fits best with the question of how we look."],
      ["The design", "The poster works mainly through emotion: it should bring back the feeling of that moment. The large dark shape is the shadow of the eclipse falling over everyone. Each figure has its own bright colour, a sign that everyone belongs, and the only detail is the white pair of eclipse glasses. A warm sepia background and paper texture make the poster tactile, like a memory from a photo album."]
    ],
    tags: ["Poster", "Graphic Matters", "Visual language", "A0"],
    onderschriften: {
      "poster-samen-omhoog.jpg": "Final result: ‘Together we look up’, Breda 12 | 08 | 2026",
      "poster-mockup-straat.jpg": "Mock-up: the poster in the street",
      "poster-mockup-gang.jpg": "Mock-up: the poster in a hallway",
      "poster-moodboard.jpg": "Mood board: sepia, rainbow and paper texture",
      "poster-inspiratie.jpg": "Inspiration board",
      "poster-ideeschetsen.jpg": "Idea sketches: the first, too literal directions",
      "poster-voorstudie.jpg": "Preliminary study: silhouettes and composition",
      "poster-doorgedreven-studie.jpg": "Further study: three versions side by side"
    }
  },

  'collage': {
    titel: "Today. In 10 years.",
    ondertitel: "Collage · My life in 2036",
    kaartTitel: "Collage: Today. In 10 years.",
        kaartTekst: "In ten years I'd love to travel the world like a parcel: a person with a backpack on kraft paper, beneath a cloud of torn landscapes and stamps.",
    meta: [
      ["Programme", "CrossMedia Design · Artevelde University of Applied Sciences"],
      ["Course", "Graphic Design 1 · assignment 1"],
      ["Client", "Artevelde University of Applied Sciences"],
      ["Period", "September – October 2026"],
      ["Deliverable", "A3 collage, cut and paste"],
      ["Grade", "12 / 15"]
    ],
    tekst: [
      ["The brief", "Create a creative collage about how you see yourself and your surroundings in ten years, in 2036. Using cut-and-paste, drawing, colour and other techniques, I had to show how I interpret the theme. The goal: use your imagination, learn the technique of collage and tell a story through images."],
      ["My idea", "In ten years I would love to be sent around the world like a parcel: with my backpack and passport, from place to place, collecting a new stamp everywhere. The boy with the backpack is ready to be shipped. Above him you see all the places he could go."],
      ["Design choices", "I chose kraft paper as the background because it reminds me of a parcel or an envelope. I tore the landscapes instead of cutting them, so they feel more like a dream and less like a real place. In between are ways to travel, such as a hot-air balloon, a train and a paper boat. The postage stamps and the postcard stand for the stamps I collect along the way and the cards I send home."],
      ["My first stamp", "The Dutch passport and the Belgian postage stamp stand for my first ‘shipment’: I have just moved from the Netherlands to Ghent to study here."],
      ["Approach", "My first version was too broad and too realistic. So I focused only on travel and moved the pieces around a lot before gluing anything down."]
    ],
    tags: ["Collage", "Cut and paste", "Visual storytelling", "A3"],
    onderschriften: {
      "collage-2036.jpg": "The collage: Today. In 10 years. 2036",
      "collage-mockup.jpg": "Mock-up: the collage in a frame",
      "mockup-collage.png": "Mock-up of the collage",
      "collage-proces.png": "Process: from first version to final composition"
    }
  },

  'turf': {
    categorie: "First year Communication",
    kaartTitel: "Target audience analysis TURF",
    kaartTekst: "Research for the TURF festival in Breda: how do you reach and excite students? With desk research, six interviews, a persona and a customer journey.",
    titel: "Environmental and target audience analysis TURF",
    ondertitel: "Research report · TURF Foundation",
    meta: [
      ["Programme", "Communication · Avans University of Applied Sciences"],
      ["Client", "TURF Foundation (Breda)"],
      ["Agency", "Individual project"],
      ["Period", "July 2026"],
      ["Deliverable", "PDF report, 20 pages"],
      ["Grade", "8.0 / 10"]
    ],
    tekst: [
      ["The brief", "TURF is a city-wide festival in Breda that brings together electronic music, technology and art. It wants to become Breda's main annual event, but knows little about a large group right around the corner: the almost 18,000 Dutch-speaking students in Breda. My research question: how can TURF best reach and excite these students?"],
      ["My approach", "With desk research I mapped the environment: a DESTEP, Porter's five forces, a SWOT, a positioning matrix and a web and keyword analysis. I also held six interviews with students, spread across programme, age and type of night out. I translated these into persona Lara and a customer journey."],
      ["What I found", "Five of the six students did not know TURF. Most only go out if their friends come along, and price, location and line-up need to be clear in advance. TURF has no direct competitor in its own niche, but the word ‘student’ appears nowhere on its homepage."],
      ["Conclusion", "TURF reaches students best through Instagram and TikTok, aimed at groups of friends rather than individuals, with clear practical information and the accessible party side of the festival as the way in."]
    ],
    tags: ["Research", "Target audience analysis", "Persona", "Customer journey"],
    onderschriften: {
      "turf-cover.jpg": "Cover of the research report",
      "turf-persona.jpg": "Persona Lara, based on six interviews",
      "turf-customer-journey.jpg": "Customer journey: from awareness to loyalty",
      "turf-positioneringsmatrix.jpg": "Positioning matrix: TURF compared to Breda's nightlife"
    }
  },

  'workwalk': {
    categorie: "First year Communication",
    kaartTitel: "WorkWalk: Stop sitting, start walking",
    kaartTekst: "Behavioural intervention for Tilburg University: a cardboard tree on the meeting table that tempts staff to hold walking meetings.",
    titel: "WorkWalk",
    ondertitel: "Behaviour change · Tilburg University",
    meta: [
      ["Programme", "Communication · Avans University of Applied Sciences"],
      ["Client", "Tilburg University · Health & Lifestyle Program"],
      ["Agency", "LOOP"],
      ["Period", "February – June 2026"],
      ["Deliverable", "PDF report, 20 pages"],
      ["Grade", "8.0 / 10"]
    ],
    tekst: [
      ["The brief", "Tilburg University has the WorkWalk: a walking route for walking meetings. Yet staff hardly used it. The question from the Health & Lifestyle Program: how do you get staff to use the WorkWalk more often and structurally?"],
      ["What we did", "With our agency LOOP we found that sitting meetings are a habit: staff book a room without thinking of the WorkWalk. We designed a chain of five interventions, from signposts on campus to a Strava challenge and a free coffee as a reward."],
      ["My intervention", "I designed a cardboard tree for the meeting table. It reminds staff of the WorkWalk at the moment they choose. Its four sides show the slogan “Stop Sitting, Start Walking”, supported facts such as “60% more creativity when walking your meeting”, a QR code to the Strava challenge and the logos of the programme."],
      ["Testing and improving", "I tested the tree in two rounds with ten staff members in total, who said out loud what they were thinking. Based on their feedback I changed the colours to the Tilburg University house style, explained the percentages more clearly and added a normal link next to the QR code, because some staff don't scan QR codes."],
      ["The result", "A print-ready design with a step-by-step plan for the roll-out: 50 trees, spread by 32 ambassadors and rotated between the meeting rooms every two weeks."]
    ],
    tags: ["Behaviour change", "Intervention", "Testing", "Print design"],
    onderschriften: {
      "workwalk-mockup.png": "Mock-up of the WorkWalk tree",
      "workwalk-interventiepakket_Pagina_01.png": "Intervention package, cover"
    }
  },

  'lorenz': {
    categorie: "First year Communication",
    kaartTitel: "Netwerkkracht Lorenz",
    kaartTekst: "Marketing communication advice for Netwerkkracht Start: positioning and a media mix of a LinkedIn campaign, a tri-fold leaflet and presence at freelancer fairs.",
    titel: "Netwerkkracht Lorenz",
    ondertitel: "Marketing communication advice · Netwerkkracht Start",
    meta: [
      ["Programme", "Communication · Avans University of Applied Sciences"],
      ["Client", "Lorenz Organiseren B.V."],
      ["Agency", "Praatstof"],
      ["Period", "October 2025"],
      ["Deliverable", "PDF report, 20 pages"],
      ["Grade", "Not passed (APA)"]
    ],
    tekst: [
      ["The brief", "In March 2026 Lorenz launches Netwerkkracht Start, a platform that connects professionals from healthcare, the social domain and the safety domain. The question to us: how do you get busy professionals to sign up before the launch?"],
      ["What I did", "In a team of four we did desk research, including a DESTEP analysis, Porter's five forces and a SWOT analysis, and field research with a survey and interviews. The biggest barrier turned out to be the question “What's in it for me, and will it cost me extra time?”."],
      ["The result", "A marketing communication plan with the concept “A network to build on” and the promise that the platform makes working together simpler and faster. With a LinkedIn campaign with a short video, a tri-fold leaflet and a stand at the national freelancers' day, we aim to reach 1,500 professionals and get 45 sign-ups for the free trial month."]
    ],
    tags: ["Marketing communication", "LinkedIn campaign", "Concept development"]
  },

  'heusdenhout': {
    categorie: "First year Communication",
    kaartTitel: "Together we make Heusdenhout",
    kaartTekst: "Communication advice for the Heusdenhout neighbourhood council, winner of the Firestarter Award: research into awareness and involvement, worked out into a neighbourhood newspaper, a poster and a renewed website.",
    titel: "Together we make Heusdenhout",
    ondertitel: "Advisory report · Heusdenhout neighbourhood council",
    meta: [
      ["Programme", "Communication · Avans University of Applied Sciences"],
      ["Client", "Heusdenhout neighbourhood council"],
      ["Agency", "Praatstof"],
      ["Period", "September – October 2025"],
      ["Deliverable", "Dossier, website, poster and neighbourhood newspaper, presented at a Show & Tell"],
      ["Grade", "7.6 / 10"],
      ["Award", "Firestarter Award 2025 (Avans University of Applied Sciences) - Most promising student communication agency of the academicyear"]
    ],
    tekst: [
      ["The brief", "The neighbourhood council of Heusdenhout in Breda had too few members. After the chair left, many volunteers dropped out and residents often didn't even know the council existed. With our communication agency Praatstof we investigated: what keeps residents aged 45 and over from taking part?"],
      ["What I did", "We did desk research into the neighbourhood and interviewed twelve residents, including a former chair. It turned out that the council is little known and that people drop out because of their age, lack of time and the feeling that nobody else takes part anyway. This target group also finds paper and personal contact much more effective than social media."],
      ["The result", "An advisory report with the concept “Together we make Heusdenhout”: warm, inviting and focused on connection. It comes with a media mix of a neighbourhood newspaper, a poster with a QR code and a renewed, clear website. At the Show & Tell, all groups presented their first project to assessors, teachers and clients. We pitched our advice to our assessor and the neighbourhood council, and there Praatstof won the Firestarter Award for the most promising group of the year."]
    ],
    tags: ["Praatstof", "Advisory report", "Communication tools"],
    onderschriften: {
      "FotoHeusdenhout.png": "Together we make Heusdenhout",
      "wijkraad-krant-1.png": "Neighbourhood newspaper, front",
      "wijkraad-krant-2.png": "Neighbourhood newspaper, inside",
      "wijkraad-poster.png": "Poster for the neighbourhood",
      "heusdenhout-adviesposter.png": "Advisory poster"
    }
  },

  'praatstof': {
    categorie: "First year Communication",
    kaartTitel: "Brand guidelines Praatstof",
    kaartTekst: "Our own visual identity for communication agency Praatstof: logo, colours, typography and applications such as a business card and letter template.",
    titel: "Brand guidelines Praatstof",
    ondertitel: "Visual identity · Communication agency Praatstof",
    meta: [
      ["Programme", "Communication · Avans University of Applied Sciences"],
      ["Client", "Avans University of Applied Sciences"],
      ["Agency", "Praatstof (our own student agency)"],
      ["Period", "September – October 2025"],
      ["Deliverable", "Brand guidelines, logo animation, typography and applications"],
      ["Grade", "8.0 / 10"]
    ],
    tekst: [
      ["The brief", "In the first year of Communication we set up our own communication agency: Praatstof. An agency needs a recognisable face, so we developed a complete visual identity that comes across as reliable, clear and calm and appeals to people of all ages."],
      ["The idea", "Everything revolves around the speech bubble: the symbol of dialogue and communication, the core of what a communication agency does. The wordmark “praatstof” has a bubble on the f, and the logo mark is a bubble with the letters ps. Dark blue stands for reliability and professionalism, light green for calm and balance."],
      ["What we made", "Brand guidelines with a wordmark and logo mark, a logo animation, colour combinations and logo variations, typography rules (Helvetica Now Display and Cerebri Sans) and applications such as Instagram, the website, a business card, an email signature, a letter template and templates for documents and presentations."]
    ],
    tags: ["Visual identity", "Branding", "Design"],
    onderschriften: {
      "praatstof-mockup.png": "Mock-up of the visual identity",
      "praatstof-instagram.jpeg": "Instagram in the Praatstof style"
    }
  },

  'pi-portfolio': {
    categorie: "First year Communication",
    kaartTitel: "Portfolio Professional Identity",
    kaartTekst: "Who am I as a professional? My core qualities, learning style, team role and encounters with the professional field, from job shadowing to an expert interview.",
    titel: "Portfolio Professional Identity",
    ondertitel: "First year Communication · Avans University of Applied Sciences",
    meta: [
      ["Programme", "Communication · Avans University of Applied Sciences"],
      ["Client", "Avans University of Applied Sciences"],
      ["Agency", "Individual project"],
      ["Period", "September 2025 – June 2026"],
      ["Grade", "9.0 / 10"]
    ],
    tekst: [
      ["About this project", "For a whole year I explored who I am as a (future) communication professional. This portfolio brings together my reflections, research and conversations with the professional field."],
      ["Who I am", "My core qualities are precise, optimistic and friendly. My pitfall: I like helping others so much that I sometimes forget my own limits, and I'm working on that. I learn best by doing (learning style: the Doer), and in a team I am mainly the Resource Investigator: social, enthusiastic and always looking for new ideas and contacts."],
      ["Into the field", "I did a job-shadowing day at Muziekgebouw Eindhoven and wrote an Instagram and Facebook post there for MEAU's theatre tour. I also interviewed a marketing and publicity officer at Theater De Kring, had conversations with a mentor from the field, visited Beeld & Geluid in Hilversum and studied branding through Jos Burgers."],
      ["What it gave me", "I found out that I am at my best where communication and design come together. That is why, after my first year, I chose CrossMedia Design at Artevelde University of Applied Sciences."]
    ],
    tags: ["Self-reflection", "Field orientation", "Team roles", "Core qualities"],
    onderschriften: {
      "pi-portfolio.jpg": "Portfolio Professional Identity"
    }
  }

};

/* ---------- 2. Losse teksten op de pagina's ----------
   Links precies de Nederlandse tekst zoals hij op de site staat, rechts het Engels.
   Een tekst wordt alleen vertaald als hij in zijn geheel overeenkomt.          */
const VERTALINGEN = {
  // tabbladtitels
  "Projecten — Veerle Zwart": "Projects — Veerle Zwart",

  // menu
  "Over mij": "About me",
  "Projecten": "Projects",
  "Opleiding": "Education",
  "← Terug naar home": "← Back to home",

  // homepage: hero
  "Studio Veer & Vorm · Communicatie & Design": "Studio Veer & Vorm · Communication & Design",
  "Welkom! Fijn dat je er bent. Ik help je om ideeën, merken en verhalen zichtbaar te maken, van een sterk concept tot een ontwerp dat blijft hangen. Of het nu gaat om een poster, een huisstijl of een campagne: samen zorgen we dat jouw boodschap echt aankomt.": "Welcome! Great to have you here. I help you make ideas, brands and stories visible, from a strong concept to a design that sticks. Whether it's a poster, a visual identity or a campaign: together we make sure your message really lands.",
  "\"Ik maak het zichtbaar: ideeën, mensen & verhalen.\"": "\"I make it visible: ideas, people & stories.\"",
  "Creativiteit": "Creativity",
  "Nauwkeurigheid": "Precision",
  "Verbinding": "Connection",
  "Bekijk projecten": "View projects",

  // homepage: lopende band
  "Grafisch ontwerp": "Graphic design",
  "Communicatie": "Communication",
  "Strategie": "Strategy",
  "Huisstijl": "Visual identity",
  "Typografie": "Typography",

  // homepage: projecten en software
  "Wat ik gemaakt heb": "What I made",
  "Uitgelicht werk": "Featured work",
  "Alle projecten bekijken": "View all projects",
  "Bekijk project": "View project",
  "Waar ik mee werk": "What I work with",
  "Programma's": "Software",

  // homepage: opleiding
  "Wat ik heb geleerd": "What I learned",
  "Heden · Opleiding": "Now · Studies",
  "Bachelor Cross Media Design | Artevelde Hogeschool Gent": "Bachelor Cross Media Design | Artevelde University of Applied Sciences, Ghent",
  "Hier combineer ik creatieve concepten met visuele en digitale uitwerking. Ik werk met grafisch ontwerp, lay-out, UX/UI, print en 2D motion design, in Illustrator, Photoshop en de rest van Adobe Creative Cloud. Zo leer ik een merk of verhaal sterk en herkenbaar maken, op papier en op scherm.": "Here I combine creative concepts with visual and digital execution. I work on graphic design, layout, UX/UI, print and 2D motion design, in Illustrator, Photoshop and the rest of Adobe Creative Cloud. This is how I learn to make a brand or story strong and recognisable, on paper and on screen.",
  "2025-2026 · Propedeuse": "2025-2026 · First year",
  "Propedeuse Communicatie | Avans Hogeschool": "First year Communication | Avans University of Applied Sciences",
  "Hier heb ik de basis gelegd: doelgroepen onderzoeken, een heldere boodschap formuleren en die vertalen naar campagnes, video en ontwerp. Ik ontdekte dat ik het meest geniet waar strategie en vormgeving samenkomen.": "This is where I laid the foundation: researching target audiences, formulating a clear message and translating it into campaigns, video and design. I discovered that I enjoy it most where strategy and design come together.",
  "Praatstof winnaar Firestarter Award - Avans": "Praatstof, winner of the Firestarter Award - Avans",
  "Propedeuse-uitreiking Communicatie": "First-year diploma ceremony, Communication",

  // contact (homepage en contactpagina)
  "In contact komen": "Get in touch",
  "Neem contact op": "Get in touch",
  "Telefoon": "Phone",
  "Locatie": "Location",
  "Zin om samen iets te maken?": "Want to create something together?",
  "Heb je een vraag, een opdracht of wil je een rapport van een van mijn projecten inzien? Stuur me een berichtje via het formulier of neem direct contact op. Ik reageer meestal binnen twee werkdagen.": "Do you have a question, an assignment, or would you like to see a report from one of my projects? Send me a message through the form or contact me directly. I usually reply within two working days.",
  "Mijn gegevens": "My details",
  "Contactformulier": "Contact form",
  "* Verplicht veld": "* Required field",
  "Voornaam *": "First name *",
  "Achternaam": "Last name",
  "Telefoonnummer": "Phone number",
  "Bericht *": "Message *",
  "Verstuur bericht": "Send message",
  "Bezig met versturen...": "Sending...",
  "Bedankt voor je bericht! Ik neem snel contact met je op.": "Thank you for your message! I'll get back to you soon.",
  "Er ging iets mis. Mail me gerust direct: veerle.zwart@gmail.com": "Something went wrong. Feel free to email me directly: veerle.zwart@gmail.com",

  // projectenpagina
  "Alle projecten": "All projects",
  "Van communicatieadvies tot poster en collage: hier staat alles wat ik ontworpen, onderzocht en gemaakt heb. Klik op een project voor het hele verhaal, met foto's van het proces.": "From communication advice to posters and collage: here is everything I have designed, researched and made. Click a project for the full story, with photos of the process.",
  "Benieuwd naar meer?": "Curious for more?",
  "Laten we samen iets zichtbaar maken.": "Let's make something visible together.",
  "Alles": "All",

  // footer
  "© Veerle Zwart — persoonlijk portfolio": "© Veerle Zwart — personal portfolio",
  "Naar boven ↑": "Back to top ↑",

  // pop-up: knoppen
  "← Vorig project": "← Previous project",
  "Volgend project →": "Next project →",
  "Bekijk ontwerpdossier (PDF)": "View design dossier (PDF)",
  "Bekijk rapport (PDF)": "View report (PDF)",
  "Vraag het dossier aan": "Request the dossier",
  "Vraag het verslag aan": "Request the report",
  "Vraag het rapport aan": "Request the report",
  "Vraag het handboek aan": "Request the brand guidelines",
  "Vraag het portfolio aan": "Request the portfolio",

  // pop-up: algemene onderschriften
  "Uit het project": "From the project",
  "Uit het rapport": "From the report",
  "Voorkant van het rapport": "Cover of the report",
  "Uit het adviesrapport": "From the advisory report",
  "Uit het interventiepakket": "From the intervention package",
  "Uit het portfolio": "From the portfolio",
  "Uit het huisstijlhandboek": "From the brand guidelines",
  "Huisstijl in gebruik": "The visual identity in use",
  "Slide uit de presentatie": "Slide from the presentation",
  "Buyer persona": "Buyer persona",
  "Customer journey": "Customer journey"
};

/* Teksten met een getal erin */
const REGELS = [
  [/^(\d+) projecten$/, "$1 projects"],
  [/^(\d+) project$/, "$1 project"]
];


/* ---------- 3. Knop en vertalen (niet aanpassen) ---------- */
(function () {
  const en = window.taalEN;

  // Engelse projectteksten over de Nederlandse heen leggen (voordat projecten.js kaartjes maakt)
  window.projectenNaarEngels = function () {
    if (!en || typeof PROJECTEN === 'undefined') return;
    Object.keys(PROJECTEN_EN).forEach(sleutel => {
      const p = PROJECTEN[sleutel];
      if (!p) return;
      const { onderschriften, ...rest } = PROJECTEN_EN[sleutel];
      Object.assign(p, rest);
      if (onderschriften && p.fotos) {
        p.fotos = p.fotos.map(([bron, ...meer]) => {
          const naam = Object.keys(onderschriften).find(n => bron.endsWith(n));
          return naam ? [bron, onderschriften[naam], ...meer.slice(1)] : [bron, ...meer];
        });
      }
    });
  };

  // Losse teksten vertalen (ook teksten die later verschijnen, zoals de pop-up)
  const gewoon = (t) => t.replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim();
  const lijst = {};
  Object.keys(VERTALINGEN).forEach(nl => lijst[gewoon(nl)] = VERTALINGEN[nl]);
  function zoek(tekst) {
    const t = gewoon(tekst);
    if (lijst[t]) return lijst[t];
    for (const [patroon, vervang] of REGELS) if (patroon.test(t)) return t.replace(patroon, vervang);
    return null;
  }
  function vertaal(wortel) {
    const loper = document.createTreeWalker(wortel, NodeFilter.SHOW_TEXT);
    let knoop;
    while ((knoop = loper.nextNode())) {
      const nieuw = zoek(knoop.nodeValue);
      if (nieuw) knoop.nodeValue = knoop.nodeValue.replace(/\S[\s\S]*\S|\S/, () => nieuw);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    // de knop in het menu
    const nav = document.querySelector('nav.links') || document.querySelector('nav');
    if (nav) {
      const knop = document.createElement('button');
      knop.type = 'button';
      knop.className = 'taalknop';
      knop.setAttribute('aria-label', en ? 'Bekijk in het Nederlands' : 'View in English');
      knop.innerHTML = en ? '<span>NL</span> | <b>EN</b>' : '<b>NL</b> | <span>EN</span>';
      knop.addEventListener('click', () => {
        localStorage.setItem('taal', en ? 'nl' : 'en');
        location.reload();
      });
      nav.appendChild(knop);
    }

    if (!en) return;
    document.documentElement.lang = 'en';
    const titel = zoek(document.title);
    if (titel) document.title = titel;
    vertaal(document.body);
    new MutationObserver(veranderingen => veranderingen.forEach(v =>
      v.addedNodes.forEach(n => {
        if (n.nodeType === 1) vertaal(n);
        else if (n.nodeType === 3 && n.parentNode) vertaal(n.parentNode);
      })
    )).observe(document.body, { childList: true, subtree: true });
  });
})();
  