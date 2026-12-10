/* ArtisanBoost · démo (données fictives). Les trois agents sont simulés dans le navigateur :
   Stratège -> Rédacteur -> Contrôleur (2 boucles max) -> validation par l'artisan. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- textes de l'interface (FR / AR) ---------- */
const UI = {
  fr: {
    skip: "Aller à la démo", nav_demo: "Démo", nav_how: "Comment ça marche", nav_atelier: "L'atelier (RAG)", nav_projet: "Le projet",
    hero_kicker: "Marhba bik ! · Pour les artisans tunisiens", hero_title: "Votre campagne réseaux sociaux, prête en quelques minutes.",
    hero_lead: "Choisissez un produit, un objectif, un public et une plateforme. Trois agents IA préparent la campagne, vérifient chaque prix et chaque promesse dans votre catalogue, et vous validez avant de publier.",
    hero_cta: "Essayer la démo", hero_cta2: "Comment ça marche", stat1: "agents IA", stat2: "prix inventé", stat3: "validé par l'artisan",
    hero_note: "Démo avec des données fictives · ArtisanBoost ne publie jamais à votre place.", bub1: "Prix vérifié : 45 DT", bub2: "Post prêt en darija",
    demo_eyebrow: "Démo interactive", demo_title: "Créer une campagne", working_title: "Les agents travaillent…",
    how_eyebrow: "Architecture IA : multi-agents + RAG", how_title: "Trois agents, une base de connaissances, et vous.",
    a1: "Stratège", a1_d: "Lit votre choix, interroge le catalogue et la base RAG, et définit le plan de campagne.",
    a2: "Rédacteur", a2_d: "Transforme le plan et les faits trouvés en post : légende, hashtags et appel à l'action.",
    a3: "Contrôleur", a3_d: "Compare chaque promesse avec le catalogue et les documents. Si c'est faux, il renvoie au Rédacteur (2 boucles maximum).",
    a4: "Vous, l'artisan", a4_d: "Vous relisez, modifiez et approuvez. Rien n'est publié sans vous.",
    rag_t: "Base de connaissances (RAG)", rag_d: "Charte de marque, histoire de l'artisan, conditions de livraison et règles d'offres : découpées en passages, transformées en vecteurs (embeddings) et cherchées par le sens dans une base vectorielle. Les agents n'utilisent que ces sources et le catalogue.",
    atelier_eyebrow: "Données de la démo (fictives)", atelier_title: "La base de l'atelier", atelier_lead: "Ce que les agents ont le droit d'utiliser : le catalogue et 4 documents. Tout le reste doit être demandé à l'artisan.",
    projet_eyebrow: "Marketing Digital & IA · Chapitre 2", projet_title: "Le projet en 7 étapes", pdf_long: "Dossier complet (PDF)", pdf_short: "Version courte (PDF)",
    foot1: "Projet Marketing Digital & IA · ESSECT 2026 · Mohamed Taha Soltani", foot2: "Données fictives pour la démonstration. Le contenu généré par IA doit toujours être relu par l'artisan.",
    steps: ["Produit", "Objectif", "Public", "Plateforme"],
    s0: "Quel produit voulez-vous mettre en avant ?", s0h: "Choisissez un atelier, puis un produit de son catalogue.",
    s1: "Quel est votre objectif ?", s2: "À qui parlez-vous ?", s3: "Où et comment publier ?",
    goal: { sell: ["Vendre plus", "Plus de commandes"], launch: ["Lancer un produit", "Faire connaître une nouveauté"], promo: ["Promo saisonnière", "Fête, Ramadan, Aïd…"] },
    aud: { tourists: ["Touristes", "Souvenir authentique"], diaspora: ["Diaspora", "Tunisiens à l'étranger"], families: ["Familles tunisiennes", "Pour la maison"] },
    plat_l: "Plateforme", lang_l: "Langue du post", tone_l: "Ton",
    plang: { dj: "Darija", fr: "Français", en: "English" }, tone: { warm: "Chaleureux", elegant: "Élégant", fun: "Fun" },
    back: "Retour", next: "Suivant", gen: "Générer ma campagne",
    res: "Validation de la campagne", draft: "Brouillon · à valider", ready: "Prêt à publier",
    plan_t: "Plan de campagne (Stratège)", post_t: "Votre post (Rédacteur)", check_t: "Vérification (Contrôleur)", src_t: "Sources utilisées (RAG + catalogue)", log_t: "Journal des agents",
    legend: "✓ vérifié · ✗ problème · ! info manquante", edit_l: "Modifier le texte", edit_h: "Le Contrôleur revérifie seulement ce qui a changé.",
    dirty: "Texte modifié : revérifiez avant d'approuver.", recheck: "Revérifier mes modifications", approve: "Approuver", copy: "Copier le texte", again: "Nouvelle campagne",
    never: "ArtisanBoost ne publie jamais à votre place : copiez le texte et publiez-le vous-même.", ai_note: "Contenu généré par IA : relisez-le avant de publier.",
    confirm: "J'ai vérifié", calls: "appels IA", cached: "en cache",
    t_ok: "Behi barcha ! Tout est vérifié.", t_bad: "Le Contrôleur a trouvé un problème : voir la liste.", t_missing: "Kammel el ma3loumet 3afak : confirmez les infos manquantes.",
    t_ready: "Yaatik essaha ! Votre post est prêt à publier.", t_copied: "Texte copié ✓", t_dirty: "Revérifiez d'abord vos modifications.",
    hand_yes: "Fait main", hand_no: "Non fait main", stock: "Stock", nostock: "non renseigné", unique: "pièce unique",
    th: ["Produit", "Prix", "Stock", "Matière", "Fait main"], yes: "oui", no: "non", docs: ["Charte de marque", "Histoire de l'artisan", "Livraison et retours", "Règles d'offres"],
    d: ["Lit le formulaire, cherche dans le catalogue et la base RAG.", "Rédige le post.", "Vérifie chaque prix et chaque promesse.", "Relit et approuve."],
    p7: [["Problème → idée", "Les artisans ont de beaux produits mais ni le temps, ni le budget, ni les compétences en marketing."], ["Fonctionnalités", "Stratégie, rédaction en 3 langues, vérification des faits."], ["Approche IA", "Multi-agents (Stratège, Rédacteur, Contrôleur) + RAG."], ["Données et outils", "Formulaire, catalogue, documents de l'artisan, base vectorielle."], ["Schéma", "Formulaire → Stratège → Rédacteur ⇄ Contrôleur → validation."], ["Scénario", "Une potière de Nabeul, un bol à 45 DT, Instagram, la diaspora."], ["Contraintes", "Coût maîtrisé, aucun prix inventé, données privées, validation humaine."]]
  },
  ar: {
    skip: "انتقل إلى التجربة", nav_demo: "التجربة", nav_how: "كيف يعمل", nav_atelier: "قاعدة الورشة", nav_projet: "المشروع",
    hero_kicker: "مرحبا بيك! · للحرفيين التونسيين", hero_title: "حملتك على مواقع التواصل، جاهزة في دقائق.",
    hero_lead: "اختر منتجًا وهدفًا وجمهورًا ومنصة. ثلاثة وكلاء ذكاء اصطناعي يُعدّون الحملة ويتحققون من كل سعر وكل وعد في الكتالوج، ثم توافق أنت قبل النشر.",
    hero_cta: "جرّب الآن", hero_cta2: "كيف يعمل", stat1: "وكلاء ذكاء اصطناعي", stat2: "سعر مختلَق", stat3: "بموافقة الحرفي",
    hero_note: "عرض ببيانات وهمية · ArtisanBoost لا ينشر أبدًا بدلاً منك.", bub1: "السعر مؤكَّد: 45 د.ت", bub2: "منشور جاهز بالدارجة",
    demo_eyebrow: "تجربة تفاعلية", demo_title: "أنشئ حملة", working_title: "الوكلاء يعملون…",
    how_eyebrow: "بنية الذكاء الاصطناعي: وكلاء متعددون + RAG", how_title: "ثلاثة وكلاء، قاعدة معارف، وأنت.",
    a1: "المخطِّط", a1_d: "يقرأ اختيارك، ويبحث في الكتالوج وقاعدة RAG، ويحدد خطة الحملة.",
    a2: "المحرِّر", a2_d: "يحوّل الخطة والمعلومات إلى منشور: نص ووسوم ودعوة للتفاعل.",
    a3: "المراقب", a3_d: "يقارن كل وعد بالكتالوج والوثائق، وإن وُجد خطأ يعيد المنشور إلى المحرر (حلقتان كحد أقصى).",
    a4: "أنت، الحرفي", a4_d: "تراجع وتعدّل وتوافق. لا يُنشر شيء دونك.",
    rag_t: "قاعدة المعارف (RAG)", rag_d: "ميثاق العلامة، قصة الحرفي، شروط التوصيل وقواعد العروض: تُقسَّم إلى فقرات وتتحول إلى متجهات، ويُبحث فيها حسب المعنى في قاعدة متجهات. لا يستعمل الوكلاء إلا هذه المصادر والكتالوج.",
    atelier_eyebrow: "بيانات التجربة (وهمية)", atelier_title: "قاعدة الورشة", atelier_lead: "ما يحق للوكلاء استعماله: الكتالوج و4 وثائق. كل ما عدا ذلك يُطلب من الحرفي.",
    projet_eyebrow: "التسويق الرقمي والذكاء الاصطناعي · الفصل 2", projet_title: "المشروع في 7 مراحل", pdf_long: "الملف الكامل (PDF)", pdf_short: "النسخة المختصرة (PDF)",
    foot1: "مشروع التسويق الرقمي والذكاء الاصطناعي · ESSECT 2026 · محمد طه السلطاني", foot2: "بيانات وهمية للعرض. يجب أن يراجع الحرفي دائمًا المحتوى المولَّد بالذكاء الاصطناعي.",
    steps: ["المنتج", "الهدف", "الجمهور", "المنصة"],
    s0: "أي منتج تريد إبرازه؟", s0h: "اختر ورشة، ثم منتجًا من الكتالوج.",
    s1: "ما هو هدفك؟", s2: "لمن تتوجه؟", s3: "أين وكيف تنشر؟",
    goal: { sell: ["بيع أكثر", "طلبات أكثر"], launch: ["إطلاق منتج", "التعريف بمنتج جديد"], promo: ["تخفيض موسمي", "عيد، رمضان…"] },
    aud: { tourists: ["السياح", "تذكار أصيل"], diaspora: ["الجالية بالخارج", "تونسيون في الخارج"], families: ["العائلات التونسية", "للبيت"] },
    plat_l: "المنصة", lang_l: "لغة المنشور", tone_l: "الأسلوب",
    plang: { dj: "الدارجة", fr: "الفرنسية", en: "الإنجليزية" }, tone: { warm: "دافئ", elegant: "أنيق", fun: "مرح" },
    back: "رجوع", next: "التالي", gen: "أنشئ حملتي",
    res: "التحقق من الحملة", draft: "مسودة · بانتظار موافقتك", ready: "جاهز للنشر",
    plan_t: "خطة الحملة (المخطِّط)", post_t: "منشورك (المحرِّر)", check_t: "التحقق (المراقب)", src_t: "المصادر المستعملة (RAG + الكتالوج)", log_t: "سجل الوكلاء",
    legend: "✓ تم التحقق · ✗ مشكلة · ! معلومة ناقصة", edit_l: "عدّل النص", edit_h: "المراقب يعيد التحقق فقط مما تغيّر.",
    dirty: "تم تعديل النص: أعد التحقق قبل الموافقة.", recheck: "أعد التحقق من تعديلاتي", approve: "موافقة", copy: "انسخ النص", again: "حملة جديدة",
    never: "ArtisanBoost لا ينشر بدلاً منك: انسخ النص وانشره بنفسك.", ai_note: "محتوى مولَّد بالذكاء الاصطناعي: راجعه قبل النشر.",
    confirm: "تحققت", calls: "استدعاءات ذكاء اصطناعي", cached: "من الذاكرة المؤقتة",
    t_ok: "بهي برشا! تم التحقق من كل شيء.", t_bad: "المراقب وجد مشكلة: انظر القائمة.", t_missing: "كمّل المعلومات عافاك: أكّد المعلومات الناقصة.",
    t_ready: "يعطيك الصحة! منشورك جاهز للنشر.", t_copied: "تم نسخ النص ✓", t_dirty: "أعد التحقق من تعديلاتك أولاً.",
    hand_yes: "صنع يدوي", hand_no: "ليس يدويًا", stock: "المخزون", nostock: "غير محدد", unique: "قطعة فريدة",
    th: ["المنتج", "السعر", "المخزون", "المادة", "صنع يدوي"], yes: "نعم", no: "لا", docs: ["ميثاق العلامة", "قصة الحرفي", "التوصيل والإرجاع", "قواعد العروض"],
    d: ["يقرأ الاستمارة ويبحث في الكتالوج وقاعدة RAG.", "يكتب المنشور.", "يتحقق من كل سعر وكل وعد.", "يراجع ويوافق."],
    p7: [["من المشكلة إلى الفكرة", "للحرفيين منتجات جميلة لكن لا وقت ولا ميزانية ولا خبرة في التسويق."], ["الوظائف", "استراتيجية، كتابة بثلاث لغات، تحقق من المعلومات."], ["مقاربة الذكاء الاصطناعي", "وكلاء متعددون (مخطط، محرر، مراقب) + RAG."], ["البيانات والأدوات", "استمارة، كتالوج، وثائق الحرفي، قاعدة متجهات."], ["المخطط", "استمارة ← مخطط ← محرر ⇄ مراقب ← موافقة."], ["سيناريو", "خزّافة من نابل، زبدية بـ45 د.ت، إنستغرام، الجالية."], ["القيود", "تكلفة مضبوطة، لا أسعار مختلقة، بيانات خاصة، موافقة بشرية."]]
  }
};

/* ---------- données fictives : 3 ateliers, catalogue + documents RAG ---------- */
const SHOPS = {
  nabeul: {
    name: { fr: "Fakhar Salma", ar: "فخّار سلمى" }, city: { fr: "Nabeul", ar: "نابل" }, person: "Salma", handle: "@fakhar.salma",
    delivery: { tn: 8, tnFree: 150, abroad: 45, days: "7–10", pickup: true, note: { fr: ", emballage renforcé anti-casse", en: ", with protective packaging", dj: ", m3a emballage s7i7" } },
    offer: { max: 10, noUnique: true, occ: { fr: "pour la fête des mères", en: "for Mother's Day", dj: "bmounasbet 3id el om" } },
    story: { fr: "Salma tourne l'argile de Nabeul depuis 18 ans, dans l'atelier de son père.", en: "Salma has been shaping Nabeul clay for 18 years, in her father's workshop.", dj: "Salma tkhdem fel tin mta3 Nabeul 3andha 18 3am, fi l'atelier mta3 bouha." },
    tags: ["#Nabeul", "#PoterieTunisienne", "#FakharSalma", "#MadeInTunisia"], forbidden: ["pas cher", "industriel", "cheap"],
    docs: [
      "Ton chaleureux et fier. Couleurs : bleu et vert jasmin. Signature : #FakharSalma. Mots interdits : « pas cher », « industriel ».",
      "Salma tourne l'argile de Nabeul depuis 18 ans dans l'atelier familial, rue des Potiers. Ses motifs bleu et vert sont inspirés du jasmin.",
      "Tunisie : 8 DT, 2 à 4 jours, offerte dès 150 DT. Étranger (Europe) : 45 DT, 7 à 10 jours, emballage renforcé anti-casse. Retrait possible à l'atelier. Retours : 7 jours, pièce intacte.",
      "Remise maximale : -10 %, pour la fête des mères ou le Ramadan. Aucune remise sur les pièces uniques."
    ],
    products: [
      { id: "bol", icon: "bowl", price: 45, stock: 12, handmade: true, name: { fr: "Bol « Jasmin » peint main", en: "“Jasmine” hand-painted bowl", ar: "زبدية «ياسمين» مرسومة باليد" }, mat: { fr: "argile de Nabeul, émail sans plomb", en: "Nabeul clay, lead-free glaze", ar: "طين نابل، طلاء خالٍ من الرصاص" } },
      { id: "assiettes", icon: "plates", price: 120, stock: 5, handmade: false, name: { fr: "Assiettes « Médina » (lot de 6)", en: "“Medina” plates (set of 6)", ar: "صحون «مدينة» (6 قطع)" }, mat: { fr: "faïence moulée en série, motif imprimé", en: "mould-made earthenware, printed pattern", ar: "خزف مصبوب بالقالب، زخرفة مطبوعة" } },
      { id: "jarre", icon: "jar", price: 85, stock: null, handmade: true, name: { fr: "Gargoulette traditionnelle", en: "Traditional clay water jar", ar: "شربة فخار تقليدية" }, mat: { fr: "argile non émaillée", en: "unglazed clay", ar: "طين غير مطلي" } }
    ]
  },
  kairouan: {
    name: { fr: "Dar Houda Margoum", ar: "دار هدى للمرقوم" }, city: { fr: "Kairouan", ar: "القيروان" }, person: "Houda", handle: "@darhouda.margoum",
    delivery: { tn: 10, tnFree: 300, abroad: 60, days: "10–14", pickup: true, note: { fr: ", tapis roulé et protégé", en: ", rolled and protected", dj: ", el zarbia mlaffa w m7mia" } },
    offer: { max: 15, noUnique: true, occ: { fr: "pour l'Aïd", en: "for Eid", dj: "bmounasbet el 3id" } },
    story: { fr: "Houda tisse avec sa mère sur un métier vertical : un margoum demande trois semaines.", en: "Houda weaves with her mother on an upright loom: one margoum takes three weeks.", dj: "Houda tensej m3a omha 3al mensej: margoum wa7ed yekhou 3 jem3at." },
    tags: ["#Kairouan", "#Margoum", "#TapisTunisien", "#DarHouda"], forbidden: ["pas cher", "imitation", "cheap"],
    docs: [
      "Ton élégant et sobre. Mettre en avant le temps de travail et les teintures naturelles. Mots interdits : « pas cher », « imitation ».",
      "Houda tisse avec sa mère à Kairouan, sur un métier vertical. Laine locale teinte aux plantes ; un margoum demande trois semaines.",
      "Tunisie : 10 DT, offerte dès 300 DT. Étranger : 60 DT, 10 à 14 jours, tapis roulé et protégé. Retrait possible à l'atelier. Retours : 14 jours.",
      "Remise maximale : -15 % sur les coussins pour l'Aïd. Aucune remise sur les tapis : ce sont des pièces uniques."
    ],
    products: [
      { id: "tapis", icon: "rug", price: 680, stock: 1, unique: true, handmade: true, name: { fr: "Tapis margoum « Étoile » 120 × 180 cm", en: "“Star” margoum rug, 120 × 180 cm", ar: "زربية مرقوم «نجمة» 120 × 180 سم" }, mat: { fr: "laine locale teinte aux plantes", en: "local wool, plant-dyed", ar: "صوف محلي مصبوغ بالنباتات" } },
      { id: "coussin", icon: "cushion", price: 75, stock: 20, handmade: true, name: { fr: "Coussin margoum", en: "Margoum cushion", ar: "مخدة مرقوم" }, mat: { fr: "laine et coton tissés main", en: "hand-woven wool and cotton", ar: "صوف وقطن منسوجان يدويًا" } }
    ]
  },
  sfax: {
    name: { fr: "Zitouna El Khir", ar: "زيتونة الخير" }, city: { fr: "Sfax", ar: "صفاقس" }, person: "Karim", handle: "@zitouna.elkhir", oil: true,
    delivery: { tn: 7, tnFree: 100, abroad: 40, days: "6–9", pickup: false, note: { fr: " (Europe uniquement)", en: " (Europe only)", dj: " (Europe bark)" } },
    offer: { max: 10, noUnique: false, occ: { fr: "dès 3 bouteilles", en: "from 3 bottles", dj: "ki techri 3 bouteillet" } },
    story: { fr: "Karim presse à froid les olives chemlali de la ferme familiale, près de Sfax.", en: "Karim cold-presses chemlali olives from the family farm near Sfax.", dj: "Karim y3asser bel bard zitoun chemlali mel ferma mta3 el 3ayla, 9rib men Sfax." },
    tags: ["#Sfax", "#HuileDOlive", "#Chemlali", "#ZitounaElKhir"], forbidden: ["pas cher", "miracle", "cheap"],
    docs: [
      "Ton simple et authentique. Parler du goût et de la récolte. Aucune promesse santé (« miracle », « soigne »). Certification bio : aucune pour le moment.",
      "Karim presse à froid les olives chemlali de la ferme familiale, près de Sfax. Récolte de novembre, mise en bouteille à la ferme.",
      "Tunisie : 7 DT, offerte dès 100 DT. Europe uniquement : 40 DT, 6 à 9 jours. Pas d'envoi hors Europe (liquides).",
      "-10 % dès 3 bouteilles, toute l'année."
    ],
    products: [
      { id: "huile", icon: "oil", price: 32, stock: 140, handmade: false, name: { fr: "Huile d'olive extra vierge 1 L", en: "Extra virgin olive oil 1 L", ar: "زيت زيتون بكر ممتاز 1 لتر" }, mat: { fr: "olives chemlali pressées à froid", en: "cold-pressed chemlali olives", ar: "زيتون شملالي معصور على البارد" } },
      { id: "coffret", icon: "box", price: 55, stock: 30, handmade: false, name: { fr: "Coffret dégustation 3 × 250 ml", en: "Tasting box 3 × 250 ml", ar: "علبة تذوق 3 × 250 مل" }, mat: { fr: "chemlali, chetoui et huile au citron", en: "chemlali, chetoui and lemon-infused oil", ar: "شملالي، شتوي وزيت بالليمون" } }
    ]
  }
};

/* ---------- illustrations (SVG, pas d'images lourdes) ---------- */
function art(icon) {
  const bg = '<rect width="200" height="160" fill="#F2EADF"/><circle cx="100" cy="150" r="70" fill="#E9DFD0"/>';
  const k = {
    bowl: '<path d="M40 70h120a60 45 0 0 1-120 0z" fill="#1F5FA8"/><path d="M40 70h120" stroke="#174C88" stroke-width="6"/><path d="M60 84q40 26 80 0" stroke="#FBF8F3" stroke-width="4" fill="none"/><g fill="#2BA39B"><circle cx="78" cy="96" r="5"/><circle cx="100" cy="102" r="5"/><circle cx="122" cy="96" r="5"/></g><rect x="84" y="112" width="32" height="8" rx="3" fill="#174C88"/>',
    plates: '<ellipse cx="100" cy="112" rx="66" ry="16" fill="#C86B3C"/><ellipse cx="100" cy="104" rx="66" ry="16" fill="#FBF8F3" stroke="#C86B3C" stroke-width="3"/><ellipse cx="100" cy="96" rx="66" ry="16" fill="#FBF8F3" stroke="#1F5FA8" stroke-width="3"/><ellipse cx="100" cy="96" rx="38" ry="8" fill="none" stroke="#2BA39B" stroke-width="3"/>',
    jar: '<path d="M80 30h40l-4 14q34 18 30 58-4 34-46 38-42-4-46-38-4-40 30-58z" fill="#C86B3C"/><path d="M80 30h40" stroke="#8E4625" stroke-width="6"/><path d="M62 88h76M66 104h68" stroke="#FBF8F3" stroke-width="3"/><path d="M134 62q22 4 18 26" stroke="#8E4625" stroke-width="6" fill="none"/>',
    rug: '<rect x="44" y="26" width="112" height="112" fill="#C8321E"/><rect x="54" y="36" width="92" height="92" fill="#2E2118"/><path d="M100 46l40 36-40 36-40-36z" fill="#E3A33B"/><path d="M100 64l20 18-20 18-20-18z" fill="#C8321E"/><g stroke="#E9DFD0" stroke-width="3"><path d="M50 26v-8M62 26v-8M74 26v-8M86 26v-8M98 26v-8M110 26v-8M122 26v-8M134 26v-8M146 26v-8M50 138v8M62 138v8M74 138v8M86 138v8M98 138v8M110 138v8M122 138v8M134 138v8M146 138v8"/></g>',
    cushion: '<rect x="42" y="40" width="116" height="90" rx="22" fill="#6B7A3A"/><g fill="none" stroke-width="7"><path d="M48 66h104" stroke="#E3A33B"/><path d="M48 86h104" stroke="#C8321E"/><path d="M48 106h104" stroke="#E3A33B"/></g><path d="M100 70l9 16-9 16-9-16z" fill="#FBF8F3"/>',
    oil: '<rect x="84" y="20" width="32" height="18" rx="4" fill="#2E2118"/><path d="M86 38h28v14q22 10 22 34v52H64V86q0-24 22-34z" fill="#6B7A3A"/><rect x="72" y="88" width="56" height="34" rx="6" fill="#FBF8F3"/><path d="M84 106q16-16 32 0" stroke="#6B7A3A" stroke-width="4" fill="none"/><ellipse cx="100" cy="100" rx="6" ry="9" fill="#E3A33B"/>',
    box: '<rect x="36" y="78" width="128" height="62" rx="8" fill="#C86B3C"/><g><rect x="56" y="40" width="20" height="48" rx="6" fill="#6B7A3A"/><rect x="90" y="34" width="20" height="54" rx="6" fill="#8E9A4F"/><rect x="124" y="40" width="20" height="48" rx="6" fill="#E3A33B"/></g><rect x="36" y="78" width="128" height="14" fill="#8E4625"/><path d="M80 118h40" stroke="#FBF8F3" stroke-width="4"/>'
  };
  return `<svg viewBox="0 0 200 160" role="img" aria-hidden="true">${bg}${k[icon] || ""}</svg>`;
}
const KHAMSA = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8.5 29C5.6 27.2 4.6 23.6 4.6 20v-6.6a1.9 1.9 0 0 1 3.8 0V18h1.1V6.4a1.9 1.9 0 0 1 3.8 0V16h1.1V4.3a1.9 1.9 0 0 1 3.8 0V16h1.1V6.4a1.9 1.9 0 0 1 3.8 0V18h1.1v-4.6a1.9 1.9 0 0 1 3.8 0V20c0 3.6-1 7.2-3.9 9z" fill="currentColor"/></svg>';
const TILE = '<svg viewBox="-20 -20 40 40" aria-hidden="true"><path class="tile" d="M0-18 5-12 12-12 12-5 18 0 12 5 12 12 5 12 0 18-5 12-12 12-12 5-18 0-12-5-12-12-5-12z"/><path class="dot" d="M0-7 2.5-2.5 7 0 2.5 2.5 0 7-2.5 2.5-7 0-2.5-2.5z"/></svg>';

/* ---------- état ---------- */
const S = { lang: "fr", step: 0, shop: "nabeul", product: "bol", goal: "sell", audience: "diaspora", platform: "instagram", plang: "fr", tone: "warm", kb: "nabeul", cache: {}, lastStrategyKey: "", result: null };
const T = () => UI[S.lang];
const L = (fr, ar) => (S.lang === "ar" ? ar : fr);
const shop = () => SHOPS[S.shop];
const prod = () => shop().products.find((p) => p.id === S.product);

/* ---------- Rédacteur : construit la légende ---------- */
const HOOK = {
  fr: { diaspora: "Un petit bout de Tunisie chez vous 🇹🇳", tourists: "Un souvenir de Tunisie qui a une vraie histoire ✨", families: "Pour une maison qui sent bon la Tunisie 🏡" },
  en: { diaspora: "A little piece of Tunisia, delivered to your door 🇹🇳", tourists: "A Tunisian souvenir with a real story ✨", families: "Bring Tunisian craft into your home 🏡" },
  dj: { diaspora: "Chwaya mel bled, tewsellek l darek 🇹🇳", tourists: "Souvenir men Tounes 3andou 7kaya ✨", families: "Darek tetsta7a 7aja tounsia asliya 🏡" }
};
const CTA = {
  instagram: { fr: "Commandez en DM 📩", en: "Order by DM 📩", dj: "Ab3athelna DM 📩" },
  facebook: { fr: "Écrivez-nous sur Messenger 👇", en: "Message us on Messenger 👇", dj: "Kteblna 3al Messenger 👇" },
  tiktok: { fr: "Lien en bio 🔗", en: "Link in bio 🔗", dj: "Lien fil bio 🔗" }
};
const CLOSE = { warm: { fr: "Merci de soutenir l'artisanat local 🤍", en: "Thank you for supporting local craft 🤍", dj: "Yaatik essaha 3la da3mek lel 7orfiyin 🤍" }, fun: { fr: "On vous attend 😄", en: "See you in the DMs 😄", dj: "Nestannewkom 😄" } };
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F1E6}-\u{1F1FF}️]/gu;

function promoAllowed(p, sh) { return !(sh.offer.noUnique && p.unique); }

function writePost(errs) {
  const sh = shop(), p = prod(), lg = S.plang, d = sh.delivery;
  const name = lg === "en" ? p.name.en : p.name.fr, mat = lg === "en" ? p.mat.en : p.mat.fr, city = sh.city.fr;
  const pre = S.goal === "launch" ? { fr: "NOUVEAU · ", en: "NEW · ", dj: "JDID · " }[lg] : S.goal === "promo" && promoAllowed(p, sh) ? "PROMO · " : "";
  const lines = [pre + HOOK[lg][S.audience]];
  let line = `${name} : ${mat}.`;
  if (p.handmade) line += " " + { fr: `Fait main par ${sh.person} à ${city}.`, en: `Handmade by ${sh.person} in ${city}.`, dj: `Ma3moul bel yed 3and ${sh.person} fi ${city}.` }[lg];
  if (errs.includes("E3")) line += " " + { fr: "100 % fait main !", en: "100% handmade!", dj: "100% ma3moul bel yed!" }[lg];
  if (errs.includes("E4")) line += " " + { fr: "Huile bio.", en: "Organic oil.", dj: "Zit bio." }[lg];
  lines.push(line, sh.story[lg]);
  let price = { fr: `Prix : ${p.price} DT.`, en: `Price: ${p.price} TND.`, dj: `Soumou: ${p.price} DT.` }[lg];
  if (S.goal === "promo") {
    if (errs.includes("E2")) price += " " + { fr: "-20 % sur tout !", en: "-20% on everything!", dj: "-20% 3al kol chay!" }[lg];
    else if (promoAllowed(p, sh)) price += " " + { fr: `Offre : -${sh.offer.max} % ${sh.offer.occ.fr}.`, en: `Offer: -${sh.offer.max}% ${sh.offer.occ.en}.`, dj: `3ard: -${sh.offer.max}% ${sh.offer.occ.dj}.` }[lg];
  }
  lines.push(price);
  if (S.audience === "diaspora") {
    lines.push(errs.includes("E1") ? { fr: "Livraison offerte partout dans le monde !", en: "Free shipping worldwide!", dj: "Livraison batel l kol blasa fel 3alem!" }[lg]
      : { fr: `Livraison à l'étranger : ${d.abroad} DT, ${d.days} jours${d.note.fr}.`, en: `Shipping abroad: ${d.abroad} TND, ${d.days} days${d.note.en}.`, dj: `Livraison lel kharej: ${d.abroad} DT, ${d.days} ayem${d.note.dj}.` }[lg]);
  } else if (S.audience === "tourists") {
    lines.push(d.pickup ? { fr: `Retrait à l'atelier à ${city} ou livraison en Tunisie : ${d.tn} DT.`, en: `Pick it up at the workshop in ${city}, or delivery in Tunisia: ${d.tn} TND.`, dj: `Tnajem tji tchedha mel atelier fi ${city}, walla livraison fi Tounes b ${d.tn} DT.` }[lg]
      : { fr: `Livraison partout en Tunisie : ${d.tn} DT, idéale avant votre retour.`, en: `Delivery anywhere in Tunisia: ${d.tn} TND, handy before you fly home.`, dj: `Livraison l kol blasa fi Tounes b ${d.tn} DT, 9bal ma tarja3.` }[lg]);
  } else {
    lines.push({ fr: `Livraison en Tunisie : ${d.tn} DT, offerte dès ${d.tnFree} DT.`, en: `Delivery in Tunisia: ${d.tn} TND, free from ${d.tnFree} TND.`, dj: `Livraison fi Tounes: ${d.tn} DT, batel men ${d.tnFree} DT.` }[lg]);
  }
  lines.push(CTA[S.platform][lg]);
  if (CLOSE[S.tone]) lines.push(CLOSE[S.tone][lg]);
  let text = lines.join("\n");
  if (S.tone === "elegant") text = text.replace(EMOJI, "").replace(/ +\n/g, "\n").replace(/ {2,}/g, " ").trim();
  const extra = { diaspora: "#TunisiensDuMonde", tourists: "#VisitTunisia", families: "#FaitEnTunisie" }[S.audience];
  const tags = [...sh.tags, extra, S.platform === "tiktok" ? "#ArtisanatTunisien" : ""].filter(Boolean).join(" ");
  return { text, tags };
}

/* ---------- Contrôleur : vérifie un texte contre le catalogue et les documents ---------- */
function detect(text) {
  const sh = shop(), p = prod(), d = sh.delivery, found = {};
  const allowed = new Set([p.price, d.tn, d.tnFree, d.abroad]);
  for (const m of text.matchAll(/(\d+(?:[.,]\d+)?)\s*(?:DT|TND|dinars?)/gi)) {
    const v = parseFloat(m[1].replace(",", "."));
    if (!allowed.has(v)) found.price = L(`« ${m[0]} » ne correspond à aucun prix ni frais du catalogue (prix : ${p.price} DT).`, `«${m[0]}» لا يطابق أي سعر أو مصاريف في الكتالوج (السعر: ${p.price} د.ت).`);
  }
  if (!p.handmade && /fait main|handmade|bel yed|tissé main|hand-?made/i.test(text)) found.handmade = L("« Fait main » : faux pour ce produit (catalogue : non).", "«صنع يدوي»: غير صحيح لهذا المنتج (الكتالوج: لا).");
  if (/(livraison|shipping)[^.!\n]{0,25}(offerte|gratuite|free|batel)[^.!\n]{0,30}(partout|monde|worldwide|3alem|étranger|abroad)|free shipping worldwide/i.test(text)) found.delivery = L(`Livraison gratuite à l'étranger : faux (document : ${d.abroad} DT).`, `توصيل مجاني للخارج: غير صحيح (الوثيقة: ${d.abroad} د.ت).`);
  for (const m of text.matchAll(/[-−]\s?(\d{1,2})\s?%/g)) {
    const v = +m[1];
    if (S.goal !== "promo" || !promoAllowed(p, sh)) found.offer = L(`Remise -${v} % non autorisée pour ce produit.`, `تخفيض -${v}% غير مسموح لهذا المنتج.`);
    else if (v > sh.offer.max) found.offer = L(`Remise -${v} % : le maximum autorisé est -${sh.offer.max} %.`, `تخفيض -${v}%: الحد الأقصى المسموح -${sh.offer.max}%.`);
  }
  if (sh.oil && /\bbio\b|organic/i.test(text)) found.bio = L("« Bio » : aucune certification dans les documents.", "«بيو»: لا توجد شهادة في الوثائق.");
  for (const w of sh.forbidden) if (text.toLowerCase().includes(w)) found.charter = L(`Mot interdit par la charte : « ${w} ».`, `كلمة ممنوعة في الميثاق: «${w}».`);
  return found;
}

/* liste de contrôle de base (après les boucles automatiques) */
function baseChecks(errs) {
  const sh = shop(), p = prod(), d = sh.delivery, items = [];
  items.push({ k: "price", st: "ok", t: L("Prix", "السعر"), x: L(`${p.price} DT, identique au catalogue.`, `${p.price} د.ت، مطابق للكتالوج.`) });
  if (p.stock === null) items.push({ k: "stock", st: "missing", t: L("Stock", "المخزون"), x: L("Stock non renseigné dans le catalogue : confirmez qu'il est disponible.", "المخزون غير محدد في الكتالوج: أكّد توفّره.") });
  else items.push({ k: "stock", st: "ok", t: L("Stock", "المخزون"), x: p.stock === 1 ? L("1 pièce en stock (pièce unique).", "قطعة واحدة (قطعة فريدة).") : L(`${p.stock} en stock.`, `${p.stock} في المخزون.`) });
  if (p.handmade) items.push({ k: "handmade", st: "ok", t: L("« Fait main »", "«صنع يدوي»"), x: L("Confirmé par le catalogue.", "مؤكَّد في الكتالوج.") });
  else if (errs.includes("E3")) items.push({ k: "handmade", st: "fixed", t: L("« Fait main »", "«صنع يدوي»"), x: L("« 100 % fait main » retiré : produit moulé en série.", "تم حذف «100% صنع يدوي»: منتج مصبوب بالقالب.") });
  else items.push({ k: "handmade", st: "ok", t: L("« Fait main »", "«صنع يدوي»"), x: L("Aucune mention « fait main » (normal : non fait main).", "لا ذكر لـ«صنع يدوي» (صحيح).") });
  if (sh.oil) items.push({ k: "bio", st: errs.includes("E4") ? "fixed" : "ok", t: L("Allégations santé / bio", "ادعاءات صحية / بيو"), x: errs.includes("E4") ? L("« Huile bio » retiré : aucune certification dans les documents.", "تم حذف «زيت بيو»: لا شهادة في الوثائق.") : L("Aucune allégation non prouvée.", "لا ادعاء غير مثبت.") });
  const dx = S.audience === "diaspora" ? L(`Étranger : ${d.abroad} DT, ${d.days} jours${d.note.fr}.`, `الخارج: ${d.abroad} د.ت، ${d.days} أيام.`) : S.audience === "tourists" ? L(`Tunisie : ${d.tn} DT${d.pickup ? ", retrait à l'atelier possible" : ""}.`, `تونس: ${d.tn} د.ت${d.pickup ? "، استلام من الورشة ممكن" : ""}.`) : L(`Tunisie : ${d.tn} DT, offerte dès ${d.tnFree} DT.`, `تونس: ${d.tn} د.ت، مجاني ابتداءً من ${d.tnFree} د.ت.`);
  items.push({ k: "delivery", st: errs.includes("E1") ? "fixed" : "ok", t: L("Livraison", "التوصيل"), x: errs.includes("E1") ? L("« Livraison offerte partout » corrigé. ", "تم تصحيح «توصيل مجاني لكل مكان». ") + dx : dx });
  if (S.goal === "promo") {
    if (promoAllowed(p, sh)) items.push({ k: "offer", st: "fixed", t: L("Offre", "العرض"), x: L(`« -20 % sur tout » corrigé en -${sh.offer.max} % ${sh.offer.occ.fr} (règle d'offres).`, `تم تصحيح «-20% على الكل» إلى -${sh.offer.max}% (قواعد العروض).`) });
    else {
      items.push({ k: "offer", st: "fixed", t: L("Offre", "العرض"), x: L("« -20 % » retiré : aucune remise sur les pièces uniques.", "تم حذف «-20%»: لا تخفيض على القطع الفريدة.") });
      items.push({ k: "offer2", st: "missing", t: L("Offre à choisir", "عرض يجب اختياره"), x: L("Pas de promo possible sur ce produit : publiez sans offre ou choisissez un autre produit.", "لا يمكن التخفيض على هذا المنتج: انشر دون عرض أو اختر منتجًا آخر.") });
    }
  } else items.push({ k: "offer", st: "ok", t: L("Offre", "العرض"), x: L("Aucune remise annoncée.", "لا يوجد تخفيض معلَن.") });
  items.push({ k: "charter", st: "ok", t: L("Charte de marque", "ميثاق العلامة"), x: L("Ton respecté, aucun mot interdit.", "الأسلوب محترم، لا كلمات ممنوعة.") });
  return items;
}

/* ---------- Stratège : plan de campagne ---------- */
function strategy() {
  const fmt = { instagram: L("Carrousel de 3 photos + 2 stories", "منشور من 3 صور + قصتان"), facebook: L("Post photo + partage dans 2 groupes ciblés", "منشور بصورة + مشاركة في مجموعتين مستهدفتين"), tiktok: L("Vidéo verticale de 15 s : le geste de l'artisan", "فيديو عمودي 15 ثانية: حركة الحرفي") }[S.platform];
  const angle = { diaspora: L("La nostalgie du pays : un objet du bled, livré chez soi.", "الحنين للبلاد: قطعة من تونس تصل إلى البيت."), tourists: L("Un souvenir authentique, avec l'histoire de l'artisan.", "تذكار أصيل مع قصة الحرفي."), families: L("La qualité locale pour la maison, au juste prix.", "جودة محلية للبيت بسعر عادل.") }[S.audience];
  const hour = { diaspora: L("20 h – 22 h (soirée en Europe)", "20:00 – 22:00 (المساء في أوروبا)"), tourists: L("18 h – 20 h", "18:00 – 20:00"), families: L("19 h – 21 h", "19:00 – 21:00") }[S.audience];
  const cal = {
    sell: [L("J1 : l'histoire de l'artisan", "اليوم 1: قصة الحرفي"), L("J3 : le produit et son prix", "اليوم 3: المنتج وسعره"), L("J5 : les coulisses de l'atelier", "اليوم 5: كواليس الورشة")],
    launch: [L("J1 : teaser « bientôt »", "اليوم 1: تشويق «قريبًا»"), L("J3 : lancement, prix et photos", "اليوم 3: الإطلاق، السعر والصور"), L("J5 : rappel et stock restant", "اليوم 5: تذكير والمخزون المتبقي")],
    promo: [L("J1 : annonce de l'offre", "اليوم 1: إعلان العرض"), L("J3 : le produit en situation", "اليوم 3: المنتج في الاستعمال"), L("J5 : dernier jour de l'offre", "اليوم 5: آخر يوم للعرض")]
  }[S.goal];
  return { fmt, angle, hour, cal, kpi: L("Messages reçus, commandes, partages", "الرسائل، الطلبات، المشاركات"), budget: L("0 DT (organique) ; boost facultatif de 20 DT", "0 د.ت (عضوي)؛ ترويج اختياري بـ20 د.ت") };
}

/* ---------- interface : étapes ---------- */
function renderProgress() {
  $("#progress").innerHTML = T().steps.map((s, i) => `<li class="${i < S.step ? "done" : i === S.step ? "cur" : ""}"${i === S.step ? ' aria-current="step"' : ""}>${TILE}<span>${i + 1}. ${s}</span></li>`).join("");
}
const opt = (group, val, label, sub, ic, on) => `<button type="button" class="opt" data-g="${group}" data-v="${val}" aria-pressed="${on}"><span class="ic" aria-hidden="true">${ic}</span><span>${label}${sub ? `<small>${sub}</small>` : ""}</span></button>`;

function renderWizard() {
  const t = T(), w = $("#wizard");
  let h = "";
  if (S.step === 0) {
    h = `<h3>${t.s0}</h3><p class="hint">${t.s0h}</p><div class="shop-tabs" role="tablist">${Object.entries(SHOPS).map(([k, v]) => `<button type="button" role="tab" data-shop="${k}" aria-selected="${S.shop === k}">${v.name[S.lang]} · ${v.city[S.lang]}</button>`).join("")}</div>
    <div class="products">${shop().products.map((p) => `<button type="button" class="pcard" data-p="${p.id}" aria-pressed="${S.product === p.id}"><span class="arch">${art(p.icon)}</span><span class="stamp ${p.handmade ? "" : "no"}">${p.handmade ? t.hand_yes : t.hand_no}</span><h4>${p.name[S.lang === "ar" ? "ar" : "fr"]}</h4><span class="meta"><span class="price">${p.price} ${L("DT", "د.ت")}</span> · ${t.stock} : ${p.stock === null ? t.nostock : p.stock === 1 ? t.unique : p.stock}</span></button>`).join("")}</div>`;
  } else if (S.step === 1) {
    h = `<h3>${t.s1}</h3><div class="opts">${[["sell", "🛍️"], ["launch", "✨"], ["promo", "🏷️"]].map(([k, ic]) => opt("goal", k, t.goal[k][0], t.goal[k][1], ic, S.goal === k)).join("")}</div>`;
  } else if (S.step === 2) {
    h = `<h3>${t.s2}</h3><div class="opts">${[["tourists", "🧳"], ["diaspora", "✈️"], ["families", "🏡"]].map(([k, ic]) => opt("audience", k, t.aud[k][0], t.aud[k][1], ic, S.audience === k)).join("")}</div>`;
  } else {
    h = `<h3>${t.s3}</h3>
    <div class="grp"><p>${t.plat_l}</p><div class="opts">${[["instagram", "📸", "Instagram"], ["facebook", "👥", "Facebook"], ["tiktok", "🎬", "TikTok"]].map(([k, ic, n]) => opt("platform", k, n, "", ic, S.platform === k)).join("")}</div></div>
    <div class="grp"><p>${t.lang_l}</p><div class="opts">${[["dj", "🇹🇳"], ["fr", "🇫🇷"], ["en", "🇬🇧"]].map(([k, ic]) => opt("plang", k, t.plang[k], "", ic, S.plang === k)).join("")}</div></div>
    <div class="grp"><p>${t.tone_l}</p><div class="opts">${[["warm", "🤍"], ["elegant", "🪶"], ["fun", "😄"]].map(([k, ic]) => opt("tone", k, t.tone[k], "", ic, S.tone === k)).join("")}</div></div>`;
  }
  h += `<div class="nav">${S.step > 0 ? `<button type="button" class="btn btn-ghost" id="back"><span aria-hidden="true">${S.lang === "ar" ? "→" : "←"}</span> ${t.back}</button>` : "<span></span>"}${S.step < 3 ? `<button type="button" class="btn btn-blue" id="next">${t.next} <span aria-hidden="true">${S.lang === "ar" ? "←" : "→"}</span></button>` : `<button type="button" class="btn btn-terra" id="gen"><span aria-hidden="true">✦</span> ${t.gen}</button>`}</div>`;
  w.innerHTML = h;
  renderProgress();
}

$("#wizard").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.shop) { S.shop = b.dataset.shop; S.product = shop().products[0].id; S.kb = S.shop; renderKB(); }
  else if (b.dataset.p) S.product = b.dataset.p;
  else if (b.dataset.g) S[b.dataset.g] = b.dataset.v;
  else if (b.id === "next") S.step++;
  else if (b.id === "back") S.step--;
  else if (b.id === "gen") return generate();
  renderWizard();
  if (b.id === "next" || b.id === "back") $("#wizard").scrollIntoView({ block: "nearest" });
});

/* ---------- génération : agents + boucle de contrôle ---------- */
const sleep = (ms) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));
let running = false;

async function generate() {
  if (running) return;
  running = true;
  const sh = shop(), p = prod();
  const key = [S.shop, S.product, S.goal, S.audience, S.platform, S.plang, S.tone].join("|");
  const stratKey = [S.shop, S.product, S.goal, S.audience, S.platform].join("|");
  $("#wizard").hidden = true; $("#result").hidden = true; $("#working").hidden = false;
  const log = $("#liveLog"); log.innerHTML = "";
  $("#working").scrollIntoView({ block: "start" });
  const entries = [];
  const add = async (who, cls, txt, ms = 520) => { entries.push([who, cls, txt]); log.insertAdjacentHTML("beforeend", `<li><span class="who ${cls}">${who}</span><span>${txt}</span></li>`); await sleep(ms); };
  const t = T();

  if (S.cache[key]) {
    await add(t.a3, "c", L("Même demande que tout à l'heure : résultat repris du cache, 0 nouvel appel IA.", "نفس الطلب السابق: النتيجة من الذاكرة المؤقتة، 0 استدعاء جديد."), 700);
    S.result = { ...S.cache[key], calls: 0, cachedAll: true, approved: false, dirty: false, text: S.cache[key].finalText, checks: S.cache[key].checks.map((c) => ({ ...c, conf: false })) };
    S.result.log = [...S.cache[key].log, [t.a3, "c", L("Résultat repris du cache (0 appel).", "النتيجة من الذاكرة المؤقتة (0 استدعاء).")]];
    running = false; return showResult();
  }

  const errs = [];
  if (S.audience === "diaspora") errs.push("E1");
  if (S.goal === "promo") errs.push("E2");
  if (!p.handmade && !sh.oil) errs.push("E3");
  if (sh.oil) errs.push("E4");

  const stratCached = S.lastStrategyKey === stratKey;
  const pname = p.name[S.lang === "ar" ? "ar" : "fr"];
  await add(t.a1, "s", L(`Lit le formulaire : ${pname} · ${t.goal[S.goal][0]} · ${t.aud[S.audience][0]} · ${S.platform}.`, `يقرأ الاستمارة: ${pname} · ${t.goal[S.goal][0]} · ${t.aud[S.audience][0]} · ${S.platform}.`));
  await add(t.a1, "s", L(`Catalogue : ${p.price} DT, stock ${p.stock === null ? "non renseigné" : p.stock}, fait main : ${p.handmade ? "oui" : "non"}.`, `الكتالوج: ${p.price} د.ت، المخزون ${p.stock === null ? "غير محدد" : p.stock}، صنع يدوي: ${p.handmade ? "نعم" : "لا"}.`));
  await add(t.a1, "s", stratCached ? L("Plan déjà calculé pour ce produit et ce public : repris du cache.", "الخطة محسوبة مسبقًا لهذا المنتج والجمهور: من الذاكرة المؤقتة.") : L(`RAG : 3 passages trouvés (histoire, livraison, ${S.goal === "promo" ? "règles d'offres" : "charte"}). Plan défini.`, `RAG: 3 فقرات (القصة، التوصيل، ${S.goal === "promo" ? "قواعد العروض" : "الميثاق"}). تم تحديد الخطة.`));
  const v1 = writePost(errs);
  await add(t.a2, "w", L(`Brouillon v1 rédigé (${t.plang[S.plang]}, ton ${t.tone[S.tone].toLowerCase()}).`, `تمت كتابة المسودة 1 (${t.plang[S.plang]}، أسلوب ${t.tone[S.tone]}).`));
  const found = detect(v1.text);
  const problems = Object.values(found);
  for (const pb of problems) await add(t.a3, "c", "✗ " + pb, 450);
  let loops = 0;
  if (problems.length) {
    loops = 1;
    await add(t.a3, "c", L(`Renvoie au Rédacteur avec ${problems.length} commentaire(s) (boucle 1/2).`, `يعيد المسودة إلى المحرر مع ${problems.length} ملاحظة (الحلقة 1/2).`));
    await add(t.a2, "w", L("Brouillon v2 : corrections appliquées à partir des sources.", "المسودة 2: تم التصحيح اعتمادًا على المصادر."));
  }
  const v2 = writePost([]);
  const still = Object.values(detect(v2.text));
  await add(t.a3, "c", still.length ? "✗ " + still.join(" ") : L(`Brouillon v${loops + 1} vérifié : prix, stock, livraison, offres et charte.`, `تم التحقق من المسودة ${loops + 1}: السعر، المخزون، التوصيل، العروض والميثاق.`));
  const checks = baseChecks(errs);
  if (checks.some((c) => c.st === "missing")) await add(t.a3, "c", "! " + L("Informations manquantes : l'artisan doit confirmer.", "معلومات ناقصة: على الحرفي التأكيد."));
  await add(L("Vous", "أنت"), "h", L("En attente de votre validation. ArtisanBoost ne publie jamais seul.", "بانتظار موافقتك. ArtisanBoost لا ينشر وحده أبدًا."), 300);

  const calls = (stratCached ? 0 : 1) + (loops + 1) * 2;
  S.lastStrategyKey = stratKey;
  const res = { key, v2, finalText: v2.text, tags: v2.tags, strat: strategy(), checks, log: entries, loops, calls, stratCached, errs };
  S.cache[key] = res;
  S.result = { ...res, text: v2.text, approved: false, dirty: false, cachedAll: false, checks: checks.map((c) => ({ ...c, conf: false })) };
  running = false;
  showResult();
}

function showResult() {
  $("#working").hidden = true; $("#wizard").hidden = false; $("#result").hidden = false;
  renderResult();
  $("#result").scrollIntoView({ block: "start" });
}

function renderResult() {
  const r = S.result; if (!r) return;
  const t = T(), sh = shop(), p = prod();
  const callsTxt = r.cachedAll ? `0 ${t.calls} (${t.cached})` : `${r.calls} ${t.calls}${r.stratCached ? ` · ${L("plan", "الخطة")} ${t.cached}` : ""}`;
  const mark = { ok: "✓", fixed: "✓", bad: "✗", missing: "!" };
  const checks = r.checks.map((c, i) => `<li class="${c.st}"><span class="mk" aria-hidden="true">${mark[c.st]}</span><div><b>${c.t}${c.st === "fixed" ? `<span class="tagfix">${L("corrigé", "تم التصحيح")}</span>` : ""}${c.st === "bad" ? `<span class="tagfix tagbad">${L("problème", "مشكلة")}</span>` : ""}</b><span>${esc(c.x)}</span>${c.st === "missing" ? `<label class="confirm"><input type="checkbox" data-conf="${i}" ${c.conf ? "checked" : ""}> ${t.confirm}</label>` : ""}</div></li>`).join("");
  const st = r.strat;
  const srcs = [
    [L("Catalogue", "الكتالوج"), `${p.name.fr} · ${p.price} DT · ${L("stock", "المخزون")} ${p.stock === null ? t.nostock : p.stock} · ${L("fait main", "صنع يدوي")} : ${p.handmade ? t.yes : t.no}`],
    [`${t.docs[1]} · 0,92`, sh.docs[1]],
    [`${t.docs[2]} · 0,88`, sh.docs[2]],
    S.goal === "promo" ? [`${t.docs[3]} · 0,90`, sh.docs[3]] : [`${t.docs[0]} · 0,84`, sh.docs[0]]
  ];
  const blocked = r.checks.some((c) => c.st === "bad" || (c.st === "missing" && !c.conf)) || r.dirty;
  $("#result").innerHTML = `
  <div class="res-head"><h3>${t.res}</h3><span class="badge ${r.approved ? "ready" : "draft"}">${r.approved ? "✓ " + t.ready : "✎ " + t.draft}</span><span class="calls">⚙ ${callsTxt}</span></div>
  <div class="res-grid">
    <div>
      <div class="carved box"><h4>${t.post_t}</h4>
        <div class="post ${S.platform}">
          <div class="post-top"><span class="avatar">${KHAMSA}</span><span>${sh.handle}</span><span class="plat">${{ instagram: "Instagram", facebook: "Facebook", tiktok: "TikTok" }[S.platform]}</span></div>
          <span class="arch">${art(p.icon)}</span>
          <div class="post-body"><p class="caption" dir="auto" id="cap">${esc(r.text)}</p><p class="tags" dir="ltr">${esc(r.tags)}</p></div>
        </div>
        <p class="ai-note"><span aria-hidden="true">ⓘ</span> ${t.ai_note}</p>
        <div class="edit">
          <label for="txt">${t.edit_l}</label>
          <textarea id="txt" dir="auto" ${r.approved ? "readonly" : ""}>${esc(r.text)}</textarea>
          <p class="hint">${t.edit_h}</p>
          ${r.dirty ? `<p class="dirty">⚠ ${t.dirty}</p>` : ""}
          <button type="button" class="btn btn-terra" id="recheck" ${r.approved ? "disabled" : ""}><span aria-hidden="true">🔍</span> ${t.recheck}</button>
        </div>
      </div>
    </div>
    <div>
      <div class="carved box"><h4>${t.check_t}</h4><p class="legend">${t.legend}</p><ul class="checks">${checks}</ul></div>
      <div class="carved box plan"><h4>${t.plan_t}</h4>
        <dl><dt>${L("Format", "الصيغة")}</dt><dd>${st.fmt}</dd><dt>${L("Angle", "الزاوية")}</dt><dd>${st.angle}</dd><dt>${L("Heure", "الوقت")}</dt><dd>${st.hour}</dd><dt>${L("Mesure", "المؤشرات")}</dt><dd>${st.kpi}</dd><dt>${L("Budget", "الميزانية")}</dt><dd>${st.budget}</dd></dl>
        <ol>${st.cal.map((c) => `<li>${c}</li>`).join("")}</ol>
      </div>
      <div class="carved box"><h4>${t.src_t}</h4><ul class="srcs">${srcs.map(([a, b]) => `<li><b>${a}</b><br><span dir="auto">${esc(b)}</span></li>`).join("")}</ul></div>
      <div class="carved box"><details><summary>${t.log_t} (${r.log.length})</summary><ol class="log">${r.log.map(([w, c, x]) => `<li><span class="who ${c}">${w}</span><span>${x}</span></li>`).join("")}</ol></details></div>
    </div>
  </div>
  <div class="carved approve">
    <button type="button" class="btn btn-olive" id="approve" ${r.approved ? "disabled" : ""} aria-disabled="${blocked}"><span aria-hidden="true">✓</span> ${t.approve}</button>
    <button type="button" class="btn btn-blue" id="copy" ${r.approved ? "" : "disabled"}><span aria-hidden="true">⧉</span> ${t.copy}</button>
    <button type="button" class="btn btn-ghost" id="again"><span aria-hidden="true">↺</span> ${t.again}</button>
    <p>🔒 ${t.never}</p>
  </div>`;
}

$("#result").addEventListener("input", (e) => {
  if (e.target.id !== "txt") return;
  const r = S.result; r.text = e.target.value; $("#cap").textContent = r.text;
  if (!r.dirty) { r.dirty = true; const ed = $(".edit .hint"); if (ed && !$(".dirty")) ed.insertAdjacentHTML("afterend", `<p class="dirty">⚠ ${T().dirty}</p>`); }
});
$("#result").addEventListener("change", (e) => {
  const i = e.target.dataset.conf; if (i === undefined) return;
  S.result.checks[+i].conf = e.target.checked;
});
$("#result").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  const r = S.result, t = T();
  if (b.id === "recheck") {
    const found = detect(r.text), base = baseChecks(r.errs);
    r.checks = base.map((c) => {
      const prev = r.checks.find((x) => x.k === c.k);
      return found[c.k] ? { ...c, st: "bad", x: found[c.k], conf: false } : { ...c, conf: prev ? prev.conf : false };
    });
    for (const [k, x] of Object.entries(found)) if (!r.checks.some((c) => c.k === k)) r.checks.push({ k, st: "bad", t: L("Charte de marque", "ميثاق العلامة"), x });
    r.dirty = false; r.calls += 1;
    r.log.push([t.a3, "c", Object.keys(found).length ? "✗ " + Object.values(found).join(" ") : L("Texte modifié revérifié : tout est conforme (1 appel).", "تمت إعادة التحقق من النص المعدَّل: كل شيء مطابق (استدعاء واحد).")]);
    renderResult();
    toast(Object.keys(found).length ? t.t_bad : t.t_ok);
  } else if (b.id === "approve") {
    if (r.dirty) return toast(t.t_dirty);
    if (r.checks.some((c) => c.st === "bad")) return toast(t.t_bad);
    if (r.checks.some((c) => c.st === "missing" && !c.conf)) return toast(t.t_missing);
    r.approved = true; renderResult(); toast(t.t_ready);
  } else if (b.id === "copy") {
    const txt = r.text + "\n\n" + r.tags;
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast(t.t_copied), () => toast(t.t_copied));
  } else if (b.id === "again") {
    S.result = null; S.step = 0; $("#result").hidden = true; renderWizard(); $("#demo").scrollIntoView({ block: "start" });
  }
});

/* ---------- base de l'atelier ---------- */
function renderKB() {
  const t = T(), sh = SHOPS[S.kb], ar = S.lang === "ar";
  $("#kbTabs").innerHTML = Object.entries(SHOPS).map(([k, v]) => `<button type="button" role="tab" data-kb="${k}" aria-selected="${S.kb === k}">${v.name[S.lang]} · ${v.city[S.lang]}</button>`).join("");
  $("#kb").innerHTML = `<div class="kb-grid"><div class="table-wrap"><table><thead><tr>${t.th.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${sh.products.map((p) => `<tr><td>${p.name[ar ? "ar" : "fr"]}</td><td>${p.price} ${L("DT", "د.ت")}</td><td>${p.stock === null ? t.nostock : p.stock}</td><td>${p.mat[ar ? "ar" : "fr"]}</td><td>${p.handmade ? t.yes : t.no}</td></tr>`).join("")}</tbody></table></div>
  <div class="docs">${sh.docs.map((d, i) => `<div class="doc"><b>📄 ${t.docs[i]}</b><p dir="ltr">${esc(d)}</p></div>`).join("")}</div></div>`;
}
$("#kbTabs").addEventListener("click", (e) => { const b = e.target.closest("[data-kb]"); if (b) { S.kb = b.dataset.kb; renderKB(); } });

function renderSteps7() {
  $("#steps7").innerHTML = T().p7.map(([a, b], i) => `<li><span class="n"><span>${i + 1}</span></span><div><b>${a}</b><p>${b}</p></div></li>`).join("");
}

/* ---------- langue ---------- */
function setLang(l) {
  S.lang = l;
  document.documentElement.lang = l; document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
  $$("[data-i18n]").forEach((el) => { const v = UI[l][el.dataset.i18n]; if (typeof v === "string") el.textContent = v; });
  $$(".langs button").forEach((b) => b.classList.toggle("on", b.dataset.lang === l));
  renderWizard(); renderKB(); renderSteps7();
  if (S.result) { S.result.strat = strategy(); const keep = S.result.checks; S.result.checks = baseChecks(S.result.errs).map((c) => { const k = keep.find((x) => x.k === c.k); return k && k.st === "bad" ? k : { ...c, conf: k ? k.conf : false }; }); renderResult(); }
  try { localStorage.setItem("ab-lang", l); } catch {}
}
$$(".langs button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));

let tt;
function toast(msg) { const el = $("#toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => el.classList.remove("show"), 2600); }

let saved = "fr";
try { saved = localStorage.getItem("ab-lang") || "fr"; } catch {}
setLang(saved === "ar" ? "ar" : "fr");
