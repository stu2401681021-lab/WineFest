const festivalLocations = [
    {
        id: "balabanov",
        name: "Балабанова къща",
        address: "Стария град, Пловдив",
        description: "Възрожденска къща с характерна архитектура и атмосфера.",
        coords: [42.1495, 24.7520]
    },
    {
        id: "hindliyan",
        name: "Къща Хиндлиян",
        address: "Стария град, Пловдив",
        description: "Една от емблематичните възрожденски къщи в Пловдив.",
        coords: [42.1490, 24.7510]
    },
    {
        id: "lamartine",
        name: "Къща Ламартин",
        address: "Стария град, Пловдив",
        description: "Историческа къща в архитектурния резерват.",
        coords: [42.1478, 24.7530]
    },
    {
        id: "ethnographic",
        name: "Регионален етнографски музей",
        address: "ул. Д-р Стоян Чомаков 2, Пловдив",
        description: "Куюмджиевата къща – една от забележителностите на Стария град.",
        coords: [42.1498, 24.7540]
    },
    {
        id: "stambolyan",
        name: "Къща Стамболян",
        address: "Стария град, Пловдив",
        description: "Възрожденска къща с богата история.",
        coords: [42.1470, 24.7545]
    }
];


const participantsData = [
    {
        id: 1,
        name: "Росалеа",
        category: "Вино",
        description: "Винарна от с. Шишманово, регион Сакар. Създадена през 2016 г. от чешкия инвеститор Петър Белец. Отглежда 100 декара лозя със сортове Каберне Совиньон, Каберне Фран, Сира, Шардоне, Мавруд и Рубин. Всяко вино разказва история за връзката между човека и природата.",
        locationId: "balabanov",
        locationName: "Балабанова къща",
        votes: 0,
        image: "images/Rosalea-4 - Denitsa Toneva (1).jpg",
        website: "http://rosaleawine.com/",
        facebook: "https://www.facebook.com/Rosaleawine",
        instagram: "https://www.instagram.com/rosaleawine/",
        youtube: "https://www.youtube.com/channel/UCGTbU6OBN3euF5_If1z3Htg"
    },
    {
        id: 2,
        name: "Ресторант Алафрангите",
        category: "Гурме и ресторанти",
        description: "Ресторант, разположен в автентична пловдивска възрожденска къща от началото на XVIII век. Разполага с три самостоятелни зали с общо 50 места и лятна градина със 80 места. Предлага изискани блюда, специалитети и класически музикални изпълнения на живо.",
        locationId: "hindliyan",
        locationName: "Къща Хиндлиян",
        votes: 0,
        image: "images/rest21.jpg",
        website: "https://www.alafrangite.eu/index.php/ресторант"
    },
    {
        id: 3,
        name: "Вила Юстина",
        category: "Вино",
        description: "Винарска изба, създадена през 2006 г. в с. Устина, на 26 км от Пловдив. Произвежда висококачествени тихи и пенливи вина от собствени лозя. Предлага винен туризъм и хотелски комплекс Юстина Вилас. Мотото на избата е „Емоция в бутилка“.",
        locationId: "lamartine",
        locationName: "Къща Ламартин",
        votes: 0,
        image: "images/DSC_3794-min-scaled.jpg",
        website: "https://villayustina.com/",
        facebook: "https://www.facebook.com/VillaYustina/",
        instagram: "https://www.instagram.com/villa_yustina_winery/"
    },
    {
        id: 4,
        name: "Селски мезета",
        category: "Месни деликатеси",
        description: "Продукти от семейната ферма, създадени с внимание към качеството и традиционния вкус. Основната идея е продуктите да достигат директно от семейната ферма до трапезата на потребителите.",
        locationId: "ethnographic",
        locationName: "Регионален етнографски музей",
        votes: 0,
        image: "images/a77f90f20277d470944c788e0e266227_collage_450.jpg",
        facebook: "https://www.facebook.com/BoyadzhievFarm/"
    },
    {
        id: 5,
        name: "Енергия от ядки",
        category: "Ядки и снаксове",
        description: "Проект на производителя на ядки ВАЛНУТС ЕООД. Създава 100% натурални тахани и вкусни ядкови кремове. Продуктите са здравословна алтернатива на традиционните шоколадови кремове.",
        locationId: "stambolyan",
        locationName: "Къща Стамболян",
        votes: 0,
        image: "images/KOKO БАДЕМ - Росен Недев (1).jpg",
        website: "https://valnuts.bg/",
        facebook: "https://www.facebook.com/valnuts.bg",
        instagram: "https://www.instagram.com/energyfromnuts/"
    },
    {
        id: 6,
        name: "УНИТЕМП",
        category: "Месни деликатеси",
        description: "Български производител и доставчик на фермерско прясно месо с контрол от фермата до крайния потребител. Предлага кулинарни продукти в буркани и месни снаксове AMMI, произведени от натурални съставки.",
        locationId: "balabanov",
        locationName: "Балабанова къща",
        votes: 0,
        image: "images\OIP (1).webp",
        website: "https://www.unimeat.eu/",
        facebook: "https://www.facebook.com/snackNmove",
        instagram: "https://www.instagram.com/snackNmove/",
        youtube: "https://www.youtube.com/channel/UCbuccTVZksohzixfbM8mfPA"
    },
    {
        id: 7,
        name: "Чародейци",
        category: "Гурме и ресторанти",
        description: "Предлага екстравагантни, здравословни и диабетични продукти със земна ябълка (топинамбур).",
        locationId: "hindliyan",
        locationName: "Къща Хиндлиян",
        votes: 0,
        image: "images/файл за изтегляне.webp",
        website: "http://www.charodeizi-topinambur.com",
        instagram: "https://instagram.com/actdd?utm_medium=copy_link"
    },
    {
        id: 8,
        name: "Винарска изба Двор №1",
        category: "Вино",
        description: "Винарска изба в гр. Перущица, създадена през 2014 г. Вината включват бели, червени и розе селекции. Избата разполага с модерно оборудване и произвежда къси серии млади плодови вина. Нейният девиз е „Вино за нас“.",
        locationId: "lamartine",
        locationName: "Къща Ламартин",
        votes: 0,
        image: "images/X64A8844_2.jpg",
        facebook: "https://www.facebook.com/profile.php?id=100008596961541"
    }
];