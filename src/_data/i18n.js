const routes = {
  home: { bg: '/', el: '/el/', en: '/en/' },
  about: { bg: '/about/', el: '/el/about/', en: '/en/about/' },
  projects: { bg: '/projects/', el: '/el/projects/', en: '/en/projects/' },
  reviews: { bg: '/uslugi/', el: '/el/ypiresies/', en: '/en/services/' },
  blog: { bg: '/blog/', el: '/el/', en: '/en/' },
  contact: { bg: '/contact/', el: '/el/contact/', en: '/en/contact/' },
  hotels: { bg: '/hotels/', el: '/el/hotels/', en: '/en/hotels/' },
  software: { bg: '/software/', el: '/el/software/', en: '/en/software/' },
  hotelSoftware: { bg: '/pirinpixel-hotel/', el: '/el/hotel-software/', en: '/en/hotel-software/' },
  hotelMarketingPlan: { bg: '/hotel-marketing-plan/', el: '/el/hotel-marketing-plan/', en: '/en/hotel-marketing-plan/' },
  hotelWebsiteWorkbook: { bg: '/hotel-website-workbook/', el: '/el/hotel-website-workbook/', en: '/en/hotel-website-workbook/' },
  hotelSocialMediaPack: { bg: '/hotel-social-media-pack/', el: '/el/hotel-social-media-pack/', en: '/en/hotel-social-media-pack/' },
  restaurantPos: { bg: '/restaurant-pos/', el: '/el/restaurant-pos/', en: '/en/restaurant-pos/' },
  kiosk: { bg: '/kiosk/', el: '/el/kiosk/', en: '/en/kiosk/' },
  menuScan: { bg: '/skanirane-na-menu/', el: '/el/digital-menu/', en: '/en/digital-menu/' },
  shopPos: { bg: '/shop-pos/', el: '/el/shop-pos/', en: '/en/shop-pos/' },
  businessSoftware: { bg: '/biznes-softuer/', el: '/el/business-software/', en: '/en/business-software/' },
  business: { bg: '/za-biznesa/', el: '/el/business/', en: '/en/business/' },
};

const navigation = {
  bg: [
    { key: 'home', label: 'Начало' },
    { key: 'about', label: 'За мен' },
    { key: 'projects', label: 'Проекти' },
    { key: 'hotels', label: 'За хотели' },
    { key: 'software', label: 'Софтуер' },
    { key: 'reviews', label: 'Услуги' },
    { key: 'blog', label: 'Блог' },
    { key: 'contact', label: 'Контакт' },
  ],
  el: [
    { key: 'home', label: 'Αρχική' },
    { key: 'about', label: 'Σχετικά' },
    { key: 'projects', label: 'Έργα' },
    { key: 'hotels', label: 'Για ξενοδοχεία' },
    { key: 'software', label: 'Λογισμικό' },
    { key: 'reviews', label: 'Υπηρεσίες' },
    { key: 'contact', label: 'Επικοινωνία' },
  ],
  en: [
    { key: 'home', label: 'Home' },
    { key: 'about', label: 'About' },
    { key: 'projects', label: 'Projects' },
    { key: 'hotels', label: 'For hotels' },
    { key: 'software', label: 'Software' },
    { key: 'reviews', label: 'Services' },
    { key: 'contact', label: 'Contact' },
  ],
};

const languages = [
  { code: 'bg', label: 'Български', shortLabel: 'BG', flag: '/assets/images/bg-flag.png', locale: 'bg_BG' },
  { code: 'el', label: 'Ελληνικά', shortLabel: 'EL', flag: '/assets/images/greece-flag.svg', locale: 'el_GR' },
  { code: 'en', label: 'English', shortLabel: 'EN', flag: '/assets/images/en-flag.png', locale: 'en_US' },
];
const localeByCode = { bg: 'bg_BG', el: 'el_GR', en: 'en_US' };

const ui = {
  bg: { language: 'Изберете език', skip: 'Към основното съдържание', about: 'За PirinPixel', services: 'Услуги', information: 'Информация', contact: 'Контакт', contactPrompt: 'Нека обсъдим следващата стъпка', email: 'Имейл', phone: 'Телефон', address: 'Адрес', message: 'Съобщение', send: 'Изпрати съобщение', name: 'Име' },
  el: { language: 'Επιλογή γλώσσας', skip: 'Μετάβαση στο κύριο περιεχόμενο', about: 'Σχετικά με την PirinPixel', services: 'Υπηρεσίες', information: 'Πληροφορίες', contact: 'Επικοινωνία', contactPrompt: 'Ας συζητήσουμε το επόμενο βήμα', email: 'Email', phone: 'Τηλέφωνο', address: 'Διεύθυνση', message: 'Μήνυμα', send: 'Αποστολή μηνύματος', name: 'Όνομα' },
  en: { language: 'Choose language', skip: 'Skip to main content', about: 'About PirinPixel', services: 'Services', information: 'Information', contact: 'Contact', contactPrompt: 'Let’s plan your next step', email: 'Email', phone: 'Phone', address: 'Address', message: 'Message', send: 'Send message', name: 'Name' },
};

const labels = {
  bg: {
    home: 'Начало', about: 'За мен', projects: 'Проекти', reviews: 'Услуги', contact: 'Контакт',
    hotels: 'За хотели', software: 'Софтуер', hotelSoftware: 'Софтуер за хотел',
    hotelMarketingPlan: 'Маркетинг план', hotelWebsiteWorkbook: 'Работна тетрадка', hotelSocialMediaPack: 'Социални мрежи',
    restaurantPos: 'Софтуер за ресторант', kiosk: 'Киоск за ресторант', menuScan: 'Дигитално меню',
    shopPos: 'Софтуер за магазин', businessSoftware: 'Бизнес софтуер', business: 'За бизнеса',
  },
  el: {
    home: 'Αρχική', about: 'Σχετικά με εμάς', projects: 'Έργα', reviews: 'Υπηρεσίες', contact: 'Επικοινωνία',
    hotels: 'Για ξενοδοχεία', software: 'Λογισμικό', hotelSoftware: 'Λογισμικό ξενοδοχείου',
    hotelMarketingPlan: 'Σχέδιο μάρκετινγκ', hotelWebsiteWorkbook: 'Οδηγός ιστοσελίδας', hotelSocialMediaPack: 'Περιεχόμενο κοινωνικών δικτύων',
    restaurantPos: 'Λογισμικό εστιατορίου', kiosk: 'Kiosk εστιατορίου', menuScan: 'Ψηφιακό μενού',
    shopPos: 'Λογισμικό καταστήματος', businessSoftware: 'Επιχειρησιακό λογισμικό', business: 'Για επιχειρήσεις',
  },
  en: {
    home: 'Home', about: 'About', projects: 'Projects', reviews: 'Services', contact: 'Contact',
    hotels: 'For hotels', software: 'Software', hotelSoftware: 'Hotel software',
    hotelMarketingPlan: 'Marketing plan', hotelWebsiteWorkbook: 'Website workbook', hotelSocialMediaPack: 'Social media pack',
    restaurantPos: 'Restaurant software', kiosk: 'Restaurant kiosk', menuScan: 'Digital menu',
    shopPos: 'Shop software', businessSoftware: 'Business software', business: 'For businesses',
  },
};

const relatedDescriptions = {
  el: {
    home: 'Επισκεφτείτε την PirinPixel για ιστοσελίδες, ψηφιακό μάρκετινγκ και πρακτικά επιχειρηματικά συστήματα.',
    about: 'Γνωρίστε την εμπειρία, την εκπαίδευση και τον τρόπο συνεργασίας της PirinPixel.',
    projects: 'Δείτε επιλεγμένα έργα για φιλοξενία, εστίαση, λιανική και ηλεκτρονικό εμπόριο.',
    reviews: 'Εξερευνήστε ιστοσελίδες, διαφημίσεις, αναζήτηση και λογισμικό για την επιχείρησή σας.',
    contact: 'Στείλτε σύντομο μήνυμα για να συζητήσουμε τις ανάγκες και τον επόμενο σας στόχο.',
    hotels: 'Δείτε λύσεις για ιστοσελίδες, προβολή και απευθείας επικοινωνία με το κατάλυμά σας.',
    software: 'Βρείτε πρακτικά συστήματα για ξενοδοχεία, εστιατόρια, καταστήματα και διαδικτυακές ροές.',
    hotelSoftware: 'Διαχείριση κρατήσεων, ρεσεψιόν, καταλυμάτων και πληρωμών σε ένα σύστημα.',
    hotelMarketingPlan: 'Συγκεντρωμένο σχέδιο για το περιεχόμενο, τις καμπάνιες και τα επόμενα βήματα.',
    hotelWebsiteWorkbook: 'Βήματα για τη δομή και τις πληροφορίες που χρειάζεται η ιστοσελίδα του καταλύματος.',
    hotelSocialMediaPack: 'Πρότυπα περιεχομένου για σταθερή και ενδιαφέρουσα προβολή στα κοινωνικά δίκτυα.',
    restaurantPos: 'Παραγγελίες από tablet, ροές κουζίνας και μπαρ, αποθήκη και ταμειακές διαδικασίες.',
    kiosk: 'Αυτοεξυπηρέτηση για παραγγελίες, επιλογή μενού και φιλική εμπειρία στον επισκέπτη.',
    menuScan: 'Ψηφιακό QR μενού με ευκολότερες ενημερώσεις και διαδικασία παραγγελίας.',
    shopPos: 'Πωλήσεις με barcode, αποθέματα, παραδόσεις, ετικέτες και πιστότητα πελατών.',
    businessSoftware: 'Ειδικό λογισμικό σχεδιασμένο γύρω από τη δική σας επιχειρηματική ροή.',
    business: 'Πρακτικές ψηφιακές λύσεις για επιχειρήσεις, καταστήματα και επαγγελματίες.',
  },
  en: {
    home: 'Explore PirinPixel websites, digital marketing and practical business systems.',
    about: 'Meet the experience, education and working style behind PirinPixel.',
    projects: 'Browse selected projects for hospitality, restaurants, retail and e-commerce.',
    reviews: 'Explore websites, advertising, search visibility and software for your business.',
    contact: 'Send a short message to discuss your needs and next practical step.',
    hotels: 'See website, marketing and direct-enquiry solutions for your accommodation.',
    software: 'Find practical systems for hotels, restaurants, shops and custom workflows.',
    hotelSoftware: 'Manage reservations, reception, accommodation and payments in one system.',
    hotelMarketingPlan: 'A focused plan for property content, campaigns and next actions.',
    hotelWebsiteWorkbook: 'Define the structure and information needed for your hotel website.',
    hotelSocialMediaPack: 'Content templates for a consistent and engaging social media presence.',
    restaurantPos: 'Tablet orders, kitchen and bar workflows, stock and checkout operations.',
    kiosk: 'Self-service ordering with an easy menu flow and fast checkout process.',
    menuScan: 'A QR menu that is easy to update and convenient for guests to browse.',
    shopPos: 'Barcode sales, stock, deliveries, labels and customer loyalty tools.',
    businessSoftware: 'Custom software shaped around the way your business works.',
    business: 'Digital solutions for service companies, shops and growing businesses.',
  },
};

const serviceCards = {
  el: [
    { key: 'business', title: 'Για επιχειρήσεις', description: 'Ιστοσελίδες και ηλεκτρονικά καταστήματα, σχεδιασμένα για σαφήνεια, επικοινωνία και πωλήσεις.' },
    { key: 'reviews', title: 'Σχεδιασμός ιστοσελίδας', description: 'Μοντέρνα, ευανάγνωστη ιστοσελίδα που προσαρμόζεται σε υπολογιστές, tablet και κινητά.' },
    { key: 'software', title: 'Ηλεκτρονικό κατάστημα', description: 'Κατάλογος προϊόντων, καλάθι, παραγγελίες και πίνακας διαχείρισης για τον ιδιοκτήτη.' },
    { key: 'hotels', title: 'Google Maps', description: 'Δημιουργία και επαλήθευση Google Business Profile με σωστά στοιχεία της επιχείρησης.' },
    { key: 'about', title: 'Βελτιστοποίηση αναζήτησης', description: 'Δομή, περιεχόμενο και τεχνικά στοιχεία που βοηθούν την ιστοσελίδα να είναι κατανοητή.' },
    { key: 'reviews', title: 'Καμπάνιες Google', description: 'Σχεδιασμός και διαχείριση καμπανιών Google για στοχευμένη ανάκτηση επισκεπτών.' },
    { key: 'reviews', title: 'Διαφημίσεις Meta', description: 'Καμπάνιες Facebook και Instagram με σαφή στόχο, περιεχόμενο και παρακολούθηση αποτελεσμάτων.' },
    { key: 'reviews', title: 'Προϋπολογισμός διαφημίσεων', description: 'Παρέχεται διαχείριση Google, Facebook και Instagram με κόστος διαχείρισης πάνω στον διαφημιστικό προϋπολογισμό.' },
    { key: 'hotelSoftware', title: 'Λογισμικό ξενοδοχείου', description: 'Κρατήσεις, ρεσεψιόν, καταλύματα, επισκέπτες και πληρωμές σε πρακτικό σύστημα.' },
    { key: 'restaurantPos', title: 'Λογισμικό εστιατορίου', description: 'Παραγγελίες από tablet, κουζίνα, μπαρ, αποθήκη και ταμειακή διαδικασία.' },
    { key: 'kiosk', title: 'Kiosk εστιατορίου', description: 'Οι πελάτες επιλέγουν μεμονωμένα από το μενού και στέλνουν την παραγγελία στο προσωπικό.' },
    { key: 'menuScan', title: 'Σάρωση ψηφιακού μενού', description: 'QR μενού με εύκολη ενημέρωση, κατηγορίες, ονόματα και τιμές προϊόντων.' },
    { key: 'shopPos', title: 'Λογισμικό καταστήματος', description: 'Πωλήσεις με barcode, αποθέματα, παραδόσεις, ετικέτες και εργαλεία σύνδεσης πελατών.' },
    { key: 'businessSoftware', title: 'Επιχειρησιακό λογισμικό', description: 'Ειδικά αναπτυγμένες λύσεις που αποτυπώνουν τη πραγματική λειτουργία της επιχείρησής σας.' },
  ],
  en: [
    { key: 'business', title: 'Business websites', description: 'Website and e-commerce solutions built for clear communication, customer enquiries and sales.' },
    { key: 'reviews', title: 'Web design', description: 'A modern, readable and responsive website that works across desktop, tablet and mobile devices.' },
    { key: 'software', title: 'Online shop', description: 'Product catalogues, baskets, order management and a practical administration area.' },
    { key: 'hotels', title: 'Google Maps', description: 'Create and verify a Google Business Profile with accurate information about your business.' },
    { key: 'about', title: 'SEO', description: 'Clear structure, useful content and technical foundations that help customers find your website.' },
    { key: 'reviews', title: 'Google advertising', description: 'Planned and managed Google campaigns aimed at relevant searches and measured actions.' },
    { key: 'reviews', title: 'Meta advertising', description: 'Facebook and Instagram campaigns with focused content, targeting and performance reporting.' },
    { key: 'reviews', title: 'Advertising management', description: 'Google, Facebook and Instagram campaign management based on a clearly agreed advertising budget.' },
    { key: 'hotelSoftware', title: 'Hotel software', description: 'Reservations, reception, rooms, guests and payments in a practical venue management system.' },
    { key: 'restaurantPos', title: 'Restaurant software', description: 'Tablet orders, kitchen and bar workflows, stock control and a connected checkout process.' },
    { key: 'kiosk', title: 'Restaurant kiosk', description: 'Self-service menu selection and order submission without keeping guests tied to a counter.' },
    { key: 'menuScan', title: 'QR menu scanning', description: 'A digital menu that staff can update, with categories, names, prices and visibility controls.' },
    { key: 'shopPos', title: 'Retail software', description: 'Barcode sales, stock, deliveries, labels and loyalty tools for an everyday checkout workflow.' },
    { key: 'businessSoftware', title: 'Custom business software', description: 'Purpose-built software shaped around your team, processes and internal business rules.' },
  ],
};

const megaMenus = {
  hotels: [
    { key: 'hotels', routes: routes.hotels, labels: { bg: 'Маркетинг за хотели', el: 'Μάρκετινγκ ξενοδοχείων', en: 'Hotel marketing' } },
    { key: 'hotelSoftware', routes: routes.hotelSoftware, labels: { bg: 'Софтуер за хотел', el: 'Λογισμικό ξενοδοχείου', en: 'Hotel software' } },
    { key: 'hotelMarketingPlan', routes: routes.hotelMarketingPlan, labels: { bg: 'Маркетинг план', el: 'Σχέδιο μάρκετινγκ', en: 'Marketing plan' } },
    { key: 'hotelWebsiteWorkbook', routes: routes.hotelWebsiteWorkbook, labels: { bg: 'Работна тетрадка', el: 'Οδηγός ιστοσελίδας', en: 'Website workbook' } },
    { key: 'hotelSocialMediaPack', routes: routes.hotelSocialMediaPack, labels: { bg: 'Социални мрежи', el: 'Περιεχόμενο κοινωνικών δικτύων', en: 'Social media pack' } },
    { key: 'advertisingPrices', routes: { bg: '/cena-za-reklami/' }, lang: 'bg', availableLanguages: ['bg'], labels: { bg: 'Цени за реклами' } },
  ],
  software: [
    { key: 'software', routes: routes.software, labels: { bg: 'Каталог софтуер', el: 'Κατάλογος λογισμικού', en: 'Software catalogue' } },
    { key: 'hotelSoftware', routes: routes.hotelSoftware, labels: { bg: 'Софтуер за хотел', el: 'Λογισμικό ξενοδοχείου', en: 'Hotel software' } },
    { key: 'restaurantPos', routes: routes.restaurantPos, labels: { bg: 'POS ресторант', el: 'POS εστιατορίου', en: 'Restaurant POS' } },
    { key: 'kiosk', routes: routes.kiosk, labels: { bg: 'Киоск', el: 'Περίπτερο παραγγελιών', en: 'Restaurant kiosk' } },
    { key: 'menuScan', routes: routes.menuScan, labels: { bg: 'Дигитално меню', el: 'Ψηφιακό μενού', en: 'Digital menu' } },
    { key: 'shopPos', routes: routes.shopPos, labels: { bg: 'POS магазин', el: 'POS καταστήματος', en: 'Shop POS' } },
    { key: 'businessSoftware', routes: routes.businessSoftware, labels: { bg: 'Бизнес софтуер', el: 'Επιχειρησιακό λογισμικό', en: 'Business software' } },
  ],
};

const megaMenuActiveKeys = {
  hotels: ['hotels', 'hotelSoftware', 'hotelMarketingPlan', 'hotelWebsiteWorkbook', 'hotelSocialMediaPack'],
  software: ['software', 'hotelSoftware', 'restaurantPos', 'kiosk', 'menuScan', 'shopPos', 'businessSoftware'],
};

const megaMenuPaths = {
  hotels: ['/hotels/', '/pirinpixel-hotel/', '/hotel-marketing-plan/', '/el/hotel-marketing-plan/', '/en/hotel-marketing-plan/', '/hotel-website-workbook/', '/el/hotel-website-workbook/', '/en/hotel-website-workbook/', '/hotel-social-media-pack/', '/el/hotel-social-media-pack/', '/en/hotel-social-media-pack/', '/cena-za-reklami/'],
  software: ['/software/', '/pirinpixel-hotel/', '/restaurant-pos/', '/kiosk/', '/skanirane-na-menu/', '/shop-pos/', '/biznes-softuer/'],
};

const pages = [
  {
    "key": "home",
    "lang": "el",
    "permalink": "/el/",
    "title": "Ιστοσελίδες και λογισμικό για την επιχείρησή σας | PirinPixel",
    "description": "Βελτιώστε την online παρουσία και την καθημερινή λειτουργία σας με ιστοσελίδες και πρακτικό λογισμικό για φιλοξενία, εστίαση, λιανική και υπηρεσίες.",
    "kicker": "Ψηφιακές λύσεις για αναπτυσσόμενες επιχειρήσεις",
    "heading": "Κερδίστε την πρώτη εντύπωση. Απλοποιήστε την καθημερινή εργασία.",
    "intro": "Η PirinPixel βοηθά ξενοδοχεία, ξενώνες, εστιατόρια, καταστήματα και επαγγελματίες να παρουσιάζουν καθαρά την προσφορά τους και να υποστηρίζουν την ομάδα τους με πρακτικά ψηφιακά εργαλεία. Έδρα μου είναι η Βουλγαρία και συνεργάζομαι εξ αποστάσεως με πελάτες σε όλο τον κόσμο.",
    "cta": "Συζητήστε το έργο σας",
    "sections": [
      {
        "heading": "Μετατρέψτε το online ενδιαφέρον σε άμεση επικοινωνία",
        "paragraphs": [
          "Δώστε στους επισκέπτες τις πληροφορίες που χρειάζονται για να σας επιλέξουν: υπηρεσίες ή δωμάτια, χρήσιμες φωτογραφίες, τοποθεσία και έναν ξεκάθαρο τρόπο επικοινωνίας.",
          "Οι ιστοσελίδες επιχειρήσεων, φιλοξενίας και ηλεκτρονικού εμπορίου οργανώνονται γύρω από τους πελάτες σας, με σχεδιασμό για κινητά και απλή διαδρομή για ερώτημα ή παραγγελία."
        ]
      },
      {
        "heading": "Εξοπλίστε την ομάδα σας για την καθημερινή εργασία",
        "paragraphs": [
          "Επιλέξτε εργαλεία για τη ρεσεψιόν, τις παραγγελίες εστιατορίου και την κουζίνα ή για τις πωλήσεις και την αποθήκη του καταστήματος. Κάθε λύση επιλέγεται με βάση τις εργασίες της ομάδας σας.",
          "Στα συστήματα που εγκαθίστανται στον χώρο σας, το προσωπικό εργάζεται μέσω του τοπικού δικτύου με το λογισμικό και τις συνδεδεμένες συσκευές."
        ]
      },
      {
        "heading": "Συνεργαστείτε απευθείας με τον άνθρωπο που υλοποιεί τη λύση",
        "paragraphs": [
          "Από την πρώτη συζήτηση έως το περιεχόμενο, τον σχεδιασμό, τον έλεγχο και τη δημοσίευση, συνεργάζεστε απευθείας με τον Anton της PirinPixel.",
          "Ξεκινάμε κατανοώντας την επιχείρηση και τους πελάτες σας και διαμορφώνουμε ένα πρακτικό σχέδιο για την online παρουσία ή την καθημερινή λειτουργία σας."
        ]
      }
    ],
    "related": [
      "about",
      "projects",
      "hotels",
      "software"
    ]
  },
  {
    "key": "home",
    "lang": "en",
    "permalink": "/en/",
    "title": "Websites and business software for your next stage | PirinPixel",
    "description": "Build a clearer online presence and smoother daily workflows with websites and practical software for hospitality, retail and service businesses.",
    "kicker": "Digital solutions for growing businesses",
    "heading": "Make your first impression count. Make daily work simpler.",
    "intro": "PirinPixel helps hotels, guest houses, restaurants, shops and service businesses present their offer clearly and support their teams with practical digital tools. Based in Bulgaria, I work remotely with clients worldwide.",
    "cta": "Discuss your project",
    "sections": [
      {
        "heading": "Turn online interest into direct enquiries",
        "paragraphs": [
          "Give visitors the details they need to choose you: services or rooms, useful photos, location information and a clear way to get in touch.",
          "Business, hospitality and e-commerce websites are planned around your customers, with mobile-friendly layouts and a straightforward path to enquire or order."
        ]
      },
      {
        "heading": "Give your team tools for the working day",
        "paragraphs": [
          "Choose software for hotel reception, restaurant orders and kitchen workflows, or shop sales and stock. Each solution is selected around the tasks your team needs to handle.",
          "For systems installed at your venue, staff use the local network to work with the software and connected devices."
        ]
      },
      {
        "heading": "Work directly with the person building your solution",
        "paragraphs": [
          "From the first conversation through content, design, review and launch, you work directly with Anton at PirinPixel.",
          "We start by understanding your business and customers, then shape a practical scope around your online presence or daily workflow."
        ]
      }
    ],
    "related": [
      "about",
      "projects",
      "hotels",
      "software"
    ]
  },
  {
    "key": "about",
    "lang": "el",
    "permalink": "/el/about/",
    "title": "Anton Almishev | Ανάπτυξη ιστοσελίδων και ψηφιακό μάρκετινγκ",
    "description": "Γνωρίστε τον Anton Almishev, ιδρυτή της PirinPixel, με εμπειρία στην ανάπτυξη ιστοσελίδων, το ψηφιακό μάρκετινγκ και την τεχνική υποστήριξη.",
    "kicker": "Σχετικά με εμάς",
    "heading": "Anton Almishev: ανάπτυξη ιστοσελίδων και ψηφιακό μάρκετινγκ",
    "intro": "Είμαι ο Anton Almishev, ιδρυτής της PirinPixel. Συνδυάζω γνώσεις μάρκετινγκ με πρακτική εμπειρία στην ανάπτυξη ιστοσελίδων και εφαρμογών, ώστε οι ψηφιακές λύσεις να εξυπηρετούν πραγματικούς επιχειρηματικούς στόχους.",
    "cta": "Ας συζητήσουμε το έργο σας",
    "profileImage": "/assets/images/anton-almishev.webp",
    "profileImageAlt": "Ο Anton Almishev, ιδρυτής της PirinPixel",
    "profileHeading": "Ο άνθρωπος πίσω από την PirinPixel",
    "profileText": "Σπούδασα βιομηχανική οικονομία με κατεύθυνση στο μάρκετινγκ στο Πανεπιστήμιο Εθνικής και Παγκόσμιας Οικονομίας. Αυτό το υπόβαθρο με βοηθά να κατανοώ πώς λειτουργούν οι επιχειρήσεις και πώς οι ψηφιακές λύσεις μπορούν να στηρίξουν τους στόχους τους. Με συναρπάζει ο προγραμματισμός και η δημιουργία ιστοσελίδων και διαδικτυακών εφαρμογών. Ασχολούμαι επίσης με καμπάνιες Google Ads και Facebook Ads, από τη ρύθμιση έως την ανάλυση των αποτελεσμάτων. Έδρα μου είναι η Βουλγαρία και συνεργάζομαι εξ αποστάσεως με πελάτες σε όλο τον κόσμο.",
    "sections": [
      {
        "heading": "Εμπειρία σε ψηφιακά έργα και τεχνική υποστήριξη",
        "paragraphs": [
          "Ως freelancer, ανέπτυσσα και συντηρούσα ιστοσελίδες, δούλευα με βάσεις δεδομένων και βοηθούσα με φιλοξενία, cloud περιβάλλοντα και Linux. Έχω πρακτική εμπειρία με WordPress, JavaScript, MERN, Next.js, AWS και Google Cloud.",
          "Στην Ipsos εργάστηκα στην ανάπτυξη και τον έλεγχο online ερευνών, συντονίζοντας διευκρινίσεις με τις ομάδες έργου και παραδίδοντας δοκιμασμένα ερωτηματολόγια."
        ]
      },
      {
        "heading": "Σπουδές και επιλεγμένα έργα",
        "paragraphs": [
          "Η πρόσθετη εκπαίδευσή μου περιλαμβάνει ψηφιακό μάρκετινγκ, WordPress, GA4, Java, Spring Boot, βάσεις δεδομένων, διαχείριση Linux και βασικές γνώσεις AWS.",
          "Στο portfolio μου θα βρείτε τον ιστότοπο της PirinPixel, ένα σύστημα κρατήσεων ξενοδοχείου και εφαρμογές διαχείρισης προϊόντων και εργαζομένων. Τα έργα αυτά παρουσιάζουν την εμπειρία μου σε ιστοσελίδες, διαχείριση δεδομένων, ασφαλή σύνδεση χρηστών και λειτουργίες διαχείρισης."
        ]
      }
    ],
    "related": [
      "projects",
      "reviews",
      "contact"
    ]
  },
  {
    "key": "about",
    "lang": "en",
    "permalink": "/en/about/",
    "title": "Anton Almishev | Web Development and Digital Marketing",
    "description": "Meet Anton Almishev, PirinPixel founder, with experience in web development, digital marketing and IT support.",
    "kicker": "About us",
    "heading": "Anton Almishev: web development and digital marketing",
    "intro": "I am Anton Almishev, founder of PirinPixel. I combine marketing knowledge with hands-on experience in website and application development, so digital solutions support real business goals.",
    "cta": "Let’s discuss your project",
    "profileImage": "/assets/images/anton-almishev.webp",
    "profileImageAlt": "Anton Almishev, founder of PirinPixel",
    "profileHeading": "The person behind PirinPixel",
    "profileText": "I studied Industrial Economics with a focus on marketing at the University of National and World Economy. This background helps me understand how businesses operate and how digital solutions can support their goals. I am passionate about programming and building websites and web applications, as well as running Google Ads and Facebook Ads campaigns and analyzing their results. Based in Bulgaria, I work remotely with clients worldwide.",
    "sections": [
      {
        "heading": "Experience across digital projects and IT support",
        "paragraphs": [
          "As a freelancer, I developed and maintained websites, worked with databases, and supported hosting, cloud environments and Linux systems. My hands-on experience includes WordPress, JavaScript, MERN, Next.js, AWS and Google Cloud.",
          "At Ipsos, I developed and tested online surveys, coordinating requirements with project teams and delivering checked questionnaires."
        ]
      },
      {
        "heading": "Education and selected portfolio projects",
        "paragraphs": [
          "My additional training includes digital marketing, WordPress, GA4, Java, Spring Boot, databases, Linux system administration and AWS fundamentals.",
          "My portfolio includes the PirinPixel website, a hotel reservation system, and applications for managing products and employees. These projects demonstrate my experience with websites, data management, secure user access and administrative workflows."
        ]
      }
    ],
    "related": [
      "projects",
      "reviews",
      "contact"
    ]
  },
  {
    "key": "projects",
    "lang": "el",
    "permalink": "/el/projects/",
    "title": "Επιλεγμένα έργα | Ιστοσελίδες για πελάτες και επιχειρήσεις",
    "description": "Δείτε έργα της PirinPixel για φιλοξενία, λιανική, εστίαση και υπηρεσίες, με ιστοσελίδες που οργανώνουν καθαρά τις πληροφορίες και τα επόμενα βήματα.",
    "kicker": "Τα έργα μας",
    "heading": "Ψηφιακές εμπειρίες σχεδιασμένες γύρω από τον πελάτη",
    "intro": "Κάθε έργο απευθύνεται σε διαφορετικό κοινό και έχει διαφορετικό στόχο. Ξεκινάμε κατανοώντας τι χρειάζεται να δει ο πελάτης πριν επικοινωνήσει, επισκεφθεί ή παραγγείλει.",
    "cta": "Συζητήστε ένα παρόμοιο έργο",
    "sections": [
      {
        "heading": "Ιστοσελίδες φιλοξενίας που διευκολύνουν την επιλογή",
        "paragraphs": [
          "Οι σελίδες ξενοδοχείων και ξενώνων συγκεντρώνουν πληροφορίες δωματίων και καταλύματος, τοποθεσία, φωτογραφίες και άμεση φόρμα επικοινωνίας. Η φόρμα λαμβάνει ερωτήματα· δεν είναι ημερολόγιο διαθεσιμότητας ή σύστημα αυτοεξυπηρετούμενων κρατήσεων.",
          "Το περιεχόμενο και η διάταξη προσαρμόζονται στο κατάλυμα και στις ερωτήσεις που κάνουν οι επισκέπτες πριν επιλέξουν πού θα μείνουν."
        ]
      },
      {
        "heading": "Ιστοσελίδες και ηλεκτρονικά καταστήματα για επιχειρήσεις",
        "paragraphs": [
          "Στα έργα περιλαμβάνονται εστιατόρια, καφέ, ανθοπωλεία, επαγγελματικές υπηρεσίες και ηλεκτρονικά καταστήματα. Ένα e-shop μπορεί να οργανώνει κατάλογο προϊόντων, παραγγελίες πελατών και πίνακα διαχείρισης για τον ιδιοκτήτη.",
          "Συμφωνούμε τη δομή πριν από την κατασκευή, ώστε η ιστοσελίδα να παρουσιάζει την πραγματική προσφορά και να βοηθά τους πελάτες να προχωρήσουν στο επόμενο βήμα."
        ]
      }
    ],
    "related": [
      "hotels",
      "software",
      "contact"
    ]
  },
  {
    "key": "projects",
    "lang": "en",
    "permalink": "/en/projects/",
    "title": "Selected projects | Websites for real customer journeys",
    "description": "Explore PirinPixel work for hospitality, retail, food and service businesses, including websites built around clear information and customer actions.",
    "kicker": "Selected work",
    "heading": "Digital experiences shaped around the customer",
    "intro": "Every project has a different audience and a different next step. We start by understanding what customers need to see before they enquire, visit or order.",
    "cta": "Discuss a project like yours",
    "sections": [
      {
        "heading": "Hospitality websites that make choosing easier",
        "paragraphs": [
          "Hotel and guest-house pages bring together room information, property details, location, imagery and a direct enquiry route. The form collects a message; it is not an availability calendar or self-booking system.",
          "The content and layout are shaped around the property and the questions guests ask before deciding where to stay."
        ]
      },
      {
        "heading": "Websites and online shops for businesses",
        "paragraphs": [
          "The portfolio includes work for restaurants, cafés, florists, service businesses and online shops. An e-commerce site can organise a product catalogue, customer orders and an administration area for the owner.",
          "We agree the structure before building so the finished site reflects the actual offer and helps customers take the next step."
        ]
      }
    ],
    "related": [
      "hotels",
      "software",
      "contact"
    ]
  },
  {
    "key": "reviews",
    "lang": "el",
    "permalink": "/el/ypiresies/",
    "title": "Ψηφιακές υπηρεσίες | Ιστοσελίδες, προώθηση και λογισμικό",
    "description": "Δείτε υπηρεσίες σχεδιασμού ιστοσελίδων, ηλεκτρονικού εμπορίου, παρουσίας στις αναζητήσεις, ψηφιακών καμπανιών και επιχειρησιακού λογισμικού.",
    "kicker": "Υπηρεσίες",
    "heading": "Η κατάλληλη ψηφιακή υποστήριξη για το επόμενο βήμα",
    "intro": "Συνδυάστε την online παρουσία και τα καθημερινά εργαλεία της επιχείρησής σας με έναν πρακτικό συνεργάτη που κατανοεί τους στόχους σας.",
    "cta": "Βρείτε την κατάλληλη υπηρεσία",
    "sections": [
      {
        "heading": "Ιστοσελίδες και ηλεκτρονικό εμπόριο",
        "paragraphs": [
          "Σχεδιάστε ιστοσελίδα επιχείρησης ή καταλύματος που παρουσιάζει καθαρά την προσφορά, απαντά στις ερωτήσεις των πελατών και διευκολύνει την επικοινωνία. Τα e-shop μπορούν να περιλαμβάνουν κατάλογο προϊόντων, καλάθι και διαχείριση παραγγελιών.",
          "Η διάταξη για κινητά, η σαφής δομή σελίδων και το χρήσιμο περιεχόμενο βοηθούν τον επισκέπτη να πλοηγηθεί εύκολα."
        ]
      },
      {
        "heading": "Προβολή, καμπάνιες και επιχειρησιακά εργαλεία",
        "paragraphs": [
          "Η βελτιστοποίηση αναζήτησης και ένα σωστά ενημερωμένο Google Business Profile βοηθούν τους πελάτες να βρίσκουν ακριβείς πληροφορίες. Οι καμπάνιες στην Google και στα κοινωνικά δίκτυα σχεδιάζονται όταν εξυπηρετούν τους στόχους σας.",
          "Για τις καθημερινές λειτουργίες, η PirinPixel προσφέρει λογισμικό για ξενοδοχειακή ρεσεψιόν, παραγγελίες εστιατορίου, ταμεία καταστημάτων και ειδικές επιχειρησιακές ροές."
        ]
      }
    ],
    "related": [
      "projects",
      "hotels",
      "software",
      "businessSoftware"
    ]
  },
  {
    "key": "reviews",
    "lang": "en",
    "permalink": "/en/services/",
    "title": "Digital services | Websites, marketing and business software",
    "description": "Explore website design, e-commerce, search visibility, digital campaigns and practical business software from PirinPixel.",
    "kicker": "Our services",
    "heading": "The right digital support for your next step",
    "intro": "Bring the parts of your online presence and daily operations together with a practical partner who understands your business goals.",
    "cta": "Explore the right service for you",
    "sections": [
      {
        "heading": "Websites and e-commerce",
        "paragraphs": [
          "Plan a business or hospitality website that explains your offer, answers customer questions and makes it easy to enquire. E-commerce projects can include product catalogues, baskets and order management.",
          "Mobile-friendly layouts, clear page structure and useful content help customers navigate with confidence."
        ]
      },
      {
        "heading": "Visibility, campaigns and business tools",
        "paragraphs": [
          "Search optimisation and a well-maintained Google Business Profile help customers find accurate information. Campaigns can be planned for Google and social platforms when they suit your goals.",
          "For daily operations, PirinPixel offers software for hotel reception, restaurant orders, retail checkout and custom business workflows."
        ]
      }
    ],
    "related": [
      "projects",
      "hotels",
      "software",
      "businessSoftware"
    ]
  },
  {
    "key": "contact",
    "lang": "el",
    "permalink": "/el/contact/",
    "title": "Επικοινωνία με την PirinPixel | Συζητήστε το έργο σας",
    "description": "Πείτε στην PirinPixel τι θέλετε να βελτιώσετε με ιστοσελίδα, ψηφιακή καμπάνια ή επιχειρησιακό λογισμικό και λάβετε συγκεκριμένη απάντηση για το επόμενο βήμα.",
    "kicker": "Επικοινωνία",
    "heading": "Πείτε μας τι θέλετε να βελτιώσετε",
    "intro": "Περιγράψτε την επιχείρησή σας, τι σας δυσκολεύει σήμερα και τι θέλετε να μπορούν να κάνουν οι πελάτες ή η ομάδα σας. Έχω έδρα στη Βουλγαρία και συνεργάζομαι εξ αποστάσεως με πελάτες σε όλο τον κόσμο.",
    "cta": "Στείλτε τα στοιχεία του έργου",
    "sections": [
      {
        "heading": "Ξεκινήστε με μια χρήσιμη περιγραφή",
        "paragraphs": [
          "Πείτε μας ποιοι είναι οι πελάτες σας, τι προσφέρετε και τι θέλετε να κάνει η ιστοσελίδα ή το σύστημα. Αναφέρετε την υπάρχουσα ιστοσελίδα ή τη ροή εργασίας σας, εφόσον βοηθά στην κατανόηση του έργου."
        ],
        "form": true
      },
      {
        "heading": "Εξ αποστάσεως έργα σε όλο τον κόσμο",
        "paragraphs": [
          "Τα έργα υλοποιούνται online για πελάτες σε όλο τον κόσμο. Συνήθως απαντώ μέσα σε μία εργάσιμη ημέρα."
        ]
      }
    ],
    "related": [
      "about",
      "hotels"
    ]
  },
  {
    "key": "contact",
    "lang": "en",
    "permalink": "/en/contact/",
    "title": "Contact PirinPixel | Start a project conversation",
    "description": "Tell PirinPixel what you want to improve with a website, digital campaign or business software and get a focused response about the next step.",
    "kicker": "Contact",
    "heading": "Tell us what you want to improve",
    "intro": "Share what your business does, what is getting in the way today and what you want customers or staff to be able to do. I work remotely with clients worldwide from Bulgaria.",
    "cta": "Send your project details",
    "sections": [
      {
        "heading": "Start with a useful brief",
        "paragraphs": [
          "Tell us who your customers are, what you offer and what you want the website or system to do. Include any current website or workflow details that would help us understand the project."
        ],
        "form": true
      },
      {
        "heading": "Remote projects worldwide",
        "paragraphs": [
          "Projects are handled online for clients around the world. I usually reply within one business day."
        ]
      }
    ],
    "related": [
      "about",
      "hotels"
    ]
  },
  {
    "key": "hotels",
    "lang": "el",
    "permalink": "/el/hotels/",
    "title": "Μάρκετινγκ για ξενοδοχεία και ξενώνες",
    "description": "Ιστοσελίδες, προώθηση και ψηφιακά εργαλεία για ξενοδοχεία και ξενώνες στη Βουλγαρία.",
    "kicker": "Για ξενοδοχεία",
    "heading": "Ιστοσελίδες και ψηφιακές λύσεις για καταλύματα",
    "intro": "Βοηθάμε μικρά ξενοδοχεία, οικογενειακά καταλύματα και ξενώνες να παρουσιάσουν σωστά τα δωμάτιά τους και να δέχονται απευθείας ερωτήματα.",
    "cta": "Μιλήστε μαζί μας για το κατάλυμά σας.",
    "sections": [
      {
        "heading": "Μια σαφής ιστοσελίδα για το κατάλυμά σας",
        "paragraphs": [
          "Η βασική ιστοσελίδα περιλαμβάνει έως έξι σελίδες, φωτογραφίες και κείμενα, χάρτη, φόρμα ερωτήματος, έκδοση για κινητά και βασική SEO. Η φόρμα στέλνει ερώτημα· δεν αποτελεί ημερολόγιο διαθεσιμότητας.",
          "Η κατασκευή ξεκινά αφού συγκεντρωθούν το περιεχόμενο και οι φωτογραφίες. Ακολουθούν έλεγχος και δημοσίευση."
        ]
      },
      {
        "heading": "Ροή ρεσεψιόν και προβολή",
        "paragraphs": [
          "Το λογισμικό ρεσεψιόν είναι ξεχωριστό εργαλείο όπου το προσωπικό καταχωρίζει κρατήσεις και διαχειρίζεται διαμονές. Ο επισκέπτης επικοινωνεί με το κατάλυμα και η ρεσεψιόν καταχωρίζει την κράτηση στο σύστημα.",
          "Αν η ψηφιακή διαφήμιση ταιριάζει στο σχέδιό σας, οι καμπάνιες μπορούν να οδηγούν τους ενδιαφερόμενους στην ιστοσελίδα και στη φόρμα επικοινωνίας."
        ]
      }
    ],
    "related": [
      "hotelSoftware",
      "software",
      "contact"
    ]
  },
  {
    "key": "hotels",
    "lang": "en",
    "permalink": "/en/hotels/",
    "title": "Marketing for hotels and guest houses",
    "description": "Websites, promotion and digital tools for hotels and guest houses in Bulgaria.",
    "kicker": "For hotels",
    "heading": "Websites and digital solutions for accommodation",
    "intro": "We help small hotels, family-run properties and guest houses present their rooms clearly and receive direct enquiries.",
    "cta": "Talk to us about your property.",
    "sections": [
      {
        "heading": "A clear website for your property",
        "paragraphs": [
          "The basic website includes up to six pages, photos and copy, a map, enquiry form, mobile layout and basic SEO. The form collects enquiries; it is not a room-availability calendar.",
          "Work begins after the text and photos are ready, followed by review and launch."
        ]
      },
      {
        "heading": "Reception workflow and promotion",
        "paragraphs": [
          "Reception software is a separate tool where staff record reservations and manage stays. The guest contacts the property, and reception enters the booking in the system.",
          "If digital advertising is part of your plan, campaigns can direct relevant visitors to your property website and its enquiry route."
        ]
      }
    ],
    "related": [
      "hotelSoftware",
      "software",
      "contact"
    ]
  },
  {
    "key": "software",
    "lang": "el",
    "permalink": "/el/software/",
    "title": "Λογισμικό για ξενοδοχεία, εστιατόρια και καταστήματα",
    "description": "Δείτε συστήματα για ξενοδοχειακή ρεσεψιόν, παραγγελίες εστιατορίου, kiosk αυτοπαραγγελίας, QR μενού και ταμεία λιανικής.",
    "kicker": "Λογισμικό επιχείρησης",
    "heading": "Πρακτικά συστήματα για τον τρόπο λειτουργίας σας",
    "intro": "Η PirinPixel προσφέρει έτοιμες εφαρμογές για συνηθισμένες εργασίες φιλοξενίας και λιανικής, καθώς και προσαρμοσμένο λογισμικό για διαδικασίες που χρειάζονται ειδική προσέγγιση.",
    "cta": "Βρείτε το κατάλληλο σύστημα",
    "sections": [
      {
        "heading": "Επιλέξτε με βάση τις εργασίες της ομάδας",
        "paragraphs": [
          "Το λογισμικό ρεσεψιόν βοηθά το προσωπικό να καταχωρίζει κρατήσεις και να διαχειρίζεται διαμονές. Το POS εστιατορίου συνδέει τη σάλα, την κουζίνα και το bar για τη διαχείριση παραγγελιών. Το POS καταστήματος υποστηρίζει το ταμείο, τα προϊόντα και την αποθήκη.",
          "Το kiosk αυτοπαραγγελίας συνδέεται με το σύστημα εστιατορίου, ενώ το QR μενού επιτρέπει στους επισκέπτες να βλέπουν το περιεχόμενο στο κινητό τους. Κάθε εργαλείο έχει διαφορετικό ρόλο."
        ]
      },
      {
        "heading": "Ρύθμιση για τον χώρο σας",
        "paragraphs": [
          "Τα έτοιμα συστήματα εγκαθίστανται στο ξενοδοχείο, στο εστιατόριο ή στο κατάστημα και χρησιμοποιούν το τοπικό δίκτυο για τη σύνδεση σταθμών εργασίας και συσκευών.",
          "Συζητάμε τη ροή εργασίας της ομάδας σας και εξετάζουμε αν ταιριάζει καλύτερα μια έτοιμη εφαρμογή ή ένα προσαρμοσμένο επιχειρησιακό σύστημα."
        ]
      }
    ],
    "related": [
      "hotelSoftware",
      "restaurantPos",
      "kiosk",
      "menuScan",
      "shopPos",
      "businessSoftware"
    ]
  },
  {
    "key": "software",
    "lang": "en",
    "permalink": "/en/software/",
    "title": "Software for hotels, restaurants and shops",
    "description": "Explore venue-based software for hotel reception, restaurant orders, self-service kiosks, QR menus and retail checkout.",
    "kicker": "Business software",
    "heading": "Practical systems for the way your venue works",
    "intro": "PirinPixel offers ready-to-use applications for common hospitality and retail workflows, plus custom software for processes that need a closer fit.",
    "cta": "Find the right system for your venue",
    "sections": [
      {
        "heading": "Choose by the work your team needs to do",
        "paragraphs": [
          "Hotel reception software helps staff record bookings and manage stays. Restaurant POS connects floor staff, kitchen and bar for order handling. Retail POS supports checkout, product records and stock tasks.",
          "A self-service kiosk connects to the restaurant system, while a QR menu lets guests view menu content on their own phones. Each tool has a distinct role."
        ]
      },
      {
        "heading": "Set up for use at your venue",
        "paragraphs": [
          "Ready-made systems are installed at the hotel, restaurant or shop and use the venue network to connect workstations and devices.",
          "We can discuss your team’s workflow and help identify whether a ready-made application or a tailored business system is the better fit."
        ]
      }
    ],
    "related": [
      "hotelSoftware",
      "restaurantPos",
      "kiosk",
      "menuScan",
      "shopPos",
      "businessSoftware"
    ]
  },
  {
    "key": "hotelSoftware",
    "lang": "el",
    "permalink": "/el/hotel-software/",
    "title": "Λογισμικό διαχείρισης ξενοδοχείου",
    "description": "Βοηθήστε τη ρεσεψιόν να καταχωρίζει κρατήσεις, διαμονές, στοιχεία επισκεπτών και πληρωμές σε σύστημα που λειτουργεί στον χώρο του καταλύματος.",
    "kicker": "Λογισμικό ξενοδοχείου",
    "heading": "Κρατήσεις και ρεσεψιόν σε ένα σύστημα",
    "intro": "Το λογισμικό της PirinPixel βοηθά τη ρεσεψιόν να καταχωρίζει κρατήσεις, διαμονές και πληρωμές σε ξενοδοχεία και ξενώνες.",
    "cta": "Ζητήστε να συζητήσουμε την εγκατάσταση.",
    "sections": [
      {
        "heading": "Κρατήσεις, δωμάτια και πληρωμές",
        "paragraphs": [
          "Η ρεσεψιόν καταχωρίζει την κράτηση, τις ημερομηνίες, το δωμάτιο και τα στοιχεία του επισκέπτη. Οι καταστάσεις περιλαμβάνουν κράτηση, διαμονή, αναχώρηση και ακύρωση.",
          "Οι πληρωμές γίνονται με μετρητά ή κάρτα και το σύστημα υποστηρίζει φορολογικές αποδείξεις και αναφορές. Ο επισκέπτης δεν κάνει μόνος του κράτηση μέσα από το σύστημα· την καταχωρίζει η ρεσεψιόν."
        ]
      },
      {
        "heading": "Εγκατάσταση προσαρμοσμένη στο κατάλυμα",
        "paragraphs": [
          "Το λογισμικό λειτουργεί στον χώρο του καταλύματος και μπορεί να ρυθμιστεί σύμφωνα με τη ροή της ρεσεψιόν. Πριν από την εγκατάσταση συζητάμε τη διαμόρφωση και τις συσκευές που χρησιμοποιεί η ομάδα.",
          "Απευθύνεται σε ξενοδοχεία, ξενώνες και καταλύματα που θέλουν η ρεσεψιόν να διαχειρίζεται τις κρατήσεις σε ένα σύστημα."
        ]
      }
    ],
    "related": [
      "hotels",
      "software",
      "contact"
    ]
  },
  {
    "key": "hotelSoftware",
    "lang": "en",
    "permalink": "/en/hotel-software/",
    "title": "Hotel management software",
    "description": "Help reception staff record bookings, room stays, guest details and payments in a venue-based hotel system.",
    "kicker": "Hotel software",
    "heading": "Bookings and reception in one system",
    "intro": "PirinPixel hotel software helps reception teams record bookings, stays and payments at hotels and guest houses.",
    "cta": "Ask us about an installation.",
    "sections": [
      {
        "heading": "Bookings, rooms and payments",
        "paragraphs": [
          "Reception staff enter bookings, dates, rooms and guest details. Booking statuses include reserved, checked in, checked out and cancelled.",
          "Payments can be made in cash or by card, with fiscal receipts and reports supported. Guests do not make bookings themselves in the system; reception enters them."
        ]
      },
      {
        "heading": "Installed and configured for your property",
        "paragraphs": [
          "The software runs at the accommodation property and can be configured around its reception workflow. We discuss the setup and the devices your team uses before installation.",
          "It is intended for hotels, guest houses and other accommodation providers that want reception staff to manage reservations in one system."
        ]
      }
    ],
    "related": [
      "hotels",
      "software",
      "contact"
    ]
  },
  {
    "key": "restaurantPos",
    "lang": "el",
    "permalink": "/el/restaurant-pos/",
    "title": "Λογισμικό εστιατορίου και POS",
    "description": "Συνδέστε το προσωπικό σάλας, την κουζίνα και το bar με λογισμικό για παραγγελίες, λογαριασμούς, αποθήκη και λειτουργικές αναφορές.",
    "kicker": "Λογισμικό εστιατορίου",
    "heading": "Παραγγελίες, τραπέζια και κουζίνα",
    "intro": "Ένα σύστημα για το προσωπικό σάλας, την κουζίνα και το bar. Οι παραγγελίες καταχωρίζονται από tablet ή τηλέφωνο και εμφανίζονται στα αντίστοιχα τμήματα.",
    "cta": "Επικοινωνήστε για προσφορά.",
    "sections": [
      {
        "heading": "Από την παραγγελία έως τον λογαριασμό",
        "paragraphs": [
          "Ο σερβιτόρος επιλέγει τραπέζι, προϊόντα και ποσότητες από την εφαρμογή. Οι παραγγελίες μπορούν να κατευθύνονται στην κουζίνα ή στο bar, ανάλογα με το είδος.",
          "Οι λογαριασμοί κλείνουν με μετρητά ή κάρτα. Το σύστημα υποστηρίζει αποθήκη, συνταγές και ημερήσιες αναφορές."
        ]
      },
      {
        "heading": "Ρύθμιση για την ομάδα του εστιατορίου",
        "paragraphs": [
          "Το σύστημα εγκαθίσταται στον χώρο και συνδέεται μέσω του τοπικού δικτύου με τις συσκευές που χρησιμοποιεί το προσωπικό.",
          "Ένα kiosk αυτοπαραγγελίας μπορεί να χρησιμοποιεί το μενού και τη ροή παραγγελιών του εστιατορίου. Η πληρωμή γίνεται στο ταμείο, επομένως το kiosk δεν αντικαθιστά το ταμείο ή το τερματικό πληρωμών."
        ]
      }
    ],
    "related": [
      "software",
      "kiosk",
      "menuScan",
      "contact"
    ]
  },
  {
    "key": "restaurantPos",
    "lang": "en",
    "permalink": "/en/restaurant-pos/",
    "title": "Restaurant POS and management software",
    "description": "Connect servers, kitchen and bar with restaurant software for table orders, bills, stock tasks and operational reports.",
    "kicker": "Restaurant software",
    "heading": "Orders, tables and kitchen in sync",
    "intro": "One system for your floor staff, kitchen and bar. Orders are entered from a tablet or phone and routed to the right team.",
    "cta": "Contact us for a proposal.",
    "sections": [
      {
        "heading": "From order to bill",
        "paragraphs": [
          "Servers choose a table, items and quantities in the application. Orders can be routed to the kitchen or bar according to the item.",
          "Bills can be closed in cash or by card. The system supports stock, recipes and daily reports."
        ]
      },
      {
        "heading": "Set up for your restaurant team",
        "paragraphs": [
          "The system is installed at the venue and connected over the local network to the devices your staff use.",
          "A self-service kiosk can use the restaurant menu and order flow. Payment is handled at the till, so the kiosk does not replace the cashier or payment terminal."
        ]
      }
    ],
    "related": [
      "software",
      "kiosk",
      "menuScan",
      "contact"
    ]
  },
  {
    "key": "kiosk",
    "lang": "el",
    "permalink": "/el/kiosk/",
    "title": "Kiosk αυτοπαραγγελίας για εστιατόρια",
    "description": "Kiosk εστιατορίου που επιτρέπει στους επισκέπτες να επιλέγουν από το μενού και να στέλνουν παραγγελίες στην κουζίνα.",
    "kicker": "Kiosk εστιατορίου",
    "heading": "Αυτοπαραγγελία, συνδεδεμένη με το POS",
    "intro": "Οι επισκέπτες επιλέγουν προϊόντα από οθόνη και στέλνουν την παραγγελία στην κουζίνα μέσω του λογισμικού εστιατορίου.",
    "cta": "Ρωτήστε μας πώς λειτουργεί στο κατάστημά σας.",
    "sections": [
      {
        "heading": "Πώς λειτουργεί",
        "paragraphs": [
          "Το kiosk εμφανίζει τις κατηγορίες, τα προϊόντα και τις τιμές του συστήματος εστιατορίου. Ο επισκέπτης δημιουργεί το καλάθι και στέλνει την παραγγελία στην κουζίνα ή στο bar.",
          "Μετά την αποστολή εμφανίζεται απόδειξη παραγγελίας με αριθμό και barcode. Η πληρωμή γίνεται στο ταμείο του εστιατορίου, όχι στο kiosk."
        ]
      },
      {
        "heading": "Συνεργάζεται με το POS εστιατορίου",
        "paragraphs": [
          "Το kiosk χρησιμοποιεί το μενού και τη ροή παραγγελιών του συστήματος εστιατορίου, συνδέοντας την οθόνη του επισκέπτη με την ομάδα που ετοιμάζει την παραγγελία.",
          "Είναι ένα κανάλι παραγγελιών, όχι αντικατάσταση του POS, της ροής της κουζίνας ή του ταμείου."
        ]
      }
    ],
    "related": [
      "restaurantPos",
      "software",
      "menuScan"
    ]
  },
  {
    "key": "kiosk",
    "lang": "en",
    "permalink": "/en/kiosk/",
    "title": "Restaurant self-service ordering kiosk",
    "description": "A restaurant kiosk lets guests choose from the menu and send orders to the kitchen through the restaurant system.",
    "kicker": "Restaurant kiosk",
    "heading": "Self-service ordering connected to your POS",
    "intro": "Guests select items on a screen and send their order to the kitchen through the restaurant software.",
    "cta": "Ask how it could work at your venue.",
    "sections": [
      {
        "heading": "How it works",
        "paragraphs": [
          "The kiosk displays categories, items and prices from the restaurant system. Guests build an order and send it to the kitchen or bar.",
          "After ordering, the screen shows an order slip with a number and barcode. Payment is made at the restaurant till, not at the kiosk."
        ]
      },
      {
        "heading": "Works with the restaurant POS",
        "paragraphs": [
          "The kiosk uses the menu and order workflow of the restaurant system, keeping the guest-facing screen connected to the team preparing the order.",
          "It is an ordering channel, not a replacement for the restaurant POS, kitchen workflow or till."
        ]
      }
    ],
    "related": [
      "restaurantPos",
      "software",
      "menuScan"
    ]
  },
  {
    "key": "menuScan",
    "lang": "el",
    "permalink": "/el/digital-menu/",
    "title": "Ψηφιακό μενού μέσω QR",
    "description": "Ψηφιακό μενού για εστιατόρια: οι επισκέπτες βλέπουν πιάτα και τιμές στο κινητό τους σαρώνοντας έναν κωδικό.",
    "kicker": "Ψηφιακό μενού",
    "heading": "Το μενού σας στο κινητό του επισκέπτη",
    "intro": "Τοποθετήστε έναν κωδικό στο τραπέζι και αφήστε τους επισκέπτες να δουν το μενού από το κινητό τους.",
    "cta": "Επικοινωνήστε για την εγκατάσταση.",
    "sections": [
      {
        "heading": "Εύκολη προβολή του μενού",
        "paragraphs": [
          "Ο επισκέπτης σαρώνει τον κωδικό και βλέπει κατηγορίες, ονόματα πιάτων και τιμές στο τηλέφωνό του. Ο ιδιοκτήτης ενημερώνει το περιεχόμενο από τον πίνακα διαχείρισης.",
          "Το ψηφιακό μενού είναι ξεχωριστή εφαρμογή. Δεν στέλνει παραγγελία στην κουζίνα και δεν αντικαθιστά το ταμειακό σύστημα."
        ]
      },
      {
        "heading": "Συμπληρώνει την υπάρχουσα λειτουργία",
        "paragraphs": [
          "Χρησιμοποιήστε το ψηφιακό μενού μαζί με την υπάρχουσα ροή του εστιατορίου, ώστε οι πληροφορίες να είναι εύκολα προσβάσιμες στο τραπέζι.",
          "Για αυτοπαραγγελίες από τους επισκέπτες, δείτε το kiosk που συνδέεται με το POS εστιατορίου."
        ]
      }
    ],
    "related": [
      "restaurantPos",
      "kiosk",
      "software"
    ]
  },
  {
    "key": "menuScan",
    "lang": "en",
    "permalink": "/en/digital-menu/",
    "title": "Digital menu for restaurants",
    "description": "A digital restaurant menu lets guests view dishes and prices on their phones by scanning a code at the table.",
    "kicker": "Digital menu",
    "heading": "Your menu on each guest’s phone",
    "intro": "Place a code on each table and let guests browse your menu on their own phones.",
    "cta": "Contact us about setup.",
    "sections": [
      {
        "heading": "Simple menu browsing",
        "paragraphs": [
          "Guests scan the code to see categories, dish names and prices on their phones. Owners can update the content through an administration panel.",
          "The digital menu is a standalone application. It does not send orders to the kitchen or replace your till system."
        ]
      },
      {
        "heading": "A simple companion to your existing setup",
        "paragraphs": [
          "Use the digital menu alongside your current restaurant workflow to make menu information easy to access at the table.",
          "For guests to submit self-service orders, explore the kiosk that connects to the restaurant POS."
        ]
      }
    ],
    "related": [
      "restaurantPos",
      "kiosk",
      "software"
    ]
  },
  {
    "key": "shopPos",
    "lang": "el",
    "permalink": "/el/shop-pos/",
    "title": "Λογισμικό POS για καταστήματα",
    "description": "Υποστηρίξτε barcode, προϊόντα, παραλαβές, διαχείριση αποθήκης και αναφορές με λογισμικό για το κατάστημά σας.",
    "kicker": "Λογισμικό καταστήματος",
    "heading": "Πωλήσεις, προϊόντα και αποθήκη",
    "intro": "Το λογισμικό καταστήματος βοηθά το ταμείο και τη διαχείριση αποθεμάτων από ένα σύστημα.",
    "cta": "Ζητήστε προσφορά για το κατάστημά σας.",
    "sections": [
      {
        "heading": "Σάρωση και διαχείριση προϊόντων",
        "paragraphs": [
          "Ο ταμίας σαρώνει barcode, βλέπει την τιμή και ολοκληρώνει την πώληση με μετρητά ή κάρτα. Το σύστημα υποστηρίζει μικτές πληρωμές και φορολογικές αναφορές.",
          "Οι διαχειριστές διατηρούν κατάλογο προϊόντων, παραλαβές, αποθήκη, ετικέτες και πληροφορίες πελατών."
        ]
      },
      {
        "heading": "Εγκατάσταση για το κατάστημά σας",
        "paragraphs": [
          "Το λογισμικό λειτουργεί σε τοπικό υπολογιστή και οι υπόλοιποι σταθμοί εργασίας συνδέονται μέσω του δικτύου του καταστήματος.",
          "Πριν από τη ρύθμιση συζητάμε τα ταμεία και τον τρόπο με τον οποίο η ομάδα διαχειρίζεται προϊόντα και αποθήκη."
        ]
      }
    ],
    "related": [
      "software",
      "businessSoftware",
      "contact"
    ]
  },
  {
    "key": "shopPos",
    "lang": "en",
    "permalink": "/en/shop-pos/",
    "title": "Retail POS software for shops",
    "description": "Support barcode checkout, product records, deliveries, stock management and reporting with software for your shop.",
    "kicker": "Shop software",
    "heading": "Sales, products and stock in one place",
    "intro": "Retail software brings checkout and inventory management together in one system.",
    "cta": "Request a proposal for your shop.",
    "sections": [
      {
        "heading": "Product scanning and management",
        "paragraphs": [
          "Cashiers scan barcodes, see prices and complete sales in cash or by card. The system supports split payments and fiscal reports.",
          "Managers maintain the product catalogue, deliveries, stock, labels and customer information."
        ]
      },
      {
        "heading": "Installed for your shop",
        "paragraphs": [
          "The software runs on a local computer, with other workstations connected over the shop network.",
          "We discuss the number of checkout points and the way your team handles products and stock before planning the setup."
        ]
      }
    ],
    "related": [
      "software",
      "businessSoftware",
      "contact"
    ]
  },
  {
    "key": "businessSoftware",
    "lang": "el",
    "permalink": "/el/business-software/",
    "title": "Εξειδικευμένο λογισμικό για επιχειρήσεις",
    "description": "Σχεδιάστε εφαρμογή γύρω από τις πραγματικές εργασίες, τους ρόλους και τις πληροφορίες της ομάδας σας, χωρίς να περιορίζεστε σε ένα γενικό εργαλείο.",
    "kicker": "Προσαρμοσμένο λογισμικό",
    "heading": "Λογισμικό σχεδιασμένο για τη δική σας εργασία",
    "intro": "Όταν οι έτοιμες εφαρμογές δεν καλύπτουν τον τρόπο λειτουργίας σας, σχεδιάζουμε λογισμικό σύμφωνα με τις πραγματικές σας διαδικασίες.",
    "cta": "Περιγράψτε μας τη διαδικασία που θέλετε να βελτιώσετε.",
    "sections": [
      {
        "heading": "Ξεκινάμε από τη ροή εργασίας",
        "paragraphs": [
          "Καταγράφουμε τα βήματα, τους ρόλους και τις πληροφορίες που χρειάζεται η ομάδα σας. Με βάση αυτά ορίζουμε τις οθόνες και τις λειτουργίες του λογισμικού.",
          "Έτσι το έργο παραμένει επικεντρωμένο σε μια πρακτική επιχειρησιακή ανάγκη και η ομάδα σας μπορεί να ελέγχει καθαρά τη λύση κατά την υλοποίηση."
        ]
      },
      {
        "heading": "Κρατήστε τη λύση κοντά στην επιχείρησή σας",
        "paragraphs": [
          "Η εφαρμογή αναπτύσσεται σύμφωνα με τις συμφωνημένες ανάγκες και τα λειτουργικά δεδομένα και το λογισμικό παραμένουν στην επιχείρησή σας.",
          "Επικοινωνήστε για να συζητήσουμε αν ταιριάζει καλύτερα ένα προσαρμοσμένο σύστημα ή κάποια έτοιμη εφαρμογή για ξενοδοχείο, εστιατόριο ή κατάστημα."
        ]
      }
    ],
    "related": [
      "software",
      "business",
      "contact"
    ]
  },
  {
    "key": "businessSoftware",
    "lang": "en",
    "permalink": "/en/business-software/",
    "title": "Custom business software",
    "description": "Shape a business application around your team’s actual tasks, roles and information instead of forcing a process into a generic tool.",
    "kicker": "Custom software",
    "heading": "Software shaped around your workflow",
    "intro": "When ready-made applications do not fit the way you work, we design software around your actual business processes.",
    "cta": "Tell us which process you want to improve.",
    "sections": [
      {
        "heading": "Start with the workflow",
        "paragraphs": [
          "We map the steps, roles and information your team needs. From there, we define the screens and functions for the software.",
          "This keeps the project focused on a practical business need and gives your team a clear basis for reviewing the solution as it is built."
        ]
      },
      {
        "heading": "Keep the solution close to your business",
        "paragraphs": [
          "The application is developed for your agreed requirements, and the business retains its working data and software.",
          "Get in touch to discuss whether a tailored system or one of the ready-made hotel, restaurant or retail applications is the better fit."
        ]
      }
    ],
    "related": [
      "software",
      "business",
      "contact"
    ]
  },
  {
    "key": "business",
    "lang": "el",
    "permalink": "/el/business/",
    "title": "Ιστοσελίδες και λογισμικό για επιχειρήσεις",
    "description": "Ιστοσελίδες για επιχειρήσεις και καταστήματα, ηλεκτρονικά καταστήματα και πρακτικό επιχειρησιακό λογισμικό από την PirinPixel.",
    "kicker": "Για επιχειρήσεις",
    "heading": "Ψηφιακές λύσεις για επιχειρήσεις και καταστήματα",
    "intro": "Δημιουργούμε ιστοσελίδες που παρουσιάζουν καθαρά την επιχείρησή σας και εργαλεία που υποστηρίζουν τις καθημερινές σας εργασίες.",
    "cta": "Ας συζητήσουμε την επιχείρησή σας.",
    "sections": [
      {
        "heading": "Ιστοσελίδα και online παρουσία",
        "paragraphs": [
          "Μια επαγγελματική ιστοσελίδα παρουσιάζει τις υπηρεσίες, τα προϊόντα, την τοποθεσία και τα στοιχεία επικοινωνίας σας. Μπορεί να περιλαμβάνει χάρτη, φόρμα ερωτήματος και έκδοση για κινητά.",
          "Για πωλήσεις μέσω διαδικτύου, μπορούμε να δημιουργήσουμε ηλεκτρονικό κατάστημα με κατάλογο προϊόντων, καλάθι και διαχείριση παραγγελιών."
        ]
      },
      {
        "heading": "Λογισμικό για την καθημερινή λειτουργία",
        "paragraphs": [
          "Προσφέρουμε έτοιμες εφαρμογές για καταστήματα και εστιατόρια, καθώς και λογισμικό κατά παραγγελία για ειδικές διαδικασίες.",
          "Ξεκινάμε κατανοώντας την επιχείρησή σας και τις εργασίες που θέλετε να υποστηρίζει η ιστοσελίδα ή το λογισμικό."
        ]
      }
    ],
    "related": [
      "projects",
      "shopPos",
      "businessSoftware",
      "contact"
    ]
  },
  {
    "key": "business",
    "lang": "en",
    "permalink": "/en/business/",
    "title": "Websites and software for businesses",
    "description": "Business and shop websites, online stores and practical business software from PirinPixel.",
    "kicker": "For businesses",
    "heading": "Digital solutions for businesses and shops",
    "intro": "We build websites that present your business clearly and tools that support your day-to-day operations.",
    "cta": "Let’s talk about your business.",
    "sections": [
      {
        "heading": "Website and online presence",
        "paragraphs": [
          "A professional website presents your services, products, location and contact details. It can include a map, enquiry form and mobile-friendly layout.",
          "For online sales, we can build a shop with a product catalogue, basket and order management."
        ]
      },
      {
        "heading": "Software for everyday operations",
        "paragraphs": [
          "We offer ready-made applications for shops and restaurants, as well as custom software for specific processes.",
          "We start by understanding your business and the tasks you want the website or software to support."
        ]
      }
    ],
    "related": [
      "projects",
      "shopPos",
      "businessSoftware",
      "contact"
    ]
  },
  {
    "key": "hotelMarketingPlan",
    "lang": "en",
    "permalink": "/en/hotel-marketing-plan/",
    "title": "Hotel marketing plan | Practical guide",
    "description": "A practical planning guide for hotels and guest houses: define goals, understand guests, choose channels and review performance.",
    "kicker": "Hotel marketing resource",
    "heading": "Build a marketing plan around the guests you want to reach",
    "intro": "Turn scattered marketing tasks into a written plan with clear priorities for your website, content, social channels and advertising. Created for hotel and guest-house owners.",
    "cta": "Ask about the marketing plan",
    "sections": [
      {
        "heading": "Set direction before choosing tactics",
        "paragraphs": [
          "Define what makes your property distinctive, understand the local market and identify the guests you want to attract.",
          "The guide helps organise positioning, guest profiles, competitors, strengths and opportunities into a useful starting point."
        ]
      },
      {
        "heading": "Turn priorities into an actionable plan",
        "paragraphs": [
          "Set clear objectives, select suitable channels, plan content and decide which signals you will review over time.",
          "The template helps you structure decisions; it does not launch campaigns or write advertisements for you. Contact PirinPixel to discuss the resource or hotel marketing support."
        ]
      }
    ],
    "related": [
      "hotels",
      "hotelWebsiteWorkbook",
      "hotelSocialMediaPack",
      "contact"
    ]
  },
  {
    "key": "hotelMarketingPlan",
    "lang": "el",
    "permalink": "/el/hotel-marketing-plan/",
    "title": "Σχέδιο μάρκετινγκ ξενοδοχείου | Πρακτικός οδηγός",
    "description": "Πρακτικός οδηγός σχεδιασμού για ξενοδοχεία και ξενώνες: στόχοι, κοινό, κανάλια προώθησης και αξιολόγηση της πορείας.",
    "kicker": "Πόρος μάρκετινγκ ξενοδοχείου",
    "heading": "Οργανώστε το μάρκετινγκ γύρω από τους επισκέπτες που θέλετε να προσεγγίσετε",
    "intro": "Μετατρέψτε τις διάσπαρτες ενέργειες προώθησης σε γραπτό σχέδιο με σαφείς προτεραιότητες για την ιστοσελίδα, το περιεχόμενο, τα κοινωνικά δίκτυα και τη διαφήμιση. Δημιουργήθηκε για ιδιοκτήτες ξενοδοχείων και ξενώνων.",
    "cta": "Ρωτήστε για το σχέδιο μάρκετινγκ",
    "sections": [
      {
        "heading": "Καθορίστε την κατεύθυνση πριν επιλέξετε ενέργειες",
        "paragraphs": [
          "Ορίστε τι κάνει το κατάλυμά σας ξεχωριστό, κατανοήστε την τοπική αγορά και προσδιορίστε τους επισκέπτες που θέλετε να προσελκύσετε.",
          "Ο οδηγός βοηθά να οργανώσετε την τοποθέτηση, τα προφίλ επισκεπτών, τον ανταγωνισμό, τα δυνατά σημεία και τις ευκαιρίες."
        ]
      },
      {
        "heading": "Μετατρέψτε τις προτεραιότητες σε εφαρμόσιμο σχέδιο",
        "paragraphs": [
          "Ορίστε σαφείς στόχους, επιλέξτε κατάλληλα κανάλια, προγραμματίστε περιεχόμενο και αποφασίστε ποια στοιχεία θα αξιολογείτε με τον χρόνο.",
          "Το πρότυπο οργανώνει τις αποφάσεις σας· δεν δημιουργεί καμπάνιες ούτε γράφει διαφημίσεις για εσάς. Επικοινωνήστε με την PirinPixel για τον οδηγό ή για υποστήριξη μάρκετινγκ ξενοδοχείου."
        ]
      }
    ],
    "related": [
      "hotels",
      "hotelWebsiteWorkbook",
      "hotelSocialMediaPack",
      "contact"
    ]
  },
  {
    "key": "hotelWebsiteWorkbook",
    "lang": "en",
    "permalink": "/en/hotel-website-workbook/",
    "title": "Hotel website workbook | Plan clearer pages",
    "description": "A guided workbook for planning hotel website pages, brand voice, useful content and practical SEO checks.",
    "kicker": "Hotel website resource",
    "heading": "Plan a hotel website that answers guests’ questions",
    "intro": "Use guided page templates to organise what guests need to know before they contact your property, from room details to location and practical information.",
    "cta": "Ask about the website workbook",
    "sections": [
      {
        "heading": "Structure the pages guests look for",
        "paragraphs": [
          "The workbook includes templates for seven key pages, helping you plan the homepage, accommodation information and the details visitors need to make an enquiry.",
          "It is a writing and planning resource, not a finished website. Use it to gather and organise your content before building or updating a site."
        ]
      },
      {
        "heading": "Find a consistent voice and improve the content",
        "paragraphs": [
          "Prompts help you describe the character of your property, write useful page content and work through a practical keyword and SEO checklist.",
          "The workbook supports your planning process; it does not guarantee search rankings or direct reservations. Contact PirinPixel to discuss the resource or a hotel website project."
        ]
      }
    ],
    "related": [
      "hotels",
      "hotelMarketingPlan",
      "hotelSocialMediaPack",
      "contact"
    ]
  },
  {
    "key": "hotelWebsiteWorkbook",
    "lang": "el",
    "permalink": "/el/hotel-website-workbook/",
    "title": "Οδηγός σχεδιασμού ιστοσελίδας ξενοδοχείου",
    "description": "Πρακτικός οδηγός για τις σελίδες ξενοδοχείου, τη φωνή του brand, το χρήσιμο περιεχόμενο και βασικούς ελέγχους SEO.",
    "kicker": "Πόρος για ιστοσελίδες ξενοδοχείων",
    "heading": "Σχεδιάστε ιστοσελίδα που απαντά στις ερωτήσεις των επισκεπτών",
    "intro": "Χρησιμοποιήστε πρότυπα σελίδων για να οργανώσετε όσα χρειάζεται να γνωρίζει ο επισκέπτης πριν επικοινωνήσει με το κατάλυμα, από τα δωμάτια έως την τοποθεσία και τις πρακτικές πληροφορίες.",
    "cta": "Ρωτήστε για τον οδηγό ιστοσελίδας",
    "sections": [
      {
        "heading": "Οργανώστε τις σελίδες που αναζητούν οι επισκέπτες",
        "paragraphs": [
          "Ο οδηγός περιλαμβάνει πρότυπα για επτά βασικές σελίδες και σας βοηθά να σχεδιάσετε την αρχική σελίδα, τις πληροφορίες διαμονής και όσα χρειάζεται να δει ο επισκέπτης πριν στείλει ερώτημα.",
          "Είναι εργαλείο σχεδιασμού και συγγραφής, όχι έτοιμη ιστοσελίδα. Συγκεντρώστε και οργανώστε το περιεχόμενο πριν δημιουργήσετε ή ανανεώσετε τον ιστότοπό σας."
        ]
      },
      {
        "heading": "Διαμορφώστε ενιαία φωνή και βελτιώστε το περιεχόμενο",
        "paragraphs": [
          "Οι οδηγίες βοηθούν να περιγράψετε τον χαρακτήρα του καταλύματος, να γράψετε χρήσιμο περιεχόμενο και να ακολουθήσετε πρακτική λίστα ελέγχου λέξεων-κλειδιών και SEO.",
          "Ο οδηγός υποστηρίζει τον σχεδιασμό σας· δεν εγγυάται θέσεις στις αναζητήσεις ή απευθείας κρατήσεις. Επικοινωνήστε με την PirinPixel για τον οδηγό ή για έργο ιστοσελίδας ξενοδοχείου."
        ]
      }
    ],
    "related": [
      "hotels",
      "hotelMarketingPlan",
      "hotelSocialMediaPack",
      "contact"
    ]
  },
  {
    "key": "hotelSocialMediaPack",
    "lang": "en",
    "permalink": "/en/hotel-social-media-pack/",
    "title": "Hotel social media content pack | PirinPixel",
    "description": "Plan hotel posts with 90 content ideas, Facebook and Instagram prompts, reusable templates and a simple content calendar.",
    "kicker": "Hotel social media resource",
    "heading": "Keep your hotel’s social content organised and consistent",
    "intro": "A practical starter pack for hotels and guest houses planning regular organic content, especially for Facebook and Instagram.",
    "cta": "Ask about the social media pack",
    "sections": [
      {
        "heading": "Ready-to-use prompts and planning tools",
        "paragraphs": [
          "The pack brings together 90 post ideas, templates for interactive posts and competitions, a content calendar, and a curated toolkit of online content tools.",
          "Use the ideas to plan several months of posts around rooms, guest experiences, local activities and useful property information."
        ]
      },
      {
        "heading": "Plan organic posts; handle advertising separately",
        "paragraphs": [
          "Choose ideas, schedule them in the calendar and use real photos and accurate details from your property. The pack helps you plan; it does not publish posts automatically.",
          "Paid social campaigns and advertising management are separate from this content resource. Contact PirinPixel to discuss the pack or hotel promotion."
        ]
      }
    ],
    "related": [
      "hotels",
      "hotelMarketingPlan",
      "hotelWebsiteWorkbook",
      "contact"
    ]
  },
  {
    "key": "hotelSocialMediaPack",
    "lang": "el",
    "permalink": "/el/hotel-social-media-pack/",
    "title": "Περιεχόμενο κοινωνικών δικτύων για ξενοδοχεία",
    "description": "Οργανώστε τις αναρτήσεις του ξενοδοχείου με 90 ιδέες περιεχομένου, προτάσεις για Facebook και Instagram, πρότυπα και ημερολόγιο.",
    "kicker": "Πόρος κοινωνικών δικτύων για ξενοδοχεία",
    "heading": "Οργανώστε το περιεχόμενο του ξενοδοχείου σας στα κοινωνικά δίκτυα",
    "intro": "Ένα πρακτικό πακέτο εκκίνησης για ξενοδοχεία και ξενώνες που θέλουν να σχεδιάζουν τακτικό οργανικό περιεχόμενο, κυρίως για Facebook και Instagram.",
    "cta": "Ρωτήστε για το πακέτο περιεχομένου",
    "sections": [
      {
        "heading": "Έτοιμες ιδέες και εργαλεία προγραμματισμού",
        "paragraphs": [
          "Το πακέτο περιλαμβάνει 90 ιδέες αναρτήσεων, πρότυπα για διαδραστικό περιεχόμενο και διαγωνισμούς, ημερολόγιο περιεχομένου και επιλεγμένα online εργαλεία δημιουργίας περιεχομένου.",
          "Χρησιμοποιήστε τις ιδέες για να προγραμματίσετε αναρτήσεις για δωμάτια, εμπειρίες επισκεπτών, τοπικές δραστηριότητες και χρήσιμες πληροφορίες για το κατάλυμα."
        ]
      },
      {
        "heading": "Οργανικό περιεχόμενο και διαφήμιση είναι διαφορετικά",
        "paragraphs": [
          "Επιλέξτε ιδέες, σημειώστε τις στο ημερολόγιο και χρησιμοποιήστε πραγματικές φωτογραφίες και ακριβείς πληροφορίες από το κατάλυμά σας. Το πακέτο βοηθά στον σχεδιασμό· δεν δημοσιεύει αυτόματα αναρτήσεις.",
          "Οι πληρωμένες καμπάνιες και η διαχείριση διαφήμισης δεν περιλαμβάνονται σε αυτόν τον πόρο περιεχομένου. Επικοινωνήστε με την PirinPixel για το πακέτο ή την προώθηση του ξενοδοχείου."
        ]
      }
    ],
    "related": [
      "hotels",
      "hotelMarketingPlan",
      "hotelWebsiteWorkbook",
      "contact"
    ]
  }
];

module.exports = {
  routes,
  navigation,
  languages,
  localeByCode,
  ui,
  labels,
  relatedDescriptions,
  serviceCards,
  megaMenus,
  megaMenuActiveKeys,
  megaMenuPaths,
  pages,
};
