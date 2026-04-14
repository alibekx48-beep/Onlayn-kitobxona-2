const DEFAULT_BOOKS = [
{ id:1, title:"Sukut Okeani", author:"Elena Fisher", year:2023, genre:"Sci-Fi", price:0, premium:false, rating:4.6, reviews:241, cover:"https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=400&q=80", desc:"Mariana chuqurligidagi sirlar haqida hayratlanarli hikoya." },
{ id:2, title:"Oltin Toj", author:"Marcus Aurelius", year:2021, genre:"History", price:12.99, premium:true, rating:4.8, reviews:182, cover:"https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=400&q=80", desc:"So'nggi imperatorning aytilmagan tarixi." },
{ id:3, title:"Aql va Jism", author:"Dr. Sarah Chen", year:2022, genre:"Psychology", price:0, premium:false, rating:4.3, reviews:318, cover:"https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80", desc:"Inson psixikasining cheksiz kuchini anglash." },
{ id:4, title:"Kiber Tong", author:"Neo K.", year:2024, genre:"Sci-Fi", price:15.99, premium:true, rating:4.9, reviews:97, cover:"https://images.unsplash.com/photo-1614726365723-49cfae9f0294?auto=format&fit=crop&w=400&q=80", desc:"Sun'iy intellekt uyg'onganda." },
{ id:5, title:"Parijdagi Muhabbat", author:"Julie Rose", year:2020, genre:"Romance", price:0, premium:false, rating:4.1, reviews:529, cover:"https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?auto=format&fit=crop&w=400&q=80", desc:"Eyfel minorasi ostidagi tasodifiy uchrashuv." },
{ id:6, title:"Qadimiy Xarobalar", author:"Indiana J.", year:2019, genre:"History", price:0, premium:false, rating:4.4, reviews:203, cover:"https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=400&q=80", desc:"And tog'laridagi yo'qolgan tsivilizatsiyalar." },
{ id:7, title:"Bo'shliq Yuruvchisi", author:"H.P. Lovecraft II", year:2023, genre:"Fantasy", price:18.99, premium:true, rating:4.7, reviews:156, cover:"https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?auto=format&fit=crop&w=400&q=80", desc:"Yulduzlardan tashqaridagi dahshatlar." },
{ id:8, title:"Atom Odatlar", author:"James Clear", year:2018, genre:"Self-Help", price:0, premium:false, rating:4.8, reviews:1204, cover:"https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=400&q=80", desc:"Kichik o'zgarishlar, ajoyib natijalar." },
{ id:9, title:"Yulduzli Drift", author:"Isaac A.", year:2022, genre:"Sci-Fi", price:0, premium:false, rating:4.2, reviews:188, cover:"https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80", desc:"Koinot bo'ylab yolg'iz sayohat." },
{ id:10, title:"Eldoria Soyalari", author:"Tolkien Fan", year:2021, genre:"Fantasy", price:0, premium:false, rating:4.5, reviews:412, cover:"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80", desc:"Qora lord qaytib keldi." },
{ id:11, title:"Neural Tarmoqlar", author:"Alan T.", year:2024, genre:"Sci-Fi", price:25.00, premium:true, rating:4.9, reviews:67, cover:"https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=400&q=80", desc:"Sun'iy ong uchun blueprint." },
{ id:12, title:"Sokin Kuch", author:"Susan C.", year:2017, genre:"Psychology", price:0, premium:false, rating:4.3, reviews:867, cover:"https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=400&q=80", desc:"Introvertlarning dunyodagi kuchi." },
{ id:13, title:"Falsafa Asoslari", author:"Platon Jr.", year:2020, genre:"Philosophy", price:0, premium:false, rating:4.6, reviews:339, cover:"https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=400&q=80", desc:"Hayot ma'nosi haqida chuqur fikrlar." },
{ id:14, title:"1984", author:"George Orwell", year:2019, genre:"Dystopia", price:8.99, premium:false, rating:4.9, reviews:5621, cover:"https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&w=400&q=80", desc:"Klassik dystopik roman." },
{ id:15, title:"Memuarlar", author:"Maya A.", year:2021, genre:"Memoir", price:0, premium:false, rating:4.4, reviews:278, cover:"https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=400&q=80", desc:"Hayot yo'lidagi qiziqarli voqealar." },
{ id:16, title:"G'urur va Murosa", author:"Jane Austen", year:2018, genre:"Classic", price:0, premium:false, rating:4.7, reviews:9203, cover:"https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=400&q=80", desc:"Muhabbat va jamiyat haqida klassik asar." },
// NEW 20 BOOKS ADDED
{ id:17, title:"Dengiz Sirlari", author:"Marina Blue", year:2023, genre:"Adventure", price:9.99, premium:false, rating:4.5, reviews:156, cover:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80", desc:"Okean chuqurligidagi sarguzashtlar." },
{ id:18, title:"Vaqt Sayohatchisi", author:"Chronos Writer", year:2024, genre:"Sci-Fi", price:14.99, premium:true, rating:4.8, reviews:89, cover:"https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80", desc:"O'tmish va kelajak o'rtasidagi sayohat." },
{ id:19, title:"Tabiat Qo'shiqlari", author:"Eco Poet", year:2022, genre:"Poetry", price:0, premium:false, rating:4.2, reviews:234, cover:"https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=400&q=80", desc:"Tabiat go'zalligiga bag'ishlangan she'rlar." },
{ id:20, title:"Kodlash San'ati", author:"Dev Master", year:2023, genre:"Technology", price:19.99, premium:false, rating:4.7, reviews:312, cover:"https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=400&q=80", desc:"Dasturlashning chuqur sirlari." },
{ id:21, title:"Musiqa Dunyosi", author:"Melody Smith", year:2021, genre:"Music", price:0, premium:false, rating:4.4, reviews:178, cover:"https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=400&q=80", desc:"Musiqaning inson hayotidagi o'rni." },
{ id:22, title:"Oshpazlik Sirlari", author:"Chef Antonio", year:2022, genre:"Cooking", price:12.50, premium:false, rating:4.6, reviews:421, cover:"https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=400&q=80", desc:"Dunyoning turli taomlari retseptlari." },
{ id:23, title:"Yulduzlar Qissasi", author:"Astro Writer", year:2023, genre:"Astronomy", price:16.99, premium:true, rating:4.9, reviews:67, cover:"https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=400&q=80", desc:"Koinot sirlari va yulduzlar haqida." },
{ id:24, title:"Bolalar Dunyosi", author:"Kids Author", year:2020, genre:"Children", price:0, premium:false, rating:4.8, reviews:892, cover:"https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=400&q=80", desc:"Bolalar uchun qiziqarli ertaklar." },
{ id:25, title:"Tibbiyot Yangiliklari", author:"Dr. Health", year:2024, genre:"Medical", price:22.99, premium:true, rating:4.7, reviews:134, cover:"https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=400&q=80", desc:"Zamonaviy tibbiyot yutuqlari." },
{ id:26, title:"San'at Tarixi", author:"Art Historian", year:2021, genre:"Art", price:18.50, premium:false, rating:4.5, reviews:267, cover:"https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=400&q=80", desc:"Dunyo san'atining rivojlanish tarixi." },
{ id:27, title:"Sport Qahramonlari", author:"Coach Pro", year:2022, genre:"Sports", price:0, premium:false, rating:4.3, reviews:198, cover:"https://images.unsplash.com/photo-1517649763962-0c29f5e529d9?auto=format&fit=crop&w=400&q=80", desc:"Buyuk sportchilarning hayot yo'li." },
{ id:28, title:"Ekologiya Kelajagi", author:"Green Earth", year:2023, genre:"Environment", price:11.99, premium:false, rating:4.6, reviews:145, cover:"https://images.unsplash.com/photo-1542601906990-b4d3fb7d5fa5?auto=format&fit=crop&w=400&q=80", desc:"Atrof-muhitni himoya qilish yo'llari." },
{ id:29, title:"Psixologiya Asoslari", author:"Mind Expert", year:2021, genre:"Psychology", price:0, premium:false, rating:4.4, reviews:356, cover:"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80", desc:"Inson psixikasini tushunish kaliti." },
{ id:30, title:"Tarixiy Shaxslar", author:"History Buff", year:2020, genre:"History", price:13.99, premium:false, rating:4.7, reviews:289, cover:"https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=400&q=80", desc:"Dunyoni o'zgartirgan buyuk insonlar." },
{ id:31, title:"Fantastik Olam", author:"Fantasy Master", year:2024, genre:"Fantasy", price:17.99, premium:true, rating:4.8, reviews:112, cover:"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80", desc:"Ajoyib sehrli dunyoga sayohat." },
{ id:32, title:"Biznes Strategiyalari", author:"Biz Guru", year:2023, genre:"Business", price:21.99, premium:false, rating:4.5, reviews:178, cover:"https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=400&q=80", desc:"Muvaffaqiyatli biznes sirlari." },
{ id:33, title:"Sayohat Xotiralari", author:"Traveler Joe", year:2022, genre:"Travel", price:0, premium:false, rating:4.6, reviews:423, cover:"https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=400&q=80", desc:"Dunyo bo'ylab sarguzashtlar." },
{ id:34, title:"Matematika Qiziqarlilari", author:"Math Wizard", year:2021, genre:"Education", price:0, premium:false, rating:4.3, reviews:267, cover:"https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=400&q=80", desc:"Matematikaning qiziqarli tomonlari." },
{ id:35, title:"Filosofik Fikrlar", author:"Deep Thinker", year:2023, genre:"Philosophy", price:15.50, premium:false, rating:4.7, reviews:189, cover:"https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=400&q=80", desc:"Hayot ma'nosi haqida chuqur mulohazalar." },
{ id:36, title:"Kelajak Texnologiyalari", author:"Future Tech", year:2024, genre:"Technology", price:24.99, premium:true, rating:4.9, reviews:78, cover:"https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80", desc:"Kelajakni shakllantiruvchi texnologiyalar." }
];
const GENRES = [...new Set(DEFAULT_BOOKS.map(b => b.genre))];
// NEWS DATA - Emojis replaced with Icons
const NEWS_ITEMS = [
{ date: "2025-04-01", title: "<i class='fa-solid fa-crown'></i> Premium birinchi oy bepul!", desc: "Endi barcha premium kitoblar birinchi oy tekin. Ro'yxatdan o'ting va foydalaning!" },
{ date: "2025-03-28", title: "<i class='fa-solid fa-truck-fast'></i> Yetkazib berish joriy etildi", desc: "Endi kitoblarni uyingizga yetkazib berish xizmati mavjud. Buyurtma berish oson!" },
{ date: "2025-03-25", title: "<i class='fa-solid fa-book'></i> Yangi kitoblar qo'shildi", desc: "\"Neural Tarmoqlar\" va \"Kiber Tong\" kabi yangi kitoblar endi kutubxonada." },
{ date: "2025-03-20", title: "<i class='fa-solid fa-headphones'></i> Audio kitoblar qo'shildi", desc: "Endi sevimli kitoblaringizni tinglashingiz ham mumkin. Audio formatda!" },
{ date: "2025-03-15", title: "<i class='fa-solid fa-globe'></i> Xalqaro hamkorlik", desc: "Dunyo kutubxonalari bilan hamkorlik yo'lga qo'yildi. Ko'proq tillarda kitoblar!" },
{ date: "2025-03-10", title: "<i class='fa-solid fa-mobile-screen'></i> Mobil ilova yangilandi", desc: "Yangi dizayn va qulay funksiyalar bilan mobil ilovamizni yangilang." }
];
// SERVICES DATA
const SERVICES_ITEMS = [
{ icon: "fa-book-open", title: "Bepul Kitoblar", desc: "1000+ bepul kitoblarimizdan istalgan vaqtda foydalaning." },
{ icon: "fa-crown", title: "Premium Obuna", desc: "Eksklyuziv kitoblar va qo'shimcha imkoniyatlar uchun premiumga o'ting." },
{ icon: "fa-truck", title: "Yetkazib Berish", desc: "Fizik kitoblarni uyingizga yetkazib berish xizmati." },
{ icon: "fa-headphones", title: "Audio Kitoblar", desc: "Sevimli kitoblaringizni tinglash uchun audio format." },
{ icon: "fa-download", title: "Offline Rejim", desc: "Kitoblarni yuklab olib, internetsiz ham o'qing." },
{ icon: "fa-users", title: "Kitob Klublari", desc: "Boshqa o'quvchilar bilan fikr almashing va muhokama qiling." },
{ icon: "fa-chart-line", title: "O'qish Statistikasi", desc: "O'qish faoliyatingizni kuzatib boring va maqsadlar qo'ying." },
{ icon: "fa-gift", title: "Sovg'a Kartalari", desc: "Do'stlaringizga Kitobxona sovg'a kartalarini hadya qiling." }
];
// Helper: generate unique id
let nextBookId = 100;
function genBookId() { return nextBookId++; }
// Load users from localStorage
let users = JSON.parse(localStorage.getItem('kb_users')) || [];
// Ensure demo user exists
if (!users.find(u => u.username === 'kitobxon')) {
users.push({
id: 'u1',
username: 'kitobxon',
password: '123456',
role: 'buyer',
name: 'Kitobxon',
email: 'kitobxon@library.uz',
phone: '+998901234567',
bio: 'Passionate reader',
wishlist: [],
cart: [],
activeBooks: [],
history: [],
uploadedBooks: [],
premium: false,
premiumExpiry: null
});
localStorage.setItem('kb_users', JSON.stringify(users));
}
let currentUser = null;
let currentDeviceId = localStorage.getItem('device_id');
if (!currentDeviceId) {
currentDeviceId = 'dev_' + Math.random().toString(36).substr(2, 9);
localStorage.setItem('device_id', currentDeviceId);
}
// Auto login if remembered
let savedSession = localStorage.getItem('kb_session_' + currentDeviceId);
if (savedSession) {
try {
let session = JSON.parse(savedSession);
let found = users.find(u => u.username === session.username && u.password === session.password);
if (found) currentUser = found;
} catch(e) {}
}
let isAdmin = false;
// --- O'ZGARISH: Sessiya davomida so'ralganligini tekshirish ---
let adminAskedThisSession = false; 

// Cart, wishlist, activeBooks, history are stored inside currentUser object
function syncUserToLocal() {
if (currentUser) {
let idx = users.findIndex(u => u.id === currentUser.id);
if (idx !== -1) users[idx] = currentUser;
else users.push(currentUser);
localStorage.setItem('kb_users', JSON.stringify(users));
localStorage.setItem('kb_session_' + currentDeviceId, JSON.stringify({ username: currentUser.username, password: currentUser.password }));
}
}
// ======================== APP OBJECT ========================
const app = {
init() {
this.applyTheme(localStorage.getItem('kb_theme') || 'light');
this.buildGenrePills();
// Show skeleton loaders first
const grid = document.getElementById('book-grid');
if(grid){ grid.className = 'grid-layout'; grid.innerHTML = Array(8).fill(0).map(()=>`<div class="skeleton-card"><div class="skeleton-cover"></div><div class="skeleton-body"><div class="skeleton-line"></div><div class="skeleton-line short"></div><div class="skeleton-line shorter"></div></div></div>`).join(''); }
setTimeout(() => this.renderBooks(), 150);
this.renderNews();
this.renderServices();
this.updateAuthUI();
this.updateBadges();
this.setupListeners();
this.setupScrollBook();
if (currentUser) this.renderCabinet();
else document.getElementById('register-btn').style.display = 'inline-flex';
setTimeout(() => this.showNotif('Kitobxonaga xush kelibsiz! ✦', 'info'), 800);
},
applyTheme(t) {
document.documentElement.setAttribute('data-theme', t);
localStorage.setItem('kb_theme', t);
},
setTheme(t) {
this.applyTheme(t);
this.showNotif(`Tema: ${t === 'dark' ? "Qorong'u" : "Yorug'"}`, 'info');
},
toggleTheme() {
this.setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
},
// PAGE NAVIGATION
goHome() {
this.hideAllPages();
document.getElementById('page-home').classList.add('active');
document.getElementById('nav-home').classList.add('active');
document.getElementById('nav-catalog').classList.remove('active');
document.getElementById('nav-cab').classList.remove('active');
document.getElementById('nav-news').classList.remove('active');
document.getElementById('nav-services').classList.remove('active');
document.getElementById('site-footer').style.display = '';
window.scrollTo({ top: 0, behavior: 'smooth' });
},
goCatalog() {
this.hideAllPages();
document.getElementById('page-catalog').classList.add('active');
document.getElementById('nav-home').classList.remove('active');
document.getElementById('nav-catalog').classList.add('active');
document.getElementById('nav-cab').classList.remove('active');
document.getElementById('nav-news').classList.remove('active');
document.getElementById('nav-services').classList.remove('active');
document.getElementById('site-footer').style.display = '';
this.renderBooks();
window.scrollTo({ top: 0, behavior: 'smooth' });
},
goNews() {
this.hideAllPages();
document.getElementById('page-news').classList.add('active');
document.getElementById('nav-home').classList.remove('active');
document.getElementById('nav-catalog').classList.remove('active');
document.getElementById('nav-cab').classList.remove('active');
document.getElementById('nav-news').classList.add('active');
document.getElementById('nav-services').classList.remove('active');
document.getElementById('site-footer').style.display = '';
this.renderNews();
window.scrollTo({ top: 0, behavior: 'smooth' });
},
goServices() {
this.hideAllPages();
document.getElementById('page-services').classList.add('active');
document.getElementById('nav-home').classList.remove('active');
document.getElementById('nav-catalog').classList.remove('active');
document.getElementById('nav-cab').classList.remove('active');
document.getElementById('nav-news').classList.remove('active');
document.getElementById('nav-services').classList.add('active');
document.getElementById('site-footer').style.display = '';
this.renderServices();
window.scrollTo({ top: 0, behavior: 'smooth' });
},
goCabinet(tab) {
if (!currentUser) { this.openAuth(); this.showNotif("Kabinetga kirish uchun avval ro'yxatdan o'ting", 'error'); return; }
this.hideAllPages();
document.getElementById('cabinet').classList.add('active');
document.getElementById('nav-home').classList.remove('active');
document.getElementById('nav-catalog').classList.remove('active');
document.getElementById('nav-cab').classList.add('active');
document.getElementById('nav-news').classList.remove('active');
document.getElementById('nav-services').classList.remove('active');
document.getElementById('site-footer').style.display = 'none';
if (tab) this.switchTab(tab);
else this.switchTab('active');
window.scrollTo({ top: 0, behavior: 'smooth' });

// --- O'ZGARISH: Admin tekshiruvi faqat bir marta ---
if (!isAdmin && currentUser.role !== 'admin' && !adminAskedThisSession) {
    setTimeout(() => this.openAdminPrompt(), 300);
    adminAskedThisSession = true;
}
},
hideAllPages() {
document.querySelectorAll('.page-section').forEach(page => {
page.classList.remove('active');
});
},
// SCROLLING BOOK ANIMATION
setupScrollBook() {
const book = document.getElementById('scroll-book');
const bookContainer = document.querySelector('.book-container');
let bookOpened = false;
const checkScroll = () => {
const bookRect = bookContainer.getBoundingClientRect();
const scrollProgress = Math.max(0, Math.min(1, (window.innerHeight - bookRect.top) / (window.innerHeight * 0.8)));
if (scrollProgress > 0.7 && !bookOpened) {
book.classList.remove('closed');
book.classList.add('open');
bookOpened = true;
} else if (scrollProgress < 0.3 && bookOpened) {
book.classList.remove('open');
book.classList.add('closed');
bookOpened = false;
}
};
window.addEventListener('scroll', checkScroll, { passive: true });
checkScroll();
},
// ADMIN FUNCTIONS
openAdminPrompt() {
document.getElementById('admin-prompt-overlay').classList.add('active');
document.body.style.overflow = 'hidden';
},
closeAdminPrompt() {
document.getElementById('admin-prompt-overlay').classList.remove('active');
document.body.style.overflow = '';
},
verifyAdmin() {
this.closeAdminPrompt();
let fullName = prompt("Iltimos, ism va familiyangizni kiriting:");
if (fullName) {
let secret = prompt("Secret password:");
if (secret === "77055") {
isAdmin = true;
this.showNotif("Admin paneli faollashtirildi!", "success");
this.switchTab('admin');
if (!document.getElementById('dash-tab-admin')) {
let tabBar = document.querySelector('.dash-tab-bar');
let adminTab = document.createElement('div');
adminTab.className = 'dash-tab';
adminTab.id = 'dash-tab-admin';
adminTab.innerText = 'Admin';
adminTab.onclick = () => this.switchTab('admin');
tabBar.appendChild(adminTab);
let panel = document.createElement('div');
panel.className = 'dash-panel';
panel.id = 'panel-admin';
panel.innerHTML = '<div class="section-title"><i class="fa-solid fa-shield-halved"></i> Admin boshqaruvi</div><div id="admin-content"></div>';
document.querySelector('.dashboard').appendChild(panel);
}
this.renderAdminPanel();
} else {
this.showNotif("Noto'g'ri secret password!", "error");
}
} 
},
renderAdminPanel() {
let container = document.getElementById('admin-content');
if (!container) return;
let allUsers = users;
let html = `<h3>Foydalanuvchilar</h3><ul style="list-style:none;">`;
allUsers.forEach(u => {
html += `<li><strong>${u.username}</strong> (${u.role}) - Kitoblar soni: ${u.uploadedBooks?.length || 0}</li>`;
});
html += `</ul><h3>Dublikat kitoblar</h3><div>`;
let allBooks = [...DEFAULT_BOOKS];
users.forEach(u => { if (u.uploadedBooks) allBooks.push(...u.uploadedBooks); });
let groups = {};
allBooks.forEach(b => { let key = b.title.toLowerCase() + '|' + b.author.toLowerCase(); if (!groups[key]) groups[key] = []; groups[key].push(b); });
for (let key in groups) {
if (groups[key].length > 1) {
html += `<div style="border:1px solid var(--border); padding:10px; margin:10px 0;"><strong>${groups[key][0].title} - ${groups[key][0].author}</strong><br>`;
groups[key].forEach((b, idx) => {
html += `<span>#${idx+1} (${b.id})</span> `;
if (idx > 0) html += `<button class="btn btn-sm btn-danger" onclick="app.removeDuplicateBook('${b.id}')">O'chirish</button> `;
});
html += `</div>`;
}
}
html += `</div>`;
container.innerHTML = html;
},
removeDuplicateBook(bookId) {
for (let u of users) {
if (u.uploadedBooks) {
let idx = u.uploadedBooks.findIndex(b => b.id == bookId);
if (idx !== -1) {
u.uploadedBooks.splice(idx, 1);
localStorage.setItem('kb_users', JSON.stringify(users));
this.showNotif("Dublikat kitob o'chirildi", "success");
if (currentUser && currentUser.id === u.id) currentUser = u;
this.renderAdminPanel();
this.renderBooks();
if (currentUser && currentUser.role === 'seller') this.renderSellerPanel();
break;
}
}
}
},
// TAB SWITCHING
switchTab(tab) {
['active','wish','history','settings','seller','admin'].forEach(t => {
let panel = document.getElementById('panel-'+t);
if (panel) panel.classList.toggle('active', t===tab);
let dashTab = document.getElementById('dash-tab-'+t);
if (dashTab) dashTab.classList.toggle('active', t===tab);
let sideLink = document.getElementById('tab-link-'+t);
if (sideLink) sideLink.classList.toggle('active', t===tab);
});
if (tab === 'wish') this.renderWishlist();
if (tab === 'history') this.renderHistory();
if (tab === 'seller' && currentUser && currentUser.role === 'seller') this.renderSellerPanel();
if (tab === 'admin' && isAdmin) this.renderAdminPanel();
},
// GENRE FILTERS
buildGenrePills() {
const GENRE_ICON = {
'Sci-Fi':'<i class="fa-solid fa-rocket"></i>','History':'<i class="fa-solid fa-scroll"></i>','Psychology':'<i class="fa-solid fa-brain"></i>','Fantasy':'<i class="fa-solid fa-dragon"></i>','Romance':'<i class="fa-solid fa-heart"></i>',
'Self-Help':'<i class="fa-solid fa-lightbulb"></i>','Classic':'<i class="fa-solid fa-landmark"></i>','Philosophy':'<i class="fa-solid fa-crystal-ball"></i>','Technology':'<i class="fa-solid fa-laptop-code"></i>','Adventure':'<i class="fa-solid fa-sailboat"></i>',
'Poetry':'<i class="fa-solid fa-mask"></i>','Music':'<i class="fa-solid fa-music"></i>','Cooking':'<i class="fa-solid fa-utensils"></i>','Astronomy':'<i class="fa-solid fa-star"></i>','Children':'<i class="fa-solid fa-balloon"></i>',
'Medical':'<i class="fa-solid fa-hospital"></i>','Art':'<i class="fa-solid fa-palette"></i>','Sports':'<i class="fa-solid fa-futbol"></i>','Environment':'<i class="fa-solid fa-leaf"></i>','Business':'<i class="fa-solid fa-chart-line"></i>',
'Travel':'<i class="fa-solid fa-plane"></i>','Education':'<i class="fa-solid fa-ruler-combined"></i>','Memoir':'<i class="fa-solid fa-book-journal-whills"></i>','Dystopia':'<i class="fa-solid fa-eye"></i>','Horror':'<i class="fa-solid fa-ghost"></i>'
};
const row = document.getElementById('genre-pills');
const all = document.createElement('div'); all.className = 'genre-pill active'; all.innerHTML = '<i class="fa-solid fa-books"></i> Hammasi'; all.dataset.g = 'all'; all.onclick = () => this.filterGenre('all', all); row.appendChild(all);
GENRES.forEach(g => {
const pill = document.createElement('div'); pill.className = 'genre-pill';
pill.innerHTML = (GENRE_ICON[g] || '<i class="fa-solid fa-book"></i>') + ' ' + g;
pill.dataset.g = g; pill.onclick = () => this.filterGenre(g, pill); row.appendChild(pill);
});
},
filterGenre(g, el) {
document.querySelectorAll('.genre-pill').forEach(p => p.classList.remove('active'));
el.classList.add('active');
state.genre = g;
this.renderBooks();
},
// RENDER BOOKS
renderBooks() {
const grid = document.getElementById('book-grid');
let books = [...DEFAULT_BOOKS];
users.forEach(u => { if (u.uploadedBooks) books.push(...u.uploadedBooks); });
let filtered = books.filter(b => (state.genre === 'all' || b.genre === state.genre) && (!state.search || b.title.toLowerCase().includes(state.search) || b.author.toLowerCase().includes(state.search)));
filtered.sort((a,b) => { if(state.sort==='newest') return b.year-a.year; if(state.sort==='oldest') return a.year-b.year; if(state.sort==='price-asc') return a.price-b.price; if(state.sort==='price-desc') return b.price-a.price; if(state.sort==='alpha') return a.title.localeCompare(b.title); if(state.sort==='rating') return b.rating-a.rating; return 0; });
document.getElementById('results-count').textContent = filtered.length;
grid.className = state.view === 'grid' ? 'grid-layout' : 'list-layout';
grid.innerHTML = '';
if(!filtered.length){ grid.innerHTML = `<div class="empty-state"><i class="fa-solid fa-scroll"></i><h3>Hech narsa topilmadi</h3><p>Boshqa so'zlar bilan qidiring</p></div>`; return; }
filtered.forEach((b,i)=>{
const el=document.createElement('div');
el.style.animationDelay=(i*0.04)+'s';
const inWish = currentUser ? currentUser.wishlist?.includes(b.id) : false;
const stars = this.starStr(b.rating);
if(state.view==='grid'){
el.className=`book-card ${b.premium?'premium-card':''}`;
el.innerHTML=`${b.premium?`<div class="premium-badge"><i class="fa-solid fa-crown"></i> Premium</div>`:''}<button class="wishlist-btn ${inWish?'active':''}" onclick="event.stopPropagation();app.toggleWish(${b.id},this)" title="Saqlash"><i class="fa-${inWish?'solid':'regular'} fa-heart"></i></button><div class="card-cover"><div class="card-spine"></div><img src="${b.cover}" alt="${b.title}" loading="lazy"><div class="cover-overlay"><p class="overlay-desc">${b.desc}</p><div class="overlay-actions"><button class="btn btn-gold btn-sm" onclick="event.stopPropagation();app.openDetail(${b.id})"><i class="fa-solid fa-eye"></i> Ko'rish</button></div></div></div><div class="card-body"><span class="genre-chip">${this.getGenreIcon(b.genre)} ${b.genre}</span><div class="card-title">${b.title}</div><div class="card-author">${b.author} · ${b.year}</div><div class="star-row"><div class="stars">${stars}</div><span class="star-count">${b.rating} (${b.reviews?.toLocaleString() || 0})</span></div><div class="card-footer"><span class="price ${b.price===0?'free':'paid'}">${b.price===0?'Bepul':'$'+b.price}</span><button class="add-btn" onclick="event.stopPropagation();app.addToCart(${b.id},this)" title="Savatchaga qo'sh"><i class="fa-solid fa-plus"></i></button></div></div>`;
} else {
el.className='book-card-list';
el.innerHTML=`<img class="list-cover" src="${b.cover}" alt="${b.title}"><div class="list-body"><span class="genre-chip">${this.getGenreIcon(b.genre)} ${b.genre}</span><div class="card-title">${b.title}</div><div class="card-author"><i class="fa-solid fa-pen-fancy" style="font-size:0.75rem;margin-right:4px;"></i>${b.author} · ${b.year}</div><div class="list-meta"><div class="star-row" style="margin-bottom:0;"><div class="stars">${stars}</div><span class="star-count">${b.rating}</span></div><span class="price ${b.price===0?'free':'paid'}" style="font-size:1rem;">${b.price===0?'Bepul':'$'+b.price}</span><button class="btn btn-outline btn-sm" onclick="event.stopPropagation();app.openDetail(${b.id})">Ko'rish</button><button class="add-btn" onclick="event.stopPropagation();app.addToCart(${b.id},this)"><i class="fa-solid fa-plus"></i></button><button class="wishlist-btn ${inWish?'active':''}" style="position:static;" onclick="event.stopPropagation();app.toggleWish(${b.id},this)"><i class="fa-${inWish?'solid':'regular'} fa-heart"></i></button></div></div>${b.premium?`<div style="padding:8px;"><div class="premium-badge" style="position:static;"><i class="fa-solid fa-crown"></i></div></div>`:''}`;
}
el.addEventListener('click',()=>this.openDetail(b.id));
grid.appendChild(el);
});
},
getGenreIcon(genre) {
    const GENRE_ICON = {
        'Sci-Fi':'<i class="fa-solid fa-rocket"></i>','History':'<i class="fa-solid fa-scroll"></i>','Psychology':'<i class="fa-solid fa-brain"></i>','Fantasy':'<i class="fa-solid fa-dragon"></i>','Romance':'<i class="fa-solid fa-heart"></i>',
        'Self-Help':'<i class="fa-solid fa-lightbulb"></i>','Classic':'<i class="fa-solid fa-landmark"></i>','Philosophy':'<i class="fa-solid fa-crystal-ball"></i>','Technology':'<i class="fa-solid fa-laptop-code"></i>','Adventure':'<i class="fa-solid fa-sailboat"></i>',
        'Poetry':'<i class="fa-solid fa-mask"></i>','Music':'<i class="fa-solid fa-music"></i>','Cooking':'<i class="fa-solid fa-utensils"></i>','Astronomy':'<i class="fa-solid fa-star"></i>','Children':'<i class="fa-solid fa-balloon"></i>',
        'Medical':'<i class="fa-solid fa-hospital"></i>','Art':'<i class="fa-solid fa-palette"></i>','Sports':'<i class="fa-solid fa-futbol"></i>','Environment':'<i class="fa-solid fa-leaf"></i>','Business':'<i class="fa-solid fa-chart-line"></i>',
        'Travel':'<i class="fa-solid fa-plane"></i>','Education':'<i class="fa-solid fa-ruler-combined"></i>','Memoir':'<i class="fa-solid fa-book-journal-whills"></i>','Dystopia':'<i class="fa-solid fa-eye"></i>','Horror':'<i class="fa-solid fa-ghost"></i>'
    };
    return GENRE_ICON[genre] || '<i class="fa-solid fa-book"></i>';
},
starStr(r){
const full=Math.floor(r);
const half=r%1>=0.5?1:0;
const empty=5-full-half;
return '<span style="color:var(--gold);">' + '★'.repeat(full) + (half?'<span style="opacity:0.5;">★</span>':'') + '<span style="opacity:0.25;">★</span>'.repeat(empty) + '</span>';
},
setView(v){
state.view=v;
document.getElementById('grid-view-btn').classList.toggle('active',v==='grid');
document.getElementById('list-view-btn').classList.toggle('active',v==='list');
this.renderBooks();
},
// BOOK DETAIL
openDetail(id){
let allBooks = [...DEFAULT_BOOKS];
users.forEach(u => { if (u.uploadedBooks) allBooks.push(...u.uploadedBooks); });
const b = allBooks.find(x=>x.id===id);
if(!b) return;
const overlay = document.getElementById('detail-overlay');
const modal = document.getElementById('detail-modal');
const inWish = currentUser ? currentUser.wishlist?.includes(b.id) : false;
modal.innerHTML=`<button class="close-detail" onclick="app.closeDetail()"><i class="fa-solid fa-xmark"></i></button><div class="detail-grid"><div class="detail-cover-wrap"><div class="detail-cover-spine"></div><img class="detail-cover-img" src="${b.cover}" alt="${b.title}"></div><div class="detail-body"><div class="detail-genre">${this.getGenreIcon(b.genre)} ${b.genre} · ${b.year}</div><h2 class="detail-title">${b.title}</h2><div class="detail-author"><i class="fa-solid fa-pen-fancy" style="color:var(--gold);margin-right:6px;"></i>${b.author}</div><div class="detail-rating"><span class="detail-stars">${this.starStr(b.rating)}</span><span style="font-size:0.9rem;color:var(--gold);font-weight:600;">${b.rating}</span><span style="font-size:0.85rem;color:var(--parchment-3);">(${b.reviews?.toLocaleString() || 0} ta sharh)</span></div><p class="detail-desc">${b.desc}</p><div class="detail-meta"><div class="detail-meta-item"><span>Janr</span><span>${b.genre}</span></div><div class="detail-meta-item"><span>Nashr yili</span><span>${b.year}</span></div><div class="detail-meta-item"><span>Muallif</span><span>${b.author}</span></div><div class="detail-meta-item"><span>Turi</span><span>${b.premium?'<i class="fa-solid fa-crown"></i> Premium':'<i class="fa-solid fa-check"></i> Ochiq'}</span></div></div><div class="detail-price-row"><span class="detail-price ${b.price===0?'free-price':''}">${b.price===0?'Bepul':'$'+b.price}</span></div><div class="detail-actions"><button class="btn btn-gold btn-lg" onclick="app.openBookForReading(${b.id})"><i class="fa-solid fa-book-open"></i> O'qish</button><button class="btn btn-outline btn-lg" onclick="app.addToCart(${b.id},this)"><i class="fa-solid fa-plus"></i> Sotib olish</button><button class="btn ${inWish?'btn-danger':'btn-ghost'}" id="detail-wish-btn" onclick="app.toggleWish(${b.id},this)"><i class="fa-${inWish?'solid':'regular'} fa-heart"></i> ${inWish?'Saqlangan':'Saqlash'}</button></div></div></div>`;
overlay.classList.add('active');
document.body.style.overflow='hidden';
},
closeDetail(){
document.getElementById('detail-overlay').classList.remove('active');
document.body.style.overflow='';
},
// CART & FORMAT SELECTION
addToCart(id, btn){
if (!currentUser) { this.openAuth(); this.showNotif("Savatchaga qo'shish uchun tizimga kiring", 'error'); return; }
let allBooks = [...DEFAULT_BOOKS];
users.forEach(u => { if (u.uploadedBooks) allBooks.push(...u.uploadedBooks); });
const b = allBooks.find(x=>x.id===id);
if(!b) return;
if(b.premium && (!currentUser.premium && currentUser.role !== 'admin')){ this.openPremiumModal(); return; }
this.openFormatModal(b);
},
openFormatModal(book) {
currentFormatBook = book;
document.getElementById('format-book-title').textContent = book.title;
const pdfPrice = book.price > 0 ? (book.price * 0.4).toFixed(2) : '4.99';
const physicalPrice = book.price > 0 ? book.price.toFixed(2) : '14.99';
document.getElementById('pdf-price').textContent = '$' + pdfPrice;
document.getElementById('physical-price').textContent = '$' + physicalPrice;
document.querySelectorAll('.format-option').forEach(opt => opt.classList.remove('selected'));
document.getElementById('confirm-format-btn').disabled = true;
selectedFormat = null;
document.getElementById('format-overlay').classList.add('active');
document.body.style.overflow = 'hidden';
},
closeFormatModal() {
document.getElementById('format-overlay').classList.remove('active');
document.body.style.overflow = '';
},
selectFormat(format) {
selectedFormat = format;
document.querySelectorAll('.format-option').forEach(opt => opt.classList.remove('selected'));
document.querySelector(`.format-option[data-format="${format}"]`).classList.add('selected');
document.getElementById('confirm-format-btn').disabled = false;
},
confirmFormatSelection() {
if (!selectedFormat || !currentFormatBook) return;
const book = currentFormatBook;
const pdfPrice = book.price > 0 ? (book.price * 0.4) : 4.99;
const physicalPrice = book.price > 0 ? book.price : 14.99;
const finalPrice = selectedFormat === 'pdf' ? pdfPrice : physicalPrice;
const cartItem = {
id: book.id,
title: book.title,
author: book.author,
price: finalPrice,
cover: book.cover,
qty: 1,
format: selectedFormat,
originalPrice: book.price
};
if(!currentUser.cart) currentUser.cart = [];
const ex = currentUser.cart.find(x=>x.id===book.id && x.format===selectedFormat);
if(ex) ex.qty++;
else currentUser.cart.push(cartItem);
syncUserToLocal();
this.renderCart();
this.updateBadges();
this.closeFormatModal();
const formatText = selectedFormat === 'pdf' ? 'PDF' : 'Fizik';
this.showNotif(`"${book.title}" (${formatText}) savatchaga qo'shildi`,'success');
const badge=document.getElementById('cart-count');
badge.classList.remove('pop');
void badge.offsetWidth;
badge.classList.add('pop');
},
removeFromCart(id, format){
if(currentUser && currentUser.cart) {
if(format) {
currentUser.cart = currentUser.cart.filter(x=>!(x.id===id && x.format===format));
} else {
currentUser.cart = currentUser.cart.filter(x=>x.id!==id);
}
syncUserToLocal();
this.renderCart();
this.updateBadges();
}
},
clearCart(){
if(currentUser && currentUser.cart) {
currentUser.cart = [];
syncUserToLocal();
this.renderCart();
this.updateBadges();
this.showNotif('Savatcha tozalandi', 'info');
}
},
saveCart(){ syncUserToLocal(); },
renderCart(){
const body = document.getElementById('cart-body');
const cart = currentUser ? currentUser.cart || [] : [];
const total = cart.reduce((s,x)=>s+x.price*x.qty,0);
document.getElementById('cart-total').textContent='$'+total.toFixed(2);
if(!cart.length){
body.innerHTML=`<div class="cart-empty-msg"><i class="fa-solid fa-basket-shopping"></i><p>Savatcha bo'sh</p><button class="btn btn-gold btn-sm" style="margin-top:16px;" onclick="app.closeCart();app.goCatalog();"><i class="fa-solid fa-compass"></i> Kitoblarni Ko'rish</button></div>`;
return;
}
body.innerHTML='';
cart.forEach(item=>{
const div=document.createElement('div');
div.className='cart-item';
const formatText = item.format === 'pdf' ? '<i class="fa-solid fa-file-pdf"></i> PDF' : '<i class="fa-solid fa-box-open"></i> Fizik';
div.innerHTML=`<img src="${item.cover}" alt="${item.title}"><div class="ci-info"><div class="ci-title">${item.title}</div><div class="ci-price">${formatText} · ${item.price===0?'Bepul':'$'+item.price} × ${item.qty}</div></div><button class="ci-remove" onclick="app.removeFromCart(${item.id},'${item.format}')"><i class="fa-solid fa-xmark"></i></button>`;
body.appendChild(div);
});
},
openCart(){
document.getElementById('cart-sidebar').classList.add('open');
document.getElementById('cart-overlay').classList.add('active');
document.body.style.overflow='hidden';
},
closeCart(){
document.getElementById('cart-sidebar').classList.remove('open');
document.getElementById('cart-overlay').classList.remove('active');
document.body.style.overflow='';
},
openCheckout(){
if(!currentUser){ this.openAuth(); return; }
if(!currentUser.cart || !currentUser.cart.length){ this.showNotif('Savatcha bo\'sh!','error'); return; }
const total=currentUser.cart.reduce((s,x)=>s+x.price*x.qty,0);
document.getElementById('checkout-total').innerText='$'+total.toFixed(2);
document.getElementById('checkout-overlay').classList.add('active');
document.body.style.overflow='hidden';
},
closeCheckout(){
document.getElementById('checkout-overlay').classList.remove('active');
document.body.style.overflow='';
},
selectPayment(method){
state.payment=method;
if(method!=='cash') document.getElementById('card-form').style.display='block';
else document.getElementById('card-form').style.display='none';
this.showNotif(`${method} to'lov tizimi tanlandi`,'info');
},
confirmOrder(){
if(!state.payment){ this.showNotif("To'lov tizimini tanlang",'error'); return; }
const cardNum=document.getElementById('card-number')?.value;
if(state.payment!=='cash' && (!cardNum || cardNum.length<10)){ this.showNotif("Karta ma'lumotlarini to'ldiring",'error'); return; }
const total=currentUser.cart.reduce((s,x)=>s+x.price*x.qty,0);
if(!currentUser.history) currentUser.history = [];
currentUser.cart.forEach(item => {
currentUser.history.unshift({ id: item.id, returnedDate: new Date().toLocaleDateString('uz-UZ'), format: item.format, paid: item.price });
});
this.showNotif(`Buyurtma qabul qilindi! Jami: $${total.toFixed(2)} ✓`, 'success');
currentUser.cart = [];
state.payment = null;
syncUserToLocal();
this.renderCart();
this.updateBadges();
this.closeCheckout();
this.closeCart();
},
// WISHLIST
toggleWish(id,btn){
if(!currentUser){ this.openAuth(); this.showNotif('Saqlash uchun tizimga kiring', 'error'); return; }
if(!currentUser.wishlist) currentUser.wishlist = [];
const idx = currentUser.wishlist.indexOf(id);
if(idx === -1){
currentUser.wishlist.push(id);
this.showNotif("Saqlanganlarga qo'shildi ♥",'info');
} else {
currentUser.wishlist.splice(idx,1);
this.showNotif(`Olindi`,'info');
}
syncUserToLocal();
this.updateBadges();
this.renderWishlist();
if(btn){
const inWish=currentUser.wishlist.includes(id);
btn.classList.toggle('active',inWish);
const icon=btn.querySelector('i');
if(icon) icon.className=inWish?'fa-solid fa-heart':'fa-regular fa-heart';
if(btn.id==='detail-wish-btn'){
btn.className=`btn ${inWish?'btn-danger':'btn-ghost'}`;
btn.innerHTML=`<i class="fa-${inWish?'solid':'regular'} fa-heart"></i> ${inWish?'Saqlangan':'Saqlash'}`;
}
}
this.renderBooks();
},
renderWishlist(){
const grid = document.getElementById('wishlist-grid');
const wish = currentUser ? currentUser.wishlist || [] : [];
if(!wish.length){
grid.innerHTML=`<div style="grid-column:1/-1;text-align:center;padding:40px;"><i class="fa-regular fa-heart" style="font-size:2.5rem;display:block;margin-bottom:14px;opacity:0.3;"></i><p>Saqlanganlar yo'q.</p></div>`;
return;
}
let allBooks = [...DEFAULT_BOOKS];
users.forEach(u => { if(u.uploadedBooks) allBooks.push(...u.uploadedBooks); });
grid.innerHTML='';
wish.forEach(id=>{
const b = allBooks.find(x=>x.id===id);
if(!b) return;
const div=document.createElement('div'); div.className='wish-item';
div.innerHTML=`<img src="${b.cover}" alt="${b.title}"><div class="wish-label">${b.title}</div><button class="wish-remove" onclick="event.stopPropagation();app.toggleWish(${b.id},this)"><i class="fa-solid fa-xmark"></i></button>`;
div.addEventListener('click',()=>this.openDetail(b.id));
grid.appendChild(div);
});
},
renderHistory(){
const histDiv = document.getElementById('history-list');
const history = currentUser ? currentUser.history || [] : [];
if(!history.length){
histDiv.innerHTML=`<div class="empty-state"><i class="fa-solid fa-clock"></i><p>Tarix bo'sh</p></div>`;
return;
}
let allBooks = [...DEFAULT_BOOKS];
users.forEach(u => { if(u.uploadedBooks) allBooks.push(...u.uploadedBooks); });
histDiv.innerHTML = history.map(h=>{
const b = allBooks.find(x=>x.id===h.id);
if(!b) return '';
return `<div class="history-item"><img src="${b.cover}" alt="${b.title}"><div class="hi-info"><div class="hi-title">${b.title}</div><div class="hi-date">${h.returnedDate || 'Qaytarilgan'}</div></div><span class="hi-status returned"><i class="fa-solid fa-check"></i> Qaytarildi</span></div>`;
}).join('');
},
updateBadges(){
if(!currentUser) {
document.getElementById('cart-count').textContent='0';
document.getElementById('wish-count').style.display='none';
return;
}
const cartTotal = (currentUser.cart || []).reduce((s,x)=>s+x.qty,0);
document.getElementById('cart-count').textContent=cartTotal;
const wishCount = (currentUser.wishlist || []).length;
const wbadge=document.getElementById('wish-count');
if(wishCount){
wbadge.style.display='';
wbadge.textContent=wishCount;
} else wbadge.style.display='none';
document.getElementById('stat-cart').textContent=cartTotal;
document.getElementById('stat-wish').textContent=wishCount;
document.getElementById('stat-borrowed').textContent = (currentUser.activeBooks || []).length;
document.getElementById('stat-read').textContent = (currentUser.history || []).length;
},
// AUTH
openAuth(){
document.getElementById('auth-overlay').classList.add('active');
document.body.style.overflow='hidden';
},
closeAuth(){
document.getElementById('auth-overlay').classList.remove('active');
document.body.style.overflow='';
},
switchAuthTab(tab){
const loginPanel = document.getElementById('auth-login-panel');
const regPanel = document.getElementById('auth-register-panel');
const loginTab = document.getElementById('auth-tab-login');
const regTab = document.getElementById('auth-tab-register');
if(tab==='login'){
loginPanel.style.display='block';
regPanel.style.display='none';
loginTab.classList.add('active');
regTab.classList.remove('active');
} else {
loginPanel.style.display='none';
regPanel.style.display='block';
loginTab.classList.remove('active');
regTab.classList.add('active');
}
},
setUserType(type){
currentUserType = type;
const sellerFields = document.getElementById('seller-fields');
if(type === 'seller') sellerFields.style.display = 'block';
else sellerFields.style.display = 'none';
},
handleLogin(e){
e.preventDefault();
const username = document.getElementById('login-user').value.trim();
const password = document.getElementById('login-pass').value;
const remember = document.getElementById('remember-me').checked;
const user = users.find(u => u.username === username && u.password === password);
if(user){
currentUser = user;
adminAskedThisSession = false;
if(remember) localStorage.setItem('kb_session_' + currentDeviceId, JSON.stringify({ username: currentUser.username, password: currentUser.password }));
else localStorage.removeItem('kb_session_' + currentDeviceId);
syncUserToLocal();
this.closeAuth();
this.updateAuthUI();
this.renderCabinet();
this.goCabinet();
this.showNotif(`Xush kelibsiz, ${user.username}!`, 'success');
} else { this.showNotif("Login yoki parol noto'g'ri!", 'error'); }
},
handleRegister(e){
e.preventDefault();
const phone = document.getElementById('reg-phone').value.trim();
const username = document.getElementById('reg-username').value.trim();
const password = document.getElementById('reg-password').value;
const remember = document.getElementById('reg-remember').checked;
const role = currentUserType === 'seller' ? 'seller' : 'buyer';
if(users.find(u=>u.username===username)){ this.showNotif('Bunday foydalanuvchi mavjud', 'error'); return; }
let newUser = { id: 'u'+Date.now(), username, password, role, name: username, email: username+'@user.uz', phone, bio: '', wishlist: [], cart: [], activeBooks: [], history: [], uploadedBooks: [], premium: false, premiumExpiry: null };
if(role === 'seller'){
newUser.passport = document.getElementById('reg-passport').value.trim();
newUser.address = document.getElementById('reg-address').value.trim();
}
users.push(newUser);
localStorage.setItem('kb_users', JSON.stringify(users));
currentUser = newUser;
adminAskedThisSession = false;
if(remember) localStorage.setItem('kb_session_' + currentDeviceId, JSON.stringify({ username: currentUser.username, password: currentUser.password }));
else localStorage.removeItem('kb_session_' + currentDeviceId);
this.closeAuth();
this.updateAuthUI();
this.renderCabinet();
this.goCabinet();
this.showNotif(`Tabriklaymiz! Ro'yxatdan o'tdingiz.`, 'success');
},
socialRegister(provider){
let fakeUsername = provider + '_' + Math.floor(Math.random()*10000);
let newUser = { id: 'soc'+Date.now(), username: fakeUsername, password: 'social', role: 'buyer', name: fakeUsername, email: fakeUsername+'@social.uz', phone: '', bio: '', wishlist: [], cart: [], activeBooks: [], history: [], uploadedBooks: [], premium: false, premiumExpiry: null };
users.push(newUser);
localStorage.setItem('kb_users', JSON.stringify(users));
currentUser = newUser;
localStorage.setItem('kb_session_' + currentDeviceId, JSON.stringify({ username: currentUser.username, password: currentUser.password }));
adminAskedThisSession = false;
this.closeAuth();
this.updateAuthUI();
this.renderCabinet();
this.goCabinet();
this.showNotif(`${provider} orqali ro'yxatdan o'tdingiz!`, 'success');
},
logout(){
currentUser = null;
isAdmin = false;
adminAskedThisSession = false;
localStorage.removeItem('kb_session_' + currentDeviceId);
this.updateAuthUI();
this.renderBooks();
this.goHome();
this.showNotif("Chiqildi. Tez orada ko'rishamiz! 👋",'info');
},
updateAuthUI(){
const btn = document.getElementById('auth-btn'); const lbl = document.getElementById('auth-label');
const regBtn = document.getElementById('register-btn');
if(currentUser){
lbl.textContent='Kabinet';
btn.querySelector('i').className='fa-solid fa-id-card';
if(regBtn) regBtn.style.display = 'none';
} else {
lbl.textContent='Kirish';
btn.querySelector('i').className='fa-solid fa-user';
if(regBtn) regBtn.style.display = 'inline-flex';
}
},
// CABINET
renderCabinet(){
if(!currentUser) return;
document.getElementById('cab-name').textContent = currentUser.name || currentUser.username;
document.getElementById('cab-email').textContent = currentUser.email;
document.getElementById('cabinet-avatar').textContent = (currentUser.name || currentUser.username).charAt(0).toUpperCase();
const badgeSpan = document.getElementById('profile-badge');
if(currentUser.premium){
badgeSpan.innerHTML='<i class="fa-solid fa-crown"></i> Premium A\'zo';
badgeSpan.style.background='rgba(193,127,58,0.25)';
} else badgeSpan.innerHTML = currentUser.role === 'seller' ? '<i class="fa-solid fa-box"></i> Sotuvchi' : '<i class="fa-solid fa-bag-shopping"></i> Xaridor';
const activeBooks = currentUser.activeBooks || [];
const activeDiv = document.getElementById('active-books-list');
let allBooks = [...DEFAULT_BOOKS];
users.forEach(u => { if(u.uploadedBooks) allBooks.push(...u.uploadedBooks); });
activeDiv.innerHTML = activeBooks.map(ab => {
const b = allBooks.find(x=>x.id===ab.id);
if(!b) return '';
return `<div class="active-book"><img src="${b.cover}" alt="${b.title}"><div class="ab-info"><div class="ab-title">${b.title}</div><div class="ab-due">${ab.due || 'Muddati: 14 kun'}</div><div class="progress-bar"><div class="progress-fill" style="width:${ab.progress || 0}%"></div></div><div style="font-size:0.75rem;margin-top:4px;">${ab.progress || 0}% o'qildi</div></div><button class="btn btn-ghost btn-sm" onclick="app.returnActiveBook(${ab.id})"><i class="fa-solid fa-rotate-left"></i> Qaytarish</button></div>`;
}).join('');
const membership = document.getElementById('membership-card');
if(currentUser.premium){
membership.innerHTML = `<div class="membership-top"><div><h3><i class="fa-solid fa-crown"></i> Premium aʼzo</h3><p>Barcha imkoniyatlardan foydalanmoqdasiz.</p></div><div class="membership-price"><div class="price-big">Aktiv</div></div></div><div class="feature-list"><div class="feature-row"><i class="fa-solid fa-check"></i> Cheksiz premium kitoblar</div><div class="feature-row"><i class="fa-solid fa-check"></i> Offline yuklab olish</div><div class="feature-row"><i class="fa-solid fa-check"></i> Eksklyuziv nashrlar</div><div class="feature-row"><i class="fa-solid fa-check"></i> Reklamasiz tajriba</div></div><button class="btn btn-gold btn-full" onclick="app.showNotif('Siz premium aʼzosiz!','info')"><i class="fa-solid fa-crown"></i> Obuna boshqaruvi</button>`;
} else {
membership.innerHTML = `<div class="membership-top"><div><h3><i class="fa-solid fa-crown"></i> Premium Plan</h3><p>Cheksiz kitoblar, eksklyuziv nashrlar va erta kirish</p></div><div class="membership-price"><div class="price-big">${currentUser.role === 'seller' ? '$2.00' : '$9.99'}</div><div class="price-period">/ oyiga</div></div></div><div class="feature-list"><div class="feature-row"><i class="fa-solid fa-check"></i> Cheksiz premium kitoblar</div><div class="feature-row"><i class="fa-solid fa-check"></i> Offline yuklab olish</div><div class="feature-row"><i class="fa-solid fa-check"></i> Eksklyuziv nashrlar</div><div class="feature-row"><i class="fa-solid fa-check"></i> Reklamasiz tajriba</div></div><button class="btn btn-gold btn-full" onclick="app.initiatePremiumUpgrade()"><i class="fa-solid fa-crown"></i> Premiumga O'tish</button>`;
}
const sellerLink = document.getElementById('seller-panel-link');
const sellerTab = document.getElementById('dash-tab-seller');
if(currentUser.role === 'seller'){
sellerLink.style.display = 'flex';
sellerTab.style.display = 'block';
} else {
sellerLink.style.display = 'none';
sellerTab.style.display = 'none';
}
this.updateBadges();
this.renderWishlist();
this.renderHistory();
},
returnActiveBook(bookId){
if(!currentUser) return;
let idx = currentUser.activeBooks.findIndex(ab => ab.id === bookId);
if(idx !== -1){
let returned = currentUser.activeBooks[idx];
currentUser.activeBooks.splice(idx,1);
if(!currentUser.history) currentUser.history = [];
currentUser.history.push({ id: returned.id, returnedDate: new Date().toLocaleDateString() });
syncUserToLocal();
this.renderCabinet();
this.showNotif('Kitob qaytarildi!', 'success');
}
},
// SELLER PANEL
renderSellerPanel(){
const container = document.getElementById('seller-content');
if(!container) return;
const canUpload = currentUser.premium ? true : ((currentUser.uploadedBooks?.length || 0) < 5);
let uploadMsg = currentUser.premium ? 'Premium aʼzo sifatida cheksiz kitob yuklay olasiz.' : `Oyiga 5 tagacha kitob yuklash mumkin (${(currentUser.uploadedBooks?.length || 0)}/5)`;
container.innerHTML = `
<div class="section-title"><i class="fa-solid fa-upload"></i> Kitob yuklash</div>
<p>${uploadMsg}</p>
${!currentUser.premium && (currentUser.uploadedBooks?.length || 0) >= 5 ? `<p style="color:var(--danger);">Limit to'ldi. Premiumga o'ting.</p>` : `
<div class="form-group"><label>Kitob nomi</label><input type="text" id="new-book-title" class="form-input"></div>
<div class="form-group"><label>Muallif</label><input type="text" id="new-book-author" class="form-input"></div>
<div class="form-group"><label>Janr</label><input type="text" id="new-book-genre" class="form-input"></div>
<div class="form-group"><label>Narx ($)</label><input type="number" id="new-book-price" class="form-input" value="0"></div>
<div class="form-group"><label>Premium kitobmi?</label><select id="new-book-premium" class="form-input"><option value="false">Yo'q</option><option value="true">Ha (faqat premium a'zolar)</option></select></div>
<div class="form-group"><label>Rasm URL</label><input type="text" id="new-book-cover" class="form-input" value="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=400&q=80"></div>
<div class="form-group"><label>Tavsif</label><textarea id="new-book-desc" class="form-input" rows="2"></textarea></div>
<button class="btn btn-gold" onclick="app.uploadBook()">Yuklash</button>
`}
<hr class="divider" style="margin:20px 0;">
<div class="section-title"><i class="fa-solid fa-book"></i> Mening kitoblarim</div>
<div id="my-books-list"></div>
`;
this.renderMyBooks();
},
renderMyBooks(){
const container = document.getElementById('my-books-list');
if(!container) return;
const myBooks = currentUser.uploadedBooks || [];
if(!myBooks.length){ container.innerHTML = '<p>Hali kitob yuklamagansiz.</p>'; return; }
container.innerHTML = myBooks.map(b => `<div style="display:flex; gap:12px; margin-bottom:10px; padding:8px; background:var(--ink-3); border-radius:8px;"><img src="${b.cover}" width="40" height="60" style="object-fit:cover;"><div><strong>${b.title}</strong> — ${b.author}<br>${b.price===0?'Bepul':'$'+b.price} ${b.premium ? '<i class="fa-solid fa-crown"></i> Premium' : ''}</div></div>`).join('');
},
uploadBook(){
if(!currentUser) return;
if(!currentUser.premium && (currentUser.uploadedBooks?.length || 0) >= 5){ this.showNotif("Limit to'ldi, premiumga o'ting",'error'); return; }
const title = document.getElementById('new-book-title').value.trim();
const author = document.getElementById('new-book-author').value.trim();
const genre = document.getElementById('new-book-genre').value.trim();
const price = parseFloat(document.getElementById('new-book-price').value);
const premium = document.getElementById('new-book-premium').value === 'true';
const cover = document.getElementById('new-book-cover').value.trim();
const desc = document.getElementById('new-book-desc').value.trim();
if(!title || !author || !genre){ this.showNotif("To'ldirilmagan maydonlar bor",'error'); return; }
const newId = genBookId();
const newBook = { id: newId, title, author, year: new Date().getFullYear(), genre, price, premium, rating: 0, reviews: 0, cover, desc };
if(!currentUser.uploadedBooks) currentUser.uploadedBooks = [];
currentUser.uploadedBooks.push(newBook);
syncUserToLocal();
this.renderSellerPanel();
this.renderBooks();
this.showNotif('Kitob yuklandi!', 'success');
},
initiatePremiumUpgrade(){
if(!currentUser){ this.openAuth(); return; }
let amount = currentUser.role === 'seller' ? 2 : 9.99;
this.showNotif(`Premiumga o'tish uchun $${amount} to'lov amalga oshiriladi. Birinchi oy bepul!`, 'info');
setTimeout(()=>{
if(confirm("To'lovni tasdiqlaysizmi?")){
currentUser.premium = true;
currentUser.premiumExpiry = new Date(Date.now()+30*24*60*60*1000).toISOString();
syncUserToLocal();
this.showNotif("Tabriklaymiz! Premium a'zo bo'ldingiz.", 'success');
this.renderCabinet();
if(currentUser.role === 'seller') this.renderSellerPanel();
}
},200);
},
openPremiumModal(){
document.getElementById('premium-overlay').classList.add('active');
document.body.style.overflow='hidden';
},
closePremium(){
document.getElementById('premium-overlay').classList.remove('active');
document.body.style.overflow='';
},
// NEWS & SERVICES PAGES
renderNews() {
const grid = document.getElementById('news-grid');
if(!grid) return;
grid.innerHTML = NEWS_ITEMS.map(news => `
<div class="news-card">
<span class="news-date">${news.date}</span>
<h3>${news.title}</h3>
<p>${news.desc}</p>
<button class="btn btn-outline btn-sm" onclick="app.showNotif(&apos;Batafsil ma&apos;lumot tez orada!&apos;, &apos;info&apos;)">Batafsil</button>
</div>
`).join('');
},
renderServices() {
const grid = document.getElementById('services-grid');
if(!grid) return;
grid.innerHTML = SERVICES_ITEMS.map(service => `
<div class="service-card" onclick="app.showNotif('${service.title} xizmati tez orada!', 'info')">
<i class="fa-solid ${service.icon}"></i>
<h3>${service.title}</h3>
<p>${service.desc}</p>
</div>
`).join('');
},
// SETTINGS
saveSettings(){
if(currentUser){
currentUser.name = document.getElementById('edit-name').value;
currentUser.username = document.getElementById('edit-user').value;
currentUser.email = document.getElementById('edit-email').value;
currentUser.phone = document.getElementById('edit-phone').value;
currentUser.bio = document.getElementById('edit-bio').value;
syncUserToLocal();
this.showNotif('Ma\'lumotlar saqlandi!', 'success');
this.renderCabinet();
}
},
// NOTIFICATIONS
showNotif(msg,type='info'){
const stack=document.getElementById('notif-stack');
const icons={success:'fa-check',error:'fa-xmark',info:'fa-star'};
const n=document.createElement('div');
n.className=`notif ${type}`;
n.innerHTML=`<div class="notif-icon"><i class="fa-solid ${icons[type]||'fa-info'}"></i></div><span class="notif-text">${msg}</span><button class="notif-close" onclick="this.closest('.notif').remove()"><i class="fa-solid fa-xmark"></i></button>`;
stack.appendChild(n);
setTimeout(()=>n.classList.add('show'),80);
setTimeout(()=>{ n.classList.remove('show'); setTimeout(()=>n.remove(),500); },3800);
},
// SEARCH SUGGESTIONS
showSuggestions(q){
const box=document.getElementById('suggestions');
if(!q||q.length<2){ box.style.display='none'; return; }
let allBooks = [...DEFAULT_BOOKS];
users.forEach(u=>{ if(u.uploadedBooks) allBooks.push(...u.uploadedBooks); });
const res=allBooks.filter(b=>b.title.toLowerCase().includes(q)||b.author.toLowerCase().includes(q)).slice(0,5);
if(!res.length){ box.style.display='none'; return; }
box.style.display='block';
box.innerHTML=res.map(b=>`<div class="suggestion-item" onclick="app.selectSuggestion('${b.title.replace(/'/g,"\\'")}')"><img src="${b.cover}" alt=""><div class="sug-text"><div class="sug-title">${b.title}</div><div class="sug-author">${b.author}</div></div><span style="font-size:0.75rem;">${b.genre}</span></div>`).join('');
},
selectSuggestion(title){
document.getElementById('search-input').value=title;
document.getElementById('suggestions').style.display='none';
state.search=title.toLowerCase();
this.renderBooks();
},
// MOBILE NAV
toggleMobileNav(){
const nav = document.getElementById('mobile-nav');
const btn = document.getElementById('hamburger-btn');
nav.classList.toggle('open');
btn.classList.toggle('open');
},
closeMobileNav(){
document.getElementById('mobile-nav').classList.remove('open');
document.getElementById('hamburger-btn').classList.remove('open');
},
// BOOK READING MODAL
_readFontSize: 1.15,
openReadModal(book){
document.getElementById('read-modal-title').textContent = book.title + ' — ' + book.author;
const body = document.getElementById('read-modal-body');
const paragraphs = this._generateSampleContent(book);
body.innerHTML = paragraphs.map(p => `<p>${p}</p>`).join('');
body.style.fontSize = this._readFontSize + 'rem';
document.getElementById('read-modal-overlay').classList.add('active');
document.body.style.overflow = 'hidden';
body.onscroll = () => {
const pct = Math.round((body.scrollTop / (body.scrollHeight - body.clientHeight)) * 100);
document.getElementById('read-progress-text').textContent = pct + "% o'qildi";
};
},
closeReadModal(){
document.getElementById('read-modal-overlay').classList.remove('active');
document.body.style.overflow = '';
},
changeFontSize(delta){
this._readFontSize = Math.min(1.6, Math.max(0.85, this._readFontSize + delta * 0.1));
document.getElementById('read-modal-body').style.fontSize = this._readFontSize + 'rem';
},
saveReadProgress(){
if(!currentUser) return;
const pct = parseInt(document.getElementById('read-progress-text').textContent) || 0;
this.showNotif(`O'qish jarayoni ${pct}% saqlanildi!`, 'success');
this.closeReadModal();
},
_generateSampleContent(book){
const intros = [
`"${book.title}" — ${book.author}ning bu asari o'z davri uchun haqiqiy inqilob bo'ldi.`,
`${book.genre} janrining eng yaxshi namunalaridan biri sifatida tan olingan bu kitob ko'plab o'quvchilar qalbida chuqur iz qoldirdi.`,
`${book.author} o'zining ushbu asarida hayotning eng qiyin savollariga javob topishga harakat qiladi.`,
];
const middles = [
`Voqealar zinada boshlandi. Sokin oqshom havosi qahramonimizning xayollariga suzib kirdi. U uzoq yillar mobaynida bu lahzani orzu qilgan edi.`,
`Shahar gashtlari ostida bir dunyo sir yashirindi. Har bir burchak o'z hikoyasini so'zlab turardi — go'yo toshlar, devorlar va eski binolar tilga kirgan kabi.`,
`"Qanday qilib?" deb so'radi u. Javob uzoqda emas, balki o'z ichida — yillar davomida yig'ilib qolgan his-tuyg'ular, xotiralar va umidlar orasida edi.`,
`Vaqt o'tib borardi, lekin ba'zida u tinib qolganday tuyulardi. Xuddi eski soat kabi — uning qo'llari harakatlanardi, ammo ichi bo'sh edi.`,
`Bu dunyo go'zallik va dahshat o'rtasida muvozanatda turardi. ${book.author} bu ikki olamni bir-biriga bog'lash san'atini mukammal egallagan edi.`,
];
const endings = [
`Kitobni yopganingizda, uning ta'siri ko'nglida qoladi. "${book.title}" shunchaki bir asar emas — u hayot haqida boshqacha fikrlashga undaydi.`,
`Yakuniy sahifada qahramonimiz nihoyat o'ziga javob topadi. Bu javob oddiy, lekin chuqur ma'noga ega edi.`,
`${book.author} bu asar orqali o'quvchiga bitta narsani isbotladi: har qanday to'siq, har qanday azob — bularning hammasi o'tkinchi. Muhim narsa — davom etishdir.`,
];
const content = [intros[Math.floor(Math.random()*intros.length)]];
for(let i=0;i<6;i++) content.push(middles[i % middles.length]);
content.push(endings[Math.floor(Math.random()*endings.length)]);
return content;
},
openBookForReading(bookId){
let allBooks = [...DEFAULT_BOOKS];
users.forEach(u => { if(u.uploadedBooks) allBooks.push(...u.uploadedBooks); });
const b = allBooks.find(x=>x.id===bookId);
if(!b) return;
if(b.premium && (!currentUser || (!currentUser.premium && currentUser.role !== 'admin'))){
this.openPremiumModal(); return;
}
if(!currentUser){ this.openAuth(); this.showNotif("O'qish uchun tizimga kiring",'error'); return; }
if(!currentUser.activeBooks) currentUser.activeBooks = [];
if(!currentUser.activeBooks.find(ab=>ab.id===b.id)){
currentUser.activeBooks.push({ id: b.id, due: 'Muddatsiz', progress: 0, startDate: new Date().toLocaleDateString('uz-UZ') });
syncUserToLocal();
}
this.closeDetail();
this.openReadModal(b);
},
// EVENT LISTENERS
setupListeners(){
document.getElementById('theme-btn').addEventListener('click',()=>this.toggleTheme());
document.getElementById('auth-btn').addEventListener('click',()=>{ currentUser?this.goCabinet():this.openAuth(); });
const regBtn = document.getElementById('register-btn'); if(regBtn) regBtn.addEventListener('click',()=>this.openAuth());
document.getElementById('cart-open-btn').addEventListener('click',()=>this.openCart());
const si=document.getElementById('search-input');
si.addEventListener('input',e=>{
state.search=e.target.value.toLowerCase();
this.showSuggestions(e.target.value.trim());
this.renderBooks();
});
si.addEventListener('blur',()=>setTimeout(()=>document.getElementById('suggestions').style.display='none',200));
si.addEventListener('keydown', e => {
if(e.key === 'Enter'){
document.getElementById('suggestions').style.display='none';
this.renderBooks();
this.goCatalog();
}
});
document.getElementById('sort-select').addEventListener('change',e=>{
state.sort=e.target.value;
this.renderBooks();
});
document.addEventListener('keydown',e=>{
if(e.key==='Escape'){
this.closeDetail();
this.closeCart();
this.closeAuth();
this.closePremium();
this.closeFormatModal();
this.closeReadModal();
document.body.style.overflow='';
}
});
const header=document.getElementById('site-header');
window.addEventListener('scroll',()=>{
header.classList.toggle('scrolled',window.scrollY>40);
const btt = document.getElementById('back-to-top');
btt.classList.toggle('visible', window.scrollY > 400);
const el = document.documentElement;
const scrollTop = window.scrollY;
const docHeight = el.scrollHeight - el.clientHeight;
const pct = docHeight > 0 ? (scrollTop / docHeight * 100).toFixed(1) : 0;
document.getElementById('reading-progress-bar').style.width = pct + '%';
},{passive:true});
document.addEventListener('click', e => {
const nav = document.getElementById('mobile-nav');
const btn = document.getElementById('hamburger-btn');
if(nav.classList.contains('open') && !nav.contains(e.target) && !btn.contains(e.target)){
this.closeMobileNav();
}
});
}
};
// STATE VARIABLES
let state = {
genre: 'all',
sort: 'newest',
search: '',
view: 'grid',
payment: null
};
let currentFormatBook = null;
let selectedFormat = null;
let currentUserType = 'buyer';
document.addEventListener('DOMContentLoaded', () => app.init());