const CV_DOWNLOADS = {
  en: {
    path: "/cv/Sulay-Ramos-CV-EN.pdf",
    filename: "Sulay-Ramos-CV-EN.pdf"
  },
  nl: {
    path: "/cv/Sulay-Ramos-CV-NL.pdf",
    filename: "Sulay-Ramos-CV-NL.pdf"
  }
};
const cvDownloadLinks = document.querySelectorAll("[data-cv-download]");
const siteHeader = document.querySelector(".masthead");
const navToggle = document.querySelector("[data-nav-toggle]");
const primaryNav = document.querySelector("#primary-nav");
const metricButtons = document.querySelectorAll("[data-metric]");
const metricValue = document.querySelector("#metric-value");
const metricLabel = document.querySelector("#metric-label");
const metricCount = document.querySelector("#metric-count");
const metricProgressBar = document.querySelector("#metric-progress-bar");
const localTime = document.querySelector("#local-time");
const scrambleHoverLinks = document.querySelectorAll('[data-scramble-hover="link"]');
const workCursor = document.querySelector("[data-work-cursor]");
const workCursorText = document.querySelector("[data-work-cursor-text]");
const workCursorTargets = document.querySelectorAll("[data-cursor-hover]");
const scrambleLoopTargets = document.querySelectorAll("[data-scramble-loop]");
const toolkitItems = document.querySelectorAll("[data-toolkit-item]");
const heroTypewriter = document.querySelector("[data-hero-typewriter]");
const heroWorkingVideo = document.querySelector("[data-soft-load-video]");
const aiChat = document.querySelector("[data-ai-chat]");
const aiChatPanel = document.querySelector("[data-ai-chat-panel]");
const aiChatToggles = document.querySelectorAll("[data-ai-chat-toggle]");
const aiChatCloseButtons = document.querySelectorAll("[data-ai-chat-close]");
const aiChatLoader = document.querySelector("[data-ai-chat-loader]");
const aiChatMessage = document.querySelector("[data-ai-chat-message]");
const aiChatOutput = document.querySelector("[data-ai-chat-output]");
const aiChatLabels = document.querySelectorAll("[data-ai-chat-label]");
const aiChatSuggestionButtons = document.querySelectorAll(".ai-chat__suggestions button");
let aiChatInput = document.querySelector("[data-ai-chat-input]");
const SCRAMBLE_CHARS = "<>-_\\[]{}=+*^?#";
const SCRAMBLE_DURATION = 1000;
const SCRAMBLE_LOOP_HOLD = 1500;
const METRIC_AUTOPLAY_DELAY = 5000;
const SOUND_PREFERENCE_KEY = "sulay-portfolio-sound";
const LANGUAGE_PREFERENCE_KEY = "sulay-portfolio-language";
let aiChatTypingTimer = null;
let languageVersion = 0;
const audioState = {
  context: null,
  enabled: false,
  toggle: null,
  typingTimer: null,
  typingSources: new Set(),
};
const defaultDocumentTitle = document.title;
const originalTextNodes = new WeakMap();
const originalAttributes = new WeakMap();
const blogHubRenderers = new Set();
let currentLanguage = "en";

const DEFAULT_COPY = {
  aiResponse:
    "This chat is being shaped carefully. Soon you will be able to ask focused questions about my cases, way of working and fit, with answers grounded in the portfolio instead of generic AI output.",
  hero: {
    final: "I help teams turn complex workflows into clear decisions,\nworkable systems and reliable delivery.",
    typo: "I help teams turn complex workflows into clear decsions",
    correction: "I help teams turn complex workflows into clear dec",
    aria: "I help teams turn complex workflows into clear decisions, workable systems and reliable delivery."
  },
  metrics: [
    {
      value: "3",
      label: "lenses: process, data and delivery"
    },
    {
      value: "1",
      label: "flow from unclear work to structure, ownership and execution"
    },
    {
      value: "5+",
      label: "years across corporate IT, operations and delivery"
    }
  ],
  scrambleWords: ["step", "idea", "project", "hire"],
  sound: {
    on: "Sound on",
    off: "Sound off",
    toggle: "Toggle portfolio sounds"
  },
  timeLocale: "nl-NL",
  timeSuffix: "Amsterdam time"
};

const I18N = {
  nl: {
    title: {
      "/": "Sulay Ramos | Portfolio",
      "/about": "Over Sulay Ramos | Portfolio",
      "/blog": "Artikelen | Sulay Ramos",
      "/blog.html": "Artikelen | Sulay Ramos",
      "/blog/ai-readiness-starts-before-tool-choice": "AI-readiness begint voor de toolkeuze | Sulay Ramos",
      "/blog/choose-ai-automation-dashboard-process": "AI, automatisering, dashboard of proces? | Sulay Ramos",
      "/blog/prototype-first-platform-later": "Eerst prototype, later platform | Sulay Ramos",
      "/work/multi-office-operations-platform": "Multi-office Operations Platform | Sulay Ramos",
      "/work/ai-readiness-for-operations": "Datamanagement voor AI-readiness | Sulay Ramos",
      "/work/oase-innovation-platform": "OASE Innovatieplatform | Sulay Ramos",
      "/work/secure-otap-infrastructure": "Veilige OTAP-infrastructuur | Sulay Ramos"
    },
    text: {
      "Software & Operations": "Software & Operatie",
      "Work": "Werk",
      "Toolkit": "Toolkit",
      "Blog": "Blog",
      "About": "Over",
      "Ask SR AI": "Vraag SR AI",
      "Close AI": "Sluit AI",
      "View Case": "Bekijk case",
      "Hi there!": "Hallo!",
      "Ask anything about Sulay": "Vraag naar cases, werkwijze of fit",
      "How does Sulay approach complex delivery?": "Hoe pakt Sulay complexe delivery aan?",
      "Which case should I explore first?": "Welke case kan ik als eerste bekijken?",
      "How does he connect strategy, systems and execution?": "Hoe verbindt hij strategie, systemen en uitvoering?",
      "Questions available:": "Vragen beschikbaar:",
      "soon": "binnenkort",
      "Ask about Sulay...": "Vraag naar cases, werkwijze of fit...",
      "/* Featured Work */": "/* Uitgelicht werk */",
      "/* Articles */": "/* Artikelen */",
      "Articles": "Artikelen",
      "Explore": "Onderwerpen",
      "All": "Alles",
      "Back to articles": "Terug naar artikelen",
      "Featured / AI Readiness / 6 min read": "Uitgelicht / AI-readiness / 6 min lezen",
      "AI Readiness": "AI-readiness",
      "Decision Framework": "Keuzeframework",
      "Prototype Thinking": "Prototype-denken",
      "AI Readiness / 6 min read": "AI-readiness / 6 min lezen",
      "Decision Framework / 7 min read": "Keuzeframework / 7 min lezen",
      "Prototype Thinking / 5 min read": "Prototype-denken / 5 min lezen",
      "AI readiness starts before the tool choice": "AI-readiness begint voor de toolkeuze",
      "Do you need AI, automation, a dashboard or a better process?": "Heb je AI, automatisering, een dashboard of een beter proces nodig?",
      "Prototype first, platform later": "Eerst prototype, later platform",
      "Practical notes on AI readiness, workflow and systems that hold up.": "Praktische notities over AI-readiness, werkprocessen en systemen die blijven werken.",
      "Writing about the layer before the build: the problem, process, data, ownership and prototype decisions that make AI and automation useful in real operations.": "Over de laag vóór de bouw: het probleem, proces, data, eigenaarschap en prototypekeuzes die AI en automatisering bruikbaar maken in de praktijk.",
      "Why the best AI work starts with process insight, data ownership and one safe test.": "Waarom goed AI-werk begint met procesinzicht, data-eigenaarschap en één veilige test.",
      "A practical way to choose the right first move before the build gets too big.": "Een praktische manier om de juiste eerste stap te kiezen voordat de bouw te groot wordt.",
      "A prototype is not a smaller product. It is a focused way to test the riskiest assumption.": "Een prototype is geen kleiner product. Het is een gerichte manier om de grootste aanname te testen.",
      "AI Readiness / 10 Sep 2026": "AI-readiness / 10 sep 2026",
      "Decision Framework / 10 Sep 2026": "Keuzeframework / 10 sep 2026",
      "Prototype Thinking / 10 Sep 2026": "Prototype-denken / 10 sep 2026",
      "10 Sep 2026": "10 sep 2026",
      "Most AI work does not fail because the model is not clever enough. It fails because the work underneath it is still too unclear.": "Veel AI-werk faalt niet omdat het model niet slim genoeg is. Het faalt omdat het werk eronder nog te onduidelijk is.",
      "When a team says, \"we need to do something with AI\", I hear a useful signal. There is pressure, curiosity and probably a real opportunity somewhere. But it is not a strategy yet.": "Als een team zegt: \"we moeten iets met AI\", hoor ik een bruikbaar signaal. Er is druk, nieuwsgierigheid en waarschijnlijk ergens een echte kans. Maar het is nog geen strategie.",
      "The mistake is to move straight from that feeling into tooling. Someone compares assistants, collects prompts, books a generic workshop or starts a small automation without first asking what the work actually needs. It feels like progress, because something new is happening. But the important question is still open: which problem is worth solving first?": "De fout is om vanuit dat gevoel meteen naar tools te springen. Iemand vergelijkt assistenten, verzamelt prompts, plant een generieke workshop of start een kleine automatisering zonder eerst te vragen wat het werk echt nodig heeft. Dat voelt als vooruitgang, omdat er iets nieuws gebeurt. Maar de belangrijkste vraag blijft open: welk probleem verdient als eerste een oplossing?",
      "The layer underneath the AI idea": "De laag onder het AI-idee",
      "AI becomes useful when it lands on a process that is visible enough to improve. That means the trigger is clear, the user is known, the data has a source, the owner understands the decision and the first test has a success condition.": "AI wordt bruikbaar wanneer het landt op een proces dat zichtbaar genoeg is om te verbeteren. Dan is de trigger duidelijk, de gebruiker bekend, de databron helder, de eigenaar aangehaakt en de eerste test concreet.",
      "Without that layer, even a good model becomes unreliable in practice. It may summarize the wrong context, classify work with inconsistent labels, produce outputs nobody owns, or create more review work than it saves.": "Zonder die laag wordt zelfs een goed model onbetrouwbaar in de praktijk. Het kan de verkeerde context samenvatten, werk inconsistent labelen, output maken waar niemand eigenaar van is, of meer reviewwerk veroorzaken dan het bespaart.",
      "A better starting point": "Een beter startpunt",
      "I prefer to start with six plain questions:": "Ik begin liever met zes gewone vragen:",
      "Which problem comes back every week?": "Welk probleem komt elke week terug?",
      "Who feels that problem in the daily operation?": "Wie merkt dat probleem in de dagelijkse operatie?",
      "Where does the workflow really start and end?": "Waar begint en eindigt het werkproces echt?",
      "Which information is needed to do the work well?": "Welke informatie is nodig om het werk goed te doen?",
      "Is this actually AI, automation, dashboarding, software or process improvement?": "Is dit eigenlijk AI, automatisering, een dashboard, software of procesverbetering?",
      "What can be tested safely with a small prototype?": "Wat kunnen we veilig testen met een klein prototype?",
      "Those questions slow the work down for a moment, but they make the build much sharper. They also protect teams from overbuilding around a vague idea.": "Die vragen vertragen het werk heel even, maar maken de bouw daarna veel scherper. Ze beschermen teams ook tegen te veel bouwen rond een vaag idee.",
      "What this looked like in practice": "Hoe dit er in de praktijk uitzag",
      "In my AI-driven operations readiness work, the useful part was not jumping into a production AI solution. The useful part was mapping processes, data questions, ownership and use-case readiness first. That made it easier to separate real AI opportunities from automation work, dashboard needs and process gaps.": "In mijn werk rond AI-readiness voor operations zat de waarde niet in meteen naar een productieklare AI-oplossing springen. De waarde zat in eerst processen, datavragen, eigenaarschap en use-case readiness in kaart brengen. Daardoor werd het makkelijker om echte AI-kansen te onderscheiden van automatisering, dashboardbehoeften en procesgaten.",
      "That distinction matters. If a problem is mostly repetitive handoff, automation may be enough. If the issue is visibility, a dashboard may help. If the issue is unclear ownership, a workflow or operating agreement comes before any model.": "Dat onderscheid maakt verschil. Als een probleem vooral bestaat uit repetitieve overdracht, kan automatisering genoeg zijn. Als het probleem zichtbaarheid is, kan een dashboard helpen. Als eigenaarschap onduidelijk is, komt een werkproces of werkafspraak vóór elk model.",
      "The practical test": "De praktische test",
      "Before choosing a tool, write a one-page use case. Keep it simple: problem, user, current workflow, required data, risk, first test and success criterion. If that page is hard to fill in, the team is not blocked by AI tooling. It is blocked by discovery.": "Schrijf vóór de toolkeuze een use-case van één pagina. Houd het simpel: probleem, gebruiker, huidig werkproces, benodigde data, risico, eerste test en succescriterium. Als die pagina lastig te vullen is, wordt het team niet tegengehouden door AI-tools. Dan ontbreekt er nog verkenning.",
      "That is not a bad thing. It is exactly where the valuable work starts.": "Dat is niet erg. Precies daar begint het waardevolle werk.",
      "Not every digital improvement is an AI use case. Choosing the right first move is often where the real value is created.": "Niet elke digitale verbetering is een AI-use-case. De juiste eerste stap kiezen is vaak waar de echte waarde ontstaat.",
      "When a business problem is unclear, every modern tool starts to look like the answer. AI can interpret and summarize. Automation can move work between systems. Dashboards can make signals visible. Software can become a source of truth. Process improvement can remove the need for a tool altogether.": "Wanneer een organisatievraagstuk onduidelijk is, lijkt elke moderne tool al snel het antwoord. AI kan interpreteren en samenvatten. Automatisering kan werk tussen systemen verplaatsen. Dashboards kunnen signalen zichtbaar maken. Software kan een bron van waarheid worden. Procesverbetering kan de behoefte aan een tool soms helemaal wegnemen.",
      "The problem is that these options often get mixed together. A team asks for AI when it needs a cleaner intake. Someone wants a dashboard when the real issue is ownership. A founder asks for a platform when a two-week prototype would answer the most important question.": "Het probleem is dat deze opties vaak door elkaar lopen. Een team vraagt om AI terwijl het een schonere intake nodig heeft. Iemand wil een dashboard terwijl het echte probleem eigenaarschap is. Een oprichter vraagt om een platform terwijl een prototype van twee weken de belangrijkste vraag al kan beantwoorden.",
      "Start with the type of problem": "Begin bij het type probleem",
      "A useful first filter is to classify the work before choosing the solution.": "Een nuttige eerste filter is om het werk te duiden voordat je de oplossing kiest.",
      "If the work requires interpretation, classification or summarizing, AI may help.": "Als het werk interpretatie, classificatie of samenvatting vraagt, kan AI helpen.",
      "If the work is repetitive and rule-based, automation may help.": "Als het werk repetitief en regelgedreven is, kan automatisering helpen.",
      "If the work needs visibility for decisions, dashboarding may help.": "Als het werk zichtbaarheid nodig heeft voor beslissingen, kan dashboarding helpen.",
      "If the work needs a shared source of truth, software may help.": "Als het werk een gedeelde bron van waarheid nodig heeft, kan software helpen.",
      "If the work is inconsistent because people follow different rules, process improvement comes first.": "Als het werk inconsistent is doordat mensen verschillende regels volgen, komt procesverbetering eerst.",
      "This is not a theoretical distinction. It changes what you build, who needs to be involved and what risk you need to control.": "Dit is geen theoretisch onderscheid. Het verandert wat je bouwt, wie betrokken moet zijn en welk risico je moet beheersen.",
      "The wrong first move gets expensive": "De verkeerde eerste stap wordt duur",
      "If you build AI around unclear definitions, the output becomes inconsistent. If you automate a broken workflow, you scale the mess. If you build dashboards without decisions, you create reporting without action. If you build software before the process is stable, the product becomes a container for confusion.": "Als je AI bouwt rond onduidelijke definities, wordt de output inconsistent. Als je een kapot werkproces automatiseert, schaal je de rommel op. Als je dashboards bouwt zonder beslissingen, maak je rapportage zonder actie. Als je software bouwt voordat het proces stabiel is, wordt het product een verzamelplek voor verwarring.",
      "That is why I like to work with a solution-fit matrix. The goal is not to slow the team down. The goal is to make the first build smaller, clearer and easier to validate.": "Daarom werk ik graag met een keuzematrix. Het doel is niet om het team te vertragen. Het doel is om de eerste bouw kleiner, duidelijker en makkelijker te valideren te maken.",
      "A simple solution-fit matrix": "Een simpele keuzematrix",
      "Score each candidate on five dimensions: impact, repeatability, data readiness, risk and ownership. Then ask which solution type fits the strongest signal.": "Beoordeel elke optie op vijf dimensies: impact, herhaalbaarheid, data-readiness, risico en eigenaarschap. Vraag daarna welk type oplossing past bij het sterkste signaal.",
      "For example, if the process has high repeatability but low data complexity, start with automation. If the process requires judgment and the input is reasonably structured, AI-assisted classification may be worth testing. If leaders mainly need to see bottlenecks and trends, start with dashboarding. If nobody agrees on the workflow, start with process mapping.": "Bijvoorbeeld: als het proces sterk herhaalbaar is maar weinig datacomplexiteit heeft, begin dan met automatisering. Als het proces oordeel vraagt en de input redelijk gestructureerd is, kan AI-ondersteunde classificatie het testen waard zijn. Als leiders vooral bottlenecks en trends moeten zien, begin dan met dashboards. Als niemand het eens is over het werkproces, begin dan met procesmapping.",
      "How this connects to my work": "Hoe dit aansluit op mijn werk",
      "In the AI readiness and OASE innovation work in my portfolio, the most important move was creating structure before choosing the final system shape. Intake, ownership, prioritization and data context made the technical choices more grounded.": "In de AI-readiness en OASE-innovatiecases in mijn portfolio was de belangrijkste stap: eerst structuur creëren voordat de uiteindelijke systeemvorm werd gekozen. Intake, eigenaarschap, prioritering en datacontext maakten de technische keuzes beter onderbouwd.",
      "The same principle shows up in operations platforms: the build becomes stronger when roles, risk, decisions and data movement are explicit.": "Hetzelfde principe zie je terug in operationele platforms: de bouw wordt sterker wanneer rollen, risico, beslissingen en datastromen expliciet zijn.",
      "A prototype is not a smaller version of the final product. It is a way to learn what deserves to be built.": "Een prototype is geen kleinere versie van het eindproduct. Het is een manier om te leren wat het waard is om te bouwen.",
      "Many good digital ideas become too large too early. A team sees a workflow problem, imagines a full platform and starts collecting requirements for the finished system before the most important assumption has been tested.": "Veel goede digitale ideeën worden te vroeg te groot. Een team ziet een workflowprobleem, stelt zich meteen een volledig platform voor en begint requirements te verzamelen voor het eindproduct voordat de belangrijkste aanname is getest.",
      "That is risky. Not because building is bad, but because building too much can hide the real question. A prototype should not prove that a team can produce screens. It should prove whether the chosen approach makes the work clearer, faster, safer or easier to own.": "Dat is risicovol. Niet omdat bouwen verkeerd is, maar omdat te veel bouwen de echte vraag kan verbergen. Een prototype moet niet bewijzen dat een team schermen kan maken. Het moet bewijzen of de gekozen aanpak het werk duidelijker, sneller, veiliger of makkelijker te dragen maakt.",
      "Different stages answer different questions": "Verschillende fases beantwoorden verschillende vragen",
      "A proof of concept asks: can this technically work? A prototype asks: does this interaction or workflow make sense? An MVP asks: can a minimal version deliver real value? A pilot asks: does it hold up with real users, real constraints and a real operating rhythm?": "Een proof of concept vraagt: kan dit technisch werken? Een prototype vraagt: klopt deze interactie of workflow? Een MVP vraagt: kan een minimale versie echte waarde leveren? Een pilot vraagt: houdt dit stand met echte gebruikers, echte beperkingen en een echt werkritme?",
      "When those stages get mixed together, projects drift. A prototype becomes overloaded with production expectations. An MVP becomes a half-finished platform. A pilot starts before support, ownership and risk have been discussed.": "Wanneer die fases door elkaar lopen, gaan projecten zwerven. Een prototype raakt overladen met productie-eisen. Een MVP wordt een half platform. Een pilot start voordat support, eigenaarschap en risico zijn besproken.",
      "The smaller question is often stronger": "De kleinere vraag is vaak sterker",
      "The best prototype questions are specific. Can we reduce double entry in this workflow? Can a manager compare improvement ideas more easily? Can we detect the right risk signal from safe dummy data? Can a dashboard support one concrete decision?": "De beste prototypevragen zijn specifiek. Kunnen we dubbele invoer in deze workflow verminderen? Kan een manager verbeterideeën makkelijker vergelijken? Kunnen we het juiste risicosignaal uit veilige dummydata halen? Kan een dashboard één concrete beslissing ondersteunen?",
      "Those questions are small enough to test, but important enough to change direction.": "Die vragen zijn klein genoeg om te testen, maar belangrijk genoeg om richting te veranderen.",
      "Why environment matters": "Waarom de omgeving ertoe doet",
      "Prototype thinking also needs a safe place to work. That is why my secure OTAP and validation environment matters in the portfolio. It is not just a technical lab. It represents a way of building where experiments can be separated, monitored and adjusted before they touch more sensitive work.": "Prototype-denken heeft ook een veilige plek nodig. Daarom is de veilige OTAP- en validatieomgeving in mijn portfolio relevant. Het is niet alleen een technisch lab. Het staat voor een manier van bouwen waarbij experimenten gescheiden, gemonitord en bijgestuurd kunnen worden voordat ze gevoeliger werk raken.",
      "For AI and automation projects, that matters even more. Teams often want to test ideas with real data too soon. A safer route is to model the workflow, create representative dummy data and validate the decision path before production information is involved.": "Voor AI- en automatiseringsprojecten is dat nog belangrijker. Teams willen ideeën vaak te vroeg met echte data testen. Een veiligere route is het werkproces modelleren, representatieve dummydata maken en het beslispad valideren voordat productie-informatie wordt gebruikt.",
      "A useful prototype brief": "Een nuttige prototypebrief",
      "Before building, write the prototype brief:": "Schrijf vóór het bouwen de prototypebrief:",
      "Which assumption are we testing?": "Welke aanname testen we?",
      "Who needs to use or judge the prototype?": "Wie moet het prototype gebruiken of beoordelen?",
      "Which data can we safely simulate?": "Welke data kunnen we veilig simuleren?",
      "What does success look like after one or two weeks?": "Hoe ziet succes eruit na één of twee weken?",
      "What decision will we make after the test?": "Welke beslissing nemen we na de test?",
      "If those questions are clear, the prototype becomes a learning tool. If they are vague, the build usually becomes bigger than it needs to be.": "Als die vragen helder zijn, wordt het prototype een leermiddel. Als ze vaag blijven, wordt de bouw meestal groter dan nodig.",
      "Load more": "Laad meer",
      "Readiness check": "Praktische check",
      "Practical rule": "Praktische regel",
      "If an AI idea cannot be explained without naming a tool, it is probably not ready to build yet.": "Als een AI-idee niet uit te leggen is zonder een tool te noemen, is het waarschijnlijk nog niet klaar om te bouwen.",
      "See how this thinking shows up in the Data Management for AI case.": "Bekijk hoe dit terugkomt in de case Datamanagement voor AI.",
      "If you cannot explain the problem type, you are probably not ready to choose the tool yet.": "Als je het type probleem nog niet helder kunt uitleggen, ben je waarschijnlijk nog niet klaar om de tool te kiezen.",
      "See how that decision layer appears in the Data Management for AI case.": "Bekijk hoe die beslislaag terugkomt in de case Datamanagement voor AI.",
      "Do not build the platform to discover the question. Build the prototype to answer it.": "Bouw geen platform om de vraag te ontdekken. Bouw een prototype om de vraag te beantwoorden.",
      "See how that shows up in the OASE Idea Workflow case.": "Bekijk hoe dat terugkomt in de OASE Idee-workflow case.",
      "Start here": "Start hier",
      "Trying to make AI useful in operations?": "Wil je AI bruikbaar maken in operatie?",
      "Begin with the readiness article, then use the decision framework to decide whether the first move is AI, automation, dashboarding or process design.": "Begin met het readiness-artikel en gebruik daarna het keuzeframework om te bepalen of de eerste stap AI, automation, dashboarding of procesontwerp is.",
      "Related case": "Gerelateerde case",
      "Multi-office Operations Platform": "Multi-office Operations Platform",
      "Sales, risk and settlements brought into one operational flow": "Sales, risk en settlements samen in één operationele flow",
      "Data Management for AI": "Datamanagement voor AI",
      "Organizational knowledge mapped before AI and automation decisions are made": "Organisatiekennis structureren voordat AI-keuzes worden gemaakt",
      "OASE Idea Workflow": "OASE Idee-workflow",
      "Improvement ideas moved from suggestion to ownership and follow-up": "Verbeterideeën van losse suggestie naar eigenaarschap en opvolging",
      "Secure Validation Environment": "Veilige validatieomgeving",
      "A safer environment to test, monitor and validate technical change": "Technische veranderingen veiliger testen, monitoren en valideren",
      "/* My toolkit */": "/* Mijn toolkit */",
      "Let's discuss your": "Bespreek",
      "next": "je volgende",
      "Email me": "Mail me",
      "Call me": "Bel me",
      "v.2.1.2 Updated 9 Sep 2026": "v.2.1.2 Bijgewerkt op 9 sep 2026",
      "Based in the Netherlands": "Gevestigd in Nederland",
      "lenses: process, data and delivery": "invalshoeken: proces, data en delivery",
      "I help teams turn complex work into systems people can trust.": "Ik help teams complex werk omzetten in systemen waarop mensen kunnen vertrouwen.",
      "Building software has become faster. The hard part is still deciding what should exist, why it matters, and whether it will hold up when real people and real operations depend on it.": "Software bouwen gaat steeds sneller. De moeilijke vraag blijft wat er moet bestaan, waarom het ertoe doet en of het standhoudt zodra echte mensen en de dagelijkse operatie erop moeten vertrouwen.",
      "I work where operations, data and delivery meet: translating unclear processes into decisions, system logic and software that feels natural in daily use. Technical enough to shape the build, broad enough to protect direction, ownership and pace.": "Ik werk waar operatie, data en delivery samenkomen: onduidelijke processen vertalen naar keuzes, systeemlogica en software die natuurlijk voelt in dagelijks gebruik. Technisch genoeg om mee te bouwen, breed genoeg om richting, eigenaarschap en tempo scherp te houden.",
      "/* Outside of Work */": "/* Buiten werk */",
      "Photos": "Foto's",
      "Creative thought": "Creatieve gedachte",
      "Good systems start with attention": "Goede systemen beginnen met aandacht",
      "The way you notice, listen and structure things outside work shows up in how you build inside it.": "Hoe je buiten werk kijkt, luistert en structuur aanbrengt, zie je terug in hoe je binnen werk bouwt.",
      "Playing": "Aan het verkennen",
      "Prototyping with AI": "Prototypen met AI",
      "Small experiments, fast feedback and enough structure to see what is worth taking further.": "Kleine experimenten, snelle feedback en genoeg structuur om te zien welke ideeën het waard zijn om verder te brengen.",
      "Recently watched": "Recent bekeken",
      "Design the problem first": "Ontwerp eerst het probleem",
      "AI can speed up building, but the real value is still knowing what deserves to be solved.": "AI kan bouwen versnellen, maar de echte waarde zit nog steeds in weten wat echt opgelost moet worden.",
      "Watch": "Bekijk",
      "My articles": "Mijn artikelen",
      "Latest articles": "Laatste artikelen",
      "View all articles": "Bekijk alle artikelen",
      "Coming Soon": "Binnenkort",
      "Role": "Rol",
      "Scope": "Scope",
      "Tools": "Tools",
      "Context": "Context",
      "Problem": "Probleem",
      "Solution": "Oplossing",
      "Result": "Resultaat",
      "Contribution": "Bijdrage",
      "Visual Proof": "Visueel bewijs",
      "VISUAL PROOF": "VISUEEL BEWIJS",
      "What this shows": "Wat dit laat zien",
      "WHAT THIS SHOWS": "WAT DIT LAAT ZIEN",
      "What I helped shape.": "Wat ik hielp vormgeven.",
      "Want to discuss what this could mean in practice?": "Benieuwd wat dit voor jouw team kan betekenen?",
      "A multi-office operations platform that brings sales, risk and settlements into one workflow": "Een multi-office operationsplatform waarin sales, risk en settlements samenkomen",
      "Solution architecture": "Solution architecture",
      "Fullstack delivery": "Fullstack delivery",
      "Multi-office operations": "Multi-office operations",
      "Risk and treasury": "Risk en treasury",
      "Settlement workflows": "Settlement workflows",
      "Operational platform": "Operationeel platform",
      "Operational teams were running work from separate views, files and manual checks.": "Operationele teams werkten vanuit losse overzichten, bestanden en handmatige checks.",
      "That made it harder to align sales, exposure, wallet movement and treasury follow-up across offices.": "Daardoor werd het lastiger om sales, exposure, wallet-bewegingen en treasury-opvolging over kantoren heen af te stemmen.",
      "The workflow was redesigned around roles, shared data and traceable decisions.": "De workflow is opnieuw ingericht rond rollen, gedeelde data en traceerbare beslissingen.",
      "Each office kept the views and actions it needed, while management gained oversight across risk, settlements and financial movement.": "Elk kantoor behield de overzichten en acties die het nodig had, terwijl management overzicht kreeg over risk, settlements en financiële bewegingen.",
      "One operation, visible from every role.": "Eén operatie, zichtbaar vanuit elke rol.",
      "Admin setup for Main Office, Back Office, sales points and direct player access.": "Admin-inrichting voor Main Office, Back Office, verkooppunten en directe toegang voor spelers.",
      "Wallet and weekly settlement view across retail, direct and total channel movement.": "Wallet- en weeksettlement-overzicht over retail, direct en totale kanaalbeweging.",
      "Operational policy screen for commission, sales windows, payouts and exceptions.": "Policy-scherm voor commissies, verkoopvensters, uitbetalingen en uitzonderingen.",
      "Teams get one clearer way to run the operation instead of stitching information together manually.": "Teams krijgen één helder werkproces, in plaats van losse informatie handmatig aan elkaar te knopen.",
      "The case shows how process, roles, data and delivery can become a usable operating layer.": "Deze case laat zien hoe proces, rollen, data en delivery kunnen uitgroeien tot een bruikbare operationele laag.",
      "Mapped how each office contributes to the same operational chain.": "In kaart gebracht hoe elk kantoor bijdraagt aan dezelfde operationele keten.",
      "Translated financial and risk logic into workflows people can actually follow.": "Financiële en risk-logica vertaald naar workflows die mensen echt kunnen volgen.",
      "Kept the system useful for daily work and reliable enough for oversight.": "Het systeem bruikbaar gehouden voor dagelijks werk en betrouwbaar genoeg voor overzicht.",
      "An operating model for teams that need control, not more tools.": "Een operationeel model voor teams die controle nodig hebben, niet nog meer tools.",
      "Useful when an organization needs to bring fragmented operational work into one reliable flow.": "Nuttig wanneer een organisatie versnipperd operationeel werk naar één betrouwbare flow wil brengen.",
      "A data management foundation that makes AI readiness practical": "Een datamanagementfundament dat AI-readiness praktisch maakt",
      "Operational excellence": "Operational excellence",
      "Data management": "Datamanagement",
      "Knowledge mapping": "Kennismapping",
      "Data readiness": "Data-readiness",
      "Use-case framing": "Use-case framing",
      "Data models": "Datamodellen",
      "Dashboards": "Dashboards",
      "AI workflows": "AI-workflows",
      "AI readiness foundation": "AI-readiness fundament",
      "AI initiatives drift when knowledge lives across teams, tools and unwritten context.": "AI-initiatieven raken snel versnipperd wanneer kennis verspreid zit over teams, tools en ongeschreven context.",
      "Capabilities, initiatives, people, strategies, applications, OKRs and epics need trusted relationships before they can support AI.": "Capabilities, initiatieven, mensen, strategieën, applicaties, OKR's en epics hebben betrouwbare relaties nodig voordat AI erop kan bouwen.",
      "Scattered organizational knowledge became a mapped foundation for AI and automation choices.": "Verspreide organisatiekennis is vertaald naar een fundament voor AI- en automatiseringskeuzes.",
      "By mapping domains, ownership and decision paths, teams could see where structured data could support analysis, prioritization and prototypes.": "Door domeinen, eigenaarschap en beslispaden te mappen, konden teams zien waar gestructureerde data betere analyse, prioritering en prototypes kon ondersteunen.",
      "Structured knowledge before AI decisions.": "Gestructureerde kennis vóór AI-keuzes.",
      "Data management questions that make AI readiness concrete.": "Datamanagementvragen die AI-readiness concreet maken.",
      "Signals translated into a small, testable use-case shortlist.": "Signalen vertaald naar een kleine, toetsbare shortlist met use-cases.",
      "Decision path from idea to prototype, MVP or pilot.": "Beslispad van idee naar prototype, MVP of pilot.",
      "Teams get a clearer knowledge base before choosing AI, automation or dashboard work.": "Teams krijgen eerst een duidelijkere kennisbasis voordat ze kiezen voor AI, automatisering of dashboardwerk.",
      "This helps prevent overbuilding and reduces AI drift by connecting ideas to process, data ownership and operational reality.": "Dit helpt voorkomen dat er te veel wordt gebouwd en vermindert AI-drift door ideeën te verbinden met proces, data-eigenaarschap en operationele realiteit.",
      "Mapped organizational concepts into a shared data-management view.": "Organisatieconcepten gemapt naar een gedeeld datamanagementoverzicht.",
      "Connected process and data ownership with realistic AI and automation use cases.": "Proces- en data-eigenaarschap verbonden met realistische AI- en automatiseringsuse-cases.",
      "Kept prototypes grounded in structured, explainable operational context.": "Prototypes gebaseerd op gestructureerde, uitlegbare operationele context.",
      "A stronger starting point for AI work: the knowledge layer underneath it.": "Een sterker startpunt voor AI-werk: de kennislaag eronder.",
      "Useful when an organization wants AI progress that is grounded in the data and context it already creates.": "Nuttig wanneer een organisatie AI-stappen wil zetten op basis van de data en context die ze al creëert.",
      "An innovation workflow that helps ideas move from suggestion to ownership": "Een innovatieworkflow die ideeën van suggestie naar eigenaarschap brengt",
      "Functional architecture": "Functionele architectuur",
      "Idea intake": "Idee-intake",
      "Ownership": "Eigenaarschap",
      "Progress": "Voortgang",
      "Innovation workflow": "Innovatieworkflow",
      "Improvement ideas were easy to raise, but harder to assess, own and follow up.": "Verbeterideeën kwamen makkelijk binnen, maar waren lastiger te beoordelen, toe te wijzen en op te volgen.",
      "Without a shared flow, good ideas could stay scattered across conversations, documents and separate initiatives.": "Zonder gedeelde flow konden goede ideeën blijven hangen in gesprekken, documenten en losse initiatieven.",
      "The process became a role-based workflow for intake, assessment and progress.": "Het proces werd een op rollen gebaseerde workflow voor intake, beoordeling en voortgang.",
      "Teams could register ideas, discuss value, assign ownership and keep improvement work visible.": "Teams konden ideeën registreren, waarde bespreken, eigenaarschap toewijzen en verbeterwerk zichtbaar houden.",
      "A clearer route from idea intake to decision-making.": "Een duidelijkere route van idee-intake naar besluitvorming.",
      "Role-based entry so people land in the right flow.": "Op rollen gebaseerde instap zodat mensen in de juiste flow landen.",
      "Shared categorization to make different ideas easier to compare.": "Gedeelde categorisering om verschillende ideeën makkelijker te vergelijken.",
      "Overview for progress, activity and follow-up.": "Overzicht voor voortgang, activiteit en opvolging.",
      "Ideas become easier to compare, prioritize and move forward.": "Ideeën worden makkelijker te vergelijken, te prioriteren en verder te brengen.",
      "The value is not just the platform, but the shared rhythm it creates around improvement work.": "De waarde zit niet alleen in het platform, maar in het gedeelde ritme dat ontstaat rond verbeterwerk.",
      "Translated an informal idea process into a structure people can use.": "Een informeel ideeproces vertaald naar een structuur die mensen kunnen gebruiken.",
      "Balanced management visibility with practical team-level follow-up.": "Inzicht voor management in balans gebracht met praktische opvolging op teamniveau.",
      "Kept the workflow simple enough to adopt and structured enough to scale.": "De workflow eenvoudig genoeg gehouden om in gebruik te nemen en gestructureerd genoeg om op te schalen.",
      "A practical way to turn improvement energy into accountable progress.": "Een praktische manier om verbeterenergie om te zetten in voortgang met eigenaarschap.",
      "Useful when teams have ideas, but need a clearer route toward decisions and delivery.": "Nuttig wanneer teams ideeën hebben, maar een duidelijkere route naar besluitvorming en uitvoering nodig hebben.",
      "A secure OTAP setup that gives teams a safer place to validate change": "Een veilige OTAP-opzet die teams een betere plek geeft om verandering te valideren",
      "Infrastructure architecture": "Infrastructuurarchitectuur",
      "Platform thinking": "Platformdenken",
      "Secure OTAP": "Veilige OTAP",
      "Monitoring": "Monitoring",
      "Access": "Toegang",
      "Validation environment": "Validatieomgeving",
      "New concepts need a controlled environment before they touch production-like work.": "Nieuwe concepten hebben een gecontroleerde omgeving nodig voordat ze productie raken.",
      "Without clear boundaries, testing depends too much on manual setup, shared environments and unclear access routes.": "Zonder duidelijke grenzen hangt testen te veel af van handmatige inrichting, gedeelde omgevingen en onduidelijke toegangsroutes.",
      "The environment was structured around access, deployment, monitoring and separated responsibilities.": "De omgeving is ingericht rond toegang, deployment, monitoring en gescheiden verantwoordelijkheden.",
      "That created a safer validation space where technical ideas could be tested with more control and visibility.": "Zo ontstond een veiligere validatieruimte waarin technische ideeën met meer controle en zichtbaarheid konden worden getest.",
      "A validation environment with operational discipline.": "Een validatieomgeving met operationele discipline.",
      "Management layer for controlled rollout and environment visibility.": "Beheerlaag voor gecontroleerde uitrol en zicht op de omgeving.",
      "DNS and filtering as part of the access and security model.": "DNS en filtering als onderdeel van het toegangs- en securitymodel.",
      "Monitoring view for availability, resources and performance.": "Monitoringoverzicht voor beschikbaarheid, resources en performance.",
      "Teams get more confidence before moving ideas further into delivery.": "Teams kunnen ideeën met meer vertrouwen richting delivery brengen.",
      "The setup creates room to test technical ideas while keeping security, observability and repeatability in view.": "De opzet creëert ruimte om technische ideeën te testen, terwijl security, observability en herhaalbaarheid in beeld blijven.",
      "Designed the environment as a small platform, not a loose technical sandbox.": "De omgeving ontworpen als klein platform, niet als losse technische sandbox.",
      "Kept access, monitoring, DNS and deployment responsibilities separated.": "Toegang, monitoring, DNS en deploymentverantwoordelijkheden gescheiden gehouden.",
      "Made validation easier without lowering operational control.": "Validatie makkelijker gemaakt zonder grip op de operatie te verliezen.",
      "A safer foundation for teams that need to test, learn and deliver with control.": "Een veiligere basis voor teams die met controle willen testen, leren en leveren.",
      "Useful when technical delivery needs room to move without creating avoidable operational risk.": "Nuttig wanneer technische teams ruimte nodig hebben om te testen en te leveren, zonder onnodig operationeel risico te creëren."
    },
    attributes: {
      "Primary navigation": "Primaire navigatie",
      "Sulay Ramos home": "Startpagina Sulay Ramos",
      "Portfolio": "Portfolio",
      "Work": "Werk",
      "Toolkit": "Toolkit",
      "About": "Over",
      "Email": "E-mail",
      "Download CV": "CV downloaden",
      "Open navigation menu": "Navigatiemenu openen",
      "Close navigation menu": "Navigatiemenu sluiten",
      "Close SR AI": "Sluit SR AI",
      "Suggested questions": "Voorbeeldvragen",
      "SR AI is typing": "SR AI typt",
      "SR AI input coming soon": "SR AI-invoer komt binnenkort",
      "Ask about Sulay": "Vraag naar cases, werkwijze of fit",
      "Introduction": "Introductie",
      "Featured work": "Uitgelicht werk",
      "Tools and disciplines": "Tools en disciplines",
      "Profile details": "Profielgegevens",
      "Profile highlights": "Profielhighlights",
      "Previous highlight": "Vorige highlight",
      "Next highlight": "Volgende highlight",
      "Moments outside of work": "Momenten buiten werk",
      "Watch on YouTube": "Bekijk op YouTube",
      "Contact": "Contact",
      "Case summary": "Casesamenvatting",
      "Case breakdown": "Case-uitwerking",
      "Result and contribution": "Resultaat en bijdrage",
      "Contact about this case": "Contact over deze case",
      "Article archive": "Artikelarchief",
      "Article filters": "Artikelfilters",
      "Abstract process, data and prototype layers for AI readiness": "Abstracte lagen voor proces, data en prototypes rond AI-readiness",
      "Abstract decision system for choosing between AI, automation, dashboards and process improvement": "Abstract beslissysteem voor kiezen tussen AI, automation, dashboards en procesverbetering",
      "Abstract staged product development path from idea to prototype and pilot": "Abstract productontwikkelpad van idee naar prototype en pilot"
    },
    meta: {
      "Portfolio of Sulay Ramos: fullstack development, AI-native systems and practical automation.": "Portfolio van Sulay Ramos: fullstack development, AI-native systemen en praktische automatisering.",
      "Explore selected work and live portfolio cases by Sulay Ramos.": "Bekijk geselecteerd werk en portfolio-cases van Sulay Ramos.",
      "Software, operations, AI-native systems and practical automation.": "Software, operatie, AI-native systemen en praktische automatisering.",
      "About Sulay Ramos: a software builder connecting business context, operations and technical execution.": "Over Sulay Ramos: een softwarebouwer die businesscontext, operatie en technische uitvoering verbindt.",
      "Software, AI-native systems, operations and practical automation.": "Software, AI-native systemen, operations en praktische automatisering.",
      "A case study by Sulay Ramos about bringing sales, risk, treasury and settlement work into one clearer operational workflow.": "Een case study van Sulay Ramos over sales, risk, treasury en settlements samenbrengen in één duidelijkere operationele workflow.",
      "Articles by Sulay Ramos about AI readiness, workflow automation, process design, dashboards and practical prototyping.": "Artikelen van Sulay Ramos over AI-readiness, workflowautomatisering, procesontwerp, dashboards en praktisch prototypen.",
      "Practical writing about AI readiness, workflow automation and turning complex work into reliable systems.": "Praktische artikelen over AI-readiness, workflowautomatisering en complex werk omzetten in betrouwbare systemen.",
      "Practical writing about AI readiness, workflow automation and systems that hold up in real operations.": "Praktische artikelen over AI-readiness, workflowautomatisering en systemen die standhouden in de dagelijkse operatie.",
      "AI readiness starts with process insight, data ownership and safe prototype thinking before choosing tools.": "AI-readiness begint met procesinzicht, data-eigenaarschap en veilig prototype-denken voordat je tools kiest.",
      "Why the best AI work starts with process insight, data ownership and one safe test.": "Waarom goed AI-werk begint met procesinzicht, data-eigenaarschap en één veilige test.",
      "A practical decision framework for choosing between AI, automation, dashboards, software and process improvement.": "Een praktisch keuzeframework voor kiezen tussen AI, automatisering, dashboards, software en procesverbetering.",
      "A practical way to choose the right first move before the build gets too big.": "Een praktische manier om de juiste eerste stap te kiezen voordat de bouw te groot wordt.",
      "Why a prototype should test the riskiest assumption before a team builds a full platform.": "Waarom een prototype eerst de grootste aanname moet testen voordat een team een volledig platform bouwt.",
      "A prototype is not a smaller product. It is a focused way to test the riskiest assumption.": "Een prototype is geen kleiner product. Het is een gerichte manier om de grootste aanname te testen."
    },
    aiResponse:
      "Deze AI-chat wordt zorgvuldig opgebouwd. Binnenkort kun je gerichte vragen stellen over mijn cases, werkwijze en fit, met antwoorden die stevig op dit portfolio zijn gebaseerd.",
    hero: {
      final: "Ik help teams complexe workflows omzetten in duidelijke keuzes,\nwerkbare systemen en betrouwbare uitvoering.",
      typo: "Ik help teams complexe workflows omzetten in duidelijke keuzs",
      correction: "Ik help teams complexe workflows omzetten in duidelijke keuz",
      aria: "Ik help teams complexe workflows omzetten in duidelijke keuzes, werkbare systemen en betrouwbare uitvoering."
    },
    metrics: [
      {
        value: "3",
        label: "invalshoeken: proces, data en delivery"
      },
      {
        value: "1",
        label: "flow van onzekerheid naar eigenaarschap en uitvoering"
      },
      {
        value: "5+",
        label: "jaar in corporate IT, operations en delivery"
      }
    ],
    scrambleWords: ["stap", "idee", "project", "match"],
    sound: {
      on: "Geluid aan",
      off: "Geluid uit",
      toggle: "Portfolio-geluid aan- of uitzetten"
    },
    timeLocale: "nl-NL",
    timeSuffix: "Amsterdamse tijd"
  }
};

function normalizePath(pathname = window.location.pathname) {
  if (pathname.length > 1 && pathname.endsWith("/")) return pathname.slice(0, -1);
  return pathname || "/";
}

function readStoredLanguagePreference() {
  try {
    const storedLanguage = window.localStorage.getItem(LANGUAGE_PREFERENCE_KEY);
    return storedLanguage === "nl" ? "nl" : "en";
  } catch {
    return "en";
  }
}

function storeLanguagePreference(language) {
  try {
    window.localStorage.setItem(LANGUAGE_PREFERENCE_KEY, language);
  } catch {
    // Language preference is a progressive enhancement; ignore storage failures.
  }
}

function getLanguageCopy(language = currentLanguage) {
  return language === "nl" ? I18N.nl : DEFAULT_COPY;
}

function translateStaticPhrase(phrase, language = currentLanguage) {
  if (!phrase) return phrase;
  if (language !== "nl") return phrase;
  return I18N.nl.text[phrase] || I18N.nl.attributes[phrase] || phrase;
}

function syncCvDownloadLinks(language = currentLanguage) {
  const cvDownload = CV_DOWNLOADS[language] || CV_DOWNLOADS.en;

  cvDownloadLinks.forEach((link) => {
    link.href = cvDownload.path;
    link.setAttribute("download", cvDownload.filename);
  });
}

function preserveWhitespace(original, replacement) {
  const leading = original.match(/^\s*/)?.[0] || "";
  const trailing = original.match(/\s*$/)?.[0] || "";
  return `${leading}${replacement}${trailing}`;
}

function createLanguageToggle(variant) {
  const wrapper = document.createElement("div");
  wrapper.className = `language-toggle language-toggle--${variant}`;
  wrapper.setAttribute("role", "group");
  wrapper.setAttribute("aria-label", "Language");
  wrapper.setAttribute("data-language-toggle", "");
  wrapper.insertAdjacentHTML(
    "beforeend",
    `<span class="language-toggle__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" focusable="false">
        <circle cx="12" cy="12" r="9"></circle>
        <path d="M3 12h18"></path>
        <path d="M12 3c2.4 2.7 3.6 5.7 3.6 9s-1.2 6.3-3.6 9"></path>
        <path d="M12 3c-2.4 2.7-3.6 5.7-3.6 9s1.2 6.3 3.6 9"></path>
      </svg>
    </span>`
  );

  ["en", "nl"].forEach((language) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("data-language-option", language);
    button.setAttribute("lang", language);
    button.textContent = language.toUpperCase();
    wrapper.appendChild(button);
  });

  return wrapper;
}

function initLanguageControls() {
  const brand = document.querySelector(".brand");

  if (brand && !document.querySelector(".brand-zone")) {
    const brandZone = document.createElement("div");
    brandZone.className = "brand-zone";
    brand.parentNode.insertBefore(brandZone, brand);
    brandZone.appendChild(brand);
    brandZone.appendChild(createLanguageToggle("utility"));
  }

  if (primaryNav && !primaryNav.querySelector(".language-toggle--menu")) {
    primaryNav.appendChild(createLanguageToggle("menu"));
  }

  document.querySelectorAll("[data-language-option]").forEach((button) => {
    button.addEventListener("click", () => {
      applyLanguage(button.getAttribute("data-language-option") === "nl" ? "nl" : "en");
    });
  });

  applyLanguage(readStoredLanguagePreference(), { persist: false });
}

function syncLanguageControls(language = currentLanguage) {
  document.querySelectorAll("[data-language-toggle]").forEach((toggle) => {
    toggle.setAttribute("aria-label", language === "nl" ? "Taal" : "Language");
  });

  document.querySelectorAll("[data-language-option]").forEach((button) => {
    const isActive = button.getAttribute("data-language-option") === language;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
    button.setAttribute("aria-current", isActive ? "true" : "false");
  });
}

function translateTextNodes(language = currentLanguage) {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || ["SCRIPT", "STYLE", "SVG"].includes(parent.tagName)) return NodeFilter.FILTER_REJECT;
      if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  nodes.forEach((node) => {
    if (!originalTextNodes.has(node)) {
      originalTextNodes.set(node, node.nodeValue);
    }

    const original = originalTextNodes.get(node);
    const trimmedOriginal = original.trim();
    const translated = language === "nl" ? I18N.nl.text[trimmedOriginal] : trimmedOriginal;
    if (!translated) return;
    node.nodeValue = preserveWhitespace(original, translated);
  });
}

function translateAttributes(language = currentLanguage) {
  const attributes = ["aria-label", "placeholder", "content", "alt"];

  document.querySelectorAll("*").forEach((element) => {
    attributes.forEach((attribute) => {
      if (!element.hasAttribute(attribute)) return;
      const originalKey = `${attribute}:${element.tagName}:${element.getAttribute(attribute)}`;
      if (!originalAttributes.has(element)) originalAttributes.set(element, new Map());

      const elementAttributes = originalAttributes.get(element);
      if (!elementAttributes.has(attribute)) {
        elementAttributes.set(attribute, element.getAttribute(attribute));
      }

      const original = elementAttributes.get(attribute);
      const sourceMap = attribute === "content" ? I18N.nl.meta : I18N.nl.attributes;
      const translated = language === "nl" ? sourceMap[original] || I18N.nl.text[original] || original : original;
      element.setAttribute(attribute, translated);
    });
  });
}

function syncScrambleTargets(language = currentLanguage) {
  document.querySelectorAll('[data-scramble-hover="target"]').forEach((target) => {
    target.dataset.scrambleOriginalText = target.textContent.trim();
  });

  scrambleLoopTargets.forEach((target) => {
    const words = getLanguageCopy(language).scrambleWords;
    target.dataset.scrambleWords = words.join("|");
    target.dataset.scrambleLanguageVersion = String(languageVersion);
    target.dataset.scrambleActiveIndex = "0";
    target.textContent = words[0];
  });
}

function syncHeroStaticCopy(language = currentLanguage) {
  if (!heroTypewriter) return;

  const heroCopy = getLanguageCopy(language).hero;
  const lineTargets = heroTypewriter.querySelectorAll("[data-typewriter-line]");
  heroTypewriter.setAttribute("aria-label", heroCopy.aria);

  heroCopy.final.split("\n").forEach((line, index) => {
    if (lineTargets[index]) lineTargets[index].textContent = line;
  });
}

function syncAIChatStaticCopy(language = currentLanguage) {
  setAIChatButtonState?.(aiChat?.dataset.chatState === "open");

  aiChatSuggestionButtons.forEach((button) => {
    const suggestionText = button.textContent?.replace(/^→\s*/, "").trim() || "";
    button.setAttribute(
      "aria-label",
      language === "nl" ? `Voorbeeldvraag: ${suggestionText}` : `Preview question: ${suggestionText}`
    );
  });

  if (aiChatInput) {
    aiChatInput.placeholder = translateStaticPhrase("Ask about Sulay...", language);
    aiChatInput.setAttribute("aria-label", translateStaticPhrase("Ask about Sulay", language));
  }
}

function applyLanguage(language, options = {}) {
  currentLanguage = language === "nl" ? "nl" : "en";
  languageVersion += 1;
  document.documentElement.lang = currentLanguage;

  if (options.persist !== false) {
    storeLanguagePreference(currentLanguage);
  }

  document.title = currentLanguage === "nl" ? I18N.nl.title[normalizePath()] || defaultDocumentTitle : defaultDocumentTitle;
  translateTextNodes(currentLanguage);
  translateAttributes(currentLanguage);
  syncLanguageControls(currentLanguage);
  syncScrambleTargets(currentLanguage);
  syncHeroStaticCopy(currentLanguage);
  syncAIChatStaticCopy(currentLanguage);
  syncCvDownloadLinks(currentLanguage);
  syncBlogHubCopy();

  if (aiChat?.dataset.chatState === "open") {
    resetAIChatPreview();
    aiChatTypingTimer = window.setTimeout(typeAIChatResponse, 400);
  }

  try {
    renderMetric();
  } catch {
    // Metrics may not be initialized during the first language pass.
  }

  try {
    renderLocalTime();
  } catch {
    // Local time may not be initialized during the first language pass.
  }

  try {
    updateSoundToggle();
  } catch {
    // The sound toggle is created later in the boot sequence.
  }
}

function readStoredSoundPreference() {
  try {
    return window.localStorage.getItem(SOUND_PREFERENCE_KEY) === "on";
  } catch {
    return false;
  }
}

function storeSoundPreference(isEnabled) {
  try {
    window.localStorage.setItem(SOUND_PREFERENCE_KEY, isEnabled ? "on" : "off");
  } catch {
    // Local storage can be unavailable in stricter privacy modes.
  }
}

function getAudioContext() {
  if (!audioState.enabled || !isPageAudioActive()) return null;

  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) return null;

  if (!audioState.context) {
    audioState.context = new AudioContextConstructor();
  }

  if (audioState.context.state === "suspended") {
    audioState.context.resume().catch(() => {});
  }

  return audioState.context;
}

function createNoiseBuffer(context, duration) {
  const length = Math.max(1, Math.floor(context.sampleRate * duration));
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const channel = buffer.getChannelData(0);

  for (let index = 0; index < length; index += 1) {
    channel[index] = Math.random() * 2 - 1;
  }

  return buffer;
}

function playWhooshSound() {
  const context = getAudioContext();
  if (!context) return;

  const start = context.currentTime;
  const duration = 0.34;
  const noise = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const gain = context.createGain();

  noise.buffer = createNoiseBuffer(context, duration);
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(560, start);
  filter.frequency.exponentialRampToValueAtTime(3200, start + duration * 0.42);
  filter.frequency.exponentialRampToValueAtTime(1100, start + duration);
  filter.Q.value = 0.6;

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(0.075, start + 0.045);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  noise.connect(filter).connect(gain).connect(context.destination);
  noise.start(start);
  noise.stop(start + duration);
}

function playTypingTick() {
  const context = getAudioContext();
  if (!context) return;

  const start = context.currentTime;
  const duration = 0.026 + Math.random() * 0.012;
  const noise = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const gain = context.createGain();

  noise.buffer = createNoiseBuffer(context, duration);
  filter.type = "bandpass";
  filter.frequency.value = 1450 + Math.random() * 1250;
  filter.Q.value = 6;

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(0.018 + Math.random() * 0.014, start + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  noise.connect(filter).connect(gain).connect(context.destination);
  noise.start(start);
  noise.stop(start + duration);
}

function isPageAudioActive() {
  return document.visibilityState !== "hidden" && document.hasFocus();
}

function pauseTypingSoundTimer() {
  if (!audioState.typingTimer) return;
  window.clearTimeout(audioState.typingTimer);
  audioState.typingTimer = null;
}

function runTypingSoundTimer() {
  if (
    !audioState.enabled ||
    !audioState.typingSources.size ||
    audioState.typingTimer ||
    !isPageAudioActive() ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const scheduleTick = () => {
    if (!audioState.enabled || !audioState.typingSources.size || !isPageAudioActive()) {
      audioState.typingTimer = null;
      return;
    }

    playTypingTick();
    audioState.typingTimer = window.setTimeout(scheduleTick, 42 + Math.random() * 78);
  };

  scheduleTick();
}

function startTypingSound(source = "default") {
  audioState.typingSources.add(source);
  runTypingSoundTimer();
}

function stopTypingSound(source = "default") {
  audioState.typingSources.delete(source);

  if (audioState.typingSources.size) return;
  pauseTypingSoundTimer();
}

function updateSoundToggle() {
  if (!audioState.toggle) return;

  const soundCopy = getLanguageCopy().sound;
  const label = audioState.enabled ? soundCopy.on : soundCopy.off;
  audioState.toggle.dataset.soundState = audioState.enabled ? "on" : "off";
  audioState.toggle.setAttribute("aria-pressed", String(audioState.enabled));
  audioState.toggle.setAttribute("aria-label", `${label}. ${soundCopy.toggle}`);
  audioState.toggle.querySelector("[data-sound-label]").textContent = label;
}

function setSoundEnabled(isEnabled) {
  audioState.enabled = isEnabled;
  storeSoundPreference(isEnabled);
  updateSoundToggle();

  if (!isEnabled) {
    pauseTypingSoundTimer();
    return;
  }

  runTypingSoundTimer();
}

function syncTypingSoundTimerWithPageState() {
  if (!isPageAudioActive()) {
    pauseTypingSoundTimer();
    return;
  }

  runTypingSoundTimer();
}

function initSoundToggle() {
  if (!document.body) return;

  audioState.enabled = readStoredSoundPreference();

  const toggle = document.createElement("button");
  toggle.className = "sound-toggle";
  toggle.type = "button";
  toggle.innerHTML = `
    <svg class="sound-toggle__icon" aria-hidden="true" viewBox="0 0 24 24">
      <path d="M4 10v4h4l5 4V6l-5 4H4Z"></path>
      <path class="sound-toggle__wave" d="M16 9.5c1.1 1.4 1.1 3.6 0 5"></path>
      <path class="sound-toggle__wave sound-toggle__wave--outer" d="M18.5 7c2.2 2.8 2.2 7.2 0 10"></path>
    </svg>
    <span class="sound-toggle__divider" aria-hidden="true"></span>
    <span data-sound-label></span>
  `;
  toggle.addEventListener("click", () => {
    setSoundEnabled(!audioState.enabled);
  });

  audioState.toggle = toggle;
  document.body.appendChild(toggle);
  updateSoundToggle();
}

initLanguageControls();

function syncNavMenuAccessibility(isOpen = siteHeader?.classList.contains("menu-open")) {
  if (!primaryNav) return;

  const isCompact = window.innerWidth <= 1120;
  const shouldHide = isCompact && !isOpen;
  primaryNav.setAttribute("aria-hidden", String(shouldHide));
  primaryNav.querySelectorAll("a, button").forEach((link) => {
    if (shouldHide) {
      link.setAttribute("tabindex", "-1");
      return;
    }

    link.removeAttribute("tabindex");
  });
}

function isCompactNavigationViewport() {
  return window.matchMedia("(max-width: 1120px)").matches;
}

function closeNavMenu(options = {}) {
  if (!siteHeader || !navToggle) return;

  const wasOpen = siteHeader.classList.contains("menu-open");
  siteHeader.classList.remove("menu-open");
  document.body.classList.remove("nav-open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", translateStaticPhrase("Open navigation menu"));
  syncNavMenuAccessibility(false);

  if (wasOpen && options.withSound && isCompactNavigationViewport()) {
    playWhooshSound();
  }
}

function toggleNavMenu() {
  if (!siteHeader || !navToggle) return;

  const isOpen = siteHeader.classList.toggle("menu-open");
  document.body.classList.toggle("nav-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", translateStaticPhrase(isOpen ? "Close navigation menu" : "Open navigation menu"));
  syncNavMenuAccessibility(isOpen);

  if (isCompactNavigationViewport()) {
    playWhooshSound();
  }
}

navToggle?.addEventListener("click", toggleNavMenu);
primaryNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => closeNavMenu({ withSound: true }));
});
syncNavMenuAccessibility();

function setAIChatButtonState(isOpen) {
  aiChatToggles.forEach((toggle) => {
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  aiChatLabels.forEach((label) => {
    label.textContent = translateStaticPhrase(isOpen ? "Close AI" : "Ask SR AI");
  });
}

function clearAIChatTypingTimer() {
  stopTypingSound("chat");
  if (!aiChatTypingTimer) return;
  window.clearTimeout(aiChatTypingTimer);
  aiChatTypingTimer = null;
}

function resetAIChatPreview() {
  clearAIChatTypingTimer();
  if (aiChatLoader) aiChatLoader.hidden = false;
  if (aiChatMessage) aiChatMessage.hidden = true;
  if (aiChatOutput) aiChatOutput.textContent = "";
  if (aiChatInput) aiChatInput.value = "";
}

function typeAIChatResponse() {
  if (!aiChatLoader || !aiChatMessage || !aiChatOutput) return;

  const response = getLanguageCopy().aiResponse;
  aiChatLoader.hidden = true;
  aiChatMessage.hidden = false;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    aiChatOutput.textContent = response;
    stopTypingSound("chat");
    return;
  }

  let index = 0;
  startTypingSound("chat");

  function renderNextCharacter() {
    aiChatOutput.textContent = response.slice(0, index);

    if (index >= response.length) {
      stopTypingSound("chat");
      aiChatTypingTimer = null;
      return;
    }

    const character = response[index];
    index += 1;
    const delay = character === "." || character === "," ? 130 : 15 + Math.random() * 20;
    aiChatTypingTimer = window.setTimeout(renderNextCharacter, delay);
  }

  renderNextCharacter();
}

function openAIChat() {
  if (!aiChat) return;

  closeNavMenu();
  resetAIChatPreview();
  aiChat.dataset.chatState = "open";
  aiChat.setAttribute("aria-hidden", "false");
  document.body.classList.add("chat-open");
  setAIChatButtonState(true);
  playWhooshSound();

  window.setTimeout(() => {
    aiChatPanel?.focus({ preventScroll: true });
  }, 0);

  aiChatTypingTimer = window.setTimeout(typeAIChatResponse, 900);
}

function closeAIChat() {
  if (!aiChat) return;

  aiChat.dataset.chatState = "closed";
  aiChat.setAttribute("aria-hidden", "true");
  document.body.classList.remove("chat-open");
  setAIChatButtonState(false);
  playWhooshSound();
  resetAIChatPreview();
}

function toggleAIChat() {
  if (!aiChat) return;

  if (aiChat.dataset.chatState === "open") {
    closeAIChat();
    return;
  }

  openAIChat();
}

aiChatToggles.forEach((toggle) => toggle.addEventListener("click", toggleAIChat));
aiChatCloseButtons.forEach((button) => button.addEventListener("click", closeAIChat));

function syncBlogHubCopy() {
  blogHubRenderers.forEach((render) => render());
}

function initBlogHub() {
  document.querySelectorAll("[data-blog-hub]").forEach((hub) => {
    const items = Array.from(hub.querySelectorAll("[data-blog-item]"));
    const filters = Array.from(hub.querySelectorAll("[data-blog-filter]"));
    const featured = hub.querySelector("[data-blog-featured]");
    const featuredImage = featured?.querySelector("img");
    const featuredMeta = featured?.querySelector(".blog-meta");
    const featuredTitle = featured?.querySelector("strong");
    const featuredExcerpt = featured?.querySelector("em");
    const loadMore = hub.querySelector("[data-blog-load-more]");
    const count = hub.querySelector("[data-blog-count]");
    const initialVisible = Number.parseInt(hub.dataset.blogInitialVisible || "6", 10);
    let activeTopic = "all";
    let visibleLimit = initialVisible;

    const matchesTopic = (element) => activeTopic === "all" || element.dataset.topic === activeTopic;

    function formatArticleCount(total) {
      const noun = currentLanguage === "nl" ? (total === 1 ? "artikel" : "artikelen") : total === 1 ? "article" : "articles";
      return `${total} ${noun}`;
    }

    function syncFeaturedArticle(matchingItems) {
      if (!featured) return;

      const sourceItem = matchingItems[0] || items[0];
      if (!sourceItem) {
        featured.hidden = true;
        return;
      }

      const sourceMeta = sourceItem.querySelector(".blog-meta")?.textContent.trim() || "";
      const sourceTitle = sourceItem.querySelector("strong")?.textContent.trim() || "";
      const sourceExcerpt = sourceItem.querySelector("em")?.textContent.trim() || "";
      const featuredPrefix = currentLanguage === "nl" ? "Uitgelicht" : "Featured";

      featured.href = sourceItem.getAttribute("href") || featured.href;
      featured.dataset.topic = sourceItem.dataset.topic || "";
      featured.hidden = false;

      if (featuredImage) {
        featuredImage.src = sourceItem.dataset.featuredImage || featuredImage.src;
        featuredImage.alt = translateStaticPhrase(sourceItem.dataset.featuredAlt || featuredImage.alt);
      }

      if (featuredMeta) {
        featuredMeta.textContent = sourceMeta ? `${featuredPrefix} / ${sourceMeta}` : featuredPrefix;
      }

      if (featuredTitle) {
        featuredTitle.textContent = sourceTitle;
      }

      if (featuredExcerpt) {
        featuredExcerpt.textContent = sourceExcerpt;
      }
    }

    function renderBlogHub() {
      const matchingItems = items.filter(matchesTopic);

      items.forEach((item) => {
        const index = matchingItems.indexOf(item);
        item.hidden = index === -1 || index >= visibleLimit;
      });

      syncFeaturedArticle(matchingItems);

      filters.forEach((filter) => {
        const isActive = filter.dataset.blogFilter === activeTopic;
        filter.classList.toggle("is-active", isActive);
        filter.setAttribute("aria-pressed", String(isActive));
      });

      if (count) {
        count.textContent = formatArticleCount(matchingItems.length);
      }

      if (loadMore) {
        loadMore.hidden = visibleLimit >= matchingItems.length;
      }
    }

    filters.forEach((filter) => {
      filter.setAttribute("aria-pressed", String(filter.classList.contains("is-active")));
      filter.addEventListener("click", () => {
        activeTopic = filter.dataset.blogFilter || "all";
        visibleLimit = initialVisible;
        renderBlogHub();
      });
    });

    loadMore?.addEventListener("click", () => {
      visibleLimit += initialVisible;
      renderBlogHub();
    });

    blogHubRenderers.add(renderBlogHub);
    renderBlogHub();
  });
}

function enhanceAIChatPreviewControls() {
  const inputLine = document.querySelector(".ai-chat__input-line");
  const composer = document.querySelector(".ai-chat__composer");
  const inputPlaceholder = inputLine?.querySelector(":scope > span");

  composer?.removeAttribute("aria-disabled");

  if (!aiChatInput && inputLine && inputPlaceholder) {
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = translateStaticPhrase("Ask about Sulay...");
    input.setAttribute("aria-label", translateStaticPhrase("Ask about Sulay"));
    input.setAttribute("autocomplete", "off");
    input.setAttribute("data-ai-chat-input", "");
    inputPlaceholder.replaceWith(input);
    aiChatInput = input;
  }

  aiChatSuggestionButtons.forEach((button) => {
    const suggestionText = button.textContent?.replace(/^→\s*/, "").trim() || "";
    button.disabled = false;
    button.setAttribute(
      "aria-label",
      currentLanguage === "nl" ? `Voorbeeldvraag: ${suggestionText}` : `Preview question: ${suggestionText}`
    );

    button.addEventListener("click", () => {
      if (!aiChatInput) return;
      const suggestionText = button.textContent?.replace(/^→\s*/, "").trim() || "";
      aiChatInput.value = suggestionText;
      aiChatInput.focus();
    });
  });
}

enhanceAIChatPreviewControls();
initBlogHub();
initSoundToggle();
resetAIChatPreview();
document.addEventListener("visibilitychange", syncTypingSoundTimerWithPageState);
window.addEventListener("blur", syncTypingSoundTimerWithPageState);
window.addEventListener("focus", syncTypingSoundTimerWithPageState);
window.addEventListener("pagehide", pauseTypingSoundTimer);
window.addEventListener("pageshow", syncTypingSoundTimerWithPageState);

function initHeroVideoReveal() {
  if (!heroWorkingVideo) return;
  let revealStarted = false;

  const revealVideo = () => {
    if (revealStarted) return;
    revealStarted = true;

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        heroWorkingVideo.classList.add("is-ready");
      });
    });
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroWorkingVideo.classList.add("is-ready");
    return;
  }

  if (heroWorkingVideo.readyState >= 2) {
    revealVideo();
  }

  heroWorkingVideo.addEventListener("loadeddata", revealVideo, { once: true });
  heroWorkingVideo.addEventListener("canplay", revealVideo, { once: true });
  heroWorkingVideo.addEventListener("playing", revealVideo, { once: true });
  heroWorkingVideo.addEventListener("error", revealVideo, { once: true });

  const playPromise = heroWorkingVideo.play?.();
  playPromise?.catch?.(() => {});
}

initHeroVideoReveal();

function initScrambleHover() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  scrambleHoverLinks.forEach((link) => {
    const target = link.querySelector('[data-scramble-hover="target"]');
    if (!target) return;

    const originalText = target.textContent;
    const customHoverText = target.getAttribute("data-scramble-text");
    const chars = target.getAttribute("data-scramble-chars") || SCRAMBLE_CHARS;
    let animationFrame = null;

    function getFinalText() {
      return customHoverText || target.dataset.scrambleOriginalText || originalText;
    }

    function resetText() {
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
      target.textContent = target.dataset.scrambleOriginalText || originalText;
    }

    function scrambleText() {
      resetText();
      const startedAt = window.performance.now();
      const finalText = getFinalText();

      function render(now) {
        const progress = Math.min((now - startedAt) / SCRAMBLE_DURATION, 1);
        const revealedCharacters = Math.floor(progress * finalText.length);

        target.textContent = [...finalText]
          .map((character, index) => {
            if (character === " ") return " ";
            if (index < revealedCharacters) return character;
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("");

        if (progress < 1) {
          animationFrame = window.requestAnimationFrame(render);
          return;
        }

        target.textContent = finalText;
        animationFrame = null;
      }

      animationFrame = window.requestAnimationFrame(render);
    }

    link.addEventListener("mouseenter", scrambleText);
    link.addEventListener("mouseleave", resetText);
    link.addEventListener("focus", scrambleText);
    link.addEventListener("blur", resetText);
  });
}

initScrambleHover();

function initHeroTypewriter() {
  if (!heroTypewriter) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const lineTargets = heroTypewriter.querySelectorAll("[data-typewriter-line]");
  if (!lineTargets.length) return;

  const HERO_TYPING_SOURCE = "hero";
  const cursor = document.createElement("span");
  cursor.className = "typewriter-cursor";
  cursor.setAttribute("aria-hidden", "true");
  let isHeroVisible = false;
  const resumeWaiters = new Set();

  function sleep(ms) {
    return new Promise((resolve) => {
      window.setTimeout(resolve, ms);
    });
  }

  function isHeroPlaybackAllowed() {
    return isHeroVisible && isPageAudioActive();
  }

  function stopHeroTypingSound() {
    stopTypingSound(HERO_TYPING_SOURCE);
  }

  function wakeHeroTypewriter() {
    if (!isHeroPlaybackAllowed()) {
      stopHeroTypingSound();
      return;
    }

    resumeWaiters.forEach((resolve) => resolve());
    resumeWaiters.clear();
  }

  function waitUntilHeroPlaybackAllowed() {
    if (isHeroPlaybackAllowed()) return Promise.resolve();
    stopHeroTypingSound();

    return new Promise((resolve) => {
      resumeWaiters.add(resolve);
    });
  }

  function updateHeroVisibilityFromRect() {
    const rect = heroTypewriter.getBoundingClientRect();
    const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
    const visibleRatio = rect.height > 0 ? visibleHeight / rect.height : 0;
    isHeroVisible = visibleRatio >= 0.35;
    wakeHeroTypewriter();
  }

  if ("IntersectionObserver" in window) {
    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        isHeroVisible = entry.isIntersecting && entry.intersectionRatio >= 0.35;
        wakeHeroTypewriter();
      },
      { threshold: [0, 0.2, 0.35, 0.5, 0.75, 1] }
    );

    heroObserver.observe(heroTypewriter);
  } else {
    updateHeroVisibilityFromRect();
    window.addEventListener("scroll", updateHeroVisibilityFromRect, { passive: true });
    window.addEventListener("resize", updateHeroVisibilityFromRect);
  }

  document.addEventListener("visibilitychange", wakeHeroTypewriter);
  window.addEventListener("blur", wakeHeroTypewriter);
  window.addEventListener("focus", wakeHeroTypewriter);
  window.addEventListener("pagehide", stopHeroTypingSound);
  window.addEventListener("pageshow", wakeHeroTypewriter);

  function getTypingDelay(character) {
    if (character === "\n") return 260;
    if (character === "," || character === ".") return 220;
    if (character === " ") return 42;
    return 34 + Math.random() * 42;
  }

  function renderTypewriterText(text) {
    const textLines = text.split("\n");
    const activeLine = text.includes("\n") ? Math.min(1, lineTargets.length - 1) : 0;

    lineTargets.forEach((line, index) => {
      line.textContent = textLines[index] || "";
    });

    lineTargets[activeLine].append(cursor);
  }

  async function typeTo(targetText, currentText = "", version = languageVersion) {
    let renderedText = currentText;

    while (renderedText.length < targetText.length) {
      if (version !== languageVersion) return null;
      await waitUntilHeroPlaybackAllowed();
      if (version !== languageVersion) return null;
      startTypingSound(HERO_TYPING_SOURCE);
      renderedText = targetText.slice(0, renderedText.length + 1);
      renderTypewriterText(renderedText);
      await sleep(getTypingDelay(renderedText.at(-1)));
    }

    stopHeroTypingSound();
    return renderedText;
  }

  async function backspaceTo(targetText, currentText, version = languageVersion) {
    let renderedText = currentText;

    while (renderedText.length > targetText.length) {
      if (version !== languageVersion) return null;
      await waitUntilHeroPlaybackAllowed();
      if (version !== languageVersion) return null;
      startTypingSound(HERO_TYPING_SOURCE);
      renderedText = renderedText.slice(0, -1);
      renderTypewriterText(renderedText);
      await sleep(90);
    }

    stopHeroTypingSound();
    return renderedText;
  }

  async function runTypewriterLoop() {
    while (true) {
      const version = languageVersion;
      const heroCopy = getLanguageCopy().hero;
      await waitUntilHeroPlaybackAllowed();
      let currentText = "";
      renderTypewriterText(currentText);
      await sleep(650);
      if (version !== languageVersion) continue;
      currentText = await typeTo(heroCopy.typo, currentText, version);
      if (currentText === null) continue;
      await sleep(260);
      if (version !== languageVersion) continue;
      currentText = await backspaceTo(heroCopy.correction, currentText, version);
      if (currentText === null) continue;
      await sleep(120);
      if (version !== languageVersion) continue;
      currentText = await typeTo(heroCopy.final, currentText, version);
      if (currentText === null) continue;
      await sleep(5200);
    }
  }

  runTypewriterLoop();
}

initHeroTypewriter();

function initWorkCursor() {
  if (!workCursor || !workCursorText || !workCursorTargets.length) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  let cursorFrame = null;
  let cursorX = 0;
  let cursorY = 0;

  function moveCursor(event) {
    cursorX = event.clientX;
    cursorY = event.clientY;

    if (cursorFrame) return;
    cursorFrame = window.requestAnimationFrame(() => {
      workCursor.style.left = `${cursorX}px`;
      workCursor.style.top = `${cursorY}px`;
      cursorFrame = null;
    });
  }

  workCursorTargets.forEach((target) => {
    target.addEventListener("mouseenter", (event) => {
      workCursorText.textContent = translateStaticPhrase(target.dataset.cursorText || "View Case");
      moveCursor(event);
      workCursor.classList.add("is-active");
    });

    target.addEventListener("mousemove", moveCursor);
    target.addEventListener("mouseleave", () => {
      workCursor.classList.remove("is-active");
    });

    target.addEventListener("click", () => {
      workCursor.classList.remove("is-active");
    });
  });
}

initWorkCursor();

function initScrambleLoops() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  scrambleLoopTargets.forEach((target) => {
    let animationFrame = null;

    function getWords() {
      return (target.dataset.scrambleWords || "")
        .split("|")
        .map((word) => word.trim())
        .filter(Boolean);
    }

    function renderWord(word, version = languageVersion) {
      const startedAt = window.performance.now();

      function render(now) {
        if (version !== languageVersion) {
          const words = getWords();
          const activeWord = Number(target.dataset.scrambleActiveIndex) || 0;
          target.textContent = words[activeWord] || words[0] || "";
          animationFrame = null;
          return;
        }

        const progress = Math.min((now - startedAt) / SCRAMBLE_DURATION, 1);
        const revealedCharacters = Math.floor(progress * word.length);

        target.textContent = [...word]
          .map((character, index) => {
            if (index < revealedCharacters) return character;
            return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
          })
          .join("");

        if (progress < 1) {
          animationFrame = window.requestAnimationFrame(render);
          return;
        }

        target.textContent = word;
        animationFrame = null;
      }

      animationFrame = window.requestAnimationFrame(render);
    }

    window.setInterval(() => {
      const words = getWords();
      if (words.length < 2) return;
      if (animationFrame) return;
      const activeWord = Number(target.dataset.scrambleActiveIndex) || 0;
      const nextWord = (activeWord + 1) % words.length;
      target.dataset.scrambleActiveIndex = String(nextWord);
      renderWord(words[nextWord]);
    }, SCRAMBLE_DURATION + SCRAMBLE_LOOP_HOLD);
  });
}

initScrambleLoops();

function initToolkitHover() {
  if (!toolkitItems.length) return;

  function clearToolkitState() {
    toolkitItems.forEach((item) => {
      item.classList.remove("hover", "sibling-close", "sibling-far", "is-hover", "is-near", "is-far");
    });
  }

  toolkitItems.forEach((item, index) => {
    item.querySelector("a")?.addEventListener("click", (event) => {
      event.preventDefault();
    });

    item.addEventListener("mouseenter", () => {
      clearToolkitState();
      item.classList.add("hover", "is-hover");
      toolkitItems[index - 1]?.classList.add("sibling-close", "is-near");
      toolkitItems[index + 1]?.classList.add("sibling-close", "is-near");
      toolkitItems[index - 2]?.classList.add("sibling-far", "is-far");
      toolkitItems[index + 2]?.classList.add("sibling-far", "is-far");
    });

    item.addEventListener("mouseleave", clearToolkitState);
    item.addEventListener("focus", () => {
      clearToolkitState();
      item.classList.add("hover", "is-hover");
    });
    item.addEventListener("blur", clearToolkitState);
  });
}

initToolkitHover();

const metrics = DEFAULT_COPY.metrics;

let activeMetric = 0;
let metricAutoplay = null;

function renderMetric() {
  if (!metricValue || !metricLabel || !metricCount || !metricProgressBar) return;

  const activeMetrics = getLanguageCopy().metrics;
  const metric = activeMetrics[activeMetric] || activeMetrics[0];
  metricValue.textContent = metric.value;
  metricLabel.textContent = metric.label;
  metricCount.textContent = `${activeMetric + 1} / ${activeMetrics.length}`;
  metricProgressBar.style.setProperty("--metric-progress-duration", `${METRIC_AUTOPLAY_DELAY}ms`);
  metricProgressBar.classList.remove("is-animating");
  void metricProgressBar.offsetWidth;
  metricProgressBar.classList.add("is-animating");
}

function resetMetricAutoplay() {
  if (!metricValue || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  if (metricAutoplay) {
    window.clearInterval(metricAutoplay);
  }

  metricAutoplay = window.setInterval(() => {
    const activeMetrics = getLanguageCopy().metrics;
    activeMetric = (activeMetric + 1) % activeMetrics.length;
    renderMetric();
  }, METRIC_AUTOPLAY_DELAY);
}

metricButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const direction = button.dataset.metric === "next" ? 1 : -1;
    const activeMetrics = getLanguageCopy().metrics;
    activeMetric = (activeMetric + direction + activeMetrics.length) % activeMetrics.length;
    renderMetric();
    resetMetricAutoplay();
  });
});

renderMetric();
resetMetricAutoplay();

function renderLocalTime() {
  if (!localTime) return;

  const languageCopy = getLanguageCopy();
  const formatter = new Intl.DateTimeFormat(languageCopy.timeLocale, {
    timeZone: "Europe/Amsterdam",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  localTime.textContent = `${formatter.format(new Date())} ${languageCopy.timeSuffix}`;
}

renderLocalTime();
window.setInterval(renderLocalTime, 1000);

window.addEventListener("resize", () => {
  if (window.innerWidth > 1120) {
    closeNavMenu();
    return;
  }

  syncNavMenuAccessibility();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  closeNavMenu();
  closeAIChat();
});
