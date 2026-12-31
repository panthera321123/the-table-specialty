/* The Table: every fact on the site lives in this file. Change it here and it changes everywhere.
   Item: id, English name, Malay name (blank = same), English line, Malay line, extras.
   Extras: p = price in RM (only prices published in April 2026 are filled in),
           i = photo, n = new, w = goes well with, d = drink, out = 1 when sold out */
const ORDERING = false; // the paid extra. true = food ordering is on
const ORDER_LINK = ''; // his Genius ordering page goes here, and the order button opens it
const RATING = { score: '4.7', count: 256 }; // Google, checked 31 December 2026
const NOTICE = ['', '']; // one line across the top, English and BM, for example 'Closed 1 January'

const MENU = [
  { id: 'new', en: 'New', ms: 'Baharu', items: [
    ['nero', 'Nero e Oro Calamari', '', 'Black spaghetti with garlic, chilli and mushrooms, under golden calamari and Parmesan', 'Spageti hitam dengan bawang putih, cili dan cendawan, bersama sotong goreng rangup dan Parmesan', { i: 'nero', n: 1 }],
    ['crema', 'Nero e Crema', '', 'Black spaghetti in creamy Alfredo carbonara, with breaded chicken, cherry tomatoes and rocket', 'Spageti hitam dalam sos Alfredo carbonara berkrim, dengan ayam bersalut rangup, tomato ceri dan daun roket', { n: 1 }],
    ['rosecake', 'Rose Lychee Cheesecake', '', 'Pink, creamy and floral', 'Merah jambu, berkrim dan harum bunga ros', { i: 'rosecake', n: 1, w: 'rosedrink' }],
    ['rosedrink', 'Rose Lychee Sparkling', '', 'The fizzy half of the pink duo', 'Pasangan bersoda untuk kek keju merah jambu', { i: 'rosedrink', n: 1, w: 'rosecake', d: 1 }]] },
  { id: 'coffee', en: 'Coffee', ms: 'Kopi', pic: 'capp', alt: ['Latte art in a white cup', 'Seni latte dalam cawan putih'], items: [
    ['cremo', 'Cremo Latte', '', 'The house signature', 'Minuman istimewa kami', { d: 1 }],
    ['dirty', 'Dirty Latte', '', 'Espresso over cold milk', 'Espreso atas susu sejuk', { d: 1 }],
    ['thunder', 'Black Thunder', '', '“To die for”, says a Google reviewer', '“To die for”, kata pengulas Google', { d: 1 }],
    ['forest', 'Black Forest Latte', '', 'Raspberry, cream and shaved chocolate', 'Raspberi, krim dan serutan coklat', { p: 16, d: 1 }],
    ['rock', 'Espresso on the Rock', '', 'Espresso over ice', 'Espreso dengan ais', { p: 10, d: 1, w: 'brownie' }],
    ['spanish', 'Spanish Latte', '', 'Milky and sweet', 'Berkrim dan manis', { d: 1 }],
    ['pour', 'Pour-over', '', 'Single-origin beans', 'Biji kopi satu asal', { d: 1 }],
    ['bottle', 'Bottled Coffee', 'Kopi Botol', 'Chilled, to take home', 'Sejuk, untuk dibawa pulang', { i: 'bottles', d: 1 }]] },
  { id: 'drinks', en: 'Not coffee', ms: 'Bukan kopi', items: [
    ['matcha', 'Iced Matcha', 'Matcha Ais', '17 Google reviews bring it up', 'Disebut dalam 17 ulasan Google', { i: 'matcha', d: 1 }],
    ['bandung', 'Bandung Matcha', '', 'Rose syrup, milk and matcha', 'Sirap ros, susu dan matcha', { d: 1 }],
    ['lemon', 'Honey Lemonade', 'Lemonad Madu', 'Honey, lemon and plenty of ice', 'Madu, lemon dan ais', { i: 'lemon', d: 1 }],
    ['mango', 'Mango Tango', '', 'Mango, cold and fruity', 'Mangga yang sejuk dan menyegarkan', { d: 1 }],
    ['orange', 'Orange Merrie', '', 'One to try with dinner', 'Sedap dengan makan malam', { d: 1 }],
    ['jasmine', 'Peach Jasmine', '', 'Peach and jasmine tea', 'Teh pic dan melur', { d: 1 }],
    ['peach', 'Iced Peach Tea', 'Teh Pic Ais', 'Peach tea over ice', 'Teh pic dengan ais', { d: 1 }]] },
  { id: 'mains', en: 'Mains', ms: 'Hidangan utama', items: [
    ['tomyum', 'Tom Yum Creamy Chicken Pasta', '', 'Spicy, sour and creamy', 'Pedas, masam dan berkrim', { i: 'tomyum' }],
    ['lamb', 'Lamb Grill', '', 'Grilled lamb shoulder, aglio olio, salad and sauce', 'Bahu kambing gril, aglio olio, salad dan sos', { i: 'lamb' }],
    ['butter', 'Buttermilk Chicken Rice', 'Nasi Ayam Buttermilk', 'Creamy buttermilk chicken, rice, a runny egg and salad', 'Ayam buttermilk berkrim, nasi, telur mata dan salad', { i: 'butter' }],
    ['pesto', 'Pesto Pasta', '', 'Basil pesto with cherry tomatoes', 'Pesto selasih dengan tomato ceri', { i: 'pesto' }],
    ['chicken', 'Grilled Chicken', 'Ayam Gril', 'Black pepper or mushroom sauce', 'Sos lada hitam atau cendawan', { i: 'chicken' }],
    ['fries', 'Curly Fries', 'Kentang Goreng Kerinting', 'For the middle of the table', 'Untuk dikongsi di tengah meja', { i: 'fries' }],
    ['butterpasta', 'Buttermilk Chicken Pasta', '', 'Fried chicken, creamy sauce', 'Ayam goreng, sos berkrim', {}],
    ['bolognese', 'Beef Bolognese', '', 'Rich beef and tomato sauce', 'Sos daging dan tomato yang pekat', {}],
    ['aglio', 'Aglio Olio with Grilled Chicken', '', 'Garlic, oil and chilli', 'Bawang putih, minyak dan cili', {}],
    ['garlicrice', 'Butter Garlic Rice', '', 'With lamb shoulder or grilled chicken', 'Dengan bahu kambing atau ayam gril', {}],
    ['lambrice', 'Lamb Shoulder Nasi Goreng', '', 'Fried rice topped with lamb', 'Nasi goreng dengan bahu kambing', {}],
    ['mertua', 'Nasi Goreng Mak Mertua', '', "Mother-in-law's fried rice", 'Nasi goreng gaya mak mertua', {}],
    ['ribeye', 'Rib Eye Steak', '', 'Tell us how you like it done', 'Beritahu kami tahap masakan pilihan anda', {}]] },
  { id: 'cakes', en: 'Cakes', ms: 'Kek', items: [
    ['cheesecake', 'Burnt Cheesecake', '', 'Dark top, soft middle', 'Atas gelap, tengah lembut', { i: 'cheesecake' }],
    ['tiramisu', 'Tiramisu', '', 'Dusted with cocoa, a ladyfinger on top', 'Ditabur koko, dengan biskut ladyfinger', { i: 'tiramisu' }],
    ['brownie', 'Brownie', '', 'Dense and chocolatey', 'Padat dengan rasa coklat', { i: 'brownie', p: 8, w: 'rock' }],
    ['pandan', 'Pandan Burnt Cheesecake', '', 'Guests keep mentioning it', 'Sering disebut pelanggan', {}],
    ['croissant', 'Almond Croissant', '', 'Filled with custard', 'Berintikan kastard', {}]] }
];

/* The four big plates on the home page */
const STARS = [
  { bg: '#17130f', fg: '#fff', img: 'nero', add: ['nero'], en: ['Nero e Oro Calamari', 'New. Black spaghetti, garlic, chilli and mushrooms, with golden calamari on top.'], ms: ['Nero e Oro Calamari', 'Baharu. Spageti hitam, bawang putih, cili dan cendawan, dengan sotong goreng rangup di atasnya.'] },
  { bg: '#f26a99', fg: '#1b1917', img: 'rose', add: ['rosecake', 'rosedrink'], en: ['The pink duo', 'New. Rose Lychee Cheesecake with a Rose Lychee Sparkling. Better together.'], ms: ['Pasangan merah jambu', 'Baharu. Rose Lychee Cheesecake bersama Rose Lychee Sparkling. Lebih sedap berdua.'] },
  { bg: '#566f1c', fg: '#fff', img: 'matcha', add: ['matcha'], en: ['Iced matcha', '17 Google reviews bring it up, and this is a coffee bar.'], ms: ['Matcha ais', 'Disebut dalam 17 ulasan Google, walaupun ini bar kopi.'] },
  { bg: '#93401b', fg: '#fff', img: 'cake', add: ['cheesecake'], en: ['Burnt cheesecake', 'Dark on top, soft in the middle. There is a pandan one too.'], ms: ['Kek keju bakar', 'Gelap di atas, lembut di tengah. Ada juga perisa pandan.'] }
];

/* The coffee table book. Photo pages have img, word pages have h and p. */
const BOOK = [
  { cover: 1, img: 'latte', en: ['The Table', 'George Town'], ms: ['The Table', 'George Town'] },
  { img: 'ice', alt: ['Iced coffee on a sunny ledge', 'Kopi ais di bawah cahaya matahari'] },
  { n: '2014', en: ['It started with pastry', 'A husband and wife open The Table in George Town.'], ms: ['Bermula dengan pastri', 'Sepasang suami isteri membuka The Table di George Town.'] },
  { n: '2016', en: ['Then came dinner', 'Western plates join the coffee on Lebuh Carnarvon, and the family platter becomes the one to order.'], ms: ['Kemudian, makan malam', 'Hidangan Barat menyertai kopi di Lebuh Carnarvon, dan ramai memesan dulang keluarga.'] },
  { img: 'lamb', alt: ['Lamb and aglio olio from the grill', 'Kambing gril dengan aglio olio'] },
  { img: 'tiramisu', alt: ['Coffee and tiramisu in the afternoon sun', 'Kopi dan tiramisu di bawah cahaya petang'] },
  { n: ['Now', 'Kini'], en: ['Jalan Green Hall', 'The coffee bar and the kitchen under one roof, a short walk from the sea.'], ms: ['Jalan Green Hall', 'Bar kopi dan dapur di bawah satu bumbung, dekat dengan laut.'] },
  { img: 'cooler', alt: ['A cold drink on the bar', 'Minuman sejuk di atas bar'] },
  { img: 'parm', alt: ['Pasta with rocket and Parmesan', 'Pasta dengan daun roket dan Parmesan'] },
  { dark: 1, en: ['“I can’t get any better than this”', "It's written on our door. Come and judge for yourself."], ms: ['“I can’t get any better than this”', 'Tertulis di pintu kami. Datang dan nilai sendiri.'] },
  { img: 'bottles', alt: ['Bottled coffee to take home', 'Kopi botol untuk dibawa pulang'] },
  { cover: 1, red: 1, en: ['Good coffee. Good food. Good company.', 'There is a seat for you.'], ms: ['Good coffee. Good food. Good company.', 'Ada tempat untuk anda.'], book: 1 }
];

/* Word for word from Google, copied 26 December 2026. … means shortened. */
const REVIEWS = [
  ['Yda Che Awang', 'They served top notch coffee and were definitely missing the coffee already. Black thunder and dirty latte are to die for. … A huge thanks to En Roslan for his warm service.', '3138005372890496915'],
  ['dinda mawar', 'First time datang dan memang puas hati! Ordered the Beef Bolognese and it was absolutely delicious. The sauce was rich, the beef was generous … Will definitely come back again.', '3138005372890496915'],
  ['Rivaldo Uvang Joeman', 'Me and my cousin really enjoyed the atmosphere here. Food was exceptionally delicious and of course it wouldn’t be complete without dessert to end our meal. … Loved it and will repeat again', '3138005372890496915'],
  ['Diba S', 'makanan sedapp! both lamb and ribeye lembuttt … mango tango not too sweet … overall good experience, will repeat. thanks!', '7278131515257982060']
];

/* Opening hours in minutes after midnight, Malaysia time. Day 0 is Sunday. */
const HOURS = { open: 720, close: 1320, lastTable: 1230, lastPick: 1290, rest: 4 };
/* Plates on the spinning table */
const SPIN = ['nero', 'matcha', 'lamb', 'rosecake', 'tomyum', 'lemon', 'butter', 'tiramisu'];

/* Expected dates, official calendar. Confirmed after the moon sighting. */
const RAMADAN = ['2027-02-08', '2027-03-09'];
const CAFE_WA = '60184710719', PANTHERA_WA = '60175141880';
const PLACE = 'https://maps.google.com/maps?cid=7278131515257982060', REVIEW = 'https://search.google.com/local/writereview?placeid=ChIJR36NoVLDSjARbAyHSw0eAWU';
