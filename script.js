/* Qasr Zaman - site script */
const SITE_FALLBACK = {
  name: { ar: "قصر زمان", en: "Qasr Zaman" },
  tagline: { ar: "تجربة تراثية تجمع الحكاية، الطعام، والضيافة", en: "A heritage experience blending story, food, and hospitality" },
  phone: "0792393999",
  whatsapp: "https://wa.me/962792393999",
  instagram: "https://www.instagram.com/qasr.zaman/",
  address: { ar: "الكرك – شارع الملك طلال", en: "Al-Karak – King Talal Street" },
  hours: { ar: "9:00 صباحًا – 12:00 منتصف الليل", en: "9:00 AM – 12:00 AM" },
  services: [
    { ar: "واي فاي مجاني", en: "Free Wi-Fi" },
    { ar: "دورات مياه", en: "Restrooms" },
    { ar: "دفع إلكتروني", en: "Electronic Payment" },
    { ar: "جلسات خارجية", en: "Outdoor Seating" },
    { ar: "توصيل", en: "Delivery" },
    { ar: "قهوة ومشروبات", en: "Coffee & Drinks" }
  ]
};

const MENU_FALLBACK = {
  currency: "JOD",
  categories: [
    { id:"main", name:{ar:"الأطباق الرئيسية",en:"Main Dishes"}, sections:[
      { name:{ar:"المشاوي والأطباق",en:"Grills & Plates"}, columns:[{ar:"ربع كيلو",en:"1/4 KG"},{ar:"نصف كيلو",en:"1/2 KG"},{ar:"كيلو",en:"1 KG"}], items:[
        {name:{ar:"مشاوي مشكل",en:"Mixed Grill"},prices:["6.00","10.00","20.00"]},
        {name:{ar:"شقف",en:"Shqaf"},prices:["—","12.00","24.00"]},
        {name:{ar:"كباب",en:"Kebab"},prices:["5.00","9.00","18.00"]},
        {name:{ar:"شيش طاووق",en:"Shish Tawook"},prices:["3.00","6.00","12.00"]}
      ]},
      { name:{ar:"أطباق مختارة",en:"Selected Plates"}, items:[{name:{ar:"طبق أرز مندي - أوزي",en:"Mandi/Ouzi Rice Plate"},price:"1.50"}]},
      { name:{ar:"الفروج",en:"Chicken"}, columns:[{ar:"نصف فروجة",en:"1/2 Chicken"},{ar:"فروجة",en:"Whole Chicken"}], items:[
        {name:{ar:"فروج تركي",en:"Turkish Chicken"},prices:["3.50","7.00"]},
        {name:{ar:"فروج لبناني",en:"Lebanese Chicken"},prices:["3.50","7.00"]},
        {name:{ar:"دجاج مسحب بالخضار",en:"Boneless Chicken with Vegetables"},prices:["4.00","8.00"]}
      ]},
      { name:{ar:"أطباق خاصة",en:"Specialties"}, items:[
        {name:{ar:"عرايس لحم بلدي (قطعتين)",en:"Local Meat Arayes (2 pcs)"},price:"2.00"},
        {name:{ar:"ستيك اللحم مع الخضار المشوي",en:"Beef Steak with Grilled Vegetables"},price:"10.00"},
        {name:{ar:"ستيك اللحم بالعسل",en:"Honey Beef Steak"},price:"12.00"},
        {name:{ar:"صدر الدجاج بالكريمة مع الخضار",en:"Creamy Chicken Breast with Vegetables"},price:"8.00"},
        {name:{ar:"صدر الدجاج مع الخضار المشوي",en:"Chicken Breast with Grilled Vegetables"},price:"6.00"},
        {name:{ar:"سمك فيليه",en:"Fish Fillet"},price:"6.00"}
      ]}
    ]},
    { id:"fakhara", name:{ar:"الفخاريات",en:"Clay Pots"}, sections:[
      { name:{ar:"فخاريات",en:"Clay Pots"}, columns:[{ar:"نصف كيلو / نصف دجاجة",en:"1/2 KG / 1/2 Chicken"},{ar:"كيلو / 1 دجاجة",en:"1 KG / Whole Chicken"}], items:[
        {name:{ar:"فخارة لحمه بالخضار",en:"Meat Clay Pot with Vegetables"},prices:["—","20.00"]},
        {name:{ar:"فخارة كفتة بالطحينية",en:"Kofta Clay Pot with Tahini"},prices:["7.00","14.00"]},
        {name:{ar:"فخارة كفتة بالبندورة",en:"Kofta Clay Pot with Tomato"},prices:["6.00","12.00"]},
        {name:{ar:"فخارة دجاج بالخضار",en:"Chicken Clay Pot with Vegetables"},prices:["6.00","12.00"]}
      ]}
    ]},
    { id:"cold-coffee", name:{ar:"القهوة الباردة",en:"Cold Coffee"}, sections:[{name:{ar:"القهوة الباردة",en:"Cold Coffee"}, items:[
      {name:{ar:"آيس دارك موكا",en:"Iced Dark Mocha"},price:"2.50"},{name:{ar:"آيس وايت موكا",en:"Iced White Mocha"},price:"2.50"},
      {name:{ar:"آيس كوفي",en:"Iced Coffee"},price:"2.50"},{name:{ar:"آيس أمريكانو",en:"Iced Americano"},price:"2.50"},
      {name:{ar:"آيس التيه",en:"Iced Latte"},price:"2.50"},{name:{ar:"آيس سبانيش",en:"Iced Spanish Latte"},price:"2.50"}
    ]}]},
    { id:"hot-coffee", name:{ar:"القهوة الساخنة",en:"Hot Coffee"}, sections:[
      {name:{ar:"القهوة الساخنة",en:"Hot Coffee"}, items:[
        {name:{ar:"كراميل ماكياتو",en:"Caramel Macchiato"},price:"2.50"},{name:{ar:"وايت موكا",en:"White Mocha"},price:"2.50"},
        {name:{ar:"دارك موكا",en:"Dark Mocha"},price:"2.50"},{name:{ar:"أمريكان",en:"American Coffee"},price:"2.00"},
        {name:{ar:"أمريكانو",en:"Americano"},price:"2.00"},{name:{ar:"كابتشينو",en:"Cappuccino"},price:"2.00"},
        {name:{ar:"قهوة تركية سنجل",en:"Turkish Coffee Single"},price:"1.00"},{name:{ar:"قهوة تركية دبل",en:"Turkish Coffee Double"},price:"1.50"},
        {name:{ar:"اسبريسو دبل",en:"Espresso Double"},price:"2.00"},{name:{ar:"اسبريسو سنجل",en:"Espresso Single"},price:"1.50"},
        {name:{ar:"سبانيش التيه",en:"Spanish Latte"},price:"2.50"},{name:{ar:"لاتيه",en:"Latte"},price:"2.00"}
      ]},
      {name:{ar:"إضافات",en:"Add-ons"}, items:[
        {name:{ar:"فانيلا – كراميل – هيزلنت – أكسترا شوت",en:"Vanilla – Caramel – Hazelnut – Extra Shot"},price:"0.50"},
        {name:{ar:"حليب خالي من اللاكتوز – حليب جوز الهند – حليب اللوز",en:"Lactose-Free Milk – Coconut Milk – Almond Milk"},price:"1.00"}
      ]}
    ]},
    { id:"frappe", name:{ar:"فرابيه",en:"Frappe"}, sections:[
      {name:{ar:"فرابيه",en:"Frappe"}, items:[
        {name:{ar:"فراب كاراميل",en:"Caramel Frappe"},price:"3.00"},{name:{ar:"فراب تشوكلت",en:"Chocolate Frappe"},price:"3.00"},{name:{ar:"فراب فانيلا",en:"Vanilla Frappe"},price:"3.00"}
      ]},
      {name:{ar:"إضافات",en:"Add-ons"}, items:[{name:{ar:"آيس كريم",en:"Ice Cream"},price:"0.75"}]}
    ]},
    { id:"smoothie", name:{ar:"سموذي",en:"Smoothies"}, sections:[{name:{ar:"سموذي",en:"Smoothies"}, items:[
      {name:{ar:"سموذي مكس بيري",en:"Mixed Berry Smoothie"},price:"2.50"},{name:{ar:"سموذي خوخ",en:"Peach Smoothie"},price:"2.50"},
      {name:{ar:"سموذي فراولة",en:"Strawberry Smoothie"},price:"2.50"},{name:{ar:"سموذي بلوبيري",en:"Blueberry Smoothie"},price:"2.50"},
      {name:{ar:"سموذي قصر زمان",en:"Qasr Zaman Smoothie"},price:"3.00"},{name:{ar:"سموذي مانجا وباشن",en:"Mango & Passion Smoothie"},price:"2.50"},
      {name:{ar:"سموذي باشن فروت",en:"Passion Fruit Smoothie"},price:"2.50"}
    ]}]},
    { id:"juice", name:{ar:"عصائر طبيعية",en:"Fresh Juices"}, sections:[{name:{ar:"عصائر طبيعية",en:"Fresh Juices"}, items:[
      {name:{ar:"عصير مانجا",en:"Mango Juice"},price:"2.00"},{name:{ar:"عصير فراولة",en:"Strawberry Juice"},price:"2.00"},
      {name:{ar:"عصير برتقال",en:"Orange Juice"},price:"2.00"},{name:{ar:"عصير برتقال وليمون",en:"Orange & Lemon Juice"},price:"2.00"},
      {name:{ar:"عصير ليمون ونعنع",en:"Lemon & Mint Juice"},price:"2.00"},{name:{ar:"عصير كيوي وليمون",en:"Kiwi & Lemon Juice"},price:"2.00"},
      {name:{ar:"عصير أفوكادو",en:"Avocado Juice"},price:"3.00"}
    ]}]},
    { id:"cocktail", name:{ar:"كوكتيلات",en:"Cocktails"}, sections:[{name:{ar:"كوكتيلات",en:"Cocktails"}, items:[
      {name:{ar:"كوكتيل قصر زمان",en:"Qasr Zaman Cocktail"},price:"3.00"},{name:{ar:"كوكتيل موز وحليب",en:"Banana & Milk Cocktail"},price:"2.50"},
      {name:{ar:"كوكتيل موز وفراولة وحليب",en:"Banana, Strawberry & Milk Cocktail"},price:"2.50"},{name:{ar:"كوكتيل مانجا وفراولة",en:"Mango & Strawberry Cocktail"},price:"2.50"},
      {name:{ar:"كوكتيل فراولة وحليب",en:"Strawberry & Milk Cocktail"},price:"2.50"}
    ]}]},
    { id:"milkshake", name:{ar:"ميلك شيك",en:"Milkshakes"}, sections:[{name:{ar:"ميلك شيك",en:"Milkshakes"}, items:[
      {name:{ar:"ميلك شيك تشوكلت",en:"Chocolate Milkshake"},price:"2.50"},{name:{ar:"ميلك شيك لوتس",en:"Lotus Milkshake"},price:"2.50"},
      {name:{ar:"ميلك شيك سنكرز",en:"Snickers Milkshake"},price:"2.50"},{name:{ar:"ميلك شيك فيريرو روشيه",en:"Ferrero Rocher Milkshake"},price:"2.50"},
      {name:{ar:"ميلك شيك مانجا",en:"Mango Milkshake"},price:"2.50"},{name:{ar:"سكوب آيس كريم",en:"Ice Cream Scoop"},price:"1.50"},
      {name:{ar:"ميلك شيك فانيلا",en:"Vanilla Milkshake"},price:"2.50"},{name:{ar:"ميلك شيك عربية",en:"Arabia Milkshake"},price:"2.50"},
      {name:{ar:"ميلك شيك فراولة",en:"Strawberry Milkshake"},price:"2.50"},{name:{ar:"ميلك شيك كروكان",en:"Croquant Milkshake"},price:"2.50"},
      {name:{ar:"ميلك شيك قصر زمان",en:"Qasr Zaman Milkshake"},price:"3.00"},{name:{ar:"ميلك شيك أوريو",en:"Oreo Milkshake"},price:"3.00"}
    ]}]},
    { id:"mojito", name:{ar:"موهيتو",en:"Mojito"}, sections:[{name:{ar:"موهيتو",en:"Mojito"}, items:[
      {name:{ar:"موهيتو حلو",en:"Sweet Mojito"},price:"3.00"},{name:{ar:"موهيتو مكس",en:"Mix Mojito"},price:"3.00"},
      {name:{ar:"موهيتو رمان",en:"Pomegranate Mojito"},price:"3.00"},{name:{ar:"موهيتو رد بول",en:"Red Bull Mojito"},price:"4.00"},
      {name:{ar:"موهيتو باشن فروت",en:"Passion Fruit Mojito"},price:"3.00"},{name:{ar:"موهيتو كالسيك",en:"Classic Mojito"},price:"3.00"},
      {name:{ar:"موهيتو بلو كارلسرو",en:"Blue Curacao Mojito"},price:"3.00"},{name:{ar:"موهيتو حامض",en:"Sour Mojito"},price:"3.00"},
      {name:{ar:"موهيتو ستروبري",en:"Strawberry Mojito"},price:"3.00"}
    ]}]},
    { id:"soft-hot", name:{ar:"مشروبات أخرى",en:"Other Drinks"}, sections:[
      {name:{ar:"سوفت درينك",en:"Soft Drinks"}, items:[
        {name:{ar:"بوم بوم",en:"Boom Boom"},price:"2.00"},{name:{ar:"رد بول",en:"Red Bull"},price:"2.00"},
        {name:{ar:"آيس تي (خوخ - ليمون)",en:"Iced Tea (Peach - Lemon)"},price:"1.50"},{name:{ar:"مشروب غازي",en:"Soft Drink"},price:"1.00"},
        {name:{ar:"باربيكان بأنواعه",en:"Barbican (All Flavors)"},price:"1.50"},{name:{ar:"مياه غازية",en:"Sparkling Water"},price:"1.50"}
      ]},
      {name:{ar:"مشروبات ساخنة",en:"Hot Drinks"}, items:[
        {name:{ar:"هوت تشوكلت",en:"Hot Chocolate"},price:"2.00"},{name:{ar:"سحلب كلاسيك",en:"Classic Sahlab"},price:"2.00"},
        {name:{ar:"سحلب تشوكلت",en:"Chocolate Sahlab"},price:"2.50"},{name:{ar:"زنجبيل وعسل وليمون",en:"Ginger, Honey & Lemon"},price:"1.50"},
        {name:{ar:"شاي كرك",en:"Karak Tea"},price:"1.50"},{name:{ar:"شاي (أخضر - أحمر)",en:"Tea (Green - Black)"},price:"1.00"},
        {name:{ar:"زهورات بأنواعها",en:"Herbal Infusions"},price:"1.00"}
      ]}
    ]}
  ]
};

const I18N = {
  ar: {
    brand:"قصر زمان", brandSub:"تراث • ضيافة • نكهة",
    navAbout:"عن القصر", navExperience:"التجربة", navMenu:"القائمة", navGallery:"المعرض", navVisit:"زورونا", navCall:"اتصل الآن",
    heroEyebrow:"منذ 1836 • الكرك، الأردن", heroTitle:"قصر زمان", heroSub:"حيث تلتقي الحكاية بالضيافة",
    heroLead:"مطعم ومقهى تراثي في قلب الكرك، داخل بيت كركي عريق أعيد إحياؤه عام 2026 ليمنحكم تجربة طعام وأجواء لا تُنسى.",
    heroMenu:"استكشف القائمة", heroVisit:"الموقع والتواصل",
    statYear:"تاريخ المبنى", statReopen:"إعادة الإحياء", statHours:"يوميًا",
    aboutEyebrow:"عن قصر زمان", aboutTitle:"مكان يحمل ذاكرة الكرك، ويقدّمها بطعم الحاضر",
    aboutP1:"قصر زمان هو مطعم ومقهى تراثي في مدينة الكرك، يقع داخل بيت كركي قديم يعود إلى عام 1836 وينتمي إلى عائلة الصناع. كان في الماضي بيتًا للضيافة يستقبل القادمين من داخل الكرك وخارجها.",
    aboutP2:"بعد سنوات طويلة، أُعيد إحياء المكان وافتتاحه بحلته الجديدة عام 2026، مع الحفاظ على ملامحه الأصلية: العمارة الحجرية، الأقواس، الساحات، والتفاصيل التي تمنح البيت شخصيته التراثية، مع لمسات حديثة تجعل التجربة مريحة ومعاصرة.",
    aboutNote:"بيت كركي عريق يعود لعائلة الصناع",
    point1Title:"أصالة المكان", point1Text:"حجارة قديمة وأقواس تراثية تحكي تاريخ الكرك.",
    point2Title:"ضيافة دافئة", point2Text:"قعدة هادئة، قهوة عربية، وأجواء قريبة من روح البيوت القديمة.",
    point3Title:"نكهة محلية", point3Text:"فطور، غداء، عشاء، ومشروبات متنوعة بطابع يجمع الأصالة والحاضر.",
    expEyebrow:"التجربة", expTitle:"أكثر من مجرد زيارة", expLead:"كل زاوية في قصر زمان صُممت لتمنحك إحساسًا بالهدوء والانتماء، من أول فنجان قهوة حتى آخر لقطة.",
    exp1Title:"قهوة ومشروبات", exp1Text:"قهوة عربية، مشروبات ساخنة وباردة، عصائر طبيعية، وموهيتو منعش.",
    exp2Title:"طعام بطابع أصيل", exp2Text:"مشاوي، فخاريات، وأطباق مختارة تُقدّم ضمن أجواء تراثية دافئة.",
    exp3Title:"أجواء تراثية", exp3Text:"عمارة حجرية وأقواس قديمة تحفظ روح المكان وتفاصيله الأصلية.",
    exp4Title:"جلسات مريحة", exp4Text:"مساحات داخلية وخارجية مناسبة للعائلات والأصدقاء والزوار.",
    menuEyebrow:"القائمة", menuTitle:"قائمة قصر زمان", menuLead:"تشكيلة متنوعة من الأطباق والمشروبات، مُعدّة لتناسب كل الأوقات والأذواق.",
    menuNote:"* الأسعار بالدينار الأردني وقد تتغير. يرجى التأكد من الأسعار المتاحة مباشرة عند الطلب.",
    galleryEyebrow:"المعرض", galleryTitle:"لمحات من قصر زمان", galleryLead:"تفاصيل المكان، الحجر، الضوء، والأجواء التي تجعل الزيارة مختلفة.",
    visitEyebrow:"زورونا", visitTitle:"ننتظركم في قلب الكرك", visitLead:"سواء كنت تبحث عن فطور هادئ، قعدة قهوة، أو عشاء بطابع تراثي — قصر زمان جاهز يستقبلك.",
    addressLabel:"العنوان", addressValue:"الكرك – شارع الملك طلال",
    hoursLabel:"ساعات العمل", hoursValue:"9:00 صباحًا – 12:00 منتصف الليل (يوميًا)",
    phoneLabel:"الهاتف", callBtn:"اتصال", whatsappBtn:"واتساب", instagramBtn:"إنستغرام",
    mapTitle:"الموقع على الخريطة", mapOpen:"افتح في Google Maps", mapFooter:"الكرك القديمة – تجربة تراثية بالقرب من معالم المدينة.",
    footerDesc:"تجربة تراثية تجمع الحكاية، الطعام، والضيافة في قلب الكرك.",
    footerLinks:"روابط سريعة", footerContact:"تواصل", footerRights:"قصر زمان الكرك. جميع الحقوق محفوظة."
  },
  en: {
    brand:"Qasr Zaman", brandSub:"Heritage • Hospitality • Flavor",
    navAbout:"About", navExperience:"Experience", navMenu:"Menu", navGallery:"Gallery", navVisit:"Visit Us", navCall:"Call Now",
    heroEyebrow:"Since 1836 • Al-Karak, Jordan", heroTitle:"Qasr Zaman", heroSub:"Where story meets hospitality",
    heroLead:"A heritage restaurant and café in the heart of Al-Karak, inside an old Karaki house revived in 2026 to offer an unforgettable dining experience.",
    heroMenu:"Explore Menu", heroVisit:"Location & Contact",
    statYear:"Building Heritage", statReopen:"Revived", statHours:"Daily",
    aboutEyebrow:"About Qasr Zaman", aboutTitle:"A place that carries Karak's memory, served with today's flavor",
    aboutP1:"Qasr Zaman is a heritage restaurant and café in Al-Karak, set in an old Karaki house dating back to 1836 and belonging to the Al-Sanaa family. It was once a guest house welcoming visitors from near and far.",
    aboutP2:"After many years, the place was revived and reopened in 2026, preserving its original character: stone architecture, arches, courtyards, and details that give the house its heritage soul, with modern touches for a comfortable experience.",
    aboutNote:"An old Karaki house belonging to the Al-Sanaa family",
    point1Title:"Authentic Place", point1Text:"Old stone and heritage arches that tell Karak's history.",
    point2Title:"Warm Hospitality", point2Text:"A calm setting, Arabic coffee, and an atmosphere close to old Karaki homes.",
    point3Title:"Local Flavor", point3Text:"Breakfast, lunch, dinner, and diverse drinks blending authenticity with the present.",
    expEyebrow:"The Experience", expTitle:"More Than a Visit", expLead:"Every corner of Qasr Zaman is designed to give you a sense of calm and belonging, from the first coffee to the last photo.",
    exp1Title:"Coffee & Drinks", exp1Text:"Arabic coffee, hot and cold drinks, fresh juices, and refreshing mojitos.",
    exp2Title:"Authentic Food", exp2Text:"Grills, clay pots, and selected dishes served in a warm heritage atmosphere.",
    exp3Title:"Heritage Atmosphere", exp3Text:"Stone architecture and old arches preserving the place's original spirit.",
    exp4Title:"Comfortable Seating", exp4Text:"Indoor and outdoor spaces suitable for families, friends, and visitors.",
    menuEyebrow:"Menu", menuTitle:"Qasr Zaman Menu", menuLead:"A diverse selection of dishes and drinks, prepared for every time and taste.",
    menuNote:"* Prices are in Jordanian Dinars (JOD) and may change. Please confirm current prices when ordering.",
    galleryEyebrow:"Gallery", galleryTitle:"Glimpses of Qasr Zaman", galleryLead:"The details of place, stone, light, and atmosphere that make the visit different.",
    visitEyebrow:"Visit Us", visitTitle:"We’re Waiting for You in Karak", visitLead:"Whether you're looking for a quiet breakfast, a coffee break, or a heritage dinner — Qasr Zaman is ready to welcome you.",
    addressLabel:"Address", addressValue:"Al-Karak – King Talal Street",
    hoursLabel:"Opening Hours", hoursValue:"9:00 AM – 12:00 AM (Daily)",
    phoneLabel:"Phone", callBtn:"Call", whatsappBtn:"WhatsApp", instagramBtn:"Instagram",
    mapTitle:"Location on Map", mapOpen:"Open in Google Maps", mapFooter:"Old Karak – a heritage experience near the city's landmarks.",
    footerDesc:"A heritage experience blending story, food, and hospitality in the heart of Al-Karak.",
    footerLinks:"Quick Links", footerContact:"Contact", footerRights:"Qasr Zaman Al Karak. All rights reserved."
  }
};


let currentLang = localStorage.getItem('qz-lang') || 'ar';
let siteData = SITE_FALLBACK;
let menuData = MENU_FALLBACK;
let activeCategory = MENU_FALLBACK.categories[0].id;

const $ = (s, ctx = document) => ctx.querySelector(s);
const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));

async function loadData() {
  try {
    const [sRes, mRes] = await Promise.all([
      fetch('assets/data/site.json'),
      fetch('assets/data/menu.json')
    ]);
    if (sRes.ok) siteData = await sRes.json();
    if (mRes.ok) menuData = await mRes.json();
  } catch (e) { /* use fallbacks */ }
  if (!menuData.categories.find(c => c.id === activeCategory)) {
    activeCategory = menuData.categories[0].id;
  }
}

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.ar[key] || '';
}

function applyI18n() {
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.title = currentLang === 'ar' ? 'قصر زمان | Qasr Zaman - الكرك' : 'Qasr Zaman | قصر زمان - Al-Karak';
  $$('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (val) el.textContent = val;
  });
  const langBtn = $('#langToggle');
  langBtn.textContent = currentLang === 'ar' ? 'EN' : 'AR';
  langBtn.setAttribute('aria-label', currentLang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
  renderServices();
  renderMenuTabs();
}

function renderServices() {
  const wrap = $('#servicesWrap');
  const services = siteData.services || SITE_FALLBACK.services;
  wrap.innerHTML = services.map(s => `<span class="service-pill">${s[currentLang] || s.ar}</span>`).join('');
}

function renderMenuTabs() {
  const tabs = $('#menuTabs');
  tabs.innerHTML = menuData.categories.map(cat => `
    <a class="menu-tab" href="${cat.id}.html" role="link">
      ${cat.name[currentLang] || cat.name.ar}
    </a>
  `).join('');
}

function priceHTML(price) {
  if (!price || price === '—') return `<span class="item-price">—</span>`;
  return `<span class="item-price">${price} <span class="cur">${currentLang === 'ar' ? 'د.أ' : 'JOD'}</span></span>`;
}

function initNav() {
  const header = $('#siteHeader');
  const toggle = $('#navToggle');
  const menu = $('#navMenu');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  $$('#navMenu a[href^="#"]').forEach(a => {
    a.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', (e) => {
    if (!menu.classList.contains('open')) return;
    if (menu.contains(e.target) || toggle.contains(e.target)) return;
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
}

function initReveal() {
  const els = $$('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

function initLightbox() {
  const lb = $('#lightbox');
  const img = $('#lightboxImg');
  const close = () => { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); img.src = ''; };
  $$('.gallery-item').forEach(btn => {
    btn.addEventListener('click', () => {
      img.src = btn.dataset.src;
      img.alt = btn.querySelector('img')?.alt || '';
      lb.classList.add('open');
      lb.setAttribute('aria-hidden', 'false');
    });
  });
  $('#lightboxClose').addEventListener('click', close);
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

function initActiveNav() {
  const sections = ['about','experience','menu','gallery','visit'].map(id => document.getElementById(id)).filter(Boolean);
  const links = $$('#navMenu a[href^="#"]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  sections.forEach(s => io.observe(s));
}

async function init() {
  await loadData();
  $('#year').textContent = new Date().getFullYear();
  initNav();
  initReveal();
  initLightbox();
  initActiveNav();
  applyI18n();

  $('#langToggle').addEventListener('click', () => {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('qz-lang', currentLang);
    applyI18n();
  });
}

document.addEventListener('DOMContentLoaded', init);
