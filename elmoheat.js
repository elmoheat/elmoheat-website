(function () {
  /* الوضع الليلي فقط — لا يوجد وضع فاتح */
  document.documentElement.setAttribute('data-theme', 'dark');
  try { localStorage.removeItem('ocean-theme'); } catch (e) {}
})();

/* 2. بيانات المنيو — عدّل الأسعار من هنا فقط.
   prices: null = "حسب سعر اليوم"، رقم واحد = سعر ثابت، [أ, ب, ج] = عدة اختيارات كما في المنيو. */
window.MENU = {
  "todayLabel": "حسب سعر اليوم",
  "categories": [
    {
      "id": "fish",
      "page": "fish.html",
      "title": "الأسماك",
      "cover": "categories/fish.webp",
      "blurb": "بلطي وبوري وقاروص ودنيس وهامور وأكتر — تتبيلة مميزة وطازجة كل يوم.",
      "note": "كل الأسعار حسب سعر اليوم",
      "cards": [],
      "rows": [
        {
          "name": "بلطي",
          "raw": 105,
          "ready": 170,
          "prices": null,
          "note": ""
        },
        {
          "name": "بوري",
          "raw": 270,
          "ready": 330,
          "prices": null,
          "note": ""
        },
        {
          "name": "ماكريل",
          "raw": 350,
          "ready": 400,
          "prices": null,
          "note": ""
        },
        {
          "name": "قاروص",
          "raw": 700,
          "ready": 750,
          "prices": null,
          "note": ""
        },
        {
          "name": "دنيس",
          "raw": 750,
          "ready": 800,
          "prices": null,
          "note": ""
        },
        {
          "name": "لوت",
          "raw": 390,
          "ready": 450,
          "prices": null,
          "note": ""
        },
        {
          "name": "سلمون",
          "raw": 700,
          "ready": 750,
          "prices": null,
          "note": ""
        },
        {
          "name": "وقار",
          "raw": 800,
          "ready": 850,
          "prices": null,
          "note": ""
        },
        {
          "name": "هامور",
          "raw": 500,
          "ready": 550,
          "prices": null,
          "note": ""
        },
        {
          "name": "دراك",
          "raw": 400,
          "ready": 450,
          "prices": null,
          "note": ""
        },
        {
          "name": "ثعابين",
          "raw": 500,
          "ready": 570,
          "prices": null,
          "note": ""
        },
        {
          "name": "مكرونة",
          "raw": 270,
          "ready": 340,
          "prices": null,
          "note": ""
        },
        {
          "name": "مورجان",
          "raw": 250,
          "ready": 300,
          "prices": null,
          "note": ""
        },
        {
          "name": "بربوني",
          "raw": 270,
          "ready": 320,
          "prices": null,
          "note": ""
        },
        {
          "name": "بياض",
          "raw": 230,
          "ready": 300,
          "prices": null,
          "note": ""
        }
      ]
    },
    {
      "id": "crustaceans",
      "page": "crustaceans.html",
      "title": "القشريات",
      "cover": "categories/shrimp.webp",
      "blurb": "جمبري بكل أحجامه وكابوريا وجندوفلي واستاكوزا وبطارخ وسبيط.",
      "note": "كل الأسعار حسب سعر اليوم",
      "cards": [],
      "rows": [
        {
          "name": "جمبري وسط",
          "raw": 700,
          "ready": 750,
          "prices": null,
          "note": ""
        },
        {
          "name": "جمبري جامبو",
          "raw": 800,
          "ready": 850,
          "prices": null,
          "note": ""
        },
        {
          "name": "جمبري سوبر جامبو",
          "raw": 1000,
          "ready": 1100,
          "prices": null,
          "note": ""
        },
        {
          "name": "كابوريا",
          "raw": 200,
          "ready": 250,
          "prices": null,
          "note": ""
        },
        {
          "name": "بلح بحر",
          "raw": 600,
          "ready": 650,
          "prices": null,
          "note": ""
        },
        {
          "name": "جندوفلي",
          "raw": 200,
          "ready": 250,
          "prices": null,
          "note": ""
        },
        {
          "name": "استاكوزا",
          "raw": null,
          "ready": 2300,
          "prices": null,
          "note": ""
        },
        {
          "name": "بطارخ",
          "raw": 800,
          "ready": 850,
          "prices": null,
          "note": ""
        },
        {
          "name": "سبيط",
          "raw": 480,
          "ready": 550,
          "prices": null,
          "note": ""
        },
        {
          "name": "بيض سبيط",
          "raw": 900,
          "ready": 950,
          "prices": null,
          "note": ""
        }
      ]
    },
    {
      "id": "trays",
      "page": "trays.html",
      "title": "الصواني",
      "cover": "sawani.png",
      "blurb": "صواني مشكلة من الأسماك والجمبري والكابوريا، تكفي من فردين إلى 5 أفراد.",
      "note": "متاحة: صالة - دليفري - تيك آوي",
      "cards": [
        {
          "name": "صينية أخر العنقود",
          "img": "trays/akher.webp",
          "desc": "2 سمكة بلطي زيت وليمون + 6 جمبري مقلي + 2 شوربة حمراء + مفروشة أرز",
          "prices": [300],
          "serves": "تكفي فردين",
          "note": ""
        },
        {
          "name": "صينية ميكس الصحاب",
          "img": "trays/sahab.webp",
          "desc": "2 سمكة بلطي سنجاري + 10 جمبري مقلي + نص فلية + 3 شوربة جمبري حمراء + مفروشة أرز",
          "prices": [650],
          "serves": "تكفي 3 أفراد",
          "note": ""
        },
        {
          "name": "صينية ميكس المحيط",
          "img": "trays/mohit.webp",
          "desc": "2 سمكة بوري سنجاري + 400 جم كابوريا مشوي + 6 حبات جمبري بترفلاي + 2 شوربة جمبري حمراء + مفروشة أرز",
          "prices": [650],
          "serves": "تكفي فردين",
          "note": ""
        },
        {
          "name": "صينية إديني قلبك",
          "img": "trays/edeeny.webp",
          "desc": "2 سمكة بلطي سنجاري + 1 سمكة بلطي زيت وليمون + 12 حبة جمبري مقلي + نص فيلية + 4 شوربة حمراء + مفروشة أرز",
          "prices": [900],
          "serves": "تكفي 4 أفراد",
          "note": ""
        },
        {
          "name": "صينية ميكس السعادة",
          "img": "trays/saada.webp",
          "desc": "2 سمكة بوري سنجاري + 8 حبات جمبري جامبو مقلي + 8 جمبري بيتر فلاي + نص فيلية + نص سبيط + نص جندوفلي خلطة + شوربة حمراء + مفروشة أرز",
          "prices": [1600],
          "serves": "تكفي 4 – 5 أفراد",
          "note": ""
        },
        {
          "name": "صينية دلعلووو",
          "img": "trays/dal3.webp",
          "desc": "2 سمكة بوري سنجاري + نص سبيط + 1 ك جمبري (نص مقلي + نص مشوي) + نص جندوفلي خلطة + 2 شوربة سي فود + 1 ك كابوريا + 3 شوربة حمراء + فرشة أرز",
          "prices": [2200],
          "serves": "تكفي 5 أفراد",
          "note": ""
        }
      ],
      "rows": []
    },
    {
      "id": "tagen",
      "page": "tagen.html",
      "title": "الطواجن",
      "cover": "tagen/mushakal.webp",
      "blurb": "طواجن جمبري وسي فود وملوخية بصوص أبيض أو أحمر.",
      "note": "طواجن فخار سخنة من الفرن",
      "cards": [
        {
          "name": "طاجن مشكل",
          "img": "tagen/mushakal.webp",
          "desc": "فيليه + جمبري + سبيط",
          "prices": [200],
          "serves": "",
          "note": ""
        },
        {
          "name": "طاجن ميكس سي فود",
          "img": "tagen/mix.webp",
          "desc": "كاليمارى + فيليه + جمبري + سبيط",
          "prices": [250],
          "serves": "",
          "note": ""
        },
        {
          "name": "طاجن سبيط",
          "img": "tagen/sobait.jpeg",
          "desc": "أبيض - أحمر",
          "prices": [150, 200],
          "serves": "",
          "note": ""
        },
        {
          "name": "طاجن جمبري",
          "img": "tagen/shrimp.webp",
          "desc": "أبيض - أحمر",
          "prices": [200, 250],
          "serves": "",
          "note": ""
        },
        /* الجزء السفلي: "img" فارغ = مساحة صورة فارغة. لإضافة صورة لاحقًا اكتب مسارها مثل "tagen/name.webp" داخل مجلد images */
        {
          "name": "طاجن سي فود",
          "img": "tagen/seafood.webp",
          "desc": "",
          "prices": [200],
          "serves": "",
          "note": "جندوفلي + فيلية + جمبري + سبيط",
          "lower": true
        },
        {
          "name": "طاجن ملوخيه بالجمبري",
          "img": "tagen/mlokia with gam.webp",
          "desc": "",
          "prices": [120],
          "serves": "",
          "note": "",
          "lower": true
        },
        {
          "name": "طاجن ملوخيه ساده",
          "img": "tagen/mlokhia.webp",
          "desc": "",
          "prices": [60],
          "serves": "",
          "note": "",
          "lower": true
        }
      ],
      "rows": []
    },
    {
      "id": "soups",
      "page": "soups.html",
      "title": "الشوربة",
      "cover": "categories/soup.webp",
      "blurb": "شوربة سي فود كريمة ومخلية وجمبري، وشوربة المحيط والعريس للمميزين.",
      "note": "شوربة سخنة بتتبيلة المحيط",
      "cards": [],
      "rows": [
        {
          "name": "شوربة سي فود كريمة",
          "prices": [150],
          "note": ""
        },
        {
          "name": "شوربة سي فود مخلية",
          "prices": [150],
          "note": ""
        },
        {
          "name": "شوربة جمبري",
          "prices": [150],
          "note": "صوص أبيض - أحمر"
        },
        {
          "name": "شوربة سي فود ايطالي",
          "prices": [160],
          "note": "صوص أحمر - مشروم"
        },
        {
          "name": "شوربة المحيط",
          "prices": [200],
          "note": ""
        },
        {
          "name": "شوربة العريس",
          "prices": [250],
          "note": "جمبري + سبيط + بطارخ + كابوريا + بلح"
        }
      ]
    },
   {
      "id": "fillet",
      "page": "fillet.html",
      "title": "الفيلية",
      "cover": "categories/fillet.webp",
      "blurb": "فلية قشر بياض وجزال وبلطي، مشوية أو مقلية على طلبك.",
      "note": "كل الأسعار حسب سعر اليوم",
      "cards": [
        {
          "name": "فلية قشر بياض",
          "img": "categories/bayad.webp",
          "desc": "مشوي أو مقلي على طلبك",
          "raw": 500,
          "ready": 550,
          "prices": null,
          "serves": "",
          "note": ""
        },
        {
          "name": "فلية جزال",
          "img": "categories/jzel.webp",
          "desc": "مشوي أو مقلي على طلبك",
          "raw": 380,
          "ready": 420,
          "prices": null,
          "serves": "",
          "note": ""
        },
        {
          "name": "فلية بلطي",
          "img": "categories/blty.webp",
          "desc": "مشوي أو مقلي على طلبك",
          "raw": 250,
          "ready": 300,
          "prices": null,
          "serves": "",
          "note": ""
        }
      ],
      "rows": []
    },
    {
      "id": "pasta",
      "page": "pasta.html",
      "title": "المكرونات",
      "cover": "categories/pasta.webp",
      "blurb": "مبقبقة جمبري ومكرونة واسباجتي بالجمبري والسي فود.",
      "note": "صوص أبيض أو أحمر",
      "cards": [
        {
          "name": "مبقبقة جمبري",
          "img": "categories/bkbk.webp",
          "desc": "",
          "prices": [300],
          "serves": "",
          "note": ""
        },
        {
          "name": "مكرونة جمبري",
          "img": "categories/macarona gambary.webp",
          "desc": "صوص أبيض",
          "prices": [150, 175, 200],
          "serves": "",
          "note": ""
        },
        {
          "name": "مكرونة جمبري",
          "img": "categories/gambary red.webp",
          "desc": "صوص أحمر",
          "prices": [150, 175, 200],
          "serves": "",
          "note": ""
        },
       
        {
          "name": "اسباجتي جمبري",
          "img": "categories/spag w.webp",
          "desc": "صوص أبيض",
          "prices": [150, 180],
          "serves": "",
          "note": ""
        },
        {
          "name": "اسباجتي جمبري",
          "img": "categories/spag r.webp",
          "desc": "صوص أحمر",
          "prices": [150, 180],
          "serves": "",
          "note": ""
        },
        {
          "name": "مكرونة سي فود",
          "img": "categories/mac sea.webp",
          "desc": "",
          "prices": [175, 200],
          "serves": "",
          "note": ""
        },
        {
          "name": "مكرونة سادة",
          "img": "categories/pasta w.webp",
          "desc": "صوص أبيض",
          "prices": [60, 80, 100],
          "serves": "",
          "note": ""
        },
        {
          "name": "مكرونة سادة",
          "img": "categories/pasta r.webp",
          "desc": "صوص أحمر",
          "prices": [60, 80, 100],
          "serves": "",
          "note": ""
        }
      ],
      "rows": []
    },
    {
      "id": "rice",
      "page": "rice.html",
      "title": "الأرز",
      "cover": "categories/rice.webp",
      "blurb": "صيادية وكاري وأرز بالجمبري والكبدة والمشكل.",
      "note": "أرز بأنواعه",
      "cards": [],
      "rows": [
        {
          "name": "أرز صيادية",
          "prices": [30, 40],
          "note": ""
        },
        {
          "name": "أرز كاري",
          "prices": [30, 40],
          "note": ""
        },
        {
          "name": "أرز خلطة سي فود",
          "prices": [35, 45],
          "note": ""
        },
        {
          "name": "أرز جمبري",
          "prices": [100, 140],
          "note": ""
        },
        {
          "name": "أرز فيليه",
          "prices": [90, 120],
          "note": ""
        },
        {
          "name": "أرز كبدة",
          "prices": [90, 120],
          "note": ""
        },
        {
          "name": "أرز مشكل",
          "prices": [130, 170],
          "note": "جمبري + سبيط + فيلية"
        }
      ]
    },
    {
      "id": "meals",
      "page": "meals.html",
      "title": "الوجبات",
      "cover": "categories/meals.webp",
      "blurb": "وجبات سريعة وشبعانة، ومعاها وجبة دلع كرشك.",
      "note": "وجبات كاملة مع الأرز",
      "cards": [
        {
          "name": "وجبة دلع كرشك",
          "img": "categories/meals.webp",
          "desc": "1 سمكة بلطي + 3 جمبري + 1 شوربة جمبري + أرز",
          "prices": [170],
          "serves": "",
          "note": ""
        }
      ],
      "rows": [
        {
          "name": "بلطي + أرز",
          "prices": [110],
          "note": ""
        },
        {
          "name": "جمبري + أرز",
          "prices": [260, 280],
          "note": ""
        },
        {
          "name": "فيلية + أرز",
          "prices": [95, 135],
          "note": ""
        },
        {
          "name": "كبده + أرز",
          "prices": [90, 130],
          "note": ""
        }
      ]
    },
    {
      "id": "sandwiches",
      "page": "sandwiches.html",
      "title": "السندوتشات",
      "cover": "categories/sandwich.webp",
      "blurb": "سندوتشات جمبري ومخ وكبده وفيليه.",
      "note": "سندوتشات سخنة",
      "cards": [],
      "rows": [
        {
          "name": "جمبري",
          "prices": [75, 90, 100],
          "note": ""
        },
        {
          "name": "مخ",
          "prices": [80, 90, 100],
          "note": ""
        },
        {
          "name": "كبده",
          "prices": [40, 50, 60],
          "note": ""
        },
        {
          "name": "فيليه",
          "prices": [50, 60, 70],
          "note": ""
        }
      ]
    },
    {
      "id": "liver-brain",
      "page": "liver-brain.html",
      "title": "الكبده والمخ",
      "cover": "categories/liver.webp",
      "blurb": "كبده رده ومخ ومشكل كبده ومخ.",
      "note": "أطباق الكبده والمخ",
      "cards": [],
      "rows": [
        {
          "name": "المخ",
          "prices": [850],
          "note": ""
        },
        {
          "name": "كبده رده",
          "prices": [420],
          "note": ""
        },
        {
          "name": "مشكل كبده ومخ",
          "prices": [620],
          "note": ""
        }
      ]
    },
    {
      "id": "salads",
      "page": "salads.html",
      "title": "السلطات",
      "cover": "categories/salad.webp",
      "blurb": "طحينة ومخللات وسلطات طازجة تكمّل الوجبة.",
      "note": "سلطات ومخللات",
      "cards": [],
      "rows": [
        {
          "name": "سلطة طماطم",
          "prices": [20],
          "note": ""
        },
        {
          "name": "سلطة طرشات",
          "prices": [25],
          "note": ""
        },
        {
          "name": "باذنجان مخلل",
          "prices": [20],
          "note": ""
        },
        {
          "name": "بابا غنوج",
          "prices": [20],
          "note": ""
        },
        {
          "name": "خيار مخلل",
          "prices": [20],
          "note": ""
        },
        {
          "name": "طماطم متبله",
          "prices": [20],
          "note": ""
        },
        {
          "name": "بصل شرايح",
          "prices": [20],
          "note": ""
        },
        {
          "name": "بطاطس مخلل",
          "prices": [20],
          "note": ""
        }
      ]
    }
  ]
};

/* 3. منطق التطبيق والتنقل والبحث */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement, body = document.body;

  /* ---------- القائمة في الموبايل ---------- */
  var header = $('.site-header'), burger = $('#burger');
  function setNav(open) {
    if (!header || !burger) return;
    header.classList.toggle('nav-open', open);
    burger.setAttribute('aria-expanded', String(open));
  }
  if (burger) {
    burger.addEventListener('click', function () { setNav(!header.classList.contains('nav-open')); });
    $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { setNav(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setNav(false); });
    document.addEventListener('click', function (e) { if (header && !header.contains(e.target)) setNav(false); });
  }

  /* ---------- زر الرجوع للأعلى ---------- */
  var topBtn = $('#top');
  if (topBtn) {
    var onScroll = function () { topBtn.classList.toggle('show', window.scrollY > 500); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  /* ---------- تفاعل اللوجو: توهج هادي عند اللمس/الضغط ---------- */
  var heroLogo = $('.hero-logo');
  if (heroLogo) {
    heroLogo.addEventListener('pointerdown', function () {
      heroLogo.classList.remove('is-glow');
      void heroLogo.offsetWidth;
      heroLogo.classList.add('is-glow');
    }, { passive: true });
    heroLogo.addEventListener('animationend', function () { heroLogo.classList.remove('is-glow'); });
  }

  /* ---------- أدوات المنيو ---------- */
  var M = window.MENU;
  if (!M) return;

  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  };
  var norm = function (s) {
    return String(s)
      .toLowerCase()
      .replace(/[ً-ْـ]/g, '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه');
  };
  var price = function (p) {
    return p && p.length
      ? '<span class="p">' + p.join(' – ') + ' <small>جنيه</small></span>'
      : '<span class="p today">' + M.todayLabel + '</span>';
  };
  var fishCell = function (val, label, showLabel) {
    var sub = showLabel ? '<small class="fish-sub">' + label + '</small>' : '';
    return val != null
      ? '<span class="fish-col">' + sub + '<span class="p">' + val + ' <small>جنيه</small></span></span>'
      : '<span class="fish-col">' + sub + '<span class="p fish-na" aria-label="غير محدد">—</span></span>';
  };
  var fishPrices = function (r, showLabels) {
    return '<span class="fish-cols">' +
      fishCell(r.raw, 'ني', showLabels) +
      fishCell(r.ready, 'جاهز', showLabels) +
      '</span>';
  };
  var rowH = function (r, cat) {
    var isFishSplit = r.raw != null || r.ready != null;
    var priceHtml = isFishSplit ? fishPrices(r, Boolean(cat)) : price(r.prices);
    return '<li class="row" data-s="' + esc(norm(r.name + ' ' + (r.note || '') + (cat ? ' ' + cat.title : ''))) + '">' +
      '<span class="n">' + esc(r.name) + (cat ? '<a href="#' + cat.id + '" data-route="' + cat.id + '">' + esc(cat.title) + '</a>' : '') +
      (r.note ? '<small>' + esc(r.note) + '</small>' : '') + '</span><span class="dots" aria-hidden="true"></span>' + priceHtml + '</li>';
  };
 var cardH = function (c) {
    var isFishSplit = c.raw != null || c.ready != null;
    var priceHtml = isFishSplit ? fishPrices(c, true) : price(c.prices);
    return '<article class="card" data-s="' + esc(norm(c.name + ' ' + c.desc + ' ' + (c.note || ''))) + '">' +
      '<div class="ph">' + (c.img ? '<img src="images/' + c.img + '" alt="' + esc(c.name) + '" loading="lazy" width="420" height="315">' : '') + '</div>' +
      '<div class="bd"><h3>' + esc(c.name) + '</h3><p class="desc">' + esc(c.desc) + (c.note ? (c.desc ? ' — ' : '') + esc(c.note) : '') + '</p>' +
      '<div class="ft">' + (c.serves ? '<span class="tagl">' + esc(c.serves) + '</span>' : '<span></span>') + priceHtml + '</div></div></article>';
  };
  var catCardH = function (c) {
    var totalItems = c.cards.length + c.rows.length;
    return '<a class="cat" href="#' + c.id + '" data-route="' + c.id + '">' +
      '<div class="ph"><img src="images/' + c.cover + '" alt="' + esc(c.title) + '" loading="lazy" width="280" height="176"></div>' +
      '<h3>' + esc(c.title) + '<small>' + totalItems + ' صنف</small></h3>' +
      '<p>' + esc(c.blurb) + '</p>' +
      '<span class="more">شوف الأصناف ‹</span></a>';
  };

  /* بناء بطاقات الأقسام في الرئيسية وصفحة المنيو */
  var catCardsMarkup = M.categories.map(catCardH).join('');
  var homeCatGrid = $('#home-cat-grid');
  var menuCatGrid = $('#cat-grid');
  if (homeCatGrid) homeCatGrid.innerHTML = catCardsMarkup;
  if (menuCatGrid) menuCatGrid.innerHTML = catCardsMarkup;

  /* بناء شريط التبويبات في صفحة الأقسام */
  var tabsNav = $('#cat-tabs');
  if (tabsNav) {
    tabsNav.innerHTML = M.categories.map(function (c) {
      return '<a href="#' + c.id + '" data-route="' + c.id + '" data-tab="' + c.id + '">' + esc(c.title) + '</a>';
    }).join('');
  }

  /* البحث الشامل في صفحة المنيو */
  var gq = $('#gq'), res = $('#results');
  if (gq && res && menuCatGrid) {
    var list = [];
    M.categories.forEach(function (c) {
      c.cards.concat(c.rows).forEach(function (r) { list.push(rowH(r, c)); });
    });
    res.innerHTML = '<div class="panel"><ul class="rows">' + list.join('') + '</ul></div><p class="empty" id="gnone" hidden>مفيش صنف بالاسم ده — جرّب كلمة تانية.</p>';
    var gItems = $$('.row', res), gnone = $('#gnone');
    gq.addEventListener('input', function () {
      var k = norm(gq.value.trim()), n = 0, on = k.length > 0;
      menuCatGrid.hidden = on;
      res.hidden = !on;
      gItems.forEach(function (el) {
        var ok = el.dataset.s.indexOf(k) > -1;
        el.hidden = !ok;
        if (ok) n++;
      });
      if (gnone) gnone.hidden = n > 0 || !on;
    });
  }

  /* البحث داخل صفحة القسم الحالي */
  var q = $('#q'), none = $('#none'), cnt = $('#count'), box = $('#items');
  var currentCatItems = [];
  if (q && box) {
    q.addEventListener('input', function () {
      var k = norm(q.value.trim()), n = 0;
      currentCatItems.forEach(function (el) {
        var ok = !k || el.dataset.s.indexOf(k) > -1;
        el.hidden = !ok;
        if (ok) n++;
      });
      var fh = $('.fish-head', box);
      if (fh) fh.hidden = n === 0;
      if (none) none.hidden = n > 0;
      if (cnt) cnt.textContent = n + ' صنف';
    });
  }

  /* عرض قسم محدد */
  function renderCategory(catId) {
    var idx = -1;
    for (var i = 0; i < M.categories.length; i++) {
      if (M.categories[i].id === catId) { idx = i; break; }
    }
    if (idx === -1) return false;

    var cat = M.categories[idx];
    var prevCat = M.categories[(idx - 1 + M.categories.length) % M.categories.length];
    var nextCat = M.categories[(idx + 1) % M.categories.length];

    document.title = cat.title + ' | أسماك المحيط';
    body.dataset.page = 'menu';
    body.dataset.cat = cat.id;

    var crumb = $('#cat-crumb'), title = $('#cat-title'), blurb = $('#cat-blurb'), chip = $('#cat-chip'), cover = $('#cat-cover');
    if (crumb) crumb.textContent = cat.title;
    if (title) title.textContent = cat.title;
    if (blurb) blurb.textContent = cat.blurb;
    if (chip) chip.textContent = cat.note;
    if (cover) {
      cover.src = 'images/' + cat.cover;
      cover.alt = cat.title;
    }

    $$('#cat-tabs a').forEach(function (a) {
      if (a.dataset.tab === cat.id) {
        a.setAttribute('aria-current', 'page');
        try { a.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }); } catch (e) {}
      } else {
        a.removeAttribute('aria-current');
      }
    });

    var html = '';
    var upCards = cat.cards.filter(function (c) { return !c.lower; });
    var lowCards = cat.cards.filter(function (c) { return c.lower; });
    if (upCards.length) html += '<div class="cards">' + upCards.map(cardH).join('') + '</div>';
    if (lowCards.length) html += '<div class="cards">' + lowCards.map(cardH).join('') + '</div>';
    var fishHeadCol = '<div class="fish-head-col"><span>الصنف</span><span class="fish-cols"><span>ني</span><span>جاهز</span></span></div>';
    var hasSplitCols = cat.rows.some(function (r) { return r.raw != null || r.ready != null; });
    var fishHead = hasSplitCols ? '<div class="fish-head" aria-hidden="true">' + fishHeadCol + fishHeadCol + '</div>' : '';
    if (cat.rows.length) html += '<div class="panel">' + fishHead + '<ul class="rows">' + cat.rows.map(function (r) { return rowH(r); }).join('') + '</ul></div>';
    if (box) box.innerHTML = html;

    currentCatItems = box ? $$('[data-s]', box) : [];
    if (q) {
      q.value = '';
      q.placeholder = 'ابحث في ' + cat.title + '…';
    }
    var qLabel = $('#q-label');
    if (qLabel) qLabel.textContent = 'ابحث في ' + cat.title;
    if (none) none.hidden = true;
    if (cnt) cnt.textContent = currentCatItems.length + ' صنف';

    var multiNote = $('#multi-note');
    if (multiNote) {
      var hasMulti = cat.cards.concat(cat.rows).some(function (item) {
        return item.prices && item.prices.length > 1;
      });
      multiNote.hidden = !hasMulti;
    }

    var prevBtn = $('#prev-cat'), nextBtn = $('#next-cat');
    if (prevBtn) {
      prevBtn.href = '#' + prevCat.id;
      prevBtn.dataset.route = prevCat.id;
      prevBtn.textContent = '› ' + prevCat.title;
    }
    if (nextBtn) {
      nextBtn.href = '#' + nextCat.id;
      nextBtn.dataset.route = nextCat.id;
      nextBtn.textContent = nextCat.title + ' ‹';
    }
    return true;
  }

  /* نظام التنقل بين الصفحات داخل الملف */
  var views = {
    home: $('#view-home'),
    menu: $('#view-menu'),
    category: $('#view-category'),
    about: $('#view-about'),
    contact: $('#view-contact'),
    '404': $('#view-404')
  };

  var titles = {
    home: 'أسماك المحيط – طعم يشدك | المنيو الإلكتروني',
    menu: 'المنيو | أسماك المحيط',
    about: 'من نحن | أسماك المحيط',
    contact: 'تواصل معنا | أسماك المحيط',
    '404': 'الصفحة غير موجودة | أسماك المحيط'
  };

  function showView(routeName, skipScroll) {
    var cleanRoute = (routeName || 'home').replace(/^#/, '').split('?')[0].replace(/\.html$/, '');
    if (cleanRoute === '' || cleanRoute === 'index') cleanRoute = 'home';

    Object.keys(views).forEach(function (k) {
      if (views[k]) views[k].hidden = true;
    });

    var navSection = 'home';
    if (cleanRoute === 'home') {
      if (views.home) views.home.hidden = false;
      document.title = titles.home;
      body.dataset.page = 'home';
      body.dataset.cat = '';
      navSection = 'home';
    } else if (cleanRoute === 'menu') {
      if (views.menu) views.menu.hidden = false;
      document.title = titles.menu;
      body.dataset.page = 'menu';
      body.dataset.cat = '';
      navSection = 'menu';
      if (gq) {
        gq.value = '';
        if (menuCatGrid) menuCatGrid.hidden = false;
        if (res) res.hidden = true;
      }
    } else if (cleanRoute === 'about') {
      if (views.about) views.about.hidden = false;
      document.title = titles.about;
      body.dataset.page = 'about';
      body.dataset.cat = '';
      navSection = 'about';
    } else if (cleanRoute === 'contact') {
      if (views.contact) views.contact.hidden = false;
      document.title = titles.contact;
      body.dataset.page = 'contact';
      body.dataset.cat = '';
      navSection = 'contact';
      afterContact();
    } else if (renderCategory(cleanRoute)) {
      if (views.category) views.category.hidden = false;
      navSection = 'menu';
    } else {
      if (views['404']) views['404'].hidden = false;
      document.title = titles['404'];
      body.dataset.page = 'home';
      body.dataset.cat = '';
      navSection = '';
    }

    $$('#nav a').forEach(function (a) {
      if (a.dataset.page === navSection) {
        a.setAttribute('aria-current', 'page');
      } else {
        a.removeAttribute('aria-current');
      }
    });

    if (!skipScroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  window.addEventListener('hashchange', function () {
    showView(location.hash, false);
  });

  /* نموذج التواصل */
  var contactForm = $('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var s = $('#sent');
      if (location.protocol.indexOf('http') === 0 && location.hostname.indexOf('netlify') > -1) {
        var formData = new FormData(contactForm);
        fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(formData).toString()
        }).catch(function () {});
      }
      if (s) s.hidden = false;
      contactForm.reset();
    });
  }

  function afterContact() {
    var s = $('#sent');
    if (s && /[?&]sent=1/.test(location.href)) s.hidden = false;
  }

  /* تشغيل المسار الأولي عند فتح الصفحة */
  showView(location.hash || 'home', true);
})();