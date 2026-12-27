/* ==========================================================================
   ISRF 2027 — Client-Side Multilingual (EN / AR RTL / FR) & Navigation
   Note: The Microsoft CMT Statement in #cmt-statement is intentionally kept
   in raw static HTML and is never touched by JavaScript.
   ========================================================================== */

(function () {
  "use strict";

  const TRANSLATIONS = {
    en: {
      "a11y.skip": "Skip to main content",
      "a11y.backToTop": "Back to top",
      "a11y.topShort": "Top",
      "topbar.datePlace": "2–3 April 2027 · Fez, Morocco",
      "topbar.datePlaceEd2": "July 27–29, 2027 · Istanbul, Türkiye",
      "utility.ed1": "ENCG of Fez · Université Sidi Mohamed Ben Abdellah (USMBA)",
      "utility.ed2": "In conjunction with SEIT 2027 · July 27–29, 2027 · Istanbul, Türkiye (Hybrid)",

      "nav.home": "Home",
      "nav.about": "About",
      "nav.speakers": "Speakers",
      "nav.submission": "Call for Papers",
      "nav.committees": "Committees",
      "nav.registration": "Registration",
      "nav.location": "Venue",
      "nav.partners": "Partners",
      "nav.cmt": "CMT Statement",
      "nav.edition2": "2nd Edition (Istanbul)",
      "lang.availableIn": "Available in:",
      "hero.crumb": "1st Edition · Fez, Morocco",
      "ed2.crumb": "2nd Edition · Istanbul",
      "sub.step1.tag": "Step 1",
      "sub.step2.tag": "Step 2",
      "sub.step3.tag": "Step 3",
      "topics.tag1": "Topic I",
      "topics.tag2": "Topic II",
      "topics.tag3": "Topic III",
      "editions.ed1.tag": "1st Edition · Fez",
      "editions.ed2.tag": "2nd Edition · Hybrid",

      "hero.subtitle": "1st International Conference on Innovation for a Sustainable and Resilient Future",
      "hero.dates": "2–3 April 2027",
      "hero.venue": "ENCG of Fez, USMBA, Fez, Morocco",
      "hero.ctaSubmit": "Submit Paper (Microsoft CMT)",
      "hero.ctaProcess": "Submission Guidelines & Topics",
      "hero.ctaCfp": "Call for Papers (PDF)",
      "hero.photoCaption": "Fez, Morocco — Host city of the 1st Edition of ISRF 2027",
      "hero.ribbon.l1": "Conference Dates",
      "hero.ribbon.l2": "Host Institution",
      "hero.ribbon.v2": "ENCG of Fez · USMBA · LAREMEF",
      "hero.ribbon.l3": "Format & Review",
      "hero.ribbon.v3": "English Full Papers · Double-Blind Peer Review",

      "home.overview.title": "About the Conference",
      "home.overview.p1": "The 1st International Conference on Innovation for a Sustainable and Resilient Future (ISRF 2027) will be held on 2–3 April 2027 at ENCG of Fez, Université Sidi Mohamed Ben Abdellah (USMBA), Morocco.",
      "home.overview.p2": "The conference accepts original full-length research papers in English (minimum 5 pages) subject to plagiarism screening and double-blind peer review across three thematic tracks:",
      "home.topics.t1.name": "Renewable Energy",
      "home.topics.t1.sub": "Solar, wind, biomass, hydrogen, smart grids & energy storage",
      "home.topics.t2.name": "Water",
      "home.topics.t2.sub": "Desalination, agricultural water, water security, hydropower & WEFE nexus",
      "home.topics.t3.name": "New Technologies",
      "home.topics.t3.sub": "Artificial intelligence, IoT, computer science, electronics, modelling & sensors",
      "home.overview.topicsLink": "Full list of subtopics and submission instructions →",
      "home.speakers.title": "Keynote Speakers",
      "home.speakers.link": "View portraits and full biographies →",
      "home.sidebar.linksTitle": "Submission & Downloads",
      "home.sidebar.hostTitle": "Host Institution & Chairs",
      "home.sidebar.chairsLabel": "General Chairs",
      "home.sidebar.committeesLink": "View all committees →",

      "dates.title": "Important Dates",
      "dates.item1.label": "Full-length paper submission deadline",
      "dates.item1.date": "February 15, 2027",
      "dates.item2.label": "Acceptance notification",
      "dates.item2.date": "March 1, 2027",
      "dates.item3.label": "Registration & payment deadline",
      "dates.item3.date": "March 15, 2027",
      "dates.item4.label": "Final program announcement",
      "dates.item4.date": "To be announced",
      "dates.item5.label": "Conference dates",
      "dates.item5.date": "2–3 April 2027",

      "editions.title": "Editions",
      "editions.ed1.date": "April 2–3, 2027",
      "editions.ed1.title": "1st Edition (ISRF 2027)",
      "editions.ed1.text": "April 2–3, 2027 — ENCG of Fez, USMBA, Fez, Morocco.",
      "editions.ed1.link": "Submission Process",
      "editions.ed1.full": "<strong>1st Edition (ISRF 2027):</strong> April 2–3, 2027 — ENCG of Fez, USMBA, Fez, Morocco.",
      "editions.ed2.date": "July 27–29, 2027",
      "editions.ed2.title": "2nd Edition — Workshop",
      "editions.ed2.text": "July 27–29, 2027 — Istanbul, Türkiye (Hybrid), organized as an International Workshop in conjunction with <strong>SEIT 2027</strong> (<em>The 17th International Conference on Sustainable Energy Information Technology</em>): <a href=\"https://cs-conferences.acadiau.ca/seit-27/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"inline-url\">https://cs-conferences.acadiau.ca/seit-27/</a>",
      "editions.ed2.link": "View 2nd Edition (Istanbul)",
      "editions.ed2.full": "<strong>2nd Edition — Workshop (Upcoming):</strong> July 27–29, 2027 — Istanbul, Türkiye (Hybrid), organized as an International Workshop in conjunction with <strong>SEIT 2027</strong> (<em>The 17th International Conference on Sustainable Energy Information Technology</em>): <a href=\"https://cs-conferences.acadiau.ca/seit-27/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"inline-url\">https://cs-conferences.acadiau.ca/seit-27/</a>",

      "about.title": "About ISRF 2027",
      "about.subtitle": "1st Edition · 2–3 April 2027 · ENCG of Fez, USMBA, Morocco",
      "about.para1": "The 1st International Conference on Innovation for a Sustainable and Resilient Future (ISRF 2027) is an academic conference held on 2–3 April 2027 at ENCG of Fez, Université Sidi Mohamed Ben Abdellah (USMBA), Morocco.",
      "about.para2": "The conference invites researchers, engineers, and practitioners to present original work on renewable energy, water management, and new technologies, including interdisciplinary studies from engineering, environmental sciences, and management.",
      "about.host.badge": "Host Institution",
      "about.host.title": "ENCG of Fez — Université Sidi Mohamed Ben Abdellah (USMBA)",
      "about.host.text": "Organized at the National School of Business and Management of Fez (ENCG Fez), part of Université Sidi Mohamed Ben Abdellah (USMBA), with the support of the LAREMEF Research Laboratory.",
      "about.editions.cta": "2nd Edition (Istanbul)",

      "speakers.eyebrow": "Plenary Program",
      "speakers.title": "Keynote Speakers",
      "speakers.subtitle": "Plenary Lectures · 1st Edition (Fez, Morocco)",
      "speakers.lead": "Internationally recognized scholars sharing perspectives on sustainability management, industrial efficiency, and cleaner production.",
      "speakers.keynoteBadge": "Keynote Speaker",
      "speakers.s1.affil": "Leuphana University Lüneburg, Germany",
      "speakers.s1.bio": "Founder of the Centre for Sustainability Management (CSM), Co-Editor-in-Chief of <em>Organization &amp; Environment</em>, and recognized among the world's top 2% most-cited researchers.",
      "speakers.s2.affil": "University of Technology Sydney, Australia",
      "speakers.s2.bio": "Associate Dean R&amp;D, co-Editor-in-Chief of <em>Cleaner Manufacturing</em>, Associate Editor for <em>Journal of Cleaner Production</em>, and recognized among the world's top 2% cited scientists.",
      "speakers.bioBtn": "View Full Biography",
      "speakers.modal.overview": "Academic Profile",
      "speakers.modal.research": "Research Focus",
      "speakers.modal.editorial": "Editorial Leadership",
      "speakers.modal.impact": "Honors & Impact",

      "sub.title": "Call for Papers",
      "sub.subtitle": "English Full-Length Papers · Double-Blind Peer Review",
      "sub.proceedingsNote": "Publication and indexing arrangements for the 1st edition proceedings are currently in progress and will be officially announced once confirmed.",
      "sub.step1.title": "Create an Account",
      "sub.step1.text": "Create an account in Microsoft CMT, and submit your paper to <strong>ISRF 2027</strong> by following this link: <a href=\"https://cmt3.research.microsoft.com/ISRF2027\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"inline-code-link\" dir=\"ltr\">https://cmt3.research.microsoft.com/ISRF2027</a>",
      "sub.step1.btn": "Open Microsoft CMT",
      "sub.step2.title": "Conditions of Submission",
      "sub.step2.text": "Prepare your full-length article according to the official MS Word template (<a href=\"assets/templates/ISRF-2027-Paper-Template.docx\" download=\"ISRF-2027-Paper-Template.docx\" class=\"inline-code-link\" dir=\"ltr\">ISRF-2027-Paper-Template.docx</a>). All publications must be written in English, with a minimum of 5 pages per submitted article.",
      "sub.step2.btn": "Download MS Word Template (.docx)",
      "sub.step3.title": "Plagiarism Screening & Peer Review",
      "sub.step3.text": "All full-length articles submitted will be checked in plagiarism platforms such as Turnitin/iThenticate to ensure originality. Submissions will first be scanned, then peer-reviewed (double-blind) to ensure that the paper has not been published elsewhere and meets academic standards. By submitting your work to our conference, you confirm that it is not under consideration by another journal.",
      "sub.cfp.tag": "Official Call for Papers · 1st Edition (Fez)",
      "sub.cfp.title": "Call for Papers — 1st Edition, Fez (PDF)",
      "sub.cfp.desc": "One-page clickable A4 poster summarizing important dates, core topics, keynote speakers, MS Word template, and direct Microsoft CMT submission links.",
      "sub.cfp.openBtn": "View Call for Papers (PDF)",
      "sub.cfp.downloadBtn": "Download PDF",

      "topics.title": "Thematics",
      "topics.lead": "Submissions are invited across the following three core research topics:",
      "topics.t1.title": "Topic I — Renewable Energy",
      "topics.t1.i1": "Solar energy",
      "topics.t1.i2": "Biomass",
      "topics.t1.i3": "Wind",
      "topics.t1.i4": "Smart grids",
      "topics.t1.i5": "Hydrogen",
      "topics.t1.i6": "Biofuels",
      "topics.t1.i7": "Materials for renewable energy",
      "topics.t1.i8": "Energy storage",
      "topics.t1.i9": "Energy management in smart grids and power quality",
      "topics.t2.title": "Topic II — Water",
      "topics.t2.i1": "Desalination",
      "topics.t2.i2": "Management of water for agriculture",
      "topics.t2.i3": "Treatment of used water",
      "topics.t2.i4": "Strategies for water security",
      "topics.t2.i5": "Smart water grid",
      "topics.t2.i6": "Hydropower",
      "topics.t2.i7": "Water-energy nexus",
      "topics.t2.i8": "Pumped storage in water-energy nexus",
      "topics.t2.i9": "Materials for improving water security",
      "topics.t2.i10": "Water-Energy-Food-Ecosystems Nexus (WEFE)",
      "topics.t3.title": "Topic III — New Technologies",
      "topics.t3.i1": "Artificial intelligence",
      "topics.t3.i2": "IoT",
      "topics.t3.i3": "Computer science",
      "topics.t3.i4": "Automatics / Automatism",
      "topics.t3.i5": "Electronics",
      "topics.t3.i6": "Modelling, simulation and analysis, calibration of instruments and metrology",
      "topics.t3.i7": "Sensors",
      "topics.remark": "<strong>Important Remark:</strong> Submitted papers must address these themes and may draw on diverse disciplinary or interdisciplinary perspectives (e.g., engineering, environmental sciences, management, etc.).",

      "committees.eyebrow": "Academic Governance",
      "committees.title": "Committees",
      "committees.subtitle": "General Chairs, Institutional Patrons, Organizing Team & International Scientific Committee",
      "committees.lead": "Meet the leadership, institutional patrons, organizing team, and international scientific committee of ISRF 2027 (1st Edition — Fez).",
      "committees.steering.title": "Steering Committee / General Chairs",
      "committees.steering.role": "General Chair",
      "committees.honorary.title": "Honorary Committee",
      "committees.organizing.title": "Organizing Committee",
      "committees.scientific.title": "Scientific Committee",

      "reg.eyebrow": "Participation",
      "reg.title": "Registration",
      "reg.subtitle": "Author & Participant Registration Policy · Deadline: March 15, 2027",
      "reg.ruleTitle": "General Registration Policy",
      "reg.ruleText": "At least one author per accepted paper must complete registration for the paper to be included in the conference proceedings and presented at the conference.",
      "reg.deadlineTag": "Deadline: March 15, 2027",
      "reg.announce": "Registration details and fees will be announced soon.",
      "reg.announceSub": "Accepted authors will receive full registration instructions and payment modalities following the acceptance notification.",

      "loc.eyebrow": "Venue & Access",
      "loc.title": "Location",
      "loc.subtitle": "ENCG of Fez · Université Sidi Mohamed Ben Abdellah (USMBA), Fez, Morocco",
      "loc.lead": "Join us in Fez, Morocco's historic academic and cultural capital.",
      "loc.venueBadge": "Conference Venue",
      "loc.venueName": "ENCG of Fez",
      "loc.address": "Immouzer Road, P.O. Box A81, 30000 Fez, Morocco",
      "loc.university": "Université Sidi Mohamed Ben Abdellah (USMBA)",
      "loc.proximity": "~10–15 min from Fez–Saïss Airport (FEZ) · ~10–15 min from Fez Train Station",
      "loc.transfer": "Airport (FEZ) and train station transfers to ENCG Fez can be arranged upon prior request for international participants (details shared after registration).",
      "loc.mapsBtn": "Open in Google Maps",
      "loc.photoCaption": "ENCG of Fez campus and main auditorium (USMBA, Fez, Morocco)",
      "loc.air.title": "By Air",
      "loc.air.text": "Fez–Saïss International Airport (FEZ) lies roughly 10 km south of ENCG Fez along Route d’Immouzer (approx. 10–15 minutes by official airport grand taxi, depending on traffic).",
      "loc.train.title": "By Train",
      "loc.train.text": "Direct ONCF rail services connect Fez with Casablanca, Rabat, Tangier, and Marrakech via Fez Train Station (Ville Nouvelle). From the station forecourt, take a metered red petit taxi south to ENCG Fez (~10–15 minutes).",
      "loc.bus.title": "By Bus & Road",
      "loc.bus.text": "Intercity coaches (CTM and Supratours) serve Fez from major Moroccan cities, while local buses and grands taxis operate along Route d’Immouzer. Ask the driver for ENCG Fès (Route d’Immouzer, USMBA).",
      "loc.accom.title": "Accommodation in Fez",
      "loc.accom.lead": "Participants are free to book any establishment of their choice across two main areas:",
      "loc.accom.modern.title": "Modern Hotels · Ville Nouvelle",
      "loc.accom.modern.dist": "~10–15 min by taxi",
      "loc.accom.modern.text": "A wide range of modern hotels (budget, mid-range, and business categories) are located in Fez's Ville Nouvelle, close to Fez Train Station (ONCF) and Avenue Hassan II — ideal for convenient daily access to ENCG Fez.",
      "loc.accom.medina.title": "Traditional Riads · Historic Medina",
      "loc.accom.medina.dist": "~15–25 min by taxi",
      "loc.accom.medina.text": "For an authentic cultural stay, participants may choose a traditional Moroccan riad inside the UNESCO-listed Old Medina of Fez (Fez el-Bali). Please note that the Medina is pedestrian-only; taxis drop off and pick up at the main gates (such as Bab Bou Jeloud or R'cif).",

      "partners.eyebrow": "Academic Collaboration",
      "partners.title": "Partners",
      "partners.lead": "Institutional and academic partners supporting scholarly dissemination for ISRF 2027.",
      "partners.ijis.tag": "Academic Journal Partner",
      "partners.ijis.name": "International Journal of Innovation and Sustainability (IJIS)",
      "partners.ijis.desc": "International, double-blind peer-reviewed scholarly journal dedicated to innovation, sustainability transitions, and organizational resilience.",
      "partners.ijis.cta": "Visit Journal Website",

      "cmt.title": "CMT Statement",

      "ed2.back": "Back to 1st Edition (Fez, Morocco)",
      "ed2.tag": "ISRF 2027 · Istanbul (Hybrid)",
      "ed2.s1.title": "ISRF 2027 — 2nd Edition",
      "ed2.s1.subtitle": "2nd International Workshop on Innovation for a Sustainable and Resilient Future",
      "ed2.s1.conjLabel": "Held in conjunction with",
      "ed2.s1.conjName": "<strong>SEIT 2027</strong> — <em>The 17th International Conference on Sustainable Energy Information Technology</em>",
      "ed2.s1.metaDate": "July 27–29, 2027",
      "ed2.s1.metaCity": "Istanbul, Türkiye",
      "ed2.s1.metaMode": "Mode: Hybrid",
      "ed2.hero.desc": "This international workshop accepts original research papers, position papers, and industry case studies on green and digital innovation, sustainable business, governance, and climate risk.",
      "ed2.s1.cta": "Submit Here",
      "ed2.posterBtn": "View Call for Papers Poster",
      "ed2.topics.title": "Topics of Interest",
      "ed2.tracks.t1.title": "Track 1: Digital, Green & Smart Infrastructure Innovation",
      "ed2.tracks.t1.i1": "Artificial Intelligence (AI), IoT, Blockchain & Digital Twins for sustainability",
      "ed2.tracks.t1.i2": "Smart cities, sustainable mobility & climate-adaptive urban design",
      "ed2.tracks.t1.i3": "Low-carbon infrastructure, territorial planning & decision support systems",
      "ed2.tracks.t2.title": "Track 2: Sustainable Business, Supply Chains & Organizational Resilience",
      "ed2.tracks.t2.i1": "Circular business models, responsible supply chains & green branding",
      "ed2.tracks.t2.i2": "Sustainability leadership, green skills & organizational adaptation",
      "ed2.tracks.t2.i3": "Ethical marketing, corporate sustainability reporting & climate resilience education",
      "ed2.tracks.t3.title": "Track 3: Governance, Policy & Climate Ethics",
      "ed2.tracks.t3.i1": "ESG integration frameworks, climate regulation & regulatory compliance",
      "ed2.tracks.t3.i2": "Public-private partnerships & participatory territorial governance",
      "ed2.tracks.t3.i3": "Environmental justice, climate ethics & policy implementation mechanisms",
      "ed2.tracks.t4.title": "Track 4: Green Finance, Auditing & Climate Risk",
      "ed2.tracks.t4.i1": "Green finance instruments & climate-resilient investment strategies",
      "ed2.tracks.t4.i2": "Carbon accounting methods & sustainability auditing",
      "ed2.tracks.t4.i3": "Climate risk assessment models, financial innovation & infrastructure financing",
      "ed2.guide.title": "Submission Guidelines",
      "ed2.guide.g1": "Original, unpublished work written in English.",
      "ed2.guide.g2": "Full papers: <strong>maximum 6 pages</strong> including references, figures, and tables, formatted using the official <strong>Elsevier <em>Procedia Computer Science</em></strong> template (MS Word / LaTeX).",
      "ed2.guide.g3": "Double-blind peer review and mandatory plagiarism check on all submissions.",
      "ed2.guide.note": "Only full papers in English will be accepted. Submitted papers must be formatted according to the guidelines of <em>Procedia Computer Science</em> (Elsevier — MS Word / LaTeX) and must not exceed 6 pages in length in accordance with <strong>SEIT 2027</strong> guidelines. Accepted authors will be notified with all necessary camera-ready submission instructions.",
      "ed2.guide.downloadBtn": "Download MS Word Template (Procedia)",
      "ed2.guide.downloadMeta": "Official Elsevier Procedia Computer Science format (.docx) — pre-configured for ISRF 2027 (Istanbul).",
      "ed2.fees.title": "Publication Fees",
      "ed2.fees.colType": "Fee Type",
      "ed2.fees.colAmount": "Amount",
      "ed2.fees.r1Type": "Elsevier <em>Procedia Computer Science</em> Publication Fee",
      "ed2.fees.r1Amount": "About 500 € (to be fixed by Elsevier)",
      "ed2.chairs.title": "Workshop Chairs & Contact",
      "ed2.chairs.lblChairs": "Workshop Chairs:",
      "ed2.chairs.lblConj": "Held in Conjunction With:",
      "ed2.chairs.lblContact1": "Pr. Dr. Mehdi Bensouda:",
      "ed2.chairs.lblContact2": "Dr. Mouhcine Rhouiri:",
      "ed2.tpc.title": "Technical Program Committee",

      "footer.desc": "1st International Conference on Innovation for a Sustainable and Resilient Future — ENCG of Fez, USMBA, Morocco.",
      "footer.quickLinks": "Quick Navigation",
      "footer.contact": "Contact",
      "footer.affil": "ENCG Fez, Morocco"
    },

    ar: {
      "a11y.skip": "الانتقال إلى المحتوى الرئيسي",
      "a11y.backToTop": "العودة إلى الأعلى",
      "a11y.topShort": "أعلى",
      "topbar.datePlace": "2–3 أبريل 2027 · فاس، المغرب",
      "topbar.datePlaceEd2": "27–29 يوليو 2027 · إسطنبول، تركيا",
      "utility.ed1": "المدرسة الوطنية للتجارة والتسيير بفاس · جامعة سيدي محمد بن عبد الله",
      "utility.ed2": "بالتعاون مع SEIT 2027 · 27–29 يوليوز 2027 · إسطنبول، تركيا (حضوري وعن بُعد)",

      "nav.home": "الرئيسية",
      "nav.about": "حول المؤتمر",
      "nav.speakers": "المتحدثون",
      "nav.submission": "الدعوة للأوراق",
      "nav.committees": "اللجان",
      "nav.registration": "التسجيل",
      "nav.location": "المقر",
      "nav.partners": "الشركاء",
      "nav.cmt": "بيان CMT",
      "nav.edition2": "النسخة الثانية (إسطنبول)",
      "lang.availableIn": "متوفر بـ:",
      "hero.crumb": "النسخة الأولى · فاس، المغرب",
      "ed2.crumb": "النسخة الثانية · إسطنبول",
      "sub.step1.tag": "الخطوة 1",
      "sub.step2.tag": "الخطوة 2",
      "sub.step3.tag": "الخطوة 3",
      "topics.tag1": "المحور الأول",
      "topics.tag2": "المحور الثاني",
      "topics.tag3": "المحور الثالث",
      "editions.ed1.tag": "النسخة الأولى · فاس",
      "editions.ed2.tag": "النسخة الثانية · هجين",

      "hero.subtitle": "المؤتمر الدولي الأول حول الابتكار من أجل مستقبل مستدام ومرن",
      "hero.dates": "2–3 أبريل 2027",
      "hero.venue": "المدرسة الوطنية للتجارة والتسيير بفاس، جامعة سيدي محمد بن عبد الله، المغرب",
      "hero.ctaSubmit": "إرسال الورقة البحثية (Microsoft CMT)",
      "hero.ctaProcess": "إرشادات الإرسال والمحاور",
      "hero.ctaCfp": "الدعوة لتقديم الأوراق (PDF)",
      "hero.photoCaption": "فاس، المغرب — المدينة المستضيفة للنسخة الأولى من ISRF 2027",
      "hero.ribbon.l1": "تواريخ المؤتمر",
      "hero.ribbon.l2": "المؤسسة المستضيفة",
      "hero.ribbon.v2": "ENCG فاس · جامعة سيدي محمد بن عبد الله · LAREMEF",
      "hero.ribbon.l3": "الصيغة والتحكيم",
      "hero.ribbon.v3": "أوراق كاملة بالإنجليزية · تحكيم مزدوج التعمية",

      "home.overview.title": "حول المؤتمر",
      "home.overview.p1": "يُعقد المؤتمر الدولي الأول حول الابتكار من أجل مستقبل مستدام ومرن (ISRF 2027) يومي 2 و3 أبريل 2027 بالمدرسة الوطنية للتجارة والتسيير بفاس، جامعة سيدي محمد بن عبد الله، المغرب.",
      "home.overview.p2": "يستقبل المؤتمر أوراقاً بحثية أصيلة وكاملة باللغة الإنجليزية (5 صفحات على الأقل)، تخضع لفحص الانتحال والتحكيم العلمي مزدوج التعمية ضمن ثلاثة محاور رئيسية:",
      "home.topics.t1.name": "الطاقات المتجددة",
      "home.topics.t1.sub": "الطاقة الشمسية، الرياح، الكتلة الحيوية، الهيدروجين، الشبكات الذكية وتخزين الطاقة",
      "home.topics.t2.name": "المياه",
      "home.topics.t2.sub": "تحلية المياه، المياه الفلاحية، الأمن المائي، الطاقة الكهرومائية ورابط WEFE",
      "home.topics.t3.name": "التكنولوجيات الحديثة",
      "home.topics.t3.sub": "الذكاء الاصطناعي، إنترنت الأشياء، علوم الحاسوب، الإلكترونيات، النمذجة وأجهزة الاستشعار",
      "home.overview.topicsLink": "استعراض المحاور الفرعية وإرشادات الإرسال كاملة ←",
      "home.speakers.title": "المتحدثون الرئيسيون",
      "home.speakers.link": "عرض الصور والسير الذاتية الكاملة ←",
      "home.sidebar.linksTitle": "الإرسال والتحميلات",
      "home.sidebar.hostTitle": "المؤسسة المستضيفة والرئاسة",
      "home.sidebar.chairsLabel": "الرئاسة العامة",
      "home.sidebar.committeesLink": "عرض جميع اللجان ←",

      "dates.title": "التواريخ المهمة",
      "dates.item1.label": "آخر أجل لإرسال الأوراق البحثية الكاملة",
      "dates.item1.date": "15 فبراير 2027",
      "dates.item2.label": "إشعار القبول",
      "dates.item2.date": "1 مارس 2027",
      "dates.item3.label": "آخر أجل للتسجيل والأداء",
      "dates.item3.date": "15 مارس 2027",
      "dates.item4.label": "الإعلان عن البرنامج النهائي",
      "dates.item4.date": "سيُعلن قريباً",
      "dates.item5.label": "تواريخ انعقاد المؤتمر",
      "dates.item5.date": "2–3 أبريل 2027",

      "editions.title": "النسخ",
      "editions.ed1.date": "2–3 أبريل 2027",
      "editions.ed1.title": "النسخة الأولى (ISRF 2027)",
      "editions.ed1.text": "2–3 أبريل 2027 — المدرسة الوطنية للتجارة والتسيير بفاس، جامعة سيدي محمد بن عبد الله، فاس، المغرب.",
      "editions.ed1.link": "مسار الإرسال",
      "editions.ed1.full": "<strong>النسخة الأولى (ISRF 2027):</strong> 2–3 أبريل 2027 — المدرسة الوطنية للتجارة والتسيير بفاس، جامعة سيدي محمد بن عبد الله، فاس، المغرب.",
      "editions.ed2.date": "27–29 يوليو 2027",
      "editions.ed2.title": "النسخة الثانية — ورشة عمل",
      "editions.ed2.text": "27–29 يوليو 2027 — إسطنبول، تركيا (حضوري وعن بُعد)، تُنظَّم كورشة عمل دولية بالتزامن مع مؤتمر <strong>SEIT 2027</strong>: <a href=\"https://cs-conferences.acadiau.ca/seit-27/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"inline-url\" dir=\"ltr\">https://cs-conferences.acadiau.ca/seit-27/</a>",
      "editions.ed2.link": "عرض النسخة الثانية (إسطنبول)",
      "editions.ed2.full": "<strong>النسخة الثانية — ورشة عمل (مرتقبة):</strong> 27–29 يوليو 2027 — إسطنبول، تركيا (حضوري وعن بُعد)، تُنظَّم كورشة عمل دولية بالتزامن مع مؤتمر <strong>SEIT 2027</strong>: <a href=\"https://cs-conferences.acadiau.ca/seit-27/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"inline-url\" dir=\"ltr\">https://cs-conferences.acadiau.ca/seit-27/</a>",

      "about.title": "حول مؤتمر ISRF 2027",
      "about.subtitle": "النسخة الأولى · 2–3 أبريل 2027 · المدرسة الوطنية للتجارة والتسيير بفاس، المغرب",
      "about.para1": "يُعقد المؤتمر الدولي الأول حول الابتكار من أجل مستقبل مستدام ومرن (ISRF 2027) يومي 2 و3 أبريل 2027 بالمدرسة الوطنية للتجارة والتسيير بفاس، جامعة سيدي محمد بن عبد الله (USMBA)، المغرب.",
      "about.para2": "يدعو المؤتمر الباحثين والمهندسين والمهنيين إلى تقديم أعمال أصيلة في مجالات الطاقات المتجددة وتدبير المياه والتكنولوجيات الحديثة، بما في ذلك الدراسات متعددة التخصصات في الهندسة وعلوم البيئة والتدبير.",
      "about.host.badge": "المؤسسة المستضيفة",
      "about.host.title": "المدرسة الوطنية للتجارة والتسيير بفاس — جامعة سيدي محمد بن عبد الله (USMBA)",
      "about.host.text": "يُنظَّم المؤتمر بالمدرسة الوطنية للتجارة والتسيير بفاس (ENCG Fez)، التابعة لجامعة سيدي محمد بن عبد الله (USMBA)، بدعم من مختبر البحث LAREMEF.",
      "about.editions.cta": "النسخة الثانية (إسطنبول)",

      "speakers.eyebrow": "البرنامج الرئيسي",
      "speakers.title": "المتحدثون الرئيسيون",
      "speakers.subtitle": "المحاضرات الرئيسية · النسخة الأولى (فاس، المغرب)",
      "speakers.lead": "باحثون ذوو إشعاع دولي يشاركون رؤاهم حول إدارة الاستدامة والكفاءة الصناعية والإنتاج الأنظف.",
      "speakers.keynoteBadge": "متحدث رئيسي",
      "speakers.s1.affil": "جامعة لويفانا لونبورغ، ألمانيا",
      "speakers.s1.bio": "مؤسس مركز إدارة الاستدامة (CSM)، ورئيس التحرير المشارك لمجلة <em>Organization &amp; Environment</em>، ومصنف ضمن أفضل 2% من الباحثين الأكثر استشهاداً بهم في العالم.",
      "speakers.s2.affil": "جامعة التكنولوجيا سيدني، أستراليا",
      "speakers.s2.bio": "عميد مشارك للبحث والتطوير، ورئيس التحرير المشارك لمجلة <em>Cleaner Manufacturing</em>، ومحرر مشارك في <em>Journal of Cleaner Production</em>، ومصنف ضمن أفضل 2% من العلماء الأكثر استشهاداً بهم عالمياً.",
      "speakers.bioBtn": "عرض السيرة الذاتية",
      "speakers.modal.overview": "الملف الأكاديمي",
      "speakers.modal.research": "مجالات البحث",
      "speakers.modal.editorial": "القيادة التحريرية",
      "speakers.modal.impact": "الجوائز والتأثير العلمي",

      "sub.title": "الدعوة للأوراق البحثية",
      "sub.subtitle": "أوراق كاملة بالإنجليزية · تحكيم علمي مزدوج التعمية",
      "sub.proceedingsNote": "تُستكمل حالياً إجراءات نشر وفهرسة أعمال النسخة الأولى، وسيتم الإعلان عنها رسمياً بمجرد تأكيدها.",
      "sub.step1.title": "إنشاء حساب",
      "sub.step1.text": "أنشئ حساباً على منصة Microsoft CMT وقدّم ورقتك البحثية إلى مؤتمر <strong>ISRF 2027</strong> عبر الرابط التالي: <a href=\"https://cmt3.research.microsoft.com/ISRF2027\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"inline-code-link\" dir=\"ltr\">https://cmt3.research.microsoft.com/ISRF2027</a>",
      "sub.step1.btn": "فتح منصة Microsoft CMT",
      "sub.step2.title": "شروط الإرسال",
      "sub.step2.text": "أعدّ مقالتك الكاملة وفق القالب الرسمي بصيغة MS Word (<a href=\"assets/templates/ISRF-2027-Paper-Template.docx\" download=\"ISRF-2027-Paper-Template.docx\" class=\"inline-code-link\" dir=\"ltr\">ISRF-2027-Paper-Template.docx</a>). يجب أن تكون جميع الأوراق مكتوبة باللغة الإنجليزية وبحد أدنى 5 صفحات لكل مقال.",
      "sub.step2.btn": "تحميل قالب MS Word (.docx)",
      "sub.step3.title": "فحص الانتحال والتحكيم العلمي",
      "sub.step3.text": "تخضع جميع المقالات الكاملة المقدمة للفحص عبر منصات كشف الانتحال مثل Turnitin/iThenticate لضمان الأصالة. يتم فحص المساهمات أولاً ثم إخضاعها لتحكيم علمي مزدوج التعمية للتأكد من عدم نشرها سابقاً ومطابقتها للمعايير الأكاديمية. بإرسالك لعملك إلى مؤتمرنا، فإنك تؤكد أنه ليس قيد الدراسة لدى مجلة أخرى.",
      "sub.cfp.tag": "الدعوة الرسمية لتقديم الأوراق · النسخة الأولى (فاس)",
      "sub.cfp.title": "الدعوة لتقديم الأوراق — النسخة الأولى، فاس (PDF)",
      "sub.cfp.desc": "ملصق تفاعلي من صفحة واحدة بصيغة A4 يتضمن التواريخ المهمة والمحاور العلمية والمتحدثين الرئيسيين وقالب MS Word وروابط الإرسال المباشرة عبر Microsoft CMT.",
      "sub.cfp.openBtn": "عرض الملصق (PDF)",
      "sub.cfp.downloadBtn": "تحميل ملف PDF",

      "topics.title": "المحاور العلمية",
      "topics.lead": "تُرحب اللجنة العلمية بالمساهمات البحثية ضمن المحاور الثلاثة التالية:",
      "topics.t1.title": "المحور الأول — الطاقات المتجددة",
      "topics.t1.i1": "الطاقة الشمسية",
      "topics.t1.i2": "الكتلة الحيوية",
      "topics.t1.i3": "طاقة الرياح",
      "topics.t1.i4": "الشبكات الذكية",
      "topics.t1.i5": "الهيدروجين",
      "topics.t1.i6": "الوقود الحيوي",
      "topics.t1.i7": "مواد الطاقات المتجددة",
      "topics.t1.i8": "تخزين الطاقة",
      "topics.t1.i9": "تدبير الطاقة في الشبكات الذكية وجودة الطاقة",
      "topics.t2.title": "المحور الثاني — المياه",
      "topics.t2.i1": "تحلية المياه",
      "topics.t2.i2": "تدبير المياه للفلاحة",
      "topics.t2.i3": "معالجة المياه المستعملة",
      "topics.t2.i4": "استراتيجيات الأمن المائي",
      "topics.t2.i5": "شبكات المياه الذكية",
      "topics.t2.i6": "الطاقة الكهرومائية",
      "topics.t2.i7": "الرابط بين الماء والطاقة",
      "topics.t2.i8": "التخزين بالضخ ضمن رابط الماء والطاقة",
      "topics.t2.i9": "مواد لتعزيز الأمن المائي",
      "topics.t2.i10": "الرابط بين الماء والطاقة والغذاء والنظم البيئية (WEFE)",
      "topics.t3.title": "المحور الثالث — التكنولوجيات الحديثة",
      "topics.t3.i1": "الذكاء الاصطناعي",
      "topics.t3.i2": "إنترنت الأشياء (IoT)",
      "topics.t3.i3": "علوم الحاسوب",
      "topics.t3.i4": "الأتمتة / الآليات",
      "topics.t3.i5": "الإلكترونيات",
      "topics.t3.i6": "النمذجة والمحاكاة والتحليل ومعايرة الأجهزة والمترولوجيا",
      "topics.t3.i7": "أجهزة الاستشعار",
      "topics.remark": "<strong>ملاحظة هامة:</strong> يجب أن تتناول الأوراق البحثية المقدّمة هذه المحاور، ويمكن أن تستند إلى تخصصات علمية متنوعة أو مقاربات متعددة التخصصات (مثل: الهندسة، العلوم البيئية، التدبير، إلخ).",

      "committees.eyebrow": "الحوكمة الأكاديمية",
      "committees.title": "اللجان",
      "committees.subtitle": "الرئاسة العامة واللجنة الشرفية واللجنة المنظمة واللجنة العلمية الدولية",
      "committees.lead": "تعرّف على الرئاسة واللجنة الشرفية واللجنة المنظمة واللجنة العلمية الدولية لمؤتمر ISRF 2027 (النسخة الأولى — فاس).",
      "committees.steering.title": "اللجنة التوجيهية / الرئاسة العامة",
      "committees.steering.role": "الرئيس العام",
      "committees.honorary.title": "اللجنة الشرفية",
      "committees.organizing.title": "اللجنة المنظمة",
      "committees.scientific.title": "اللجنة العلمية",

      "reg.eyebrow": "المشاركة",
      "reg.title": "التسجيل",
      "reg.subtitle": "سياسة تسجيل المؤلفين والمشاركين · آخر أجل: 15 مارس 2027",
      "reg.ruleTitle": "السياسة العامة للتسجيل",
      "reg.ruleText": "يجب على مؤلف واحد على الأقل عن كل ورقة مقبولة إتمام التسجيل لإدراج البحث في أعمال المؤتمر وتقديمه خلال الجلسات.",
      "reg.deadlineTag": "آخر أجل: 15 مارس 2027",
      "reg.announce": "سيتم الإعلان عن تفاصيل ورسوم التسجيل قريباً.",
      "reg.announceSub": "سيتلقى المؤلفون المقبولون جميع تعليمات التسجيل وصيغ الأداء عقب إشعار القبول.",

      "loc.eyebrow": "المكان والوصول",
      "loc.title": "الموقع",
      "loc.subtitle": "المدرسة الوطنية للتجارة والتسيير بفاس · جامعة سيدي محمد بن عبد الله، المغرب",
      "loc.lead": "نرحب بكم في مدينة فاس، العاصمة العلمية والثقافية التاريخية للمغرب.",
      "loc.venueBadge": "مقر المؤتمر",
      "loc.venueName": "المدرسة الوطنية للتجارة والتسيير بفاس",
      "loc.address": "طريق إيموزار، ص.ب A81، 30000 فاس، المغرب",
      "loc.university": "جامعة سيدي محمد بن عبد الله (USMBA)",
      "loc.proximity": "~10–15 دقيقة من مطار فاس-سايس (FEZ) · ~10–15 دقيقة من محطة القطار",
      "loc.transfer": "يمكن تنظيم خدمة النقل من مطار فاس-سايس (FEZ) ومحطة القطار نحو المدرسة الوطنية للتجارة والتسيير بفاس بناءً على طلب مسبق لفائدة المشاركين الدوليين (تُبلَّغ التفاصيل بعد التسجيل).",
      "loc.mapsBtn": "فتح في خرائط Google",
      "loc.photoCaption": "مقر المدرسة الوطنية للتجارة والتسيير بفاس والمدرج الرئيسي (جامعة سيدي محمد بن عبد الله، المغرب)",
      "loc.air.title": "جواً",
      "loc.air.text": "يقع مطار فاس-سايس الدولي (FEZ) على بُعد حوالي 10 كم جنوب المدرسة الوطنية للتجارة والتسيير بفاس عبر طريق إيموزار (حوالي 10–15 دقيقة بسيارة أجرة كبيرة رسمية من المطار حسب حركة السير).",
      "loc.train.title": "بالقطار",
      "loc.train.text": "تربط قطارات المكتب الوطني للسكك الحديدية (ONCF) مدينة فاس مباشرة بالدار البيضاء والرباط وطنجة ومراكش عبر محطة فاس (المدينة الجديدة). ومن أمام المحطة، يمكن استقلال سيارة أجرة صغيرة حمراء بالعداد نحو المدرسة (حوالي 10–15 دقيقة).",
      "loc.bus.title": "بالحافلة والطريق",
      "loc.bus.text": "تؤمّن حافلات النقل بين المدن (CTM وSupratours) الربط مع مختلف مدن المغرب، فيما تخدم الحافلات الحضرية وسيارات الأجرة الكبيرة محور طريق إيموزار. اطلب من السائق التوجه إلى ENCG Fès (طريق إيموزار، جامعة سيدي محمد بن عبد الله).",
      "loc.accom.title": "الإقامة في فاس",
      "loc.accom.lead": "يتمتع المشاركون بحرية حجز مكان الإقامة الذي يناسبهم في إحدى منطقتين رئيسيتين:",
      "loc.accom.modern.title": "فنادق عصرية · المدينة الجديدة",
      "loc.accom.modern.dist": "~10–15 دقيقة بسيارة الأجرة",
      "loc.accom.modern.text": "تتوفر تشكيلة واسعة من الفنادق العصرية (اقتصادية ومتوسطة وفنادق أعمال) في المدينة الجديدة بالقرب من محطة القطار (ONCF) وشارع الحسن الثاني، مما يوفّر وصولاً سريعاً ومريحاً إلى المدرسة.",
      "loc.accom.medina.title": "رياضات تقليدية · المدينة العتيقة",
      "loc.accom.medina.dist": "~15–25 دقيقة بسيارة الأجرة",
      "loc.accom.medina.text": "لخوض تجربة تاريخية وثقافية أصيلة، يمكن اختيار الإقامة في رياض مغربي تقليدي داخل المدينة العتيقة لفاس (فاس البالي، المصنفة ضمن التراث العالمي لليونسكو). ونظراً لكون المدينة العتيقة مخصصة للراجلين، تتوقف سيارات الأجرة عند الأبواب الرئيسية (مثل باب بوجلود أو الرصيف).",

      "partners.eyebrow": "التعاون الأكاديمي",
      "partners.title": "الشركاء",
      "partners.lead": "الشركاء الأكاديميون والمؤسساتيون الداعمون للنشر العلمي لمؤتمر ISRF 2027.",
      "partners.ijis.tag": "مجلة علمية شريكة",
      "partners.ijis.name": "International Journal of Innovation and Sustainability (IJIS)",
      "partners.ijis.desc": "مجلة علمية دولية محكمة بنظام التعمية المزدوجة مكرّسة للابتكار وتحولات الاستدامة والمرونة التنظيمية.",
      "partners.ijis.cta": "زيارة موقع المجلة",

      "cmt.title": "بيان Microsoft CMT",

      "ed2.back": "العودة إلى النسخة الأولى (فاس، المغرب)",
      "ed2.tag": "ISRF 2027 · إسطنبول (حضوري وعن بُعد)",
      "ed2.s1.title": "ISRF 2027 — النسخة الثانية",
      "ed2.s1.subtitle": "الورشة الدولية الثانية حول الابتكار من أجل مستقبل مستدام ومرن",
      "ed2.s1.conjLabel": "تُنظّم بالتزامن مع",
      "ed2.s1.conjName": "<strong>SEIT 2027</strong> — <em>المؤتمر الدولي السابع عشر لتكنولوجيا معلومات الطاقة المستدامة</em>",
      "ed2.s1.metaDate": "27–29 يوليو 2027",
      "ed2.s1.metaCity": "إسطنبول، تركيا",
      "ed2.s1.metaMode": "النمط: حضوري وعن بُعد",
      "ed2.hero.desc": "تستقبل هذه الورشة الدولية أوراقاً بحثية أصيلة وأوراق موقف ودراسات حالة تطبيقية حول الابتكار الأخضر والرقمي والأعمال المستدامة والحوكمة ومخاطر المناخ.",
      "ed2.s1.cta": "أرسل ورقتك هنا",
      "ed2.posterBtn": "عرض ملصق الدعوة لتقديم الأوراق",
      "ed2.topics.title": "محاور الاهتمام",
      "ed2.tracks.t1.title": "المحور 1: الابتكار الرقمي والأخضر والبنية التحتية الذكية",
      "ed2.tracks.t1.i1": "الذكاء الاصطناعي وإنترنت الأشياء والبلوكتشين والتوائم الرقمية للاستدامة",
      "ed2.tracks.t1.i2": "المدن الذكية والتنقل المستدام والتصميم الحضري المتكيف مع المناخ",
      "ed2.tracks.t1.i3": "البنية التحتية منخفضة الكربون والتخطيط الترابي وأنظمة دعم القرار",
      "ed2.tracks.t2.title": "المحور 2: الأعمال المستدامة وسلاسل الإمداد والمرونة التنظيمية",
      "ed2.tracks.t2.i1": "نماذج الأعمال الدائرية وسلاسل الإمداد المسؤولة والعلامات التجارية الخضراء",
      "ed2.tracks.t2.i2": "القيادة المستدامة والمهارات الخضراء والتكيف التنظيمي",
      "ed2.tracks.t2.i3": "التسويق الأخلاقي وتقارير الاستدامة المؤسسية والتعليم من أجل المرونة المناخية",
      "ed2.tracks.t3.title": "المحور 3: الحوكمة والسياسات العمومية وأخلاقيات المناخ",
      "ed2.tracks.t3.i1": "أطر إدماج معايير ESG والتنظيم المناخي والامتثال التشريعي",
      "ed2.tracks.t3.i2": "الشراكات بين القطاعين العام والخاص والحوكمة الترابية التشاركية",
      "ed2.tracks.t3.i3": "العدالة البيئية وأخلاقيات المناخ وآليات تنفيذ السياسات",
      "ed2.tracks.t4.title": "المحور 4: التمويل الأخضر والتدقيق ومخاطر المناخ",
      "ed2.tracks.t4.i1": "أدوات التمويل الأخضر واستراتيجيات الاستثمار المقاوم لتغيّر المناخ",
      "ed2.tracks.t4.i2": "مناهج محاسبة الكربون والتدقيق في مجال الاستدامة",
      "ed2.tracks.t4.i3": "نماذج تقييم المخاطر المناخية والابتكار المالي وتمويل البنية التحتية",
      "ed2.guide.title": "إرشادات الإرسال",
      "ed2.guide.g1": "عمل أصلي غير منشور مكتوب باللغة الإنجليزية.",
      "ed2.guide.g2": "الأوراق الكاملة: <strong>الحد الأقصى 6 صفحات</strong> شاملةً المراجع والأشكال والجداول، باستخدام القالب الرسمي لـ <strong>Elsevier <em>Procedia Computer Science</em></strong> (MS Word / LaTeX).",
      "ed2.guide.g3": "تحكيم علمي مزدوج التعمية وفحص إلزامي للانتحال لجميع الأوراق المرسلة.",
      "ed2.guide.note": "تُقبل الأوراق الكاملة المكتوبة باللغة الإنجليزية فقط. يجب تنسيق المساهمات وفق إرشادات <em>Procedia Computer Science</em> (Elsevier — MS Word / LaTeX) وألا تتجاوز 6 صفحات وفق قواعد <strong>SEIT 2027</strong>. سيتم إشعار المؤلفين المقبولين بجميع تعليمات النسخة النهائية.",
      "ed2.guide.downloadBtn": "تحميل قالب MS Word (Procedia)",
      "ed2.guide.downloadMeta": "القالب الرسمي لـ Elsevier Procedia Computer Science بصيغة (.docx) — مُهيّأ لورشة ISRF 2027 (إسطنبول).",
      "ed2.fees.title": "رسوم النشر",
      "ed2.fees.colType": "نوع الرسوم",
      "ed2.fees.colAmount": "المبلغ",
      "ed2.fees.r1Type": "رسوم النشر في Elsevier <em>Procedia Computer Science</em>",
      "ed2.fees.r1Amount": "حوالي 500 يورو (يُحدد من طرف Elsevier)",
      "ed2.chairs.title": "رؤساء الورشة والتواصل",
      "ed2.chairs.lblChairs": "رؤساء الورشة:",
      "ed2.chairs.lblConj": "بالتزامن مع:",
      "ed2.chairs.lblContact1": "الأستاذ الدكتور مهدي بنسودة:",
      "ed2.chairs.lblContact2": "الدكتور محسن الرويري:",
      "ed2.tpc.title": "لجنة البرنامج التقني",

      "footer.desc": "المؤتمر الدولي الأول حول الابتكار من أجل مستقبل مستدام ومرن — المدرسة الوطنية للتجارة والتسيير بفاس، جامعة سيدي محمد بن عبد الله، المغرب.",
      "footer.quickLinks": "روابط سريعة",
      "footer.contact": "التواصل",
      "footer.affil": "المدرسة الوطنية للتجارة والتسيير بفاس، المغرب"
    },

    fr: {
      "a11y.skip": "Aller au contenu principal",
      "a11y.backToTop": "Haut de page",
      "a11y.topShort": "Haut",
      "topbar.datePlace": "2–3 avril 2027 · Fès, Maroc",
      "topbar.datePlaceEd2": "27–29 juillet 2027 · Istanbul, Turquie",
      "utility.ed1": "ENCG Fès · Université Sidi Mohamed Ben Abdellah (USMBA)",
      "utility.ed2": "En conjonction avec SEIT 2027 · 27–29 juillet 2027 · Istanbul, Turquie (Hybride)",

      "nav.home": "Accueil",
      "nav.about": "À propos",
      "nav.speakers": "Conférenciers",
      "nav.submission": "Appel à communications",
      "nav.committees": "Comités",
      "nav.registration": "Inscription",
      "nav.location": "Lieu",
      "nav.partners": "Partenaires",
      "nav.cmt": "Déclaration CMT",
      "nav.edition2": "2e Édition (Istanbul)",
      "lang.availableIn": "Disponible en :",
      "hero.crumb": "1re édition · Fès, Maroc",
      "ed2.crumb": "2e édition · Istanbul",
      "sub.step1.tag": "Étape 1",
      "sub.step2.tag": "Étape 2",
      "sub.step3.tag": "Étape 3",
      "topics.tag1": "Thème I",
      "topics.tag2": "Thème II",
      "topics.tag3": "Thème III",
      "editions.ed1.tag": "1re édition · Fès",
      "editions.ed2.tag": "2e édition · Hybride",

      "hero.subtitle": "1re Conférence Internationale sur l’Innovation pour un Avenir Durable et Résilient",
      "hero.dates": "2–3 avril 2027",
      "hero.venue": "ENCG Fès, USMBA, Fès, Maroc",
      "hero.ctaSubmit": "Soumettre un article (Microsoft CMT)",
      "hero.ctaProcess": "Consignes de soumission & Thèmes",
      "hero.ctaCfp": "Appel à communications (PDF)",
      "hero.photoCaption": "Fès, Maroc — Ville hôte de la 1re édition d’ISRF 2027",
      "hero.ribbon.l1": "Dates de la conférence",
      "hero.ribbon.l2": "Institution hôte",
      "hero.ribbon.v2": "ENCG Fès · USMBA · LAREMEF",
      "hero.ribbon.l3": "Format & évaluation",
      "hero.ribbon.v3": "Articles complets en anglais · Double aveugle",

      "home.overview.title": "Présentation de la conférence",
      "home.overview.p1": "La 1re Conférence Internationale sur l’Innovation pour un Avenir Durable et Résilient (ISRF 2027) se tiendra les 2 et 3 avril 2027 à l’ENCG Fès, Université Sidi Mohamed Ben Abdellah (USMBA), Maroc.",
      "home.overview.p2": "La conférence accueille des articles complets originaux en anglais (5 pages minimum), soumis à une vérification anti-plagiat et à une évaluation en double aveugle selon trois thématiques :",
      "home.topics.t1.name": "Énergies renouvelables",
      "home.topics.t1.sub": "Solaire, éolien, biomasse, hydrogène, smart grids et stockage d’énergie",
      "home.topics.t2.name": "Eau",
      "home.topics.t2.sub": "Dessalement, eau agricole, sécurité hydrique, hydroélectricité et nexus WEFE",
      "home.topics.t3.name": "Nouvelles technologies",
      "home.topics.t3.sub": "Intelligence artificielle, IoT, informatique, électronique, modélisation et capteurs",
      "home.overview.topicsLink": "Liste complète des sous-thèmes et consignes de soumission →",
      "home.speakers.title": "Conférenciers invités",
      "home.speakers.link": "Voir les portraits et biographies complètes →",
      "home.sidebar.linksTitle": "Soumission & Téléchargements",
      "home.sidebar.hostTitle": "Institution hôte & Présidence",
      "home.sidebar.chairsLabel": "Présidents généraux",
      "home.sidebar.committeesLink": "Voir tous les comités →",

      "dates.title": "Dates importantes",
      "dates.item1.label": "Date limite de soumission des articles complets",
      "dates.item1.date": "15 février 2027",
      "dates.item2.label": "Notification d’acceptation",
      "dates.item2.date": "1er mars 2027",
      "dates.item3.label": "Date limite d’inscription et de paiement",
      "dates.item3.date": "15 mars 2027",
      "dates.item4.label": "Annonce du programme final",
      "dates.item4.date": "À annoncer",
      "dates.item5.label": "Dates de la conférence",
      "dates.item5.date": "2–3 avril 2027",

      "editions.title": "Éditions",
      "editions.ed1.date": "2–3 avril 2027",
      "editions.ed1.title": "1re édition (ISRF 2027)",
      "editions.ed1.text": "2–3 avril 2027 — ENCG Fès, USMBA, Fès, Maroc.",
      "editions.ed1.link": "Processus de soumission",
      "editions.ed1.full": "<strong>1re édition (ISRF 2027) :</strong> 2–3 avril 2027 — ENCG Fès, USMBA, Fès, Maroc.",
      "editions.ed2.date": "27–29 juillet 2027",
      "editions.ed2.title": "2e édition — Workshop",
      "editions.ed2.text": "27–29 juillet 2027 — Istanbul, Turquie (Hybride), organisée sous forme de Workshop International en conjonction avec <strong>SEIT 2027</strong> (<em>17th International Conference on Sustainable Energy Information Technology</em>) : <a href=\"https://cs-conferences.acadiau.ca/seit-27/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"inline-url\">https://cs-conferences.acadiau.ca/seit-27/</a>",
      "editions.ed2.link": "Voir la 2e Édition (Istanbul)",
      "editions.ed2.full": "<strong>2e édition — Workshop (à venir) :</strong> 27–29 juillet 2027 — Istanbul, Turquie (Hybride), organisée sous forme de Workshop International en conjonction avec <strong>SEIT 2027</strong> (<em>17th International Conference on Sustainable Energy Information Technology</em>) : <a href=\"https://cs-conferences.acadiau.ca/seit-27/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"inline-url\">https://cs-conferences.acadiau.ca/seit-27/</a>",

      "about.title": "À propos d’ISRF 2027",
      "about.subtitle": "1re édition · 2–3 avril 2027 · ENCG Fès, USMBA, Maroc",
      "about.para1": "La 1re Conférence Internationale sur l’Innovation pour un Avenir Durable et Résilient (ISRF 2027) se tient les 2 et 3 avril 2027 à l’ENCG Fès, Université Sidi Mohamed Ben Abdellah (USMBA), Maroc.",
      "about.para2": "La conférence invite les chercheurs, ingénieurs et praticiens à présenter des travaux originaux sur les énergies renouvelables, la gestion de l’eau et les nouvelles technologies, y compris dans des approches interdisciplinaires en ingénierie, sciences de l’environnement et management.",
      "about.host.badge": "Institution hôte",
      "about.host.title": "ENCG Fès — Université Sidi Mohamed Ben Abdellah (USMBA)",
      "about.host.text": "Organisée à l’École Nationale de Commerce et de Gestion de Fès (ENCG Fès), composante de l’Université Sidi Mohamed Ben Abdellah (USMBA), avec le soutien du Laboratoire de recherche LAREMEF.",
      "about.editions.cta": "2e Édition (Istanbul)",

      "speakers.eyebrow": "Programme plénier",
      "speakers.title": "Conférenciers invités",
      "speakers.subtitle": "Conférences plénières · 1re édition (Fès, Maroc)",
      "speakers.lead": "Des chercheurs de renommée internationale partagent leurs perspectives sur le management durable, l’efficacité industrielle et la production propre.",
      "speakers.keynoteBadge": "Conférencier invité",
      "speakers.s1.affil": "Leuphana University Lüneburg, Allemagne",
      "speakers.s1.bio": "Fondateur du Centre for Sustainability Management (CSM), co-rédacteur en chef de <em>Organization &amp; Environment</em> et classé parmi les 2 % de chercheurs les plus cités au monde.",
      "speakers.s2.affil": "University of Technology Sydney, Australie",
      "speakers.s2.bio": "Vice-doyen R&amp;D, co-rédacteur en chef de <em>Cleaner Manufacturing</em>, rédacteur associé pour <em>Journal of Cleaner Production</em> et classé parmi les 2 % de scientifiques les plus cités au monde.",
      "speakers.bioBtn": "Voir la biographie",
      "speakers.modal.overview": "Profil académique",
      "speakers.modal.research": "Axes de recherche",
      "speakers.modal.editorial": "Responsabilités éditoriales",
      "speakers.modal.impact": "Distinctions & Impact",

      "sub.title": "Appel à communications",
      "sub.subtitle": "Articles complets en anglais · Évaluation en double aveugle",
      "sub.proceedingsNote": "La publication et l’indexation des actes de la 1re édition sont actuellement en cours et seront officiellement annoncées dès confirmation.",
      "sub.step1.title": "Créer un compte",
      "sub.step1.text": "Créez un compte sur Microsoft CMT et soumettez votre article à <strong>ISRF 2027</strong> en suivant ce lien : <a href=\"https://cmt3.research.microsoft.com/ISRF2027\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"inline-code-link\" dir=\"ltr\">https://cmt3.research.microsoft.com/ISRF2027</a>",
      "sub.step1.btn": "Ouvrir Microsoft CMT",
      "sub.step2.title": "Conditions de soumission",
      "sub.step2.text": "Préparez votre article complet selon le modèle officiel MS Word (<a href=\"assets/templates/ISRF-2027-Paper-Template.docx\" download=\"ISRF-2027-Paper-Template.docx\" class=\"inline-code-link\" dir=\"ltr\">ISRF-2027-Paper-Template.docx</a>). Toutes les publications doivent être rédigées en anglais, avec un minimum de 5 pages par article soumis.",
      "sub.step2.btn": "Télécharger le modèle MS Word (.docx)",
      "sub.step3.title": "Détection de plagiat et évaluation par les pairs",
      "sub.step3.text": "Tous les articles complets soumis seront vérifiés sur des plateformes de détection de plagiat telles que Turnitin/iThenticate afin de garantir leur originalité. Les soumissions seront d’abord analysées puis évaluées en double aveugle pour vérifier qu’elles n’ont pas été publiées ailleurs et répondent aux standards académiques. En soumettant votre travail, vous confirmez qu’il n’est pas en cours d’évaluation par une autre revue.",
      "sub.cfp.tag": "Appel à communications officiel · 1re Édition (Fès)",
      "sub.cfp.title": "Appel à communications — 1re Édition, Fès (PDF)",
      "sub.cfp.desc": "Affiche A4 cliquable d’une page regroupant les dates importantes, les thématiques clés, les conférenciers invités, le modèle Word et les liens directs vers Microsoft CMT.",
      "sub.cfp.openBtn": "Voir l’affiche (PDF)",
      "sub.cfp.downloadBtn": "Télécharger le PDF",

      "topics.title": "Thématiques",
      "topics.lead": "Les soumissions sont attendues dans les trois thématiques de recherche suivantes :",
      "topics.t1.title": "Thème I — Énergies renouvelables",
      "topics.t1.i1": "Énergie solaire",
      "topics.t1.i2": "Biomasse",
      "topics.t1.i3": "Éolien",
      "topics.t1.i4": "Réseaux intelligents (Smart grids)",
      "topics.t1.i5": "Hydrogène",
      "topics.t1.i6": "Biocarburants",
      "topics.t1.i7": "Matériaux pour les énergies renouvelables",
      "topics.t1.i8": "Stockage d’énergie",
      "topics.t1.i9": "Gestion de l’énergie dans les smart grids et qualité de puissance",
      "topics.t2.title": "Thème II — Eau",
      "topics.t2.i1": "Dessalement",
      "topics.t2.i2": "Gestion de l’eau agricole",
      "topics.t2.i3": "Traitement des eaux usées",
      "topics.t2.i4": "Stratégies de sécurité hydrique",
      "topics.t2.i5": "Réseau d’eau intelligent",
      "topics.t2.i6": "Hydroélectricité",
      "topics.t2.i7": "Nexus eau-énergie",
      "topics.t2.i8": "Stockage par pompage dans le nexus eau-énergie",
      "topics.t2.i9": "Matériaux pour améliorer la sécurité hydrique",
      "topics.t2.i10": "Nexus Eau-Énergie-Alimentation-Écosystèmes (WEFE)",
      "topics.t3.title": "Thème III — Nouvelles technologies",
      "topics.t3.i1": "Intelligence artificielle",
      "topics.t3.i2": "IoT",
      "topics.t3.i3": "Informatique",
      "topics.t3.i4": "Automatique / Automatisme",
      "topics.t3.i5": "Électronique",
      "topics.t3.i6": "Modélisation, simulation et analyse, étalonnage des instruments et métrologie",
      "topics.t3.i7": "Capteurs",
      "topics.remark": "<strong>Remarque importante :</strong> Les articles soumis doivent traiter ces thématiques et peuvent s’inscrire dans divers champs disciplinaires ou interdisciplinaires (ex. : ingénierie, sciences environnementales, management, etc.).",

      "committees.eyebrow": "Gouvernance académique",
      "committees.title": "Comités",
      "committees.subtitle": "Présidents généraux, comité d’honneur, comité d’organisation et comité scientifique international",
      "committees.lead": "Découvrez la direction, le comité d’honneur, le comité d’organisation et le comité scientifique international de l’ISRF 2027 (1re édition — Fès).",
      "committees.steering.title": "Comité de pilotage / Présidents généraux",
      "committees.steering.role": "Président général",
      "committees.honorary.title": "Comité d’honneur",
      "committees.organizing.title": "Comité d’organisation",
      "committees.scientific.title": "Comité scientifique",

      "reg.eyebrow": "Participation",
      "reg.title": "Inscription",
      "reg.subtitle": "Règles d’inscription des auteurs et participants · Échéance : 15 mars 2027",
      "reg.ruleTitle": "Règles générales d’inscription",
      "reg.ruleText": "Au moins un auteur par article accepté doit finaliser son inscription pour que l’article figure dans les actes et soit présenté lors de la conférence.",
      "reg.deadlineTag": "Échéance : 15 mars 2027",
      "reg.announce": "Les modalités et frais d’inscription seront annoncés prochainement.",
      "reg.announceSub": "Les auteurs acceptés recevront les instructions complètes d’inscription et de paiement après la notification d’acceptation.",

      "loc.eyebrow": "Lieu & Accès",
      "loc.title": "Lieu",
      "loc.subtitle": "ENCG Fès · Université Sidi Mohamed Ben Abdellah (USMBA), Fès, Maroc",
      "loc.lead": "Rejoignez-nous à Fès, capitale académique et culturelle historique du Maroc.",
      "loc.venueBadge": "Lieu de la conférence",
      "loc.venueName": "ENCG Fès",
      "loc.address": "Route d’Immouzer, B.P. A81, 30000 Fès, Maroc",
      "loc.university": "Université Sidi Mohamed Ben Abdellah (USMBA)",
      "loc.proximity": "~10–15 min de l’aéroport Fès-Saïss (FEZ) · ~10–15 min de la Gare de Fès",
      "loc.transfer": "Des transferts depuis l’aéroport Fès-Saïss (FEZ) et la Gare de Fès vers l’ENCG Fès peuvent être organisés sur demande préalable pour les participants internationaux (modalités communiquées après inscription).",
      "loc.mapsBtn": "Ouvrir dans Google Maps",
      "loc.photoCaption": "Campus de l’ENCG Fès et amphithéâtre principal (USMBA, Fès, Maroc)",
      "loc.air.title": "Par avion",
      "loc.air.text": "L’aéroport international Fès-Saïss (FEZ) se trouve à environ 10 km au sud de l’ENCG Fès via la route d’Immouzer (environ 10–15 minutes en grand taxi officiel de l’aéroport selon le trafic).",
      "loc.train.title": "Par train",
      "loc.train.text": "Les trains directs ONCF relient Fès à Casablanca, Rabat, Tanger et Marrakech via la Gare de Fès (Ville Nouvelle). À la sortie de la gare, prenez un petit taxi rouge avec compteur vers le sud jusqu’à l’ENCG Fès (~10–15 minutes).",
      "loc.bus.title": "Par bus & route",
      "loc.bus.text": "Les autocars interurbains (CTM et Supratours) desservent Fès depuis les principales villes du Maroc, tandis que les bus urbains et grands taxis circulent sur la route d’Immouzer. Demandez ENCG Fès (Route d’Immouzer, USMBA).",
      "loc.accom.title": "Hébergement à Fès",
      "loc.accom.lead": "Les participants sont libres de réserver l’établissement de leur choix parmi deux grands quartiers :",
      "loc.accom.modern.title": "Hôtels modernes · Ville Nouvelle",
      "loc.accom.modern.dist": "~10–15 min en taxi",
      "loc.accom.modern.text": "Un large choix d’hôtels modernes (économiques, milieu de gamme et affaires) se situe en Ville Nouvelle, à proximité de la Gare de Fès (ONCF) et de l’avenue Hassan II — idéal pour un accès rapide à l’ENCG Fès.",
      "loc.accom.medina.title": "Riads traditionnels · Ancienne Médina",
      "loc.accom.medina.dist": "~15–25 min en taxi",
      "loc.accom.medina.text": "Pour vivre pleinement l’expérience historique de Fès, les participants peuvent opter pour un riad traditionnel au cœur de l’ancienne Médina (Fès el-Bali, classée UNESCO). La Médina étant piétonne, les taxis déposent aux principales portes (ex. Bab Bou Jeloud ou R’cif).",

      "partners.eyebrow": "Collaboration académique",
      "partners.title": "Partenaires",
      "partners.lead": "Partenaires institutionnels et académiques soutenant la diffusion scientifique d’ISRF 2027.",
      "partners.ijis.tag": "Revue scientifique partenaire",
      "partners.ijis.name": "International Journal of Innovation and Sustainability (IJIS)",
      "partners.ijis.desc": "Revue scientifique internationale à évaluation en double aveugle dédiée à l’innovation, aux transitions durables et à la résilience organisationnelle.",
      "partners.ijis.cta": "Visiter le site de la revue",

      "cmt.title": "Déclaration CMT",

      "ed2.back": "Retour à la 1re Édition (Fès, Maroc)",
      "ed2.tag": "ISRF 2027 · Istanbul (Hybride)",
      "ed2.s1.title": "ISRF 2027 — 2e Édition",
      "ed2.s1.subtitle": "2e Workshop International sur l’Innovation pour un Avenir Durable et Résilient",
      "ed2.s1.conjLabel": "Organisé en conjonction avec",
      "ed2.s1.conjName": "<strong>SEIT 2027</strong> — <em>17th International Conference on Sustainable Energy Information Technology</em>",
      "ed2.s1.metaDate": "27–29 juillet 2027",
      "ed2.s1.metaCity": "Istanbul, Turquie",
      "ed2.s1.metaMode": "Mode : Hybride",
      "ed2.hero.desc": "Ce workshop international accueille des articles de recherche originaux, des prises de position et des études de cas sur l’innovation verte et numérique, l’entreprise durable, la gouvernance et les risques climatiques.",
      "ed2.s1.cta": "Soumettre ici",
      "ed2.posterBtn": "Voir l’affiche Call for Papers",
      "ed2.topics.title": "Thématiques d’intérêt",
      "ed2.tracks.t1.title": "Axe 1 : Innovation numérique, verte et infrastructures intelligentes",
      "ed2.tracks.t1.i1": "Intelligence artificielle (IA), IoT, Blockchain et jumeaux numériques pour la durabilité",
      "ed2.tracks.t1.i2": "Villes intelligentes, mobilité durable et aménagement urbain adapté au climat",
      "ed2.tracks.t1.i3": "Infrastructures bas-carbone, planification territoriale et systèmes d’aide à la décision",
      "ed2.tracks.t2.title": "Axe 2 : Entreprise durable, chaînes d’approvisionnement et résilience organisationnelle",
      "ed2.tracks.t2.i1": "Modèles économiques circulaires, chaînes d’approvisionnement responsables et image verte",
      "ed2.tracks.t2.i2": "Leadership durable, compétences vertes et adaptation organisationnelle",
      "ed2.tracks.t2.i3": "Marketing éthique, reporting ESG/RSE et éducation à la résilience climatique",
      "ed2.tracks.t3.title": "Axe 3 : Gouvernance, politiques publiques et éthique climatique",
      "ed2.tracks.t3.i1": "Cadres d’intégration ESG, réglementation climatique et conformité",
      "ed2.tracks.t3.i2": "Partenariats public-privé et gouvernance territoriale participative",
      "ed2.tracks.t3.i3": "Justice environnementale, éthique climatique et mécanismes de mise en œuvre",
      "ed2.tracks.t4.title": "Axe 4 : Finance verte, audit et risques climatiques",
      "ed2.tracks.t4.i1": "Instruments de finance verte et investissements résilients face au climat",
      "ed2.tracks.t4.i2": "Comptabilité carbone et audit de durabilité",
      "ed2.tracks.t4.i3": "Modèles de risque climatique, innovation financière et financement des infrastructures",
      "ed2.guide.title": "Consignes de soumission",
      "ed2.guide.g1": "Travail original, non publié, rédigé en anglais.",
      "ed2.guide.g2": "Articles complets : <strong>6 pages maximum</strong> (références, figures et tableaux inclus), mis en forme selon le modèle officiel <strong>Elsevier <em>Procedia Computer Science</em></strong> (MS Word / LaTeX).",
      "ed2.guide.g3": "Évaluation par les pairs en double aveugle et vérification anti-plagiat obligatoire sur toutes les soumissions.",
      "ed2.guide.note": "Seuls les articles complets en anglais seront acceptés. Les soumissions doivent respecter les consignes de <em>Procedia Computer Science</em> (Elsevier — MS Word / LaTeX) et ne pas dépasser 6 pages conformément aux règles de <strong>SEIT 2027</strong>. Les auteurs acceptés recevront toutes les instructions pour la version finale.",
      "ed2.guide.downloadBtn": "Télécharger le modèle MS Word (Procedia)",
      "ed2.guide.downloadMeta": "Format officiel Elsevier Procedia Computer Science (.docx) — pré-configuré pour ISRF 2027 (Istanbul).",
      "ed2.fees.title": "Frais de publication",
      "ed2.fees.colType": "Type de frais",
      "ed2.fees.colAmount": "Montant",
      "ed2.fees.r1Type": "Frais de publication Elsevier <em>Procedia Computer Science</em>",
      "ed2.fees.r1Amount": "Environ 500 € (à fixer par Elsevier)",
      "ed2.chairs.title": "Responsables du workshop & Contact",
      "ed2.chairs.lblChairs": "Responsables du workshop :",
      "ed2.chairs.lblConj": "Organisé en conjonction avec :",
      "ed2.chairs.lblContact1": "Pr. Dr. Mehdi Bensouda :",
      "ed2.chairs.lblContact2": "Dr. Mouhcine Rhouiri :",
      "ed2.tpc.title": "Comité de programme technique",

      "footer.desc": "1re Conférence Internationale sur l’Innovation pour un Avenir Durable et Résilient — ENCG Fès, USMBA, Maroc.",
      "footer.quickLinks": "Navigation rapide",
      "footer.contact": "Contact",
      "footer.affil": "ENCG Fès, Maroc"
    }
  };

  const EDITION_2_ID = "edition-2-istanbul";
  const EDITION_1_SECTIONS = [
    "home",
    "about",
    "speakers",
    "submission-process",
    "committees",
    "registration",
    "location",
    "cmt-statement"
  ];

  const siteHeader = document.getElementById("site-header");
  const utilityInstText = document.getElementById("utility-inst-text");
  const headerDateText = document.getElementById("header-date-text");
  const ed1View = document.getElementById("edition-1-view");
  const ed2View = document.getElementById("edition-2-istanbul");
  const primaryNav = document.getElementById("primary-nav");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const langButtons = Array.from(document.querySelectorAll(".lang-btn"));
  const langDropdown = document.getElementById("lang-dropdown");
  const langTrigger = document.getElementById("lang-trigger");
  const langMenu = document.getElementById("lang-menu");
  const langCurrentCode = document.getElementById("lang-current-code");
  const backToTopBtn = document.getElementById("back-to-top");

  let currentView = "edition-1";
  let scrollSpyObserver = null;

  /* ---------------- Language Switching ---------------- */
  function setLanguage(lang) {
    const safeLang = TRANSLATIONS[lang] ? lang : "en";
    const dict = TRANSLATIONS[safeLang];

    document.documentElement.lang = safeLang;
    document.documentElement.dir = safeLang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.innerHTML = dict[key];
      }
    });

    langButtons.forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang") === safeLang;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
      if (btn.classList.contains("lang-menu-item")) {
        btn.setAttribute("aria-checked", String(isMatch));
      }
    });

    if (langCurrentCode) {
      langCurrentCode.textContent = safeLang.toUpperCase();
    }

    if (backToTopBtn && dict["a11y.backToTop"]) {
      backToTopBtn.setAttribute("aria-label", dict["a11y.backToTop"]);
      backToTopBtn.setAttribute("title", dict["a11y.backToTop"]);
    }

    if (typeof updateDocumentTitle === "function") {
      updateDocumentTitle();
    }

    try {
      localStorage.setItem("isrf_lang", safeLang);
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  /* ---------------- Active Nav State ---------------- */
  function setActiveNav(targetId) {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("data-nav-target") === targetId;
      link.classList.toggle("is-active", isActive);
    });
  }

  /* ---------------- Mobile Drawer ---------------- */
  function closeMenu() {
    if (!primaryNav || !menuToggle) return;
    primaryNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  let prevScrollY = window.scrollY || 0;
  let scrollAnchorY = prevScrollY;
  let lastScrollDir = 0;
  let scrollTicking = false;
  let revealObserver = null;

  function closeLangMenu() {
    if (!langMenu || !langTrigger) return;
    langMenu.hidden = true;
    langTrigger.setAttribute("aria-expanded", "false");
  }

  function triggerPageEnter(el) {
    if (!el || prefersReducedMotion) return;
    el.classList.remove("page-enter");
    void el.offsetWidth;
    el.classList.add("page-enter");
  }

  function resetHeaderOnNavigate() {
    closeLangMenu();
    if (siteHeader) {
      siteHeader.classList.remove("utility-hidden", "is-scrolled");
    }
    document.querySelectorAll(".hero-bg-media").forEach((el) => {
      el.style.transform = "";
    });
    prevScrollY = 0;
    scrollAnchorY = 0;
    lastScrollDir = 0;
  }

  function refreshRevealTargets() {
    if (!revealObserver) return;
    document.querySelectorAll(".sr-reveal:not(.is-revealed)").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.height > 0 && rect.top < window.innerHeight * 0.82) {
        el.classList.add("is-revealed");
        revealObserver.unobserve(el);
      } else {
        revealObserver.observe(el);
      }
    });
  }

  function toggleMenu() {
    if (!primaryNav || !menuToggle) return;
    const willOpen = !primaryNav.classList.contains("is-open");
    primaryNav.classList.toggle("is-open", willOpen);
    menuToggle.setAttribute("aria-expanded", String(willOpen));
    if (willOpen && siteHeader) {
      siteHeader.classList.remove("utility-hidden");
    }
  }

  /* ---------------- Multi-Page Routing ---------------- */
  const useCleanPaths =
    window.location.protocol !== "file:" &&
    !/^(127\.0\.0\.1|localhost)$/i.test(window.location.hostname);
  const ed1Sections = Array.from(
    document.querySelectorAll("#edition-1-view > [data-page-section]")
  );
  const PAGE_NAV_KEYS = {
    home: "nav.home",
    about: "nav.about",
    speakers: "nav.speakers",
    "submission-process": "nav.submission",
    committees: "nav.committees",
    registration: "nav.registration",
    location: "nav.location",
    partners: "nav.partners",
    "cmt-statement": "nav.cmt",
    [EDITION_2_ID]: "nav.edition2"
  };
  let currentPage = "home";

  function buildRouteUrl(pageId) {
    if (useCleanPaths) {
      return pageId === "home" ? "/" : "/" + pageId;
    }
    return "#" + pageId;
  }

  function resolveCurrentRoute() {
    const hashSlug = (window.location.hash || "").replace(/^#/, "").trim();
    if (hashSlug === EDITION_2_ID || EDITION_1_SECTIONS.includes(hashSlug)) {
      return hashSlug;
    }
    const pathSlug = (window.location.pathname || "").replace(/^\/+|\/+$/g, "");
    if (pathSlug === EDITION_2_ID || EDITION_1_SECTIONS.includes(pathSlug)) {
      return pathSlug;
    }
    return "home";
  }

  function updateDocumentTitle() {
    const lang = document.documentElement.lang || "en";
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    if (currentPage === "home") {
      document.title = "ISRF 2027 — Innovation for a Sustainable and Resilient Future";
    } else if (currentPage === EDITION_2_ID) {
      document.title = (dict["nav.edition2"] || "2nd Edition (Istanbul)") + " — ISRF 2027";
    } else {
      const key = PAGE_NAV_KEYS[currentPage];
      const label = (key && dict[key]) || currentPage;
      document.title = label + " — ISRF 2027";
    }
  }

  function closeOpenSpeakerModal() {
    const modalEl = document.getElementById("speaker-modal");
    if (modalEl && !modalEl.hidden) {
      modalEl.hidden = true;
      document.body.classList.remove("modal-open");
    }
  }

  function pushRouteIfChanged(pageId) {
    const targetUrl = buildRouteUrl(pageId);
    const currentComparable = useCleanPaths
      ? window.location.pathname || "/"
      : window.location.hash || "";
    if (currentComparable !== targetUrl) {
      history.pushState({ page: pageId }, "", targetUrl);
    }
  }

  function syncTopButtonState() {
    if (backToTopBtn) {
      backToTopBtn.classList.toggle("is-visible", window.scrollY > 150);
    }
  }

  function updateHeaderDatePill(isEd2) {
    const activeLang = document.documentElement.lang || "en";
    const dict = TRANSLATIONS[activeLang] || TRANSLATIONS.en;
    if (headerDateText) {
      const key = isEd2 ? "topbar.datePlaceEd2" : "topbar.datePlace";
      headerDateText.setAttribute("data-i18n", key);
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        headerDateText.textContent = dict[key];
      }
    }
    if (utilityInstText) {
      const uKey = isEd2 ? "utility.ed2" : "utility.ed1";
      utilityInstText.setAttribute("data-i18n", uKey);
      if (Object.prototype.hasOwnProperty.call(dict, uKey)) {
        utilityInstText.textContent = dict[uKey];
      }
    }
  }

  function showEdition2(pushUrl) {
    closeOpenSpeakerModal();
    currentView = "edition-2";
    currentPage = EDITION_2_ID;
    updateHeaderDatePill(true);
    ed1View.classList.add("view-hidden");
    ed2View.classList.remove("view-hidden");
    setActiveNav(EDITION_2_ID);
    updateDocumentTitle();
    if (pushUrl) {
      pushRouteIfChanged(EDITION_2_ID);
    }
    resetHeaderOnNavigate();
    window.scrollTo({ top: 0, behavior: "auto" });
    syncTopButtonState();
    triggerPageEnter(ed2View);
    refreshRevealTargets();
  }

  function showEdition1(targetSection, pushUrl) {
    closeOpenSpeakerModal();
    const validTarget = EDITION_1_SECTIONS.includes(targetSection) ? targetSection : "home";
    currentView = "edition-1";
    currentPage = validTarget;
    updateHeaderDatePill(false);
    ed2View.classList.add("view-hidden");
    ed1View.classList.remove("view-hidden");
    let activeSectionEl = null;
    ed1Sections.forEach((sec) => {
      const isActive = sec.getAttribute("data-page-section") === validTarget;
      sec.classList.toggle("page-hidden", !isActive);
      if (isActive && !activeSectionEl) activeSectionEl = sec;
    });
    setActiveNav(validTarget);
    updateDocumentTitle();
    if (pushUrl) {
      pushRouteIfChanged(validTarget);
    }
    resetHeaderOnNavigate();
    window.scrollTo({ top: 0, behavior: "auto" });
    syncTopButtonState();
    triggerPageEnter(activeSectionEl);
    refreshRevealTargets();
  }

  function handleRoute() {
    const route = resolveCurrentRoute();
    if (route === EDITION_2_ID) {
      showEdition2(false);
    } else {
      showEdition1(route, false);
    }
  }

  /* ---------------- Event Wiring ---------------- */
  document.querySelectorAll("[data-nav-target]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const target = link.getAttribute("data-nav-target");
      if (!target) return;
      e.preventDefault();
      closeMenu();
      if (target === EDITION_2_ID) {
        showEdition2(true);
      } else {
        showEdition1(target, true);
      }
    });
  });

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      setLanguage(lang);
      if (btn.classList.contains("lang-menu-item")) {
        closeLangMenu();
      }
    });
  });

  if (langTrigger && langMenu) {
    langTrigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = langMenu.hidden;
      langMenu.hidden = !willOpen;
      langTrigger.setAttribute("aria-expanded", String(willOpen));
    });
    document.addEventListener("click", (e) => {
      if (langDropdown && !langDropdown.contains(e.target)) {
        closeLangMenu();
      }
    });
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", toggleMenu);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMenu();
      closeLangMenu();
    }
  });

  window.addEventListener("popstate", handleRoute);
  window.addEventListener("hashchange", handleRoute);

  /* ---------------- Initialize ---------------- */
  let savedLang = "en";
  try {
    const stored = localStorage.getItem("isrf_lang");
    if (stored && TRANSLATIONS[stored]) {
      savedLang = stored;
    }
  } catch (_) {
    savedLang = "en";
  }

  setLanguage(savedLang);
  handleRoute();

  /* ---------------- Trackpad-Safe Fluid Header Scroll & Gentle Hero Parallax ---------------- */
  if (siteHeader) {
    window.addEventListener(
      "scroll",
      () => {
        if (scrollTicking) return;
        scrollTicking = true;
        window.requestAnimationFrame(() => {
          const currentY = Math.max(0, window.scrollY || 0);
          siteHeader.classList.toggle("is-scrolled", currentY > 12);

          const delta = currentY - prevScrollY;
          const menuOpen = primaryNav && primaryNav.classList.contains("is-open");
          const langOpen = langMenu && !langMenu.hidden;

          if (currentY <= 36 || menuOpen || langOpen) {
            siteHeader.classList.remove("utility-hidden");
            scrollAnchorY = currentY;
            lastScrollDir = 0;
          } else if (delta > 0) {
            if (lastScrollDir <= 0) {
              scrollAnchorY = prevScrollY;
              lastScrollDir = 1;
            }
            if (currentY - scrollAnchorY >= 16 && currentY > 52) {
              siteHeader.classList.add("utility-hidden");
              closeLangMenu();
              scrollAnchorY = currentY;
            }
          } else if (delta < 0) {
            if (lastScrollDir >= 0) {
              scrollAnchorY = prevScrollY;
              lastScrollDir = -1;
            }
            if (scrollAnchorY - currentY >= 12) {
              siteHeader.classList.remove("utility-hidden");
              scrollAnchorY = currentY;
            }
          }

          prevScrollY = currentY;

          if (!prefersReducedMotion && currentY < 700) {
            const parallaxSelector =
              currentView === "edition-2"
                ? "#edition-2-istanbul .hero-bg-media"
                : "#home .hero-bg-media";
            const heroBg = document.querySelector(parallaxSelector);
            if (heroBg) {
              heroBg.style.transform =
                "translate3d(0, " + (currentY * 0.16).toFixed(1) + "px, 0)";
            }
          }

          scrollTicking = false;
        });
      },
      { passive: true }
    );
  }

  /* ---------------- Stanford Woods Smooth Scroll-Reveal Controller ---------------- */
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    document.documentElement.classList.add("sr-ready");

    const revealSelectors = [
      ".portal-block",
      ".oecd-side-card",
      ".host-card",
      ".about-editions-box",
      ".speaker-card",
      ".step-card",
      ".cfp-fez-card",
      ".topic-card",
      ".committee-group",
      ".info-panel",
      ".location-top-grid",
      ".access-section",
      ".accommodation-card",
      ".cmt-box",
      ".table-wrap",
      ".contact-kv-card"
    ];

    document.querySelectorAll(revealSelectors.join(", ")).forEach((el) => {
      el.classList.add("sr-reveal");
    });

    const staggerGrids = [
      ".steps-grid",
      ".topics-grid",
      ".speakers-grid",
      ".oecd-featured-grid",
      ".accommodation-grid"
    ];
    staggerGrids.forEach((gridSel) => {
      document.querySelectorAll(gridSel).forEach((grid) => {
        Array.from(grid.children).forEach((child, idx) => {
          const delay = idx % 3;
          if (delay > 0 && child.classList.contains("sr-reveal")) {
            child.setAttribute("data-sr-delay", String(delay));
          }
        });
      });
    });

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -45px 0px" }
    );

    refreshRevealTargets();
  }

  /* ---------------- Reusable Hero Background Photo Carousel ---------------- */
  function initHeroCarousel(sectionId, activeViewName) {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const slides = Array.from(section.querySelectorAll(".hero-bg-slide"));
    const dots = Array.from(section.querySelectorAll(".hero-dot"));
    const counter = section.querySelector(".hero-slide-counter");
    const prevBtn = section.querySelector(".hero-slider-prev");
    const nextBtn = section.querySelector(".hero-slider-next");
    const inlineArrows = Array.from(section.querySelectorAll("[data-hero-step]"));

    if (slides.length === 0) return;

    let index = 0;
    let timer = null;
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function goToSlide(nextIdx) {
      index = (nextIdx + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        slide.classList.toggle("is-active", i === index);
      });
      dots.forEach((dot, i) => {
        const active = i === index;
        dot.classList.toggle("is-active", active);
        if (active) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }
      });
      if (counter) {
        counter.textContent = (index + 1) + " / " + slides.length;
      }
    }

    function resetTimer() {
      if (reduceMotion) return;
      if (timer) clearInterval(timer);
      timer = setInterval(() => {
        if (currentView === activeViewName) {
          goToSlide(index + 1);
        }
      }, 8000);
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        goToSlide(index - 1);
        resetTimer();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        goToSlide(index + 1);
        resetTimer();
      });
    }
    inlineArrows.forEach((btn) => {
      btn.addEventListener("click", () => {
        const step = parseInt(btn.getAttribute("data-hero-step") || "1", 10);
        goToSlide(index + step);
        resetTimer();
      });
    });
    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = parseInt(dot.getAttribute("data-slide-to") || "0", 10);
        goToSlide(idx);
        resetTimer();
      });
    });

    goToSlide(0);
    resetTimer();
  }

  initHeroCarousel("location", "edition-1");

  /* ---------------- Keynote Speaker Full Biography Modal (No Contact Info) ---------------- */
  const SPEAKER_BIOS = {
    schaltegger: {
      photo: "assets/images/speaker-stefan-schaltegger.jpeg",
      name: "Prof. Dr. Dr. h.c. Stefan Schaltegger",
      en: {
        role: "Full Professor of Sustainability Management · Founder of CSM",
        affil: "Leuphana University Lüneburg, Germany",
        overview: "Full Professor of Sustainability Management at Leuphana University Lüneburg since 1999, Prof. Stefan Schaltegger founded the Centre for Sustainability Management (CSM) and pioneered the world's first MBA programme in Sustainability Management in 2003. He also served as Leuphana's Vice President for Research (2006–2010) and Dean of the School of Sustainability (2022–2023), shaping international scholarship across more than 500 publications.",
        research: [
          "Corporate sustainability management, measurement, accounting, and management control (including the Sustainability Balanced Scorecard)",
          "Sustainability transformation of organizations and biodiversity management",
          "Sustainable entrepreneurship, sustainable business models, and stakeholder management"
        ],
        editorial: [
          "Co-Editor-in-Chief, Organization & Environment (since 2025)",
          "Editorial Board & Past Associate/Deputy Editor roles: Business Strategy and the Environment, Corporate Social Responsibility and Environmental Management, Sustainability Accounting, Management and Policy Journal (SAMPJ), Accounting, Auditing and Accountability Journal, Supply Chain Management: An International Journal, and Journal of Business Ethics"
        ],
        impact: [
          "Ranked in Stanford's Top 2% of scientists worldwide (2020–2026) · Over 500 publications",
          "Honorary Doctorate (Dr. h.c.), Danubius University, Romania (2017)",
          "2025 AAAJ Hall of Fame Award for Interdisciplinary Accounting Research & 2023 Mary Parker Follett Award",
          "B.A.U.M. Environmental Award (Science), IFAC PAIB Research Award, and Academy of Management Best Paper Award",
          "Jury member of the German Sustainability Award (since 2010)"
        ]
      },
      fr: {
        role: "Professeur de Management Durable · Fondateur du CSM",
        affil: "Leuphana University Lüneburg, Allemagne",
        overview: "Professeur titulaire de Management Durable à Leuphana University Lüneburg depuis 1999, le Prof. Stefan Schaltegger a fondé le Centre for Sustainability Management (CSM) et lancé en 2003 le premier MBA mondial en Sustainability Management. Ancien Vice-Président à la Recherche (2006–2010) et Doyen de la School of Sustainability (2022–2023), il façonne la recherche internationale à travers plus de 500 publications.",
        research: [
          "Management durable d’entreprise, mesure, comptabilité et contrôle de gestion durable (notamment le Sustainability Balanced Scorecard)",
          "Transformation durable des organisations et gestion de la biodiversité",
          "Entrepreneuriat durable, modèles économiques durables et management des parties prenantes"
        ],
        editorial: [
          "Co-rédacteur en chef, Organization & Environment (depuis 2025)",
          "Comités éditoriaux et anciennes responsabilités éditoriales : Business Strategy and the Environment, CSR & Environmental Management, SAMPJ, Accounting, Auditing and Accountability Journal, Supply Chain Management: An International Journal et Journal of Business Ethics"
        ],
        impact: [
          "Classé parmi le Top 2 % mondial des scientifiques (Stanford, 2020–2026) · Plus de 500 publications",
          "Doctorat honoris causa (Dr. h.c.), Université Danubius, Roumanie (2017)",
          "AAAJ Hall of Fame Award (2025) & Mary Parker Follett Award (2023)",
          "B.A.U.M. Environmental Award, IFAC PAIB Research Award et Best Paper Award (Academy of Management)",
          "Membre du jury du Prix Allemand du Développement Durable (depuis 2010)"
        ]
      },
      ar: {
        role: "أستاذ كرسي إدارة الاستدامة · مؤسس مركز CSM",
        affil: "جامعة لويفانا لونبورغ، ألمانيا",
        overview: "يشغل الأستاذ الدكتور ستيفان شالتيغر منصب أستاذ إدارة الاستدامة في جامعة لويفانا لونبورغ منذ عام 1999، حيث أسس مركز إدارة الاستدامة (CSM) وأطلق أول برنامج ماجستير إدارة أعمال (MBA) في إدارة الاستدامة عالمياً عام 2003. كما تولى منصب نائب رئيس الجامعة للبحث العلمي (2006–2010) وعميد كلية الاستدامة (2022–2023)، وأثمر إنتاجه العلمي أكثر من 500 منشور دولي.",
        research: [
          "إدارة الاستدامة المؤسسية والقياس والمحاسبة والرقابة الإدارية (بما في ذلك بطاقة الأداء المتوازن للاستدامة)",
          "التحول المستدام للشركات وإدارة التنوع البيولوجي",
          "ريادة الأعمال المستدامة ونماذج الأعمال المستدامة وإدارة أصحاب المصلحة"
        ],
        editorial: [
          "رئيس التحرير المشارك لمجلة Organization & Environment (منذ 2025)",
          "عضو هيئات تحرير ومناصب تحريرية سابقة في مجلات مرموقة مثل Business Strategy and the Environment و SAMPJ و Accounting, Auditing and Accountability Journal و Journal of Business Ethics"
        ],
        impact: [
          "مصنف ضمن أفضل 2% من العلماء عالمياً (ستانفورد، 2020–2026) · أكثر من 500 منشور علمي",
          "دكتوراه فخرية (Dr. h.c.) من جامعة دانوبيوس، رومانيا (2017)",
          "جائزة AAAJ Hall of Fame (2025) وجائزة Mary Parker Follett (2023)",
          "جائزة B.A.U.M. البيئية للعلوم وجائزة IFAC PAIB البحثية وجائزة أفضل ورقة من Academy of Management",
          "عضو لجنة تحكيم الجائزة الألمانية للاستدامة (منذ 2010)"
        ]
      }
    },
    trianni: {
      photo: "assets/images/speaker-andrea-trianni.png",
      name: "Pr. Dr. Andrea Trianni",
      en: {
        role: "Full Professor · Director, Research Programs (FEIT)",
        affil: "University of Technology Sydney (UTS), Australia",
        overview: "Pr. Dr. Andrea Trianni is Full Professor in Mechanical and Manufacturing Engineering and Director of Research Programs in the Faculty of Engineering and Information Technology at the University of Technology Sydney (UTS), leading a portfolio of more than 1,100 Higher Degree Research candidates. He holds a PhD in Industrial Engineering summa cum laude from Politecnico di Milano and previously served as Assistant Professor there before joining UTS in 2017.",
        research: [
          "Industrial energy efficiency, decarbonisation, and low-carbon transition of manufacturing enterprises",
          "Energy productivity benefits across industrial operations and supply chains",
          "Digital manufacturing (Industry 4.0, industrial automation), eco-efficiency, and quality management"
        ],
        editorial: [
          "Co-Editor-in-Chief, Cleaner Manufacturing",
          "Associate Editor, Journal of Cleaner Production (Q1) & Energy Efficiency (Q2)",
          "Editorial Board Member, Production and Manufacturing Research (Q1), Sustainable Futures (Q1), Energies, and Sustainability"
        ],
        impact: [
          "Ranked in the Top 2% of the world's most-cited scientists in Energy & Environmental Sciences and Strategic Technologies (2020, 2022–2025)",
          "Over 90 peer-reviewed publications and more than $2.5 million in applied research funding",
          "Collaborations and advisory roles with Schneider Electric, Siemens, ABB, 3M, Campari, IEA, EBRD, and Australian energy agencies",
          "Member of the Standards Australia ANZ Quality Systems Committee"
        ]
      },
      fr: {
        role: "Professeur · Directeur des Programmes de Recherche (FEIT)",
        affil: "University of Technology Sydney (UTS), Australie",
        overview: "Le Pr. Dr. Andrea Trianni est professeur titulaire en génie mécanique et industriel et directeur des programmes de recherche à la Faculté d’ingénierie et de technologies de l’information de l’University of Technology Sydney (UTS), où il supervise un portefeuille de plus de 1 100 doctorants et chercheurs. Titulaire d’un doctorat en génie industriel summa cum laude du Politecnico di Milano, il y a également exercé comme professeur assistant avant de rejoindre UTS en 2017.",
        research: [
          "Efficacité énergétique industrielle, décarbonation et transition bas-carbone des entreprises manufacturières",
          "Bénéfices de productivité énergétique dans les opérations industrielles et les chaînes d’approvisionnement",
          "Production numérique (Industrie 4.0, automatisation industrielle), éco-efficacité et management de la qualité"
        ],
        editorial: [
          "Co-rédacteur en chef, Cleaner Manufacturing",
          "Rédacteur associé, Journal of Cleaner Production (Q1) et Energy Efficiency (Q2)",
          "Membre des comités éditoriaux de Production and Manufacturing Research (Q1), Sustainable Futures (Q1), Energies et Sustainability"
        ],
        impact: [
          "Classé parmi le Top 2 % des scientifiques les plus cités au monde en énergie et technologies stratégiques (2020, 2022–2025)",
          "Plus de 90 publications scientifiques et plus de 2,5 millions de dollars de projets de recherche appliquée",
          "Collaborations et missions de conseil auprès de Schneider Electric, Siemens, ABB, 3M, Campari, l’AIE (IEA) et la BERD (EBRD)",
          "Membre du comité Standards Australia ANZ (systèmes qualité)"
        ]
      },
      ar: {
        role: "أستاذ جامعي · مدير برامج البحث العلمي (FEIT)",
        affil: "جامعة التكنولوجيا سيدني (UTS)، أستراليا",
        overview: "يشغل الأستاذ الدكتور أندريا ترياني منصب أستاذ الهندسة الميكانيكية والتصنيعية ومدير برامج البحث العلمي في كلية الهندسة وتكنولوجيا المعلومات بجامعة التكنولوجيا سيدني (UTS)، حيث يشرف على محفظة بحثية تضم أكثر من 1100 باحث وطالب دراسات عليا. حاصل على دكتوراه في الهندسة الصناعية بمرتبة الشرف العليا من بوليتكنيكو دي ميلانو.",
        research: [
          "كفاءة الطاقة الصناعية وإزالة الكربون والانتقال نحو تصنيع مستدام منخفض الكربون",
          "تقييم مكاسب إنتاجية الطاقة في العمليات الصناعية وسلاسل الإمداد",
          "التصنيع الرقمي (الصناعة 4.0 والأتمتة الصناعية) والكفاءة البيئية وإدارة الجودة"
        ],
        editorial: [
          "رئيس التحرير المشارك لمجلة Cleaner Manufacturing",
          "محرر مشارك في مجلتي Journal of Cleaner Production (Q1) و Energy Efficiency (Q2)",
          "عضو هيئة تحرير في Production and Manufacturing Research (Q1) و Sustainable Futures (Q1) و Energies و Sustainability"
        ],
        impact: [
          "مصنف ضمن أفضل 2% من العلماء الأكثر استشهاداً بهم عالمياً في علوم الطاقة والبيئة والتقنيات الاستراتيجية (2020، 2022–2025)",
          "أكثر من 90 منشوراً علمياً محكماً ومشاريع بحثية تطبيقية تتجاوز قيمتها 2.5 مليون دولار",
          "تعاون وشراكات بحثية واستشارية مع Schneider Electric و Siemens و ABB و 3M و IEA و EBRD",
          "عضو لجنة معايير الجودة في Standards Australia ANZ"
        ]
      }
    }
  };

  const modal = document.getElementById("speaker-modal");
  const modalCloseBtn = document.getElementById("speaker-modal-close");
  const modalPhoto = document.getElementById("modal-speaker-photo");
  const modalName = document.getElementById("modal-speaker-name");
  const modalRole = document.getElementById("modal-speaker-role");
  const modalAffil = document.getElementById("modal-speaker-affil");
  const modalOverview = document.getElementById("modal-speaker-overview");
  const modalResearch = document.getElementById("modal-speaker-research");
  const modalEditorial = document.getElementById("modal-speaker-editorial");
  const modalImpact = document.getElementById("modal-speaker-impact");

  let activeSpeakerKey = null;
  let lastTriggerBtn = null;

  function renderBulletList(listEl, items) {
    if (!listEl) return;
    listEl.innerHTML = "";
    items.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      listEl.appendChild(li);
    });
  }

  function populateSpeakerModal(key) {
    const speaker = SPEAKER_BIOS[key];
    if (!speaker || !modal) return;
    const lang = document.documentElement.lang || "en";
    const data = speaker[lang] || speaker.en;
    modalPhoto.src = speaker.photo;
    modalPhoto.alt = speaker.name;
    modalName.textContent = speaker.name;
    modalRole.textContent = data.role;
    modalAffil.textContent = data.affil;
    modalOverview.textContent = data.overview;
    renderBulletList(modalResearch, data.research);
    renderBulletList(modalEditorial, data.editorial);
    renderBulletList(modalImpact, data.impact);
  }

  function openSpeakerModal(key, triggerEl) {
    if (!modal || !SPEAKER_BIOS[key]) return;
    activeSpeakerKey = key;
    lastTriggerBtn = triggerEl || null;
    populateSpeakerModal(key);
    modal.hidden = false;
    document.body.classList.add("modal-open");
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeSpeakerModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    activeSpeakerKey = null;
    if (lastTriggerBtn) {
      lastTriggerBtn.focus();
      lastTriggerBtn = null;
    }
  }

  document.querySelectorAll("[data-speaker-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openSpeakerModal(btn.getAttribute("data-speaker-modal"), btn);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeSpeakerModal);
  }

  document.querySelectorAll("[data-close-modal='true']").forEach((el) => {
    el.addEventListener("click", closeSpeakerModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSpeakerModal();
  });

  // Refresh open speaker modal text if user switches language
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (activeSpeakerKey) populateSpeakerModal(activeSpeakerKey);
    });
  });

  // Block right-click save/open menu on person portraits only (poster stays clickable)
  document.addEventListener("contextmenu", (e) => {
    if (e.target.closest(".speaker-photo-wrap, .speaker-modal-photo-wrap, .chair-photo-wrap, .portal-speaker-thumb")) {
      e.preventDefault();
    }
  });

  // Back-to-top floating button (both Edition 1 & Edition 2)
  if (backToTopBtn) {
    const syncBackToTop = () => {
      backToTopBtn.classList.toggle("is-visible", window.scrollY > 150);
    };
    window.addEventListener("scroll", syncBackToTop, { passive: true });
    syncBackToTop();
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
