// Shared catalogue for the storefront and order builder. Fixed prices; stock as of 2026-09-22.
window.VARGI_SHOP_PREORDER = {
  timing: 'Изготовление — ориентировочно 1–2 месяца после набора партии.',
  deposit: 'Предоплата — 50% после подтверждения заказа.'
};

window.VARGI_SHOP = [
  {
    "name": "Футболка «Классика»",
    "desc": "Плотный высококачественный <strong>турецкий хлопок</strong> — мягкий, приятный к телу, сохраняющий форму и вид.",
    "material": "100% турецкий хлопок",
    "price": "3 990 ₽",
    "img": "/assets/vargi-shirt-classic-2026.jpg",
    "available": true,
    "id": "shirt-classic",
    "basePrice": 3990,
    "sizeKind": "clothing",
    "stock": {
      "S": 6,
      "M": 9,
      "L": 4
    },
    "category": "cotton"
  },
  {
    "name": "Футболка «Белая классика»",
    "desc": "Плотный высококачественный <strong>турецкий хлопок</strong> — мягкий, приятный к телу, сохраняющий форму и вид.",
    "material": "100% турецкий хлопок",
    "price": "3 990 ₽",
    "img": "/assets/vargi-shirt-white-classic-2026.jpg",
    "available": true,
    "id": "shirt-white-classic",
    "basePrice": 3990,
    "sizeKind": "clothing",
    "stock": {
      "S": 3,
      "M": 5,
      "L": 3
    },
    "category": "cotton"
  },
  {
    "name": "Футболка «Стая держит темп»",
    "desc": "Плотный высококачественный <strong>турецкий хлопок</strong> — мягкий, приятный к телу, сохраняющий форму и вид.",
    "material": "100% турецкий хлопок",
    "price": "3 990 ₽",
    "img": "/assets/vargi-shirt-pack-keeps-pace-2026.jpg",
    "available": true,
    "id": "shirt-pack-tempo",
    "basePrice": 3990,
    "sizeKind": "clothing",
    "stock": {
      "S": 6,
      "M": 8,
      "L": 4
    },
    "category": "cotton"
  },
  {
    "bg": "#FFFFFF",
    "name": "Спортивная футболка «Север внутри»",
    "desc": "Лёгкая. Эластичная. Дышащая.<br>Произведена из высокотехнологичного функционального материала, быстро отводит влагу, поддерживает комфортную температуру тела.",
    "material": "90% полиэстер · 10% эластан",
    "price": "3 400 ₽",
    "img": "/assets/shop-sport-sever-vnutri-2026.webp",
    "imageFormat": "landscape",
    "available": true,
    "id": "shirt-sport-sever",
    "basePrice": 3400,
    "sizeKind": "clothing",
    "stock": {
      "XS": 3,
      "S": 10
    },
    "category": "training"
  },
  {
    "bg": "#111111",
    "name": "Тренировочная футболка «Минимализм»",
    "desc": "Лёгкая. Эластичная. Дышащая.<br>Произведена из высокотехнологичного функционального материала, быстро отводит влагу, поддерживает комфортную температуру тела.",
    "material": "90% полиэстер · 10% эластан",
    "price": "3 400 ₽",
    "img": "/assets/shop-training-minimalism-black-2026.webp",
    "imageFormat": "landscape",
    "available": true,
    "id": "shirt-training-minimal",
    "basePrice": 3400,
    "sizeKind": "clothing",
    "stock": {
      "S": 5,
      "M": 5
    },
    "category": "training"
  },
  {
    "name": "Гоночная шапочка ВАРГИ",
    "shortDesc": "Чёрная лыжная шапочка с ледяной руной спереди. Для тренировок и гонок.",
    "desc": "Гоночная шапочка для тренировок на лыжне и марафонских стартов. Спереди — бело-голубая руна ВАРГИ, сзади — чистый чёрный цвет. Для подбора размера укажите обхват головы в сантиметрах.",
    "price": "1 450 ₽",
    "img": "/assets/shop/race-hat.webp",
    "available": false,
    "id": "race-hat",
    "basePrice": 1450,
    "sizeKind": "cap",
    "sizeInputMode": "decimal",
    "preorder": true,
    "category": "caps"
  },
  {
    "bg": "#111111",
    "name": "Кепка «Прямой козырёк»",
    "desc": "Чёрная. Прямой козырёк, герб ВАРГИ спереди и девиз «Стая держит темп» сзади.",
    "price": "2 500 ₽",
    "img": "/assets/shop-cap-straight-clean-v2-2026.webp",
    "imageFormat": "landscape",
    "available": false,
    "id": "cap-straight",
    "basePrice": 2500,
    "sizeKind": "cap",
    "preorder": true,
    "category": "caps"
  },
  {
    "bg": "#111111",
    "name": "Кепка «Спортивная классика»",
    "desc": "Чёрная. Классический изогнутый козырёк, герб ВАРГИ спереди и девиз «Стая держит темп» сзади.",
    "price": "2 500 ₽",
    "img": "/assets/shop-cap-classic-clean-v2-2026.webp",
    "imageFormat": "landscape",
    "available": false,
    "id": "cap-classic",
    "basePrice": 2500,
    "sizeKind": "cap",
    "preorder": true,
    "category": "caps"
  },
  {
    "name": "Лыжный гоночный костюм",
    "desc": "Раздельный лыжный гоночный костюм стаи.",
    "price": "13 900 ₽",
    "img": "/assets/shop-race-suit-front-back-2026.webp",
    "available": false,
    "id": "race-suit",
    "basePrice": 13900,
    "sizeKind": "clothing",
    "preorder": true,
    "batchNote": "Для запуска партии обычно нужно 7–8 заказов на гоночные костюмы.",
    "category": "racing"
  },
  {
    "name": "Облегчённый тренировочный пуховик ВАРГИ",
    "shortDesc": "Короткая куртка с капюшоном для лыжных тренировок в холодную погоду и зимних прогулок.",
    "desc": "Облегчённый пуховик для лыжных тренировок при низких температурах. Короткий крой удобен в движении, а в дни без лыж куртку можно носить на прогулку.<br><br>На груди — ледяная руна, на спине — пять волков под горными вершинами. Синие и белые горные линии продолжаются по низу куртки и на рукавах.",
    "price": "15 000 ₽",
    "img": "/assets/shop/light-training-jacket.webp",
    "available": false,
    "id": "light-training-jacket",
    "basePrice": 15000,
    "sizeKind": "clothing",
    "preorder": true,
    "category": "outerwear"
  },
  {
    "name": "Удлинённая зимняя куртка «Север внутри»",
    "shortDesc": "Чёрная стёганая куртка с капюшоном и утеплителем из синтепона. На спине — ледяные глаза волка и девиз «Север внутри».",
    "desc": "Для морозного утра перед стартом, первых минут после финиша и тех, кто болеет за стаю у трассы. Чёрная стёганая куртка с утеплителем из синтепона закрывает бёдра. Высокий воротник и капюшон прикрывают шею и голову, а в боковые карманы на молнии можно убрать перчатки.<br><br>Фирменная графика нанесена сублимационной печатью на плотную ткань верха. На груди — лапа и надпись «ВАРГИ», на спине — ледяные глаза волка и девиз стаи: «Север внутри».<br><br><strong>Температурный ориентир от производителя — до −30 °C.</strong> Комфорт зависит от ветра, уровня активности и одежды под курткой.",
    "price": "18 000 ₽",
    "img": "/assets/shop-winter-jacket-vargi.webp",
    "available": false,
    "id": "down-jacket",
    "basePrice": 18000,
    "sizeKind": "clothing",
    "preorder": true,
    "category": "outerwear"
  },
  {
    "name": "Разминочный костюм",
    "desc": "Куртка и брюки в фирменном дизайне ВАРГИ — горы, волки и ледяной синий.",
    "price": "22 000 ₽",
    "img": "/assets/shop-warmup-suit-front-back-2026.webp",
    "available": false,
    "id": "warmup-suit",
    "basePrice": 22000,
    "sizeKind": "clothing",
    "preorder": true,
    "category": "warmup"
  },
  {
    "name": "Бафф ВАРГИ",
    "desc": "Цену и наличие уточним по запросу.",
    "price": "По запросу",
    "img": "",
    "soon": true,
    "id": "hat-buff",
    "category": "upcoming"
  }
];

window.VARGI_SHOP_CATEGORIES = [
  {
    "id": "cotton",
    "title": "Хлопковые футболки",
    "preview": "shirt-classic"
  },
  {
    "id": "training",
    "title": "Тренировочные футболки",
    "preview": "shirt-sport-sever"
  },
  {
    "id": "caps",
    "title": "Шапки и кепки",
    "preview": "race-hat"
  },
  {
    "id": "racing",
    "title": "Гоночные костюмы",
    "preview": "race-suit"
  },
  {
    "id": "warmup",
    "title": "Разминочные костюмы",
    "preview": "warmup-suit"
  },
  {
    "id": "outerwear",
    "title": "Зимние куртки",
    "preview": "light-training-jacket"
  }
];
