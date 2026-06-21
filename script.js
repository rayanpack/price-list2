// ============================================
// DATA (من ملف الـ Excel)
// ============================================
const defaultProducts = [
    // الاسترتش
    { id: 1, name: 'كينج 30 سم', price: 0, category: 'استرتش', quantity: '2 رول' },
    { id: 2, name: 'كينج 35 سم', price: 0, category: 'استرتش', quantity: '2 رول' },
    { id: 3, name: 'كينج 40 سم', price: 0, category: 'استرتش', quantity: '2 رول' },
    { id: 4, name: 'كينج جامبو 30 سم', price: 0, category: 'استرتش', quantity: '1 رول' },
    { id: 5, name: 'كينج جامبو 35 سم', price: 0, category: 'استرتش', quantity: '1 رول' },
    { id: 6, name: 'كينج جامبو 40 سم', price: 0, category: 'استرتش', quantity: '1 رول' },
    { id: 7, name: 'لورد 30 سم', price: 0, category: 'استرتش', quantity: '2 رول' },
    { id: 8, name: 'لورد 35 سم', price: 0, category: 'استرتش', quantity: '2 رول' },
    { id: 9, name: 'لورد 40 سم', price: 0, category: 'استرتش', quantity: '2 رول' },
    { id: 10, name: 'لورد حامبو 30 سم', price: 0, category: 'استرتش', quantity: 'رول 1' },
    { id: 11, name: 'لورد جامبو 35 سم', price: 0, category: 'استرتش', quantity: 'رول1' },
    { id: 12, name: 'لورد جامبو 40 سم', price: 0, category: 'استرتش', quantity: 'رول 1' },
    { id: 13, name: 'تفاحه جامبو 30سم', price: 0, category: 'استرتش', quantity: '1 رول' },
    { id: 14, name: 'تفاحه جامبو35سم', price: 0, category: 'استرتش', quantity: 'رول 1' },
    { id: 15, name: 'منزلي 450 جرام', price: 0, category: 'استرتش', quantity: '20 رول' },
    { id: 16, name: 'منزلي 650 جرام', price: 0, category: 'استرتش', quantity: '20 رول' },
    
    // اكواب ورقية
    { id: 17, name: 'كوب 4 البدايه', price: 0, category: 'الاكواب الورقية', quantity: '1000' },
    { id: 18, name: 'كوب 4 سينا باك', price: 0, category: 'الاكواب الورقية', quantity: '1000' },
    { id: 19, name: 'كوب 4 فايف ستار', price: 0, category: 'الاكواب الورقية', quantity: '1000' },
    { id: 20, name: 'كوب 4 تراي باك', price: 0, category: 'الاكواب الورقية', quantity: '1000' },
    { id: 21, name: 'كوب 6.5 البدايه', price: 0, category: 'الاكواب الورقية', quantity: '1000' },
    { id: 22, name: 'كوب6.5 سينا باك', price: 0, category: 'الاكواب الورقية', quantity: '1000' },
    { id: 23, name: 'كوب 6.5  فايف ستار', price: 0, category: 'الاكواب الورقية', quantity: '1000' },
    { id: 24, name: 'كوب 6.5 تراي باك', price: 0, category: 'الاكواب الورقية', quantity: '1000' },
    { id: 25, name: 'كوب 7 البدايه', price: 0, category: 'الاكواب الورقية', quantity: '1000' },
    { id: 26, name: 'كوب 7 سينا باك', price: 0, category: 'الاكواب الورقية', quantity: '1000' },
    { id: 27, name: 'كوب 7 فايف ستار', price: 0, category: 'الاكواب الورقية', quantity: '1000' },
    { id: 28, name: 'كوب 7 تراي باك', price: 0, category: 'الاكواب الورقية', quantity: '1000' },
    { id: 29, name: 'كوب 7 اوزون', price: 0, category: 'الاكواب الورقية', quantity: '1000' },
    { id: 30, name: 'كوب 8 البدايه', price: 0, category: 'الاكواب الورقية', quantity: '1000' },
    { id: 31, name: 'كوب 8 سينا باك', price: 0, category: 'الاكواب الورقية', quantity: '1000' },
    { id: 32, name: 'كوب 8 فايف ستار', price: 0, category: 'الاكواب الورقية', quantity: '1000' },
    { id: 33, name: 'كوب 8 تراي باك', price: 0, category: 'الاكواب الورقية', quantity: '1000' },
    { id: 34, name: 'كوب 8 اوزون', price: 0, category: 'الاكواب الورقية', quantity: '1000' },
    { id: 35, name: 'كوب 9 البدايه', price: 0, category: 'الاكواب الورقية', quantity: '1000' },
    { id: 36, name: 'كوب 9 سينا باك', price: 0, category: 'الاكواب الورقية', quantity: '1000' },
    { id: 37, name: 'كوب 9 تراي باك', price: 0, category: 'الاكواب الورقية', quantity: '1000' },
    { id: 38, name: 'كوب 9 اوزون', price: 0, category: 'الاكواب الورقية', quantity: '1000' },
    { id: 39, name: 'كوب 12 فايف ستار', price: 0, category: 'الاكواب الورقية', quantity: '1000' },
    
    // الشوربة
    { id: 40, name: 'شوربه 390 (12 اونز) الروان', price: 900, category: 'الشورية', quantity: '1000' },
    { id: 41, name: 'شوربه 520 (16 اونز) الروان', price: 970, category: 'الشورية', quantity: '1000' },
    { id: 42, name: 'شوربه 15 اونز', price: 940, category: 'الشورية', quantity: '600' },
    { id: 43, name: 'شوربه 20 اونز (500 مللي)', price: 1000, category: 'الشورية', quantity: '600' },
    { id: 44, name: 'شوربه 25 اونز', price: 1100, category: 'الشورية', quantity: '600' },
    { id: 45, name: 'شوربه 30 اونز (750 مللي)', price: 1150, category: 'الشورية', quantity: '600' },
    { id: 46, name: 'علبه 36 اونز (1100 مللي)', price: 1400, category: 'الشورية', quantity: '600' },
    { id: 47, name: 'شوربه 40 اونز', price: 980, category: 'الشورية', quantity: '300' },
    { id: 48, name: 'غطاء مقاس 15/20/25/30', price: 685, category: 'الشورية', quantity: '600' },
    { id: 49, name: 'غطاء مقاس 390', price: 675, category: 'الشورية', quantity: '1000' },
    { id: 50, name: 'غطاء مقاس 520', price: 695, category: 'الشورية', quantity: '1000' },
    { id: 51, name: 'غطاء مقاس 36', price: 860, category: 'الشورية', quantity: '600' },
    { id: 52, name: 'غطاء مقاس 40', price: 695, category: 'الشورية', quantity: '300' },
    
    // معالق وشوك
    { id: 53, name: 'معلقة تركي ابيض كرنو', price: 915, category: 'المعالقي والشوك', quantity: '3000' },
    { id: 54, name: 'معلقة تركي شفاف كرنو', price: 915, category: 'المعالقي والشوك', quantity: '3000' },
    { id: 55, name: 'معلقه تركي الوان كرنو', price: 915, category: 'المعالقي والشوك', quantity: '3000' },
    { id: 56, name: 'معلقه حلو تركي الوان', price: 1050, category: 'المعالقي والشوك', quantity: '6000' },
    { id: 57, name: 'معلقه حلو تركي ابيض', price: 1050, category: 'المعالقي والشوك', quantity: '6000' },
    { id: 58, name: 'معلقه حلو تركي شفاف', price: 1050, category: 'المعالقي والشوك', quantity: '6000' },
    { id: 59, name: 'معلقه حلو تصدير ابيض', price: 425, category: 'المعالقي والشوك', quantity: '3000' },
    { id: 60, name: 'معلقه حلو تصدير شفاف', price: 425, category: 'المعالقي والشوك', quantity: '3000' },
    { id: 61, name: 'معلقه اللوتس ابيض/شفاف', price: 1025, category: 'المعالقي والشوك', quantity: '3000' },
    { id: 62, name: 'معلقه الماني ابيض/اسود/شفاف', price: 1435, category: 'المعالقي والشوك', quantity: '3000' },
    { id: 63, name: 'معلقه ايطالي', price: 1545, category: 'المعالقي والشوك', quantity: '3000' },
    { id: 64, name: 'معلقه سياحي PS ابيض/اسود', price: 740, category: 'المعالقي والشوك', quantity: '1000' },
    { id: 65, name: 'حلو سياحي PS ابيض/اسود', price: 640, category: 'المعالقي والشوك', quantity: '1000' },
    { id: 66, name: 'معلقه سياحي لوتس ابيض/اسود', price: 585, category: 'المعالقي والشوك', quantity: '1000' },
    { id: 67, name: 'معلقه سياحي PP ابيض/اسود', price: 590, category: 'المعالقي والشوك', quantity: '1000' },
    { id: 68, name: 'ايس جاروف الوان', price: 1050, category: 'المعالقي والشوك', quantity: '10ك' },
    { id: 69, name: 'ايس جاروف شفاف', price: 1165, category: 'المعالقي والشوك', quantity: '6000' },
    { id: 70, name: 'باسكن الوان بالكيلو', price: 1050, category: 'المعالقي والشوك', quantity: '10ك' },
    { id: 71, name: 'باسكن شفاف', price: 1080, category: 'المعالقي والشوك', quantity: '6000' },
    { id: 72, name: 'ايس كريم عصفورة الوان', price: 1050, category: 'المعالقي والشوك', quantity: '10ك' },
    { id: 73, name: 'ايس كريم عصفورة شفاف', price: 650, category: 'المعالقي والشوك', quantity: '6000' },
    { id: 74, name: 'معلقه كنتاكي', price: 970, category: 'المعالقي والشوك', quantity: '3000' },
    { id: 75, name: 'شوكه تركي ابيض/شفاف', price: 835, category: 'المعالقي والشوك', quantity: '3000' },
    { id: 76, name: 'شوكه تركي الوان', price: 835, category: 'المعالقي والشوك', quantity: '3000' },
    { id: 77, name: 'شوكه الماني ابيض/شفاف', price: 1300, category: 'المعالقي والشوك', quantity: '3000' },
    { id: 78, name: 'شوكه ايطالي', price: 1135, category: 'المعالقي والشوك', quantity: '3000' },
    { id: 79, name: 'شوكه سياحي PS ابيض/اسود', price: 640, category: 'المعالقي والشوك', quantity: '1000' },
    { id: 80, name: 'شوكه سياحي لوتس ابيض/اسود', price: 530, category: 'المعالقي والشوك', quantity: '1000' },
    { id: 81, name: 'شوكه سياحي PP ابيض/اسود', price: 500, category: 'المعالقي والشوك', quantity: '1000' },
    { id: 82, name: 'سكينه تركي بيض/شفاف', price: 835, category: 'المعالقي والشوك', quantity: '3000' },
    { id: 83, name: 'سكينه سياحي PP ابيض/اسود', price: 565, category: 'المعالقي والشوك', quantity: '1000' },
    { id: 84, name: 'سكينه سياحي PS ابيض/اسود', price: 695, category: 'المعالقي والشوك', quantity: '1000' },
    { id: 85, name: 'سكينه سياحي لوتس ابيض/اسود', price: 530, category: 'المعالقي والشوك', quantity: '1000' },
    
    // تيك اووي
    { id: 86, name: 'كوفير 4*1', price: 1000, category: 'تيك أواي', quantity: '1000' },
    { id: 87, name: 'كوفير 1/6', price: 1120, category: 'تيك أواي', quantity: '1000' },
    { id: 88, name: 'كوفير 4*1 سياحي', price: 1270, category: 'تيك أواي', quantity: '1000' },
    { id: 89, name: 'كوفير 6*1 سياحي', price: 1500, category: 'تيك أواي', quantity: '1000' },
    { id: 90, name: 'علبه فشار', price: 220, category: 'تيك أواي', quantity: '1000' },
    { id: 91, name: 'حامل اكوب 2 عين', price: 250, category: 'تيك أواي', quantity: '1000' },
    { id: 92, name: 'حامل اكواب 4 عين', price: 325, category: 'تيك أواي', quantity: '1000' },
    { id: 93, name: 'كوستر', price: 250, category: 'تيك أواي', quantity: '2000' },
    { id: 94, name: 'جردل تشيكن', price: 700, category: 'تيك أواي', quantity: '2500' },
    { id: 95, name: 'جونتي طبي', price: 1000, category: 'تيك أواي', quantity: '2500' },
    { id: 96, name: 'جونتي بلاستيك ثقيل', price: 550, category: 'تيك أواي', quantity: '2500' },
    { id: 97, name: 'جونتي بلاستيك خفيف', price: 140, category: 'تيك أواي', quantity: '1000' },
    { id: 98, name: 'استيلر خشب', price: 275, category: 'تيك أواي', quantity: '1000' },
    
    // أطباق الألومنيوم
    { id: 99, name: 'طبق 630 (تراي باك)', price: 1720, category: 'أطباق الألومنيوم', quantity: '1000' },
    { id: 100, name: 'طبق 685 (تراي باك)', price: 2095, category: 'أطباق الألومنيوم', quantity: '1000' },
    { id: 101, name: 'طبق 685 ايكو', price: 1960, category: 'أطباق الألومنيوم', quantity: '1000' },
    { id: 102, name: 'طبق 824 (تراي باك)', price: 1975, category: 'أطباق الألومنيوم', quantity: '600' },
    { id: 103, name: 'طبق 630 (الروان)', price: 1730, category: 'أطباق الألومنيوم', quantity: '100' },
    { id: 104, name: 'طبق 685 (الروان)', price: 1930, category: 'أطباق الألومنيوم', quantity: '1000' },
    { id: 105, name: 'طبق 824 (الروان)', price: 1835, category: 'أطباق الألومنيوم', quantity: '600' },
    { id: 106, name: 'طبق 1035 (الروان)', price: 2260, category: 'أطباق الألومنيوم', quantity: '600' },
    
    // غطاء أطباق وأكواب
    { id: 107, name: 'غطاء 4 اونز كرتون', price: 210, category: 'غطاء أطباق وأكواب', quantity: '1000' },
    { id: 108, name: 'غطاء 8 اونز كرتون', price: 230, category: 'غطاء أطباق وأكواب', quantity: '1000' },
    { id: 109, name: 'غطاء 12 اونز كرتون', price: 250, category: 'غطاء أطباق وأكواب', quantity: '1000' },
    { id: 110, name: 'غطاء 300', price: 150, category: 'غطاء أطباق وأكواب', quantity: '1000' },
    { id: 111, name: 'غطاء 420', price: 140, category: 'غطاء أطباق وأكواب', quantity: '1000' },
    { id: 112, name: 'غطاء 600', price: 145, category: 'غطاء أطباق وأكواب', quantity: '600' },
    { id: 113, name: 'غطاء 824', price: 165, category: 'غطاء أطباق وأكواب', quantity: '600' },
    
    // فويل وفوم
    { id: 114, name: 'متر 5 فويل', price: 195, category: 'الفويل والفوم', quantity: '20' },
    { id: 115, name: 'متر 20 فويل', price: 265, category: 'الفويل والفوم', quantity: '20' },
    { id: 116, name: '800 جرام فويل', price: 360, category: 'الفويل والفوم', quantity: '20' },
    { id: 117, name: '1100 جرام فويل', price: 355, category: 'الفويل والفوم', quantity: '20' },
    { id: 118, name: 'فوم ك كرنو', price: 190, category: 'الفويل والفوم', quantity: '500' },
    { id: 119, name: 'فوم 1/2 كرنو', price: 280, category: 'الفويل والفوم', quantity: '500' },
    { id: 120, name: 'فوم 1/4 كرنو', price: 355, category: 'الفويل والفوم', quantity: '500' },
    { id: 121, name: 'فوم 1/8 كرنو', price: 560, category: 'الفويل والفوم', quantity: '1000' },
    
    // ميكرويف
    { id: 122, name: 'علبه ميكرويف 1 عين كرنو', price: 0, category: 'ميكرويف', quantity: '200' },
    { id: 123, name: 'علبه ميكرويف 2 عين كرنو', price: 0, category: 'ميكرويف', quantity: '200' },
    { id: 124, name: 'علبه ميكرويف 3 عين كرنو', price: 0, category: 'ميكرويف', quantity: '200' },
    { id: 125, name: 'علبه ميكرويف 4 عين كرنو', price: 0, category: 'ميكرويف', quantity: '200' },
    
    // كرنو
    { id: 126, name: 'وجبة 1 عين VIP بالغطاء', price: 700, category: 'كرنو', quantity: '100' },
    { id: 127, name: 'وجبة 2 عين VIP بالغطاء', price: 700, category: 'كرنو', quantity: '100' },
    { id: 128, name: 'عبوة وجبات 750 مل اسود بالغطاء', price: 580, category: 'كرنو', quantity: '100' },
    { id: 129, name: 'عبوة وجبات 1000 مل اسود بالغطاء', price: 630, category: 'كرنو', quantity: '100' },
    { id: 130, name: 'عبوة ريزو صغير اسود بالغطاء', price: 630, category: 'كرنو', quantity: '150' },
    { id: 131, name: 'عبوة ريزو وسط اسود بالغطاء', price: 600, category: 'كرنو', quantity: '100' },
    { id: 132, name: 'عبوة ريزو كبير اسود بالغطاء', price: 530, category: 'كرنو', quantity: '50' },
    { id: 133, name: 'عبوة باستا بالغطاء 750 CC اسود', price: 715, category: 'كرنو', quantity: '150' },
    { id: 134, name: 'عبوة باستا بالغطاء 1000 CC اسود', price: 770, category: 'كرنو', quantity: '150' },
    
    // بيور بلاست
    { id: 135, name: 'عبوة 500م مستطيل مفصلي بغطاء عالي', price: 980, category: 'بيور بلاست', quantity: '300' },
    { id: 136, name: 'عبوة 750م مستطيل مفصلي بغطاء عالي', price: 1120, category: 'بيور بلاست', quantity: '300' },
    { id: 137, name: 'عبوة 1000م مستطيل مفصلي بغطاء عالي', price: 1300, category: 'بيور بلاست', quantity: '300' },
    { id: 138, name: 'عبوة 500م مستطيل مفصلي بغطاء فالت', price: 830, category: 'بيور بلاست', quantity: '300' },
    
    // الفطيم إنباك
    { id: 139, name: 'قاعدة مستطيله 4 اونز (PET)', price: 725, category: 'الفطيم إنباك', quantity: '1000' },
    { id: 140, name: 'قاعدة مستطيله 6 اونز (PET)', price: 780, category: 'الفطيم إنباك', quantity: '1000' },
    { id: 141, name: 'غطاء علبة مستطيلة 6-4 اونز', price: 570, category: 'الفطيم إنباك', quantity: '1000' },
    { id: 142, name: 'عبوة مستطيله مفصلي 8 اونز', price: 560, category: 'الفطيم إنباك', quantity: '300' },
    { id: 143, name: 'عبوة مستطيله مفصلي 10 اونز', price: 590, category: 'الفطيم إنباك', quantity: '300' },
    { id: 144, name: 'عبوة مستطيله مفصلي 12 اونز', price: 645, category: 'الفطيم إنباك', quantity: '300' },
    { id: 145, name: 'عبوة مستطيله مفصلي 500 ملي', price: 840, category: 'الفطيم إنباك', quantity: '300' },
    { id: 146, name: 'كوب 8 اونز ايسكريم', price: 1100, category: 'الفطيم إنباك', quantity: '1000' },
    { id: 147, name: 'كوب 10 اونز', price: 1150, category: 'الفطيم إنباك', quantity: '1000' },
    { id: 148, name: 'كوب 12 اونز', price: 1200, category: 'الفطيم إنباك', quantity: '1000' },
    { id: 149, name: 'كوب 14 اونز', price: 1330, category: 'الفطيم إنباك', quantity: '1000' },
    { id: 150, name: 'كوب 16 اونز', price: 1440, category: 'الفطيم إنباك', quantity: '1000' },
];

// ============================================
// STATE
// ============================================
let products = [];
let currentCategory = 'all';
let currentSearch = '';
let chartInstance = null;

// ============================================
// HELPERS
// ============================================
function loadProducts() {
    const stored = localStorage.getItem('rayan_products');
    if (stored) {
        try {
            products = JSON.parse(stored);
        } catch {
            products = defaultProducts.map(p => ({ ...p }));
        }
    } else {
        products = defaultProducts.map(p => ({ ...p }));
        saveProducts();
    }
}

function saveProducts() {
    localStorage.setItem('rayan_products', JSON.stringify(products));
}

function getCategories() {
    const cats = {};
    products.forEach(p => {
        const cat = p.category || 'عام';
        if (!cats[cat]) cats[cat] = 0;
        cats[cat]++;
    });
    return Object.keys(cats).sort().map(cat => ({ name: cat, count: cats[cat] }));
}

// ============================================
// RENDER: Category Sidebar (الصفحة الرئيسية)
// ============================================
function renderCategories() {
    const list = document.getElementById('categoryList');
    if (!list) return;
    
    const categories = getCategories();
    const total = products.length;
    
    let html = `
        <li class="${currentCategory === 'all' ? 'active' : ''}" data-category="all">
            <i class="fas fa-th-large"></i>
            <span>جميع المنتجات</span>
            <span class="badge-count">${total}</span>
        </li>
    `;
    
    categories.forEach(cat => {
        html += `
            <li class="${currentCategory === cat.name ? 'active' : ''}" data-category="${cat.name}">
                <i class="fas fa-tag"></i>
                <span>${cat.name}</span>
                <span class="badge-count">${cat.count}</span>
            </li>
        `;
    });
    
    list.innerHTML = html;
    
    list.querySelectorAll('li').forEach(li => {
        li.addEventListener('click', function() {
            currentCategory = this.dataset.category;
            currentSearch = document.getElementById('mainSearch')?.value || '';
            renderCategories();
            renderTable();
        });
    });
}

// ============================================
// RENDER: Products Table (الصفحة الرئيسية)
// ============================================
function renderTable() {
    const tbody = document.getElementById('tableBody');
    const title = document.getElementById('currentCategoryTitle');
    const count = document.getElementById('productCount');
    
    if (!tbody) return;
    
    let filtered = products;
    
    if (currentCategory !== 'all') {
        filtered = filtered.filter(p => (p.category || 'عام') === currentCategory);
    }
    
    const search = (currentSearch || '').toLowerCase().trim();
    if (search) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(search) ||
            (p.category && p.category.toLowerCase().includes(search))
        );
    }
    
    filtered.sort((a, b) => {
        const aAvailable = a.price > 0;
        const bAvailable = b.price > 0;
        if (aAvailable && !bAvailable) return -1;
        if (!aAvailable && bAvailable) return 1;
        return a.price - b.price;
    });
    
    if (title) {
        title.textContent = currentCategory === 'all' ? 'جميع المنتجات' : currentCategory;
    }
    if (count) {
        count.textContent = `${filtered.length} منتج`;
    }
    
    if (filtered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="4" style="text-align:center;padding:2.5rem;color:#9aa9bb;">
                    <i class="fas fa-box-open" style="display:block;font-size:2rem;margin-bottom:0.5rem;"></i>
                    لا توجد منتجات
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = filtered.map(p => {
        const available = p.price > 0;
        return `
            <tr>
                <td><strong>${p.name}</strong></td>
                <td>${p.quantity || '—'}</td>
                <td>${available ? p.price.toFixed(2) + ' ج.م' : '—'}</td>
                <td>
                    <span class="status-badge">
                        <span class="dot ${available ? 'available' : 'unavailable'}"></span>
                        <span class="${available ? 'text-available' : 'text-unavailable'}">
                            ${available ? 'متاح' : 'غير متاح'}
                        </span>
                    </span>
                </td>
            </tr>
        `;
    }).join('');
}

// ============================================
// DASHBOARD: Login
// ============================================
function setupLogin() {
    const form = document.getElementById('loginForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();
        const errorDiv = document.getElementById('loginError');
        
        const storedUser = localStorage.getItem('rayan_user') || 'admin';
        const storedPass = localStorage.getItem('rayan_pass') || 'admin123';
        
        if (username === storedUser && password === storedPass) {
            sessionStorage.setItem('rayan_logged', 'true');
            document.getElementById('loginWrapper').style.display = 'none';
            document.getElementById('dashboard').style.display = 'block';
            document.getElementById('userDisplay').textContent = username;
            
            loadProducts();
            renderDashboardTable('');
            updateDashboardStats();
            updateChart();
            switchTab('dashboard');
        } else {
            errorDiv.textContent = '❌ اسم المستخدم أو كلمة المرور غير صحيحة';
            setTimeout(() => errorDiv.textContent = '', 3000);
        }
    });
}

// ============================================
// DASHBOARD: Table
// ============================================
function renderDashboardTable(filter = '') {
    const tbody = document.getElementById('tableBody');
    if (!tbody) return;
    
    const q = filter.toLowerCase().trim();
    let filtered = products;
    if (q) {
        filtered = products.filter(p => 
            p.name.toLowerCase().includes(q) || 
            (p.category && p.category.toLowerCase().includes(q))
        );
    }
    
    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:2rem;color:#8899aa;">لا توجد منتجات</td></tr>`;
        return;
    }
    
    tbody.innerHTML = filtered.map((p, idx) => {
        const available = p.price > 0;
        return `
            <tr>
                <td>${idx + 1}</td>
                <td><strong>${p.name}</strong></td>
                <td>${p.quantity || '—'}</td>
                <td>${available ? p.price.toFixed(2) + ' ج.م' : '—'}</td>
                <td><span class="badge">${p.category || 'عام'}</span></td>
                <td>
                    <span class="status-badge">
                        <span class="dot ${available ? 'available' : 'unavailable'}"></span>
                        <span class="${available ? 'text-available' : 'text-unavailable'}">
                            ${available ? 'متاح' : 'غير متاح'}
                        </span>
                    </span>
                </td>
                <td>
                    <button class="action-btn edit" data-id="${p.id}"><i class="fas fa-edit"></i></button>
                    <button class="action-btn delete" data-id="${p.id}"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `;
    }).join('');
    
    tbody.querySelectorAll('.edit').forEach(btn => {
        btn.addEventListener('click', () => editProduct(parseInt(btn.dataset.id)));
    });
    tbody.querySelectorAll('.delete').forEach(btn => {
        btn.addEventListener('click', () => deleteProduct(parseInt(btn.dataset.id)));
    });
}

// ============================================
// DASHBOARD: Edit & Delete
// ============================================
function editProduct(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    
    const name = prompt('اسم المنتج:', p.name);
    if (name === null) return;
    
    const quantity = prompt('العدد:', p.quantity || '');
    if (quantity === null) return;
    
    const price = parseFloat(prompt('السعر:', p.price));
    if (isNaN(price) || price < 0) return;
    
    const cat = prompt('الفئة:', p.category || 'عام');
    if (cat === null) return;
    
    p.name = name.trim();
    p.quantity = quantity.trim() || '—';
    p.price = price;
    p.category = cat.trim() || 'عام';
    
    saveProducts();
    renderDashboardTable(document.getElementById('searchInput')?.value || '');
    updateDashboardStats();
    updateChart();
    
    // تحديث الصفحة الرئيسية
    if (document.getElementById('categoryList')) {
        renderCategories();
        renderTable();
    }
}

function deleteProduct(id) {
    if (!confirm('هل أنت متأكد من حذف هذا المنتج؟')) return;
    
    products = products.filter(p => p.id !== id);
    saveProducts();
    renderDashboardTable(document.getElementById('searchInput')?.value || '');
    updateDashboardStats();
    updateChart();
    
    if (document.getElementById('categoryList')) {
        renderCategories();
        renderTable();
    }
}

// ============================================
// DASHBOARD: Stats & Chart
// ============================================
function updateDashboardStats() {
    const valid = products.filter(p => typeof p.price === 'number' && !isNaN(p.price) && p.price > 0);
    const prices = valid.map(p => p.price);
    const total = products.length;
    const max = prices.length ? Math.max(...prices) : 0;
    const min = prices.length ? Math.min(...prices) : 0;
    const avg = prices.length ? (prices.reduce((a, b) => a + b, 0) / prices.length) : 0;
    
    document.getElementById('totalCount').textContent = total;
    document.getElementById('maxPrice').textContent = max > 0 ? max.toFixed(2) + ' ج.م' : '—';
    document.getElementById('minPrice').textContent = min > 0 ? min.toFixed(2) + ' ج.م' : '—';
    document.getElementById('avgPrice').textContent = avg > 0 ? avg.toFixed(2) + ' ج.م' : '—';
}

function updateChart() {
    const ctx = document.getElementById('priceChart');
    if (!ctx) return;
    
    const cats = {};
    products.forEach(p => {
        if (p.price > 0) {
            const c = p.category || 'عام';
            cats[c] = (cats[c] || 0) + p.price;
        }
    });
    
    const labels = Object.keys(cats);
    const data = Object.values(cats);
    const colors = ['#1f3a6b', '#2b5a8f', '#4a7db5', '#7ba3df', '#aac3e8', '#d0e2f5', '#f0b3b3', '#b38b5b', '#6c8b6c', '#b58b6c'];
    
    if (chartInstance) chartInstance.destroy();
    
    if (labels.length === 0) {
        chartInstance = new Chart(ctx, {
            type: 'doughnut',
            data: { labels: ['لا توجد بيانات'], datasets: [{ data: [1], backgroundColor: ['#ccc'] }] },
            options: { responsive: true, maintainAspectRatio: true }
        });
        return;
    }
    
    chartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{ data: data, backgroundColor: colors.slice(0, labels.length), borderWidth: 2, borderColor: '#fff' }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: { legend: { position: 'bottom', labels: { font: { size: 12 } } } }
        }
    });
}

// ============================================
// DASHBOARD: Tab switching
// ============================================
function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    const target = document.getElementById(tabId + 'Tab');
    if (target) target.classList.add('active');
    
    document.querySelectorAll('.sidebar-menu li').forEach(li => li.classList.remove('active'));
    const menuItem = document.querySelector(`.sidebar-menu li[data-tab="${tabId}"]`);
    if (menuItem) menuItem.classList.add('active');
    
    const titles = { dashboard: 'لوحة التحكم', prices: 'قائمة الأسعار', add: 'إضافة منتج', settings: 'الإعدادات' };
    document.getElementById('pageTitle').textContent = titles[tabId] || 'لوحة التحكم';
    
    if (tabId === 'dashboard') {
        updateDashboardStats();
        updateChart();
    }
    if (tabId === 'prices') {
        renderDashboardTable(document.getElementById('searchInput')?.value || '');
    }
}

// ============================================
// DASHBOARD: Add Product
// ============================================
function setupAddProduct() {
    const form = document.getElementById('addProductForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('productName').value.trim();
        const quantity = document.getElementById('productQuantity').value.trim() || '—';
        const price = parseFloat(document.getElementById('productPrice').value);
        const category = document.getElementById('productCategory').value.trim();
        
        if (!name || isNaN(price) || price < 0 || !category) {
            alert('⚠️ يرجى ملء جميع الحقول المطلوبة');
            return;
        }
        
        const newId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
        products.push({ id: newId, name, quantity, price, category });
        saveProducts();
        
        form.reset();
        renderDashboardTable(document.getElementById('searchInput')?.value || '');
        updateDashboardStats();
        updateChart();
        switchTab('prices');
        
        if (document.getElementById('categoryList')) {
            renderCategories();
            renderTable();
        }
        
        alert('✅ تم إضافة المنتج بنجاح');
    });
}

// ============================================
// DASHBOARD: Settings
// ============================================
function setupSettings() {
    const btn = document.getElementById('saveSettings');
    if (!btn) return;
    
    btn.addEventListener('click', function() {
        const username = document.getElementById('newUsername').value.trim();
        const password = document.getElementById('newPassword').value.trim();
        
        if (username) localStorage.setItem('rayan_user', username);
        if (password) localStorage.setItem('rayan_pass', password);
        
        if (username) document.getElementById('userDisplay').textContent = username;
        
        document.getElementById('newUsername').value = '';
        document.getElementById('newPassword').value = '';
        
        alert('✅ تم حفظ الإعدادات بنجاح');
    });
}

// ============================================
// DASHBOARD: Reset Data
// ============================================
function setupResetData() {
    const btn = document.getElementById('resetDataBtn');
    if (!btn) return;
    
    btn.addEventListener('click', function() {
        if (!confirm('⚠️ هل أنت متأكد؟ سيتم استعادة البيانات الافتراضية وسيتم فقدان جميع التعديلات!')) return;
        
        products = defaultProducts.map(p => ({ ...p }));
        saveProducts();
        
        renderDashboardTable(document.getElementById('searchInput')?.value || '');
        updateDashboardStats();
        updateChart();
        
        if (document.getElementById('categoryList')) {
            renderCategories();
            renderTable();
        }
        
        alert('✅ تم استعادة البيانات الافتراضية بنجاح');
    });
}

// ============================================
// DASHBOARD: Export Excel
// ============================================
function setupExport() {
    const btn = document.getElementById('exportExcel');
    if (!btn) return;
    
    btn.addEventListener('click', function() {
        const data = products.map(p => ({
            'المنتج': p.name,
            'العدد': p.quantity || '—',
            'السعر': p.price > 0 ? p.price.toFixed(2) + ' ج.م' : '—',
            'الفئة': p.category || 'عام',
            'الحالة': p.price > 0 ? 'متاح' : 'غير متاح'
        }));
        
        const ws = XLSX.utils.json_to_sheet(data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'الأسعار');
        XLSX.writeFile(wb, 'قائمة_ريان_باك.xlsx');
    });
}

// ============================================
// DASHBOARD: Logout
// ============================================
function setupLogout() {
    const btn = document.getElementById('logoutBtn');
    if (!btn) return;
    
    btn.addEventListener('click', function() {
        sessionStorage.removeItem('rayan_logged');
        document.getElementById('dashboard').style.display = 'none';
        document.getElementById('loginWrapper').style.display = 'flex';
    });
}

// ============================================
// DASHBOARD: Search
// ============================================
function setupDashboardSearch() {
    const input = document.getElementById('searchInput');
    if (!input) return;
    
    input.addEventListener('input', function() {
        renderDashboardTable(this.value);
    });
}

// ============================================
// DASHBOARD: Refresh
// ============================================
function setupRefresh() {
    const btn = document.getElementById('refreshBtn');
    if (!btn) return;
    
    btn.addEventListener('click', function() {
        loadProducts();
        renderDashboardTable(document.getElementById('searchInput')?.value || '');
        updateDashboardStats();
        updateChart();
        if (document.getElementById('categoryList')) {
            renderCategories();
            renderTable();
        }
    });
}

// ============================================
// DASHBOARD: Init
// ============================================
function setupDashboard() {
    setupLogin();
    setupLogout();
    setupAddProduct();
    setupSettings();
    setupResetData();
    setupExport();
    setupDashboardSearch();
    setupRefresh();
    
    // Sidebar navigation
    document.querySelectorAll('.sidebar-menu li[data-tab]').forEach(li => {
        li.addEventListener('click', function() {
            switchTab(this.dataset.tab);
        });
    });
    
    // Check session
    if (sessionStorage.getItem('rayan_logged') === 'true') {
        document.getElementById('loginWrapper').style.display = 'none';
        document.getElementById('dashboard').style.display = 'block';
        const user = localStorage.getItem('rayan_user') || 'admin';
        document.getElementById('userDisplay').textContent = user;
        loadProducts();
        renderDashboardTable('');
        updateDashboardStats();
        updateChart();
        switchTab('dashboard');
    } else {
        document.getElementById('loginWrapper').style.display = 'flex';
        document.getElementById('dashboard').style.display = 'none';
    }
}

// ============================================
// MAIN PAGE: Search
// ============================================
function setupMainSearch() {
    const input = document.getElementById('mainSearch');
    if (!input) return;
    
    input.addEventListener('input', function() {
        currentSearch = this.value;
        renderTable();
    });
}

// ============================================
// MAIN PAGE: Print
// ============================================
function setupPrint() {
    const btn = document.getElementById('printBtn');
    if (!btn) return;
    
    btn.addEventListener('click', function() {
        window.print();
    });
}

// ============================================
// INIT
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    
    // الصفحة الرئيسية (index.html)
    if (document.getElementById('categoryList')) {
        renderCategories();
        renderTable();
        setupMainSearch();
        setupPrint();
    }
    
    // لوحة التحكم (dashboard.html)
    if (document.getElementById('loginForm')) {
        setupDashboard();
    }
});