// ---------- भाषा-सामग्री (i18n) ----------
const WA_NUMBER = '919839806708';

const ZODIAC = [
  { hi: 'मेष', en: 'Aries', s: '♈' }, { hi: 'वृषभ', en: 'Taurus', s: '♉' }, { hi: 'मिथुन', en: 'Gemini', s: '♊' },
  { hi: 'कर्क', en: 'Cancer', s: '♋' }, { hi: 'सिंह', en: 'Leo', s: '♌' }, { hi: 'कन्या', en: 'Virgo', s: '♍' },
  { hi: 'तुला', en: 'Libra', s: '♎' }, { hi: 'वृश्चिक', en: 'Scorpio', s: '♏' }, { hi: 'धनु', en: 'Sagittarius', s: '♐' },
  { hi: 'मकर', en: 'Capricorn', s: '♑' }, { hi: 'कुंभ', en: 'Aquarius', s: '♒' }, { hi: 'मीन', en: 'Pisces', s: '♓' },
];

const SERVICES = [
  { i: '📜', hi: 'जन्मकुंडली विश्लेषण एवं फलादेश', en: 'Birth chart analysis & predictions' },
  { i: '💍', hi: 'विवाह एवं वैवाहिक जीवन', en: 'Marriage & married life' },
  { i: '👶', hi: 'संतान प्राप्ति', en: 'Childbirth & progeny' },
  { i: '💼', hi: 'नौकरी एवं करियर', en: 'Job & career' },
  { i: '🏪', hi: 'व्यापार एवं व्यवसाय', en: 'Trade & business' },
  { i: '💰', hi: 'धन एवं आर्थिक स्थिति', en: 'Wealth & finances' },
  { i: '🏠', hi: 'मकान एवं संपत्ति', en: 'House & property' },
  { i: '❓', hi: 'प्रश्न कुंडली', en: 'Prashna Kundli (horary)' },
  { i: '🧭', hi: 'वास्तु शास्त्र', en: 'Vastu Shastra' },
  { i: '🖐️', hi: 'हस्तरेखा एवं अंक ज्योतिष', en: 'Palmistry & numerology' },
  { i: '🪐', hi: 'ग्रहदोष एवं ज्योतिषीय उपाय', en: 'Graha dosha & astrological remedies' },
];

const PLANS = [
  { id: 'two', price: 251, hi: 'दो विषयों का फलादेश', en: 'Two-topic reading', dhi: 'दो विषयों का फलादेश एवं उपाय।', den: 'Predictions and remedies for two topics of your choice.' },
  { id: 'full', price: 501, featured: true, hi: 'संपूर्ण जन्मकुंडली फलादेश', en: 'Complete birth chart reading', dhi: 'संपूर्ण जन्मकुंडली फलादेश एवं उपाय।', den: 'Complete birth chart predictions and remedies.' },
  { id: 'handwritten', price: 1001, hi: 'हस्तलिखित जन्मकुंडली', en: 'Handwritten birth chart', dhi: 'हस्तलिखित जन्मकुंडली।', den: 'A handwritten janma kundli prepared for you.' },
];

const STEPS = [
  { hi: 'सेवा चयन', en: 'Choose a service' }, { hi: 'शुल्क भुगतान', en: 'Pay the fee' },
  { hi: 'जन्म विवरण प्राप्ति', en: 'Send birth details' }, { hi: 'कुंडली विश्लेषण', en: 'Chart analysis' },
  { hi: 'फलादेश एवं उपाय', en: 'Predictions & remedies' },
];

const FAQ = [
  { hi: ['जन्म समय न पता हो तो क्या परामर्श हो सकता है?', 'जी हाँ। जन्म समय न होने पर राशि और चंद्र-आधारित सामान्य मार्गदर्शन दिया जा सकता है, पर लग्न पर आधारित सटीक फलादेश सीमित रहता है। जो जानकारी है, वह भेज दीजिए।'],
    en: ['Can I consult if I do not know my birth time?', 'Yes. Without a birth time, general guidance based on your moon sign is possible, but predictions based on the ascendant remain limited. Share whatever details you have.'] },
  { hi: ['भुगतान के बाद क्या होता है?', 'भुगतान सफल होने पर आपको जन्म-विवरण का फ़ॉर्म दिखेगा। विवरण मिलने के बाद केंद्र कुंडली का विश्लेषण करके आपसे दिए गए नंबर पर संपर्क करेगा।'],
    en: ['What happens after I pay?', 'After a successful payment you will see a birth-details form. Once the Kendra receives it, the chart is analysed and you are contacted on the number you provide.'] },
  { hi: ['क्या विदेश से परामर्श लिया जा सकता है?', 'जी हाँ, पूरी प्रक्रिया ऑनलाइन है। जन्म स्थान शहर व देश सहित और जन्म समय स्थानीय समय में लिखें। भुगतान ₹ (INR) में होता है।'],
    en: ['Can I consult from outside India?', 'Yes, the whole process is online. Enter your birth place with city and country, and your birth time in local time. Payment is charged in ₹ (INR).'] },
  { hi: ['क्या परिणामों की गारंटी है?', 'नहीं। ज्योतिष मार्गदर्शन है, गारंटी नहीं। यह चिकित्सा, क़ानूनी या वित्तीय सलाह का विकल्प भी नहीं है।'],
    en: ['Are results guaranteed?', 'No. Astrology is guidance, not a guarantee, and it is not a substitute for medical, legal or financial advice.'] },
  { hi: ['AI सहायक और ज्योतिषाचार्य में क्या अंतर है?', 'AI सहायक स्वचालित है और केवल सामान्य जानकारी देता है। व्यक्तिगत कुंडली-विश्लेषण और उपाय ज्योतिषाचार्य द्वारा परामर्श शुल्क वाली सेवाओं में दिए जाते हैं।'],
    en: ['What is the difference between the AI assistant and the astrologer?', 'The AI assistant is automated and gives only general information. Personal chart analysis and remedies are provided by the astrologer in the paid consultation services.'] },
];

const T = {
  hi: {
    nav_faq: 'सवाल-जवाब', faq_title: 'अक्सर पूछे जाने वाले प्रश्न',
    brand: 'निवारण ज्योतिष केंद्र', nav_about: 'परिचय', nav_services: 'सेवाएँ', nav_fees: 'परामर्श शुल्क', nav_ai: 'निःशुल्क AI सहायक', nav_contact: 'संपर्क',
    hero_eyebrow: 'वैदिक ज्योतिष · भारत व विदेश में ऑनलाइन परामर्श', hero_title: 'निवारण ज्योतिष केंद्र',
    hero_sub: 'अनुभवी मार्गदर्शन, विस्तृत कुंडली विश्लेषण और आपकी समस्या के अनुसार व्यावहारिक ज्योतिषीय उपाय।',
    hero_cta1: 'परामर्श बुक करें', hero_cta2: 'WhatsApp पर संपर्क करें',
    t_years: 'वर्षों का अनुभव', t_deg: 'ज्योतिष', t_msme: 'पंजीकृत केंद्र', t_world: 'भारत व विदेश',
    about_title: 'संस्थापक एवं मुख्य ज्योतिषाचार्य', founder: 'विवेक मिश्रा',
    q_label: 'योग्यता:', q_val: 'एम.ए. ज्योतिष एवं ज्योतिष संबंधी डिप्लोमा प्रमाणपत्र।', e_label: 'अनुभव:', e_val: '12 वर्षों से अधिक।',
    s_label: 'विशेषता:', s_val: 'वैदिक ज्योतिष पर आधारित विस्तृत कुंडली विश्लेषण, अनुभवी मार्गदर्शन एवं समस्या के अनुसार व्यावहारिक ज्योतिषीय उपाय।',
    reg_label: 'पंजीकरण (भारत सरकार MSME):', reg_short: 'उद्यम पंजीकरण (MSME):', footer_reg: 'भारत सरकार MSME पंजीकृत (UDYAM-UP-48-0052484)',
    serv_title: 'प्रमुख सेवाएँ', fees_title: 'परामर्श शुल्क', fees_sub: 'एक बार का शुल्क, कोई सब्सक्रिप्शन नहीं। कार्ड / UPI / नेटबैंकिंग से सुरक्षित भुगतान।',
    buy: 'ऑनलाइन भुगतान करें', wa_book: 'WhatsApp से बुक करें', popular: 'सर्वाधिक चुना गया',
    bot_btn: 'AI चैटबॉट', bot_title: '🔮 निवारण AI चैटबॉट', bot_sub: '24×7 वैदिक ज्योतिष एवं केंद्र सहायक',
    bot_hello: 'नमस्ते 🙏 मैं निवारण ज्योतिष केंद्र का AI चैटबॉट हूँ। आप परामर्श शुल्क, समय, या किसी भी ज्योतिष प्रश्न के बारे में पूछ सकते हैं।',
    bchip1: 'परामर्श शुल्क क्या है?', bchip2: 'समय व संपर्क नंबर', bchip3: 'करियर के उपाय', bchip4: 'विवाह योग उपाय',
    pay_upi_btn: 'UPI ऐप से भुगतान करें (GPay / PhonePe)', pay_copy_upi: 'UPI ID कॉपी करें', pay_copied: 'UPI ID कॉपी हो गई!',
    pay_upi_hint: 'भुगतान के बाद रसीद का स्क्रीनशॉट नीचे WhatsApp पर भेजें और अपना जन्म विवरण दें।',
    pay_wa_confirm: 'WhatsApp पर भुगतान व बुकिंग पूरा करें',
    pay_modal_note: 'ऑनलाइन कार्ड / UPI गेटवे (Razorpay) सक्रिय करने के लिए सर्वर में RAZORPAY_KEY_ID व SECRET जोड़ें, या तुरंत UPI भुगतान के लिए UPI_ID जोड़ें। अभी आप नीचे सीधे WhatsApp पर पेमेंट लिंक प्राप्त कर सकते हैं।',
    book_title: 'भुगतान सफल! अपना जन्म विवरण भेजें', f_name: 'नाम', f_gender: 'लिंग', sel: 'चुनें', male: 'पुरुष', female: 'महिला', other: 'अन्य',
    f_phone: 'मोबाइल / WhatsApp नंबर', f_date: 'जन्म तिथि', f_time: 'जन्म समय (स्थानीय)', f_place: 'जन्म स्थान (शहर, देश)', f_email: 'ईमेल (वैकल्पिक)',
    f_topics: 'किन विषयों पर जानना चाहते हैं?', topics_ph: 'जैसे: विवाह, करियर', f_question: 'आपका प्रश्न / समस्या', f_address: 'डाक का पता (हस्तलिखित कुंडली भेजने हेतु)',
    submit_details: 'विवरण भेजें',
    booked: 'धन्यवाद! आपका विवरण केंद्र को प्राप्त हो गया है। ज्योतिषाचार्य शीघ्र आपसे संपर्क करेंगे।', booking_id: 'बुकिंग ID', wa_send: 'WhatsApp पर भी भेजें',
    proc_title: 'ऑनलाइन परामर्श प्रक्रिया',
    ai_title: 'निःशुल्क AI सहायक', ai_sub: 'Google Gemini संचालित सामान्य मार्गदर्शन। यह स्वचालित (AI) है; व्यक्तिगत व विस्तृत विश्लेषण के लिए ज्योतिषाचार्य से परामर्श लें।',
    birth_title: 'आपका जन्म-विवरण', optional: '(वैकल्पिक)', birth_hint: 'यह जानकारी केवल AI के उत्तर के लिए उपयोग होती है और सहेजी नहीं जाती।',
    rashifal_title: 'आज का राशिफल', pick_sign: 'ऊपर से अपनी राशि चुनें।',
    chat_title: 'AI से पूछें', chat_ph: 'अपना प्रश्न लिखें…', send: 'भेजें',
    chat_hello: 'नमस्ते 🙏 मैं निवारण ज्योतिष केंद्र का AI सहायक हूँ। सामान्य ज्योतिषीय प्रश्न पूछिए।',
    chip1: 'मेरे करियर के बारे में बताइए', chip2: 'शनि की साढ़ेसाती के सरल उपाय', chip3: 'विवाह के लिए शुभ समय कब है?',
    upay_title: 'उपाय खोजक', upay_ph: 'अपनी समस्या लिखें, जैसे: नौकरी में रुकावट, विवाह में देरी, मानसिक तनाव…', upay_btn: 'उपाय बताइए',
    palm_title: 'हस्तरेखा पाठन', palm_hint: 'हथेली की साफ़, रोशनी वाली तस्वीर अपलोड करें।', right: 'दायाँ हाथ', left: 'बायाँ हाथ', palm_btn: 'पढ़ें',
    contact_title: 'संपर्क', addr_label: 'पता', addr_val: '32, पटेल नगर, राजपुर रोड, महाराज नगर, लखीमपुर खीरी, उत्तर प्रदेश – 262701', time_label: 'समय', time_val: 'प्रातः 11 बजे से रात्रि 11 बजे तक।',
    phone_label: 'संपर्क नंबर व ईमेल', wa_btn: 'WhatsApp पर संदेश भेजें',
    pay_cancel: 'भुगतान रद्द हुआ।', loading: 'कृपया प्रतीक्षा करें…', error: 'कुछ गड़बड़ हुई। कृपया फिर प्रयास करें।',
    disclaimer: '⚠️ ज्योतिष मार्गदर्शन हेतु है, चिकित्सा, क़ानूनी या वित्तीय सलाह का विकल्प नहीं। परिणामों की गारंटी नहीं दी जाती। AI उत्तरों में त्रुटि हो सकती है।',
    k_career: 'करियर', k_love: 'प्रेम', k_health: 'स्वास्थ्य', k_finance: 'धन', k_color: 'शुभ रंग', k_number: 'शुभ अंक', k_mantra: 'मंत्र', k_upay: 'आज का उपाय',
    planets: 'संबंधित ग्रह', practical: 'व्यावहारिक सलाह', best_day: 'श्रेष्ठ दिन', cost: 'खर्च',
    wa_hello: 'नमस्ते, मुझे निवारण ज्योतिष केंद्र से परामर्श लेना है।', wa_plan: (n, p) => `नमस्ते, मुझे "${n}" (₹${p}) परामर्श बुक करना है।`,
  },
  en: {
    nav_faq: 'FAQ', faq_title: 'Frequently Asked Questions',
    brand: 'Nivaran Jyotish Kendra', nav_about: 'About', nav_services: 'Services', nav_fees: 'Consultation Fees', nav_ai: 'Free AI Assistant', nav_contact: 'Contact',
    hero_eyebrow: 'Vedic Astrology · Online consultation for India & abroad', hero_title: 'Nivaran Jyotish Kendra',
    hero_sub: 'Experienced guidance, detailed birth-chart analysis and practical astrological remedies tailored to your concern.',
    hero_cta1: 'Book a consultation', hero_cta2: 'Contact on WhatsApp',
    t_years: 'years of experience', t_deg: 'Astrology', t_msme: 'Registered Kendra', t_world: 'India & abroad',
    about_title: 'Founder & Chief Astrologer', founder: 'Vivek Mishra',
    q_label: 'Qualification:', q_val: 'M.A. in Astrology and a diploma certificate in astrology.', e_label: 'Experience:', e_val: 'More than 12 years.',
    s_label: 'Speciality:', s_val: 'Detailed birth-chart analysis based on Vedic astrology, experienced guidance and practical astrological remedies suited to your problem.',
    reg_label: 'Govt. of India MSME Reg.:', reg_short: 'Udyam Registration (MSME):', footer_reg: 'Govt. of India MSME Registered (UDYAM-UP-48-0052484)',
    serv_title: 'Our Services', fees_title: 'Consultation Fees', fees_sub: 'One-time fee, no subscription. Secure payment by card / UPI / net banking.',
    buy: 'Pay Online', wa_book: 'Book via WhatsApp', popular: 'Most chosen',
    bot_btn: 'AI Chatbot', bot_title: '🔮 Nivaran AI Chatbot', bot_sub: '24×7 Vedic Astrology & Kendra Assistant',
    bot_hello: 'Namaste 🙏 I am the Nivaran Jyotish Kendra AI Chatbot. Ask me about consultation fees, timings, or general Vedic astrology guidance.',
    bchip1: 'Consultation fees?', bchip2: 'Timings & contact', bchip3: 'Career remedies', bchip4: 'Marriage remedies',
    pay_upi_btn: 'Pay via UPI App (GPay / PhonePe)', pay_copy_upi: 'Copy UPI ID', pay_copied: 'UPI ID copied!',
    pay_upi_hint: 'After paying, share the payment screenshot and your birth details on WhatsApp below.',
    pay_wa_confirm: 'Complete payment & booking on WhatsApp',
    pay_modal_note: 'To enable instant Card/UPI checkout (Razorpay), add RAZORPAY_KEY_ID & SECRET in Render Environment, or add UPI_ID for direct UPI pay. Right now you can request a payment link directly on WhatsApp below.',
    book_title: 'Payment successful! Send your birth details', f_name: 'Name', f_gender: 'Gender', sel: 'Select', male: 'Male', female: 'Female', other: 'Other',
    f_phone: 'Mobile / WhatsApp number', f_date: 'Date of birth', f_time: 'Time of birth (local)', f_place: 'Place of birth (city, country)', f_email: 'Email (optional)',
    f_topics: 'Which topics do you want to know about?', topics_ph: 'e.g. marriage, career', f_question: 'Your question / concern', f_address: 'Postal address (to send the handwritten chart)',
    submit_details: 'Submit details',
    booked: 'Thank you! The Kendra has received your details. The astrologer will contact you shortly.', booking_id: 'Booking ID', wa_send: 'Also send on WhatsApp',
    proc_title: 'Online Consultation Process',
    ai_title: 'Free AI Assistant', ai_sub: 'General guidance powered by Google Gemini. This is automated (AI); for a personal, detailed analysis consult the astrologer.',
    birth_title: 'Your birth details', optional: '(optional)', birth_hint: 'Used only for the AI reply and not stored.',
    rashifal_title: 'Today’s Horoscope', pick_sign: 'Choose your sign above.',
    chat_title: 'Ask the AI', chat_ph: 'Type your question…', send: 'Send',
    chat_hello: 'Namaste 🙏 I am the AI assistant of Nivaran Jyotish Kendra. Ask general astrology questions.',
    chip1: 'Tell me about my career', chip2: 'Simple remedies for Saturn’s Sade Sati', chip3: 'When is a good time for marriage?',
    upay_title: 'Remedy Finder', upay_ph: 'Describe your problem, e.g. career obstacles, delayed marriage, stress…', upay_btn: 'Suggest remedies',
    palm_title: 'Palm Reading', palm_hint: 'Upload a clear, well-lit photo of your palm.', right: 'Right hand', left: 'Left hand', palm_btn: 'Read',
    contact_title: 'Contact', addr_label: 'Address', addr_val: '32, Patel Nagar, Rajapur Road, Maharaj Nagar, Lakhimpur Kheri, Uttar Pradesh – 262701, India.', time_label: 'Timings', time_val: '11:00 AM to 11:00 PM (IST).',
    phone_label: 'Phone & Email', wa_btn: 'Message on WhatsApp',
    pay_cancel: 'Payment cancelled.', loading: 'Please wait…', error: 'Something went wrong. Please try again.',
    disclaimer: '⚠️ Astrology is for guidance only and is not a substitute for medical, legal or financial advice. No results are guaranteed. AI answers may contain errors.',
    k_career: 'Career', k_love: 'Love', k_health: 'Health', k_finance: 'Finance', k_color: 'Lucky colour', k_number: 'Lucky number', k_mantra: 'Mantra', k_upay: 'Remedy for today',
    planets: 'Related planets', practical: 'Practical advice', best_day: 'Best day', cost: 'Cost',
    wa_hello: 'Hello, I would like a consultation with Nivaran Jyotish Kendra.', wa_plan: (n, p) => `Hello, I would like to book "${n}" (₹${p}).`,
  },
};

// ---------- स्थिति ----------
const $ = (s) => document.querySelector(s);
const isIndia = /^(hi|.*-IN)$/i.test(navigator.language || '');
let lang = localStorage.getItem('lang') || (isIndia ? 'hi' : 'en');
const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
let config = { paymentsEnabled: false, products: {} };
let chatHistory = [];
let botHistory = [];
let selectedSign = null;
let paid = JSON.parse(localStorage.getItem('paid') || 'null'); // {token, product}
const t = (k) => T[lang][k] ?? k;

function el(tag, props = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) n.setAttribute(k, v);
  for (const kid of kids.flat()) n.append(kid instanceof Node ? kid : document.createTextNode(String(kid ?? '')));
  return n;
}
const birth = () => ({ name: $('#bName').value, date: $('#bDate').value, time: $('#bTime').value, place: $('#bPlace').value });
const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
const rupees = (n) => new Intl.NumberFormat(lang === 'hi' ? 'hi-IN' : 'en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

async function api(path, body) {
  const res = await fetch(path, body === undefined ? {} : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || t('error'));
  return data;
}
const showError = (box, e) => box.replaceChildren(el('p', { class: 'err' }, e.message || t('error')));
const showLoading = (box) => box.replaceChildren(el('p', { class: 'loading' }, t('loading')));

// ---------- रेंडरिंग ----------
function applyLang() {
  document.documentElement.lang = lang;
  document.title = lang === 'hi' ? 'निवारण ज्योतिष केंद्र | ऑनलाइन वैदिक ज्योतिष परामर्श' : 'Nivaran Jyotish Kendra | Online Vedic Astrology Consultation';
  document.querySelectorAll('[data-i18n]').forEach((n) => {
    const v = t(n.dataset.i18n);
    if (n.querySelector('small')) n.firstChild.textContent = v + ' '; else n.textContent = v;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach((n) => { n.placeholder = t(n.dataset.i18nPh); });
  $('#langBtn').textContent = lang === 'hi' ? 'EN' : 'हिं';
  const hello = waLink(t('wa_hello'));
  ['#heroWa', '#contactWa', '#floatWa'].forEach((s) => { $(s).href = hello; $(s).target = '_blank'; $(s).rel = 'noopener'; });

  $('#servGrid').replaceChildren(...SERVICES.map((s) => el('div', { class: 'serv' }, el('span', { class: 'serv-i' }, s.i), el('span', {}, s[lang]))));
  $('#steps').replaceChildren(...STEPS.map((s) => el('li', {}, el('span', {}, s[lang]))));
  $('#faqList').replaceChildren(...FAQ.map((f) => el('details', {}, el('summary', {}, f[lang][0]), el('p', {}, f[lang][1]))));
  renderPlans();
  renderSigns();
  renderChips();
  renderBotChips();
  if (!selectedSign) $('#rashifalOut').replaceChildren(el('p', { class: 'hint' }, t('pick_sign')));
  if (!chatHistory.length) $('#chatLog').replaceChildren(el('div', { class: 'msg model' }, t('chat_hello')));
  if (!botHistory.length) $('#botLog').replaceChildren(el('div', { class: 'msg model' }, t('bot_hello')));
}

function renderPlans() {
  $('#plans').replaceChildren(...PLANS.map((p) => {
    const name = p[lang];
    const buy = el('button', { class: 'btn primary', type: 'button' }, t('buy'));
    buy.addEventListener('click', () => (config.paymentsEnabled ? buyPlan(p, buy) : openPayModal(p)));
    const wa = el('a', { class: 'btn ghost', href: waLink(T[lang].wa_plan(name, p.price)), target: '_blank', rel: 'noopener' }, t('wa_book'));
    return el('article', { class: `card plan${p.featured ? ' featured' : ''}` },
      p.featured ? el('span', { class: 'badge' }, t('popular')) : '',
      el('h3', {}, name), el('p', { class: 'price' }, rupees(p.price)), el('p', { class: 'plan-desc' }, p[lang === 'hi' ? 'dhi' : 'den']),
      buy, wa);
  }));
}

function renderSigns() {
  $('#signs').replaceChildren(...ZODIAC.map((z) => {
    const b = el('button', { class: 'sign', type: 'button', role: 'radio', 'aria-checked': String(selectedSign === z.hi) }, el('b', {}, z.s), el('span', {}, z[lang]));
    b.addEventListener('click', () => { selectedSign = z.hi; renderSigns(); loadRashifal(); });
    return b;
  }));
}

function renderChips() {
  $('#chatChips').replaceChildren(...['chip1', 'chip2', 'chip3'].map((k) => {
    const c = el('button', { class: 'chip', type: 'button' }, t(k));
    c.addEventListener('click', () => { $('#chatInput').value = t(k); $('#chatForm').requestSubmit(); });
    return c;
  }));
}

// हीरो में घूमता राशि-चक्र
function buildWheel() {
  const w = $('#wheel');
  ZODIAC.forEach((z, i) => w.append(el('span', { style: `--i:${i}` }, el('i', {}, z.s))));
}

// ---------- राशिफल ----------
async function loadRashifal() {
  const box = $('#rashifalOut');
  showLoading(box);
  try {
    const r = await api('/api/rashifal', { rashi: selectedSign, lang, timeZone });
    const kv = (k, v) => el('div', {}, el('b', {}, t(k)), v);
    box.replaceChildren(
      el('div', { class: 'res-head' }, el('h3', {}, r.rashi), el('span', { class: 'stars-r', 'aria-label': `${r.rating}/5` }, '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating))),
      el('p', {}, r.summary),
      el('div', { class: 'kv' },
        kv('k_career', r.career), kv('k_love', r.love), kv('k_health', r.health), kv('k_finance', r.finance),
        kv('k_color', r.lucky_color), kv('k_number', String(r.lucky_number)), kv('k_mantra', r.mantra), kv('k_upay', r.upay)),
    );
  } catch (e) { showError(box, e); }
}

// ---------- चैट (स्ट्रीमिंग) ----------
$('#chatForm').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const input = $('#chatInput');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  const log = $('#chatLog');
  if (!chatHistory.length) log.replaceChildren();
  chatHistory.push({ role: 'user', text });
  log.append(el('div', { class: 'msg user' }, text));
  const bubble = el('div', { class: 'msg model' }, '…');
  log.append(bubble);
  log.scrollTop = log.scrollHeight;
  const btn = $('#chatForm button'); btn.disabled = true;
  try {
    const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: chatHistory, birth: birth(), lang }) });
    if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || t('error'));
    const reader = res.body.getReader();
    const dec = new TextDecoder();
    let full = '';
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      full += dec.decode(value, { stream: true });
      bubble.textContent = full;
      log.scrollTop = log.scrollHeight;
    }
    chatHistory.push({ role: 'model', text: full });
  } catch (e) {
    bubble.textContent = e.message;
    chatHistory.pop();
  } finally { btn.disabled = false; }
});

// ---------- उपाय ----------
$('#upayForm').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const box = $('#upayOut'); const btn = ev.submitter; btn.disabled = true;
  showLoading(box);
  try {
    const r = await api('/api/upay', { problem: $('#upayText').value, birth: birth(), lang });
    box.replaceChildren(
      el('p', {}, r.analysis),
      el('p', {}, el('b', {}, t('planets') + ': '), ...r.planets.map((p) => el('span', { class: 'tag' }, p))),
      ...r.remedies.map((m) => el('div', { class: 'remedy' },
        el('b', {}, m.title), el('span', { class: 'tag' }, m.type), el('p', {}, m.steps),
        el('div', { class: 'meta' }, `${t('best_day')}: ${m.best_day} · ${t('cost')}: ${m.cost}`))),
      el('p', {}, el('b', {}, t('practical') + ': '), r.practical_advice),
    );
  } catch (e) { showError(box, e); } finally { btn.disabled = false; }
});

// ---------- हस्तरेखा ----------
$('#palmFile').addEventListener('change', (e) => {
  const f = e.target.files[0]; const img = $('#palmPreview');
  if (f) { img.src = URL.createObjectURL(f); img.hidden = false; } else img.hidden = true;
});
$('#palmForm').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const box = $('#palmOut'); const file = $('#palmFile').files[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) return showError(box, new Error('Max 5 MB'));
  const btn = ev.submitter; btn.disabled = true; showLoading(box);
  try {
    const data = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = no; r.readAsDataURL(file); });
    const r = await api('/api/palm', { image: data, mimeType: file.type, hand: $('#palmHand').value, lang });
    box.textContent = r.reading;
  } catch (e) { showError(box, e); } finally { btn.disabled = false; }
});

// ---------- भुगतान और बुकिंग ----------
function loadRazorpay() {
  if (window.Razorpay) return Promise.resolve();
  return new Promise((ok, no) => {
    const s = el('script', { src: 'https://checkout.razorpay.com/v1/checkout.js' });
    s.onload = ok; s.onerror = () => no(new Error('Could not load the payment window.'));
    document.head.append(s);
  });
}

async function buyPlan(plan, btn) {
  btn.disabled = true; $('#payNote').textContent = '';
  try {
    await loadRazorpay();
    const order = await api('/api/create-order', { product: plan.id });
    await new Promise((resolve, reject) => {
      const rzp = new window.Razorpay({
        key: config.razorpayKeyId, order_id: order.orderId, amount: order.amount, currency: order.currency,
        name: T[lang].brand, description: plan[lang], theme: { color: '#c8731c' },
        modal: { ondismiss: () => reject(new Error(t('pay_cancel'))) },
        handler: async (resp) => {
          try {
            const v = await api('/api/verify-payment', resp);
            paid = { token: v.token, product: v.product };
            localStorage.setItem('paid', JSON.stringify(paid));
            resolve();
          } catch (e) { reject(e); }
        },
      });
      rzp.on('payment.failed', (r) => reject(new Error(r.error?.description || t('error'))));
      rzp.open();
    });
    showBookForm();
  } catch (e) { $('#payNote').textContent = e.message; } finally { btn.disabled = false; }
}

function showBookForm() {
  if (!paid) return;
  $('#bookForm').hidden = false;
  $('#addrWrap').hidden = paid.product !== 'handwritten';
  $('#bookForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

$('#consultForm').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const box = $('#bookOut'); const btn = ev.submitter; btn.disabled = true; showLoading(box);
  const data = Object.fromEntries(new FormData(ev.target));
  try {
    const r = await api('/api/consultation', { ...data, token: paid.token });
    const plan = PLANS.find((p) => p.id === paid.product);
    localStorage.removeItem('paid'); paid = null;
    ev.target.hidden = true;
    const summary = `${T[lang].wa_plan(plan[lang], plan.price)}\n${t('booking_id')}: ${r.id}\n${t('f_name')}: ${data.name}\n${t('f_date')}: ${data.date} ${data.time || ''}\n${t('f_place')}: ${data.place || ''}`;
    box.replaceChildren(el('p', {}, t('booked')), el('p', {}, el('b', {}, `${t('booking_id')}: `), r.id),
      el('a', { class: 'btn primary', href: waLink(summary), target: '_blank', rel: 'noopener' }, t('wa_send')));
  } catch (e) { showError(box, e); btn.disabled = false; }
});

// ---------- भुगतान विकल्प मोडल (UPI / WhatsApp) ----------
function openPayModal(plan) {
  $('#payModalTitle').textContent = plan[lang];
  $('#payModalAmount').textContent = rupees(plan.price);
  const body = $('#payModalBody');
  const waHref = waLink(T[lang].wa_plan(plan[lang], plan.price));
  if (config.upiId) {
    const upiHref = `upi://pay?pa=${encodeURIComponent(config.upiId)}&pn=${encodeURIComponent('Nivaran Jyotish Kendra')}&am=${plan.price}&cu=INR&tn=${encodeURIComponent(plan.en)}`;
    const copyBtn = el('button', { class: 'btn ghost', type: 'button' }, `${t('pay_copy_upi')}: ${config.upiId}`);
    copyBtn.addEventListener('click', () => { navigator.clipboard?.writeText(config.upiId); copyBtn.textContent = t('pay_copied'); });
    body.replaceChildren(
      el('a', { class: 'btn primary block', href: upiHref }, t('pay_upi_btn')),
      copyBtn,
      el('p', { class: 'hint' }, t('pay_upi_hint')),
      el('a', { class: 'btn ghost block', href: waHref, target: '_blank', rel: 'noopener' }, t('pay_wa_confirm')),
    );
  } else {
    body.replaceChildren(
      el('p', { class: 'hint' }, t('pay_modal_note')),
      el('a', { class: 'btn primary block', href: waHref, target: '_blank', rel: 'noopener' }, t('pay_wa_confirm')),
    );
  }
  $('#payModal').hidden = false;
}
$('#payClose').addEventListener('click', () => { $('#payModal').hidden = true; });
$('#payModal').addEventListener('click', (e) => { if (e.target.id === 'payModal') $('#payModal').hidden = true; });

// ---------- फ़्लोटिंग AI चैटबॉट ----------
function renderBotChips() {
  $('#botChips').replaceChildren(...['bchip1', 'bchip2', 'bchip3', 'bchip4'].map((k) => {
    const c = el('button', { class: 'chip', type: 'button' }, t(k));
    c.addEventListener('click', () => { $('#botInput').value = t(k); $('#botForm').requestSubmit(); });
    return c;
  }));
}

function toggleBot(open) {
  const win = $('#botWin');
  const show = open === undefined ? win.hidden : open;
  win.hidden = !show;
  $('#botBtn').setAttribute('aria-expanded', String(show));
  if (show) $('#botInput').focus();
}
$('#botBtn').addEventListener('click', () => toggleBot());
$('#botClose').addEventListener('click', () => toggleBot(false));
$('#botClear').addEventListener('click', () => {
  botHistory = [];
  $('#botLog').replaceChildren(el('div', { class: 'msg model' }, t('bot_hello')));
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { $('#payModal').hidden = true; toggleBot(false); }
});

$('#botForm').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const input = $('#botInput');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  const log = $('#botLog');
  if (!botHistory.length) log.replaceChildren();
  botHistory.push({ role: 'user', text });
  log.append(el('div', { class: 'msg user' }, text));
  const bubble = el('div', { class: 'msg model' }, '…');
  log.append(bubble);
  log.scrollTop = log.scrollHeight;
  const btn = $('#botForm button'); btn.disabled = true;
  try {
    const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: botHistory, birth: birth(), lang }) });
    if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || t('error'));
    const reader = res.body.getReader();
    const dec = new TextDecoder();
    let full = '';
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      full += dec.decode(value, { stream: true });
      bubble.textContent = full;
      log.scrollTop = log.scrollHeight;
    }
    botHistory.push({ role: 'model', text: full });
  } catch (e) {
    bubble.textContent = e.message;
    botHistory.pop();
  } finally { btn.disabled = false; }
});

// ---------- आरंभ ----------
$('#langBtn').addEventListener('click', () => { lang = lang === 'hi' ? 'en' : 'hi'; localStorage.setItem('lang', lang); applyLang(); if (selectedSign) loadRashifal(); });
$('#year').textContent = new Date().getFullYear();
buildWheel();

// स्क्रॉल पर सेक्शन धीरे से उभरते हैं
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.08 });
  document.querySelectorAll('main > section:not(.hero)').forEach((s) => { s.classList.add('reveal'); io.observe(s); });
}

try { config = await api('/api/config'); } catch { /* ऑफ़लाइन/त्रुटि */ }
if (config.demo) {
  document.body.prepend(el('div', { class: 'demo-bar' }, 'DEMO मोड: AI के नमूना उत्तर दिख रहे हैं। असली Gemini उत्तरों के लिए .env में GEMINI_API_KEY डालें। / Demo mode: sample AI answers only.'));
}
applyLang();
if (paid) showBookForm();
