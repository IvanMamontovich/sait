// Auto-highlight active nav link + client-side helpers (slots, schedule mock, i18n)
// Note: This file is intentionally framework-free so it works by just opening .html files.
(() => {
  // ===== Active nav item =====
  const current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll("header nav a").forEach(a => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    if (href === current) a.classList.add("active");
    else a.classList.remove("active");
  });

  
  // ===== Mobile nav toggle =====
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("siteNav");
  if (navToggle && nav) {
    const closeNav = () => {
      document.body.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
    };
    navToggle.addEventListener("click", () => {
      const isOpen = document.body.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", closeNav));
    document.addEventListener("click", (e) => {
      if (!document.body.classList.contains("nav-open")) return;
      if (e.target.closest("header")) return;
      closeNav();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeNav();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) closeNav();
    });
  }


  // ===== i18n dictionaries =====
  const I18N = {
    uk: {
      brand: "Restaurant",
      footer: "© 2026 Restaurant. Усі права захищено.",

      "nav.home":"Головна",
      "nav.menu":"Меню",
      "nav.gallery":"Галерея",
      "nav.booking":"Бронювання",
      "nav.hall":"План залу",
      "nav.schedule":"Розклад",
      "nav.contacts":"Контакти",

      "nav.toggle":"Відкрити меню",

      "title.home":"Головна",
      "title.menu":"Меню",
      "title.gallery":"Галерея",
      "title.booking":"Бронювання",
      "title.hall":"План залу",
      "title.schedule":"Розклад",
      "title.contacts":"Контакти",

      "lang.uk":"Українська (UA)",
      "lang.en":"English (EN)",
      "lang.de":"Deutsch (DE)",
      "lang.vi":"В'єтнамська (VI)",

      "home.title":"Сучасний ресторанний сервіс",
      "home.subtitle":"Онлайн-бронювання столиків, актуальна доступність та зручне планування посадки гостей у режимі реального часу.",
      "home.cta":"Забронювати столик",
      "home.f1.title":"Онлайн-бронювання",
      "home.f1.text":"Швидкий вибір дати, часу та кількості гостей без дзвінків.",
      "home.f2.title":"Реальний час",
      "home.f2.text":"Актуальний статус столиків та відсутність подвійних бронювань.",
      "home.f3.title":"Комфорт гостей",
      "home.f3.text":"Автоматичний підбір столу відповідно до кількості гостей.",

      "hours.title":"Години роботи",
      "hours.weekdays":"Пн–Пт",
      "hours.sat":"Сб",
      "hours.sun":"Нд",
      "hours.addressLabel":"Адреса:",
      "hours.aria":"Години роботи",

      "menu.title":"Меню",
      "menu.subtitle":"Оберіть страви на будь-який смак — від закусок до десертів",
      "menu.cat.starters":"Закуски",
      "menu.cat.mains":"Основні страви",
      "menu.cat.drinks":"Напої",
      "menu.item.bruschetta.name":"Брускета з томатами",
      "menu.item.bruschetta.desc":"Хрусткий хліб, томати, базилік",
      "menu.item.cheeseboard.name":"Сирна тарілка",
      "menu.item.cheeseboard.desc":"Асорті сирів, горіхи, мед",
      "menu.item.steak.name":"Стейк з яловичини",
      "menu.item.steak.desc":"Соковитий стейк, овочі гриль",
      "menu.item.carbonara.name":"Паста Карбонара",
      "menu.item.carbonara.desc":"Бекон, вершковий соус, пармезан",
      "menu.item.espresso.name":"Еспресо",
      "menu.item.espresso.desc":"100% арабіка",
      "menu.item.lemonade.name":"Домашній лимонад",
      "menu.item.lemonade.desc":"Лимон, мʼята, цукор",

      "gallery.title":"Галерея",
      "gallery.subtitle":"Кілька кадрів атмосфери, страв і простору",
      "gallery.note":"Натисни на фото, щоб збільшити",
      "gallery.all":"Усе",
      "gallery.interior":"Інтерʼєр",
      "gallery.food":"Страви",
      "gallery.events":"Події",
      "gallery.filterLabel":"Фільтр галереї",
      "gallery.gridLabel":"Фотогалерея",
      "gallery.lightbox":"Перегляд фото",
      "gallery.item.mainhall":"Основний зал",
      "gallery.item.terrace":"Тераса",
      "gallery.item.pasta":"Паста",
      "gallery.item.steak":"Стейк",
      "gallery.item.dessert":"Десерт",
      "gallery.item.livemusic":"Жива музика",
      "gallery.open.gallery.item.mainhall":"Відкрити: Основний зал",
      "gallery.open.gallery.item.terrace":"Відкрити: Тераса",
      "gallery.open.gallery.item.pasta":"Відкрити: Паста",
      "gallery.open.gallery.item.steak":"Відкрити: Стейк",
      "gallery.open.gallery.item.dessert":"Відкрити: Десерт",
      "gallery.open.gallery.item.livemusic":"Відкрити: Жива музика",
      "gallery.close":"Закрити",
      "gallery.prev":"Назад",
      "gallery.next":"Далі",

      "booking.title":"Бронювання столика",
      "booking.subtitle":"Оберіть зручну дату та час — ми автоматично підберемо для вас столик",
      "booking.date":"Дата",
      "booking.time":"Час",
      "booking.guests":"Кількість гостей",
      "booking.pickTime":"Оберіть час",
      "booking.pickGuests":"Оберіть кількість",
      "booking.submit":"Підтвердити бронювання",
      "booking.note":"Після підтвердження ми надішлемо повідомлення з деталями бронювання.",
      "booking.noSlots":"Немає доступних слотів",
      "booking.noSlotsToday":"На сьогодні вже немає доступних слотів.",
      "booking.noSlotsDate":"Немає доступних слотів на цю дату.",
      "booking.pickDateTime":"Будь ласка, оберіть дату та час.",
      "booking.slotHint":"",
      "booking.modalTitle":"Заявку прийнято",
      "booking.modalText":"Ми підтвердимо бронювання найближчим часом.",
      "booking.modalHall":"Переглянути зал",
      "booking.modalDone":"Готово",
      "booking.sumDateLabel":"Дата",
      "booking.sumTimeLabel":"Час",
      "booking.sumGuestsLabel":"Гостей",
      "booking.modalAria":"Підтвердження бронювання",

      "hall.title":"План залу",
      "hall.subtitle":"Актуальний стан столиків на сьогодні",
      "hall.free":"Вільний",
      "hall.reserved":"Зарезервований",
      "hall.busy":"Зайнятий",
      "hall.disabled":"Недоступний",
      "hall.tableTitle":"Стіл № {n}",
      "hall.seats":"{seats} місця",
      "hall.aria":"План залу",

      "schedule.title":"Розклад бронювань",
      "schedule.subtitle":"Макет перегляду бронювань за день або тиждень.",
      "schedule.date":"Дата",
      "schedule.room":"Зал",
      "schedule.roomMain":"Основний зал",
      "schedule.roomTerrace":"Тераса",
      "schedule.day":"День",
      "schedule.week":"Тиждень",
      "schedule.note":"Порада: цей макет легко підключити до реальних даних бронювань.",
      "schedule.viewSwitch":"Перемикач вигляду",
      "schedule.dayAria":"Розклад за день",
      "schedule.weekAria":"Календар за тиждень",
      "schedule.legend.reserved":"бронювання",
      "schedule.legend.blocked":"буфер / блок",
      "schedule.time":"Час",
      "schedule.table":"Стіл {n}",
      "schedule.buffer":"Буфер",
      "schedule.guestsShort":"Гост.",
      "schedule.weekdaysShort":"Пн,Вт,Ср,Чт,Пт,Сб,Нд",

      "contacts.title":"Контакти",
      "contacts.subtitle":"Звʼяжіться з нами або завітайте особисто",
      "contacts.info":"Інформація",
      "contacts.write":"Написати нам",
      "contacts.send":"Надіслати",
      "contacts.phName":"Ваше імʼя",
      "contacts.phEmail":"Email",
      "contacts.phMsg":"Повідомлення",
      "contacts.addressLabel":"Адреса",
      "contacts.phoneLabel":"Телефон",
      "contacts.emailLabel":"Email",

      "common.close":"Закрити"
    },

    en: {
      brand: "Restaurant",
      footer: "© 2026 Restaurant. All rights reserved.",

      "nav.home":"Home",
      "nav.menu":"Menu",
      "nav.gallery":"Gallery",
      "nav.booking":"Booking",
      "nav.hall":"Floor plan",
      "nav.schedule":"Schedule",
      "nav.contacts":"Contacts",

      "nav.toggle":"Open menu",

      "title.home":"Home",
      "title.menu":"Menu",
      "title.gallery":"Gallery",
      "title.booking":"Booking",
      "title.hall":"Floor plan",
      "title.schedule":"Schedule",
      "title.contacts":"Contacts",

      "lang.uk":"Ukrainian (UA)",
      "lang.en":"English (EN)",
      "lang.de":"German (DE)",
      "lang.vi":"Vietnamese (VI)",

      "home.title":"Modern restaurant service",
      "home.subtitle":"Online table booking, live availability, and convenient seating planning in real time.",
      "home.cta":"Book a table",
      "home.f1.title":"Online booking",
      "home.f1.text":"Pick date, time, and guests in seconds — no calls needed.",
      "home.f2.title":"Real-time",
      "home.f2.text":"Up-to-date table statuses and no double bookings.",
      "home.f3.title":"Guest comfort",
      "home.f3.text":"Automatic table assignment based on party size.",

      "hours.title":"Opening hours",
      "hours.weekdays":"Mon–Fri",
      "hours.sat":"Sat",
      "hours.sun":"Sun",
      "hours.addressLabel":"Address:",
      "hours.aria":"Opening hours",

      "menu.title":"Menu",
      "menu.subtitle":"Choose dishes for every taste — from starters to desserts",
      "menu.cat.starters":"Starters",
      "menu.cat.mains":"Main dishes",
      "menu.cat.drinks":"Drinks",
      "menu.item.bruschetta.name":"Tomato bruschetta",
      "menu.item.bruschetta.desc":"Crispy bread, fresh tomatoes, basil",
      "menu.item.cheeseboard.name":"Cheese board",
      "menu.item.cheeseboard.desc":"Assorted cheeses, nuts, honey",
      "menu.item.steak.name":"Beef steak",
      "menu.item.steak.desc":"Juicy steak, grilled vegetables",
      "menu.item.carbonara.name":"Pasta Carbonara",
      "menu.item.carbonara.desc":"Bacon, creamy sauce, Parmesan",
      "menu.item.espresso.name":"Espresso",
      "menu.item.espresso.desc":"100% Arabica",
      "menu.item.lemonade.name":"Homemade lemonade",
      "menu.item.lemonade.desc":"Lemon, mint, sugar",

      "gallery.title":"Gallery",
      "gallery.subtitle":"A few shots of the vibe, dishes, and space",
      "gallery.note":"Tap a photo to enlarge",
      "gallery.all":"All",
      "gallery.interior":"Interior",
      "gallery.food":"Food",
      "gallery.events":"Events",
      "gallery.filterLabel":"Gallery filter",
      "gallery.gridLabel":"Photo gallery",
      "gallery.lightbox":"Photo viewer",
      "gallery.item.mainhall":"Main hall",
      "gallery.item.terrace":"Terrace",
      "gallery.item.pasta":"Pasta",
      "gallery.item.steak":"Steak",
      "gallery.item.dessert":"Dessert",
      "gallery.item.livemusic":"Live music",
      "gallery.open.gallery.item.mainhall":"Open: Main hall",
      "gallery.open.gallery.item.terrace":"Open: Terrace",
      "gallery.open.gallery.item.pasta":"Open: Pasta",
      "gallery.open.gallery.item.steak":"Open: Steak",
      "gallery.open.gallery.item.dessert":"Open: Dessert",
      "gallery.open.gallery.item.livemusic":"Open: Live music",
      "gallery.close":"Close",
      "gallery.prev":"Previous",
      "gallery.next":"Next",

      "booking.title":"Table booking",
      "booking.subtitle":"Choose a date and time — we’ll automatically assign a suitable table",
      "booking.date":"Date",
      "booking.time":"Time",
      "booking.guests":"Guests",
      "booking.pickTime":"Choose time",
      "booking.pickGuests":"Choose number",
      "booking.submit":"Confirm booking",
      "booking.note":"After confirmation we’ll send a message with booking details.",
      "booking.noSlots":"No available slots",
      "booking.noSlotsToday":"No available slots for today.",
      "booking.noSlotsDate":"No available slots for this date.",
      "booking.pickDateTime":"Please choose a date and time.",
      "booking.slotHint":"",
      "booking.modalTitle":"Request received",
      "booking.modalText":"We’ll confirm your booking shortly.",
      "booking.modalHall":"View floor plan",
      "booking.modalDone":"Done",
      "booking.sumDateLabel":"Date",
      "booking.sumTimeLabel":"Time",
      "booking.sumGuestsLabel":"Guests",
      "booking.modalAria":"Booking confirmation",

      "hall.title":"Floor plan",
      "hall.subtitle":"Current table status for today",
      "hall.free":"Available",
      "hall.reserved":"Reserved",
      "hall.busy":"Occupied",
      "hall.disabled":"Unavailable",
      "hall.tableTitle":"Table #{n}",
      "hall.seats":"{seats} seats",
      "hall.aria":"Floor plan",

      "schedule.title":"Booking schedule",
      "schedule.subtitle":"A layout for viewing reservations by day or week.",
      "schedule.date":"Date",
      "schedule.room":"Room",
      "schedule.roomMain":"Main hall",
      "schedule.roomTerrace":"Terrace",
      "schedule.day":"Day",
      "schedule.week":"Week",
      "schedule.note":"Tip: this layout can be connected to real reservation data.",
      "schedule.viewSwitch":"View switch",
      "schedule.dayAria":"Daily schedule",
      "schedule.weekAria":"Weekly calendar",
      "schedule.legend.reserved":"reservation",
      "schedule.legend.blocked":"buffer / block",
      "schedule.time":"Time",
      "schedule.table":"Table {n}",
      "schedule.buffer":"Buffer",
      "schedule.guestsShort":"Guests",
      "schedule.weekdaysShort":"Mon,Tue,Wed,Thu,Fri,Sat,Sun",

      "contacts.title":"Contacts",
      "contacts.subtitle":"Get in touch or visit us in person",
      "contacts.info":"Info",
      "contacts.write":"Message us",
      "contacts.send":"Send",
      "contacts.phName":"Your name",
      "contacts.phEmail":"Email",
      "contacts.phMsg":"Message",
      "contacts.addressLabel":"Address",
      "contacts.phoneLabel":"Phone",
      "contacts.emailLabel":"Email",

      "common.close":"Close"
    },

    de: {
      brand: "Restaurant",
      footer: "© 2026 Restaurant. Alle Rechte vorbehalten.",

      "nav.home":"Start",
      "nav.menu":"Menü",
      "nav.gallery":"Galerie",
      "nav.booking":"Reservierung",
      "nav.hall":"Saalplan",
      "nav.schedule":"Zeitplan",
      "nav.contacts":"Kontakt",

      "title.home":"Start",
      "title.menu":"Menü",
      "title.gallery":"Galerie",
      "title.booking":"Reservierung",
      "title.hall":"Saalplan",
      "title.schedule":"Zeitplan",
      "title.contacts":"Kontakt",

      "lang.uk":"Ukrainisch (UA)",
      "lang.en":"Englisch (EN)",
      "lang.de":"Deutsch (DE)",
      "lang.vi":"Vietnamesisch (VI)",

      "home.title":"Moderner Restaurantservice",
      "home.subtitle":"Online-Reservierung, Live-Verfügbarkeit und bequeme Platzplanung in Echtzeit.",
      "home.cta":"Tisch reservieren",
      "home.f1.title":"Online-Reservierung",
      "home.f1.text":"Datum, Uhrzeit und Gäste in Sekunden auswählen — ohne Anruf.",
      "home.f2.title":"Echtzeit",
      "home.f2.text":"Aktuelle Tischstatus und keine Doppelbuchungen.",
      "home.f3.title":"Komfort",
      "home.f3.text":"Automatische Tischzuweisung nach Personenzahl.",

      "hours.title":"Öffnungszeiten",
      "hours.weekdays":"Mo–Fr",
      "hours.sat":"Sa",
      "hours.sun":"So",
      "hours.addressLabel":"Adresse:",
      "hours.aria":"Öffnungszeiten",

      "menu.title":"Menü",
      "menu.subtitle":"Gerichte für jeden Geschmack – von Vorspeisen bis Desserts",
      "menu.cat.starters":"Vorspeisen",
      "menu.cat.mains":"Hauptgerichte",
      "menu.cat.drinks":"Getränke",
      "menu.item.bruschetta.name":"Bruschetta mit Tomaten",
      "menu.item.bruschetta.desc":"Knuspriges Brot, frische Tomaten, Basilikum",
      "menu.item.cheeseboard.name":"Käseplatte",
      "menu.item.cheeseboard.desc":"Käseauswahl, Nüsse, Honig",
      "menu.item.steak.name":"Rindersteak",
      "menu.item.steak.desc":"Saftiges Steak, Grillgemüse",
      "menu.item.carbonara.name":"Pasta Carbonara",
      "menu.item.carbonara.desc":"Speck, cremige Sauce, Parmesan",
      "menu.item.espresso.name":"Espresso",
      "menu.item.espresso.desc":"100% Arabica",
      "menu.item.lemonade.name":"Hausgemachte Limonade",
      "menu.item.lemonade.desc":"Zitrone, Minze, Zucker",

      "gallery.title":"Galerie",
      "gallery.subtitle":"Ein paar Eindrücke von Atmosphäre, Gerichten und dem Raum",
      "gallery.note":"Tippe auf ein Foto zum Vergrößern",
      "gallery.all":"Alles",
      "gallery.interior":"Interieur",
      "gallery.food":"Speisen",
      "gallery.events":"Events",
      "gallery.filterLabel":"Galeriefilter",
      "gallery.gridLabel":"Fotogalerie",
      "gallery.lightbox":"Fotoansicht",
      "gallery.item.mainhall":"Hauptsaal",
      "gallery.item.terrace":"Terrasse",
      "gallery.item.pasta":"Pasta",
      "gallery.item.steak":"Steak",
      "gallery.item.dessert":"Dessert",
      "gallery.item.livemusic":"Live-Musik",
      "gallery.open.gallery.item.mainhall":"Öffnen: Hauptsaal",
      "gallery.open.gallery.item.terrace":"Öffnen: Terrasse",
      "gallery.open.gallery.item.pasta":"Öffnen: Pasta",
      "gallery.open.gallery.item.steak":"Öffnen: Steak",
      "gallery.open.gallery.item.dessert":"Öffnen: Dessert",
      "gallery.open.gallery.item.livemusic":"Öffnen: Live-Musik",
      "gallery.close":"Schließen",
      "gallery.prev":"Zurück",
      "gallery.next":"Weiter",

      "booking.title":"Tisch reservieren",
      "booking.subtitle":"Datum und Uhrzeit wählen – wir weisen automatisch einen passenden Tisch zu",
      "booking.date":"Datum",
      "booking.time":"Uhrzeit",
      "booking.guests":"Gäste",
      "booking.pickTime":"Uhrzeit wählen",
      "booking.pickGuests":"Anzahl wählen",
      "booking.submit":"Reservierung bestätigen",
      "booking.note":"Nach der Bestätigung senden wir eine Nachricht mit den Reservierungsdetails.",
      "booking.noSlots":"Keine verfügbaren Zeitfenster",
      "booking.noSlotsToday":"Heute sind keine Zeitfenster mehr verfügbar.",
      "booking.noSlotsDate":"Für dieses Datum sind keine Zeitfenster verfügbar.",
      "booking.pickDateTime":"Bitte Datum und Uhrzeit auswählen.",
      "booking.slotHint":"",
      "booking.modalTitle":"Anfrage erhalten",
      "booking.modalText":"Wir bestätigen Ihre Reservierung in Kürze.",
      "booking.modalHall":"Saalplan ansehen",
      "booking.modalDone":"Fertig",
      "booking.sumDateLabel":"Datum",
      "booking.sumTimeLabel":"Uhrzeit",
      "booking.sumGuestsLabel":"Gäste",
      "booking.modalAria":"Reservierungsbestätigung",

      "hall.title":"Saalplan",
      "hall.subtitle":"Aktueller Tischstatus für heute",
      "hall.free":"Frei",
      "hall.reserved":"Reserviert",
      "hall.busy":"Belegt",
      "hall.disabled":"Nicht verfügbar",
      "hall.tableTitle":"Tisch Nr. {n}",
      "hall.seats":"{seats} Plätze",
      "hall.aria":"Saalplan",

      "schedule.title":"Reservierungsplan",
      "schedule.subtitle":"Ein Layout zur Anzeige von Reservierungen nach Tag oder Woche.",
      "schedule.date":"Datum",
      "schedule.room":"Saal",
      "schedule.roomMain":"Hauptsaal",
      "schedule.roomTerrace":"Terrasse",
      "schedule.day":"Tag",
      "schedule.week":"Woche",
      "schedule.note":"Tipp: Dieses Layout lässt sich an echte Reservierungsdaten anbinden.",
      "schedule.viewSwitch":"Ansichtsumschalter",
      "schedule.dayAria":"Tagesplan",
      "schedule.weekAria":"Wochenkalender",
      "schedule.legend.reserved":"Reservierung",
      "schedule.legend.blocked":"Puffer / Block",
      "schedule.time":"Zeit",
      "schedule.table":"Tisch {n}",
      "schedule.buffer":"Puffer",
      "schedule.guestsShort":"Gäste",
      "schedule.weekdaysShort":"Mo,Di,Mi,Do,Fr,Sa,So",

      "contacts.title":"Kontakt",
      "contacts.subtitle":"Kontaktieren Sie uns oder kommen Sie vorbei",
      "contacts.info":"Info",
      "contacts.write":"Nachricht senden",
      "contacts.send":"Senden",
      "contacts.phName":"Ihr Name",
      "contacts.phEmail":"E-Mail",
      "contacts.phMsg":"Nachricht",
      "contacts.addressLabel":"Adresse",
      "contacts.phoneLabel":"Telefon",
      "contacts.emailLabel":"E-Mail",

      "common.close":"Schließen"
    },

      vi: {
        brand: "Restaurant",
        footer: "© 2026 Restaurant. Đã đăng ký bản quyền.",

        "nav.home":"Trang chủ",
        "nav.menu":"Thực đơn",
        "nav.gallery":"Thư viện",
        "nav.booking":"Đặt bàn",
        "nav.hall":"Sơ đồ phòng",
        "nav.schedule":"Lịch đặt bàn",
        "nav.contacts":"Liên hệ",
        "nav.toggle":"Mở menu",
        "title.home":"Trang chủ",
        "title.menu":"Thực đơn",
        "title.gallery":"Thư viện",
        "title.booking":"Đặt bàn",
        "title.hall":"Sơ đồ phòng",
        "title.schedule":"Lịch",
        "title.contacts":"Liên hệ",
        "lang.uk":"Tiếng Ukraina (UA)",
        "lang.en":"Tiếng Anh (EN)",
        "lang.de":"Tiếng Đức (DE)",
        "lang.vi":"Tiếng Việt (VI)",
        "home.title":"Dịch vụ nhà hàng hiện đại",
        "home.subtitle":"Đặt bàn online, cập nhật chỗ trống theo thời gian thực và sắp xếp chỗ ngồi tiện lợi.",
        "home.cta":"Đặt bàn",
        "home.f1.title":"Đặt bàn online",
        "home.f1.text":"Chọn ngày, giờ và số khách trong vài giây — không cần gọi điện.",
        "home.f2.title":"Thời gian thực",
        "home.f2.text":"Trạng thái bàn luôn cập nhật, tránh trùng đặt.",
        "home.f3.title":"Thoải mái cho khách",
        "home.f3.text":"Tự động gợi ý bàn phù hợp theo số lượng khách.",
        "hours.title":"Giờ mở cửa",
        "hours.weekdays":"Thứ 2–Thứ 6",
        "hours.sat":"Thứ 7",
        "hours.sun":"Chủ nhật",
        "hours.addressLabel":"Địa chỉ:",
        "hours.aria":"Giờ mở cửa",
        "menu.title":"Thực đơn",
        "menu.subtitle":"Chọn món cho mọi khẩu vị — từ khai vị đến tráng miệng",
        "menu.cat.starters":"Khai vị",
        "menu.cat.mains":"Món chính",
        "menu.cat.drinks":"Đồ uống",
        "menu.item.bruschetta.name":"Bruschetta cà chua",
        "menu.item.bruschetta.desc":"Bánh mì giòn, cà chua tươi, húng quế",
        "menu.item.cheeseboard.name":"Đĩa phô mai",
        "menu.item.cheeseboard.desc":"Phô mai tổng hợp, hạt, mật ong",
        "menu.item.steak.name":"Bít tết bò",
        "menu.item.steak.desc":"Bít tết mọng nước, rau nướng",
        "menu.item.carbonara.name":"Mì Carbonara",
        "menu.item.carbonara.desc":"Thịt xông khói, sốt kem, Parmesan",
        "menu.item.espresso.name":"Espresso",
        "menu.item.espresso.desc":"100% Arabica",
        "menu.item.lemonade.name":"Nước chanh nhà làm",
        "menu.item.lemonade.desc":"Chanh, bạc hà, đường",
        "gallery.title":"Thư viện",
        "gallery.subtitle":"Một vài khoảnh khắc về không gian, món ăn và bầu không khí",
        "gallery.note":"Chạm vào ảnh để phóng to",
        "gallery.all":"Tất cả",
        "gallery.interior":"Không gian",
        "gallery.food":"Món ăn",
        "gallery.events":"Sự kiện",
        "gallery.filterLabel":"Bộ lọc thư viện",
        "gallery.gridLabel":"Thư viện ảnh",
        "gallery.lightbox":"Trình xem ảnh",
        "gallery.item.mainhall":"Phòng chính",
        "gallery.item.terrace":"Sân hiên",
        "gallery.item.pasta":"Mì",
        "gallery.item.steak":"Bít tết",
        "gallery.item.dessert":"Tráng miệng",
        "gallery.item.livemusic":"Nhạc sống",
        "gallery.open.gallery.item.mainhall":"Mở: Phòng chính",
        "gallery.open.gallery.item.terrace":"Mở: Sân hiên",
        "gallery.open.gallery.item.pasta":"Mở: Mì",
        "gallery.open.gallery.item.steak":"Mở: Bít tết",
        "gallery.open.gallery.item.dessert":"Mở: Tráng miệng",
        "gallery.open.gallery.item.livemusic":"Mở: Nhạc sống",
        "gallery.close":"Đóng",
        "gallery.prev":"Trước",
        "gallery.next":"Tiếp",
        "booking.title":"Đặt bàn",
        "booking.subtitle":"Chọn ngày và giờ phù hợp — chúng tôi sẽ tự động chọn bàn cho bạn",
        "booking.date":"Ngày",
        "booking.time":"Giờ",
        "booking.guests":"Số khách",
        "booking.pickTime":"Chọn giờ",
        "booking.pickGuests":"Chọn số lượng",
        "booking.submit":"Xác nhận đặt bàn",
        "booking.note":"Sau khi xác nhận, chúng tôi sẽ gửi thông tin chi tiết về đặt bàn.",
        "booking.noSlots":"Không có khung giờ trống",
        "booking.noSlotsToday":"Hôm nay không còn khung giờ trống.",
        "booking.noSlotsDate":"Không còn khung giờ trống cho ngày này.",
        "booking.pickDateTime":"Vui lòng chọn ngày và giờ.",
        "booking.slotHint":"",
        "booking.modalTitle":"Đã nhận yêu cầu",
        "booking.modalText":"Chúng tôi sẽ xác nhận đặt bàn của bạn sớm.",
        "booking.modalHall":"Xem sơ đồ phòng",
        "booking.modalDone":"Xong",
        "booking.sumDateLabel":"Ngày",
        "booking.sumTimeLabel":"Giờ",
        "booking.sumGuestsLabel":"Khách",
        "booking.modalAria":"Xác nhận đặt bàn",
        "hall.title":"Sơ đồ phòng",
        "hall.subtitle":"Trạng thái bàn hiện tại (hôm nay)",
        "hall.free":"Còn trống",
        "hall.reserved":"Đã đặt",
        "hall.busy":"Đang có khách",
        "hall.disabled":"Không khả dụng",
        "hall.tableTitle":"Bàn số {n}",
        "hall.seats":"{seats} chỗ",
        "hall.aria":"Sơ đồ phòng",
        "schedule.title":"Lịch đặt bàn",
        "schedule.subtitle":"Bố cục xem đặt bàn theo ngày hoặc theo tuần.",
        "schedule.date":"Ngày",
        "schedule.room":"Khu vực",
        "schedule.roomMain":"Phòng chính",
        "schedule.roomTerrace":"Sân hiên",
        "schedule.day":"Ngày",
        "schedule.week":"Tuần",
        "schedule.note":"Mẹo: bố cục này có thể kết nối với dữ liệu đặt bàn thật.",
        "schedule.viewSwitch":"Chuyển chế độ xem",
        "schedule.dayAria":"Lịch theo ngày",
        "schedule.weekAria":"Lịch theo tuần",
        "schedule.legend.reserved":"đặt chỗ",
        "schedule.legend.blocked":"đệm / khóa",
        "schedule.time":"Giờ",
        "schedule.table":"Bàn {n}",
        "schedule.buffer":"Đệm",
        "schedule.guestsShort":"Khách",
        "schedule.weekdaysShort":"T2,T3,T4,T5,T6,T7,CN",
        "contacts.title":"Liên hệ",
        "contacts.subtitle":"Liên hệ với chúng tôi hoặc ghé thăm trực tiếp",
        "contacts.info":"Thông tin",
        "contacts.write":"Nhắn cho chúng tôi",
        "contacts.send":"Gửi",
        "contacts.phName":"Tên của bạn",
        "contacts.phEmail":"Email",
        "contacts.phMsg":"Tin nhắn",
        "contacts.addressLabel":"Địa chỉ",
        "contacts.phoneLabel":"Điện thoại",
        "contacts.emailLabel":"Email",
        "common.close":"Đóng"
      }

  };

  const dictFor = (lang) => I18N[lang] || I18N.uk;
  const getLang = () => localStorage.getItem("lang") || "uk";

  // ===== Apply language to UI =====
  const applyLang = (lang) => {
    const dict = dictFor(lang);

    document.documentElement.lang = (lang === "en" ? "en" : (lang === "de" ? "de" : (lang === "vi" ? "vi" : "uk")));

    // Plain text nodes
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key]) el.textContent = dict[key];
    });

    // Template nodes (simple interpolation): {n}, {seats}, etc.
    document.querySelectorAll("[data-i18n-template]").forEach(el => {
      const key = el.getAttribute("data-i18n-template");
      if (!key || !dict[key]) return;
      let txt = dict[key];
      Array.from(el.attributes).forEach(attr => {
        if (!attr.name.startsWith("data-")) return;
        const varName = attr.name.substring(5);
        if (!varName) return;
        txt = txt.replaceAll("{" + varName + "}", attr.value);
      });
      el.textContent = txt;
    });

    // Placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key && dict[key]) el.setAttribute("placeholder", dict[key]);
    });

    // Attributes (aria-label, alt, title, etc.)
    document.querySelectorAll("[data-i18n-attr]").forEach(el => {
      const spec = el.getAttribute("data-i18n-attr");
      if (!spec) return;
      spec.split("|").forEach(pair => {
        const [attr, key] = pair.split(":");
        if (attr && key && dict[key]) el.setAttribute(attr, dict[key]);
      });
    });

    // Update language menu UI
    const currentLabel = lang === "en" ? "EN" : (lang === "de" ? "DE" : (lang === "vi" ? "VI" : "UA"));
    const currentEl = document.querySelector(".lang-current");
    if (currentEl) currentEl.textContent = currentLabel;

    document.querySelectorAll(".lang-item").forEach(btn => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });

    localStorage.setItem("lang", lang);

    // Page title (tab) localization
    const titleKey = document.body?.getAttribute("data-page-title");
    if (titleKey && dict[titleKey]) {
      document.title = `Restaurant — ${dict[titleKey]}`;
    }

    // Notify other scripts (optional)
    window.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
  };

  const initLangMenu = () => {
    applyLang(getLang());

    const trigger = document.getElementById("langTrigger");
    const dropdown = document.querySelector(".lang-dropdown");

    const close = () => {
      if (!trigger || !dropdown) return;
      dropdown.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
    };

    const open = () => {
      if (!trigger || !dropdown) return;
      dropdown.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
    };

    if (trigger && dropdown) {
      close();

      trigger.addEventListener("click", () => {
        const isOpen = trigger.getAttribute("aria-expanded") === "true";
        if (isOpen) close();
        else open();
      });

      dropdown.addEventListener("click", (e) => {
        const btn = e.target.closest(".lang-item");
        if (!btn) return;
        applyLang(btn.dataset.lang);
        close();
      });

      // Close on outside click / Esc
      window.addEventListener("click", (e) => {
        if (!e.target.closest(".lang-menu")) close();
      });
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") close();
      });
    }
  };

  initLangMenu();

  // ===== Booking: available time slots (frontend mock logic) =====
  const isBookingPage = document.body.classList.contains("page-booking");
  if (isBookingPage) {
    const dateEl = document.getElementById("date");
    const timeEl = document.getElementById("time");
    const hintEl = document.getElementById("slotHint");
    const formEl = document.getElementById("bookingForm");

    const t = (key, fallback = "") => {
      const dict = dictFor(getLang());
      return dict[key] || fallback;
    };

    if (dateEl && timeEl) {
      const CONFIG = {
        slotStepMinutes: 30,
        minAdvanceMinutes: 120,
        maxDaysAhead: 30,
        bookingDurationMinutes: 90,
        closedDates: new Set([])
      };

      const HOURS = {
        0: [10, 0, 22, 0],
        1: [10, 0, 22, 0],
        2: [10, 0, 22, 0],
        3: [10, 0, 22, 0],
        4: [10, 0, 22, 0],
        5: [10, 0, 22, 0],
        6: [10, 0, 23, 0]
      };

      const pad2 = (n) => String(n).padStart(2, "0");
      const toISODate = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;

      const clampDateRange = () => {
        const today = new Date();
        const min = toISODate(today);
        const maxD = new Date(today);
        maxD.setDate(maxD.getDate() + CONFIG.maxDaysAhead);
        const max = toISODate(maxD);
        dateEl.min = min;
        dateEl.max = max;
        if (!dateEl.value) dateEl.value = min;
      };

      const buildDateTime = (isoDate, hh, mm) => {
        const [y, m, d] = isoDate.split("-").map(Number);
        return new Date(y, m - 1, d, hh, mm, 0, 0);
      };

      const formatTime = (d) => `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;

      const setHint = (text) => { if (hintEl) hintEl.textContent = text || ""; };

      const setOptions = (times) => {
        const prev = timeEl.value;
        timeEl.innerHTML = `<option value="">${t("booking.pickTime", "Оберіть час")}</option>`;

        if (!times.length) {
          const opt = document.createElement("option");
          opt.value = "";
          opt.textContent = t("booking.noSlots", "Немає доступних слотів");
          opt.disabled = true;
          timeEl.appendChild(opt);
          timeEl.value = "";
          return;
        }

        times.forEach(tval => {
          const opt = document.createElement("option");
          opt.value = tval;
          opt.textContent = tval;
          timeEl.appendChild(opt);
        });

        if (prev && times.includes(prev)) timeEl.value = prev;
      };

      const computeSlotsForDate = (isoDate) => {
        if (CONFIG.closedDates.has(isoDate)) return { slots: [], reason: "" };

        const [y, m, d] = isoDate.split("-").map(Number);
        const dateObj = new Date(y, m - 1, d);
        const weekday = dateObj.getDay();
        const hours = HOURS[weekday];
        if (!hours) return { slots: [], reason: "" };

        const [oh, om, ch, cm] = hours;
        const open = buildDateTime(isoDate, oh, om);
        const close = buildDateTime(isoDate, ch, cm);

        const lastStart = new Date(close.getTime() - CONFIG.bookingDurationMinutes * 60000);

        const now = new Date();
        const minStartToday = new Date(now.getTime() + CONFIG.minAdvanceMinutes * 60000);

        const slots = [];
        for (let dcur = new Date(open); dcur <= lastStart; dcur = new Date(dcur.getTime() + CONFIG.slotStepMinutes * 60000)) {
          if (toISODate(dcur) === toISODate(now) && dcur < minStartToday) continue;
          if (dcur < now && toISODate(dcur) === toISODate(now)) continue;
          slots.push(formatTime(dcur));
        }

        if (!slots.length) {
          if (toISODate(dateObj) === toISODate(now)) return { slots: [], reason: t("booking.noSlotsToday", "На сьогодні вже немає доступних слотів.") };
          return { slots: [], reason: t("booking.noSlotsDate", "Немає доступних слотів на цю дату.") };
        }

        return { slots, reason: "" };
      };

      const refreshSlots = () => {
        const iso = dateEl.value;
        if (!iso) return;
        const { slots, reason } = computeSlotsForDate(iso);
        setOptions(slots);
        setHint(reason);
      };

      clampDateRange();
      refreshSlots();
      dateEl.addEventListener("change", refreshSlots);

      // Rebuild the time select when language changes (so the placeholder text is translated)
      window.addEventListener("langchange", refreshSlots);

      if (formEl) {
        formEl.addEventListener("submit", (e) => {
          e.preventDefault();
          if (!dateEl.value || !timeEl.value) {
            alert(t("booking.pickDateTime", "Будь ласка, оберіть дату та час."));
            return;
          }

          // Show confirmation modal
          const modal = document.getElementById("confirmModal");
          const sumDate = document.getElementById("sumDate");
          const sumTime = document.getElementById("sumTime");
          const sumGuests = document.getElementById("sumGuests");

          if (sumDate) sumDate.textContent = dateEl.value;
          if (sumTime) sumTime.textContent = timeEl.value;
          const guestsEl = document.getElementById("guests");
          if (sumGuests) sumGuests.textContent = guestsEl ? guestsEl.value : "—";

          if (modal) {
            modal.hidden = false;
            modal.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden";

            const close = () => {
              modal.hidden = true;
              modal.setAttribute("aria-hidden", "true");
              document.body.style.overflow = "";
            };

            const onClick = (ev) => {
              if (ev.target && ev.target.matches("[data-close]")) {
                close();
                modal.removeEventListener("click", onClick);
                window.removeEventListener("keydown", onKey);
              }
            };
            const onKey = (ev) => {
              if (ev.key === "Escape") {
                close();
                modal.removeEventListener("click", onClick);
                window.removeEventListener("keydown", onKey);
              }
            };
            modal.addEventListener("click", onClick);
            window.addEventListener("keydown", onKey);
          }
        });
      }
    }
  }

  // ===== Schedule page (mock) =====
  const isSchedulePage = document.body.classList.contains("page-schedule");
  if (isSchedulePage) {
    const dateEl = document.getElementById("schDate");
    const roomEl = document.getElementById("schRoom");
    const chips = document.querySelectorAll('.view-switch .chip');
    const dayView = document.getElementById("dayView");
    const weekView = document.getElementById("weekView");
    const timelineBody = document.getElementById("timelineBody");
    const weekGrid = document.getElementById("weekGrid");

    const pad2 = (n) => String(n).padStart(2, "0");
    const toISO = (d) => `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`;

    const today = new Date();
    if (dateEl) dateEl.value = toISO(today);

    // Mock bookings (later replace with API)
    const MOCK = [
      { date: toISO(today), room: "main", table: 2, start: "18:00", end: "19:30", name: "Ірина", guests: 2, type: "reservation" },
      { date: toISO(today), room: "main", table: 3, start: "19:00", end: "20:30", name: "Олег", guests: 4, type: "reservation" },
      { date: toISO(today), room: "main", table: 1, start: "20:00", end: "20:30", name: "Буфер", guests: 0, type: "blocked" },
      { date: toISO(today), room: "terrace", table: 1, start: "17:30", end: "19:00", name: "Анна", guests: 2, type: "reservation" },
    ];

    const TIMES = ["10:00","10:30","11:00","11:30","12:00","12:30","13:00","13:30","14:00","14:30","15:00","15:30","16:00","16:30","17:00","17:30","18:00","18:30","19:00","19:30","20:00","20:30","21:00"];

    const renderDay = () => {
      if (!timelineBody || !dateEl || !roomEl) return;
      const date = dateEl.value;
      const room = roomEl.value;
      const tables = [1,2,3,4];

      timelineBody.innerHTML = "";
      TIMES.forEach(t => {
        const row = document.createElement("div");
        row.className = "timeline-row";
        row.innerHTML = `<div class="cell time-col">${t}</div>` + tables.map(() => `<div class="cell"></div>`).join("");

        const dayBookings = MOCK.filter(b => b.date === date && b.room === room);
        dayBookings.forEach(b => {
          if (b.start === t) {
            const idx = b.table; // 1..4
            const cell = row.querySelectorAll(".cell")[idx];
            if (cell) {
              const cls = b.type === "blocked" ? "slot blocked" : "slot reservation";
              const title = b.type === "blocked"
                ? `<strong>Буфер</strong><br>${b.start}–${b.end}`
                : `<strong>${b.name}</strong> · ${b.guests} гост.<br>${b.start}–${b.end}`;
              cell.innerHTML = `<div class="${cls}">${title}</div>`;
            }
          }
        });

        timelineBody.appendChild(row);
      });
    };

    const renderWeek = () => {
      if (!weekGrid || !dateEl || !roomEl) return;
      const baseDate = new Date(dateEl.value + "T00:00:00");
      const room = roomEl.value;

      const day = baseDate.getDay() || 7; // Sun -> 7
      const monday = new Date(baseDate);
      monday.setDate(baseDate.getDate() - (day - 1));

      const labels = ["Пн","Вт","Ср","Чт","Пт","Сб","Нд"];
      weekGrid.innerHTML = "";

      for (let i=0;i<7;i++){
        const d = new Date(monday);
        d.setDate(monday.getDate()+i);
        const iso = toISO(d);

        const box = document.createElement("div");
        box.className = "week-day";
        const dayBookings = MOCK.filter(b => b.date === iso && b.room === room && b.type !== "blocked").slice(0,2);
        const count = MOCK.filter(b => b.date === iso && b.room === room && b.type !== "blocked").length;

        box.innerHTML = `
          <h3>${labels[i]} · ${pad2(d.getDate())}.${pad2(d.getMonth()+1)}</h3>
          <div class="meta">${count} бронювань</div>
          <div class="mini">
            ${dayBookings.map(b => `<div class="slot reservation"><strong>${b.name}</strong> · ${b.start}</div>`).join("")}
            ${count > 2 ? `<div class="slot blocked">ще ${count-2}…</div>` : ""}
            ${count === 0 ? `<div class="slot blocked">Немає бронювань</div>` : ""}
          </div>
        `;
        weekGrid.appendChild(box);
      }
    };

    const setView = (view) => {
      chips.forEach(b => {
        const is = b.dataset.view === view;
        b.classList.toggle("is-active", is);
        b.setAttribute("aria-pressed", is ? "true" : "false");
      });
      if (view === "week") {
        if (dayView) dayView.hidden = true;
        if (weekView) weekView.hidden = false;
        renderWeek();
      } else {
        if (weekView) weekView.hidden = true;
        if (dayView) dayView.hidden = false;
        renderDay();
      }
    };

    chips.forEach(b => b.addEventListener("click", () => setView(b.dataset.view)));

    if (dateEl) dateEl.addEventListener("change", () => { renderDay(); renderWeek(); });
    if (roomEl) roomEl.addEventListener("change", () => { renderDay(); renderWeek(); });

    setView("day");
  }
})();
