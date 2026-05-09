// --- Constants & Global Data ---
const defaultAgriculturalData = {
    landmarks: {
        title: "معالم زراعية في بني حشيش",
        text: "تعتبر منطقة بني حشيش من أهم المناطق الزراعية في اليمن، وتشتهر بتنوع تضاريسها وجودة محاصيلها. تتميز المنطقة بمعالم زراعية فريدة تشمل المدرجات الجبلية العريقة التي تعكس مهارة الإنسان اليمني في تطويع الطبيعة لحفظ التربة وإدارة مياه الأمطار بدقة عالية. إن المدرجات ليست مجرد وسيلة للزراعة، بل هي نظام بيئي متكامل يقلل من انجراف التربة ويساعد في ري النباتات بشكل متوازن. تشتهر المنطقة بزراعة العنب بمختلف أنواعه (الرازقي، العاصمي، الأسود)، واللوز اليمني الأصيل، والحبوب (الذرة والبر). إن الحفاظ على هذه المعالم يتطلب صيانة دورية لجدران المدرجات وتنظيف قنوات الري التقليدية. تساهم هذه المعالم في تعزيز السياحة الزراعية وحماية التراث اليمني العظيم. نحن في الجمعية نعمل على توثيق هذه المعالم ونشر الوعي بأهميتها التاريخية والاقتصادية."
    },
    climate: {
        title: "توقعات مناخية وإدارة الطقس",
        text: "يعد فهم المناخ والتقلبات الجوية حجر الزاوية في الزراعة الناجحة. في منطقة بني حشيش، يتأثر المحصول بشكل مباشر بمواسم الأمطار والصقيع الصيفي والشتوي. تتطلب الإدارة المناخية مراقبة دقيقة لدرجات الحرارة ونسبة الرطوبة وسرعة الرياح. ننصح المزارعين باستخدام تطبيقات الطقس الموثوقة ومراقبة علامات الطبيعة التقليدية التي أثبتت جدارتها عبر القرون. في حالات توقع الصقيع (الضريب)، يجب التدفق بالري الليلي أو استخدام التغطية لحماية الأشجار الحساسة. كما أن الرياح الشديدة قد تسبب تساقط الثمار، لذا يفضل غرس مصدات رياح طبيعية مثل أشجار الكينا أو السرو حول المزارع. التغير المناخي العالمي يفرض علينا تبني أصناف زراعية أكثر تحملاً للجفاف وتوقيت الزرع والحصاد بناءً على المعطيات الجوية المتغيرة لضمان استدامة الإنتاج."
    },
    pests: {
        title: "إدارة شاملة ومتكاملة للآفات",
        text: "تتعرض المحاصيل لعدة آفات قد تفتك بالإنتاج إذا لم يتم التدخل في الوقت المناسب. الإدارة المتكاملة للآفات تعتمد على الوقاية أولاً من خلال اختيار بذور سليمة وتنظيف المزرعة من المخلفات الضارة. من أهم الآفات التي تواجه مزارعنا هي حشرة المن، والبياض الدقيقي، وحفار الساق. نركز في الجمعية على تشجيع الأعداء الطبيعيين للحشرات واستخدام المحاليل العضوية قبل اللجوء للمبيدات الكيماوية. عند استخدام المبيدات، يجب التقيد التام بالجرعات المحددة وفترة الأمان قبل الحصاد لضمان سلامة المستهلك. المراقبة الدورية للأوراق والسيقان تساعد في اكتشاف الإصابة في مراحلها الأولى، مما يسهل علاجها بأقل التكاليف وبأقل ضرر بيئي ممكن. إن التوازن الحيوي في المزرعة هو الضمان الحقيقي لاستمرار الإنتاج بجودة عالية."
    },
    sharia: {
        title: "إدارة الزراعة وفق الضوابط الشرعية",
        text: "إن العمل في الأرض هو عبادة عظيمة في الإسلام، والمزارع هو في رباط مادام يطلب الرزق الحلال. نذكر إخواننا المزارعين بأهمية صلاة الجماعة والحرص على الطهارة والوضوء أثناء مراحل العمل المختلفة. إن البركة في المحصول تأتي من خلال إخراج الزكاة وحق الله في الزروع عند الحصاد، وهو ما يجلب الرزق ويقي المحصول من الآفات الربانية. كما نحث على الصدق في المعاملات التجارية وعدم الغش في الموازين أو إخفاء عيوب الثمار. النبي صلى عليه وسلم قال: 'ما من مسلم يغرس غرساً أو يزرع زرعاً فيأكل منه طير أو إنسان أو بهيمة إلا كان له به صدقة'. إن الرفق بالحيوان والشجر وتجنب الإسراف في المياه هي من صميم أخلاقيات المزارع المسلم. البركة تكمن في التقوى والعمل الجاد والمخلص لله وللقطن."
    },
    irrigation: {
        title: "إدارة متكاملة لموارد الري",
        text: "الماء هو عصب الحياة، ومع شحه المتزايد، تصبح الإدارة المتكاملة للري ضرورة لا غنى عنها. ننصح بالانتقال التدريجي من الري بالغمر إلى الري بالتنقيط أو الري المحوري لتقليل الفاقد وزيادة كفاءة استخدام المياه بنسبة تصل إلى 60%. التوقيت الأمثل للري هو الصباح الباكر أو عند المساء لتقليل التبخر. يجب مراعاة مرحلة نمو النبات؛ فاحتياجات التزهير تختلف عن احتياجات عقد الثمار. كما يجب فحص ملوحة المياه والتربة بشكل دوري، حيث أن تراكم الأملاح يؤدي إلى تدهور التربة وموت الجذور. استخدام تقنيات حصاد مياه الأمطار وإنشاء الأحواض والخزانات يساهم في توفير مياه ري إضافية خلال مواسم الجفاف. الترشيد في استخدام المياه ليس فقط توفيراً في التكلفة، بل هو ضمان لمستقبل الأجيال القادمة في هذه المنطقة الغالية."
    },
    soil: {
        title: "إدارة متكاملة لنوع وخصوبة التربة",
        text: "التربة هي الأم الحاضنة لكل غرس، وفهم مكوناتها هو سر النجاح الزراعي. التربة في بني حشيش تتنوع بين الطينية والرملية والخفيفة، ولكل نوع خصائصه في امتصاص الماء والمواد الغذائية. تحليل التربة الدوري في المختبرات المتخصصة يكشف عن النقص في العناصر الكبرى (نيتروجين، فسفور، بوتاسيوم) والعناصر الصغرى. تحسين خصوبة التربة يتم من خلال إضافة الأسمدة العضوية المتخمرة (الزبل البلدي) التي تحسن من بنية التربة وقدرتها على الاحتفاظ بالرطوبة. الحراثة العميقة في فترات السكون تساعد على تهوية التربة والتخلص من الآفات الكامنة فيها. يجب تجنب الاستنزاف المستمر للتربة بزراعة نفس المحصول لسنوات طويلة، والاعتماد على الدورة الزراعية لتعويض التربة عما فقدته من عناصر غذائية."
    },
    industry: {
        title: "إدارة الصناعة التحويلية للمحاصيل",
        text: "القيمة المضافة للمحاصيل هي السبيل لزيادة دخل المزارع وحمايته من تدني الأسعار في مواسم الوفرة. صناعة الزبيب الفاخر من العنب هي المعلم الأبرز في بني حشيش، وتتطلب مهارة في التجفيف والتنقية والتغليف. كما يمكن تحويل الفواكه والمنتجات الزراعية إلى مربيات، دبس، ومجففات، مما يزيد من عمرها الافتراضي ويمنحها قيمة سوقية أعلى. التعبئة والتغليف العصري يساهم في فتح أسواق تصديرية جديدة ورفع اسم اليمن عالياً. نشجع المزارعين على تأسيس تعاونيات صغيرة للصناعات التحويلية لتقليل تكاليف الإنتاج والتسويق الجماعي. إن الانتقال من مجرد منتج للمواد الخام إلى مصنع للغذاء هو التحول الشامل الذي ننشده في رؤيتنا للتنمية المستدامة."
    },
    fertilization: {
        title: "إدارة وحيدة وذكية للتسميد",
        text: "التسميد هو توفير الغذاء اللازم للنبات، ولكن الزيادة فيه كالكمال فيه قد تضر. الإدارة الوحيدة للتسميد تعتمد على إعطاء النبات ما يحتاجه بالضبط في كل مرحلة من مراحل نموه. النيتروجين ضروري للنمو الخضري في البداية، الفسفور لتقوية الجذور والتزهير، والبوتاسيوم لجودة وحجم وحلاوة الثمار. استخدام الأسمدة الورقية في مراحل معينة يعطي نتائج سريعة وفعالة. كما يجب مراعاة درجة حموضة التربة (pH) لأنها تؤثر بشكل مباشر على قدرة النبات على امتصاص الأسمدة. التسميد العضوي هو الأساس الذي يحافظ على صحة التربة على المدى الطويل، بينما تستخدم الأسمدة الكيماوية لسد النقص الحاد والمؤقت. ننصح دائماً بسقي الأرض جيداً بعد التسميد لمنع احتراق الجذور وضمان ذوبان العناصر الغذائية."
    },
    pruning: {
        title: "إدارة مربع التقليم السليم",
        text: "التقليم هو عملية جراحية للنبات تهدف إلى توجيه الطاقة نحو إنتاج أفضل الثمار بدلاً من النمو الخضري العشوائي. تقليم أشجار العنب واللوز يتطلب معرفة فنية عالية لتمييز الفروع المثمرة عن غيرها. يجرى التقليم الأساسي في فترة سكون الأشجار (الشتاء)، ويهدف إلى فتح قلب الشجرة للسماح بمرور الضوء والهواء, مما يقلل من الأمراض الفطرية. التقليم الصيفي يهدف إلى تخفيف الحمل عن الشجرة وتوجيه الغذاء للثمار لتكبر وتصبح أكثر حلاوة. استخدام أدوات تقليم حادة ومعقمة يقلل من مخاطر انتقال الأمراض بين الأشجار. إن المزارع الذي يتقن فن التقليم يضمن استدامة إنتاج شجرته لسنوات طويلة وبجودة متسقة. نحن في جمعية الثمار نقدم دورات تدريبية عملية للمزارعين لتعليمهم أحدث طرق التقليم العالمية والمحلية."
    }
};

// State (Global scope for access by owner.js)
window.agriculturalData = JSON.parse(localStorage.getItem('agriculturalData')) || defaultAgriculturalData;
window.sectionVisibility = JSON.parse(localStorage.getItem('sectionVisibility')) || {
    landmarks: true, climate: true, pests: true, sharia: true, irrigation: true,
    soil: true, industry: true, fertilization: true, pruning: true
};

// DOM Elements
const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const closeBtn = document.getElementById('closeBtn');
const welcomeTitle = document.getElementById('welcomeTitle');
const contentArea = document.getElementById('contentArea');
const menuItems = document.querySelectorAll('#menuItems .menu-item');
const consultBtn = document.getElementById('consultBtn');
const loginCover = document.getElementById('loginCover');
const loginCode = document.getElementById('loginCode');
const loginBtn = document.getElementById('loginBtn');
const bellIcon = document.getElementById('bellIcon');
const notificationBadge = document.getElementById('notificationBadge');
const notificationDropdown = document.getElementById('notificationDropdown');
const notificationList = document.getElementById('notificationList');
const toastContainer = document.getElementById('toastContainer');
const notificationWrapper = document.getElementById('notificationWrapper');
const langToggle = document.getElementById('langToggle');

// --- Translations ---
const translations = {
    ar: {
        welcomeTitle: "جمعية الثمار بني حشيش النموذجية",
        langBtn: "🌐 EN",
        dir: "rtl",
        menuItems: {
            landmarks: "معالم بني حشيش",
            climate: "توقعات مناخية",
            pests: "مكافحة الآفات",
            sharia: "أحكام الزكاة",
            irrigation: "إدارة الري",
            soil: "فحص التربة",
            industry: "التصنيع الزراعي",
            fertilization: "برامج التسميد",
            pruning: "فن التقليم"
        },
        sidebar: {
            consultation: "استشارة المهندس طارق الصرفي",
            ownerCenter: "مركز تحكم المالك",
            viewConsultations: "📋 عرض الاستشارات",
            manageFarmers: "👨‍🌾 إدارة المزارعين",
            farmerMonitor: "👥 مراقبة المزارعين",
            viewAnalytics: "📊 الإحصائيات والتقارير",
            manageVisibility: "👁️ إدارة ظهور الأقسام",
            platformSettings: "⚙️ إعدادات المنصة",
            logout: "تسجيل الخروج",
            backup: "تصدير نسخة احتياطية",
            restore: "استعادة نسخة احتياطية",
            backupSettings: "⚙️ إعدادات النسخ التلقائي",
            backupPanel: {
                title: "إعدادات النسخ الاحتياطي التلقائي",
                enable: "تفعيل النسخ الاحتياطي التلقائي (كل 24 ساعة)",
                available: "النسخ المتوفرة",
                restoreLatest: "الاستعادة من أحدث نسخة",
                deleteAll: "حذف جميع النسخ التلقائية",
                confirmRestore: "تحذير: سيتم استبدال جميع البيانات الحالية بالنسخة الاحتياطية. هل تريد الاستمرار؟",
                noBackups: "لا توجد نسخ تلقائية حالياً."
            }
        },
        chat: {
            title: "المساعد الزراعي",
            placeholder: "اسأل سؤالاً زراعياً...",
            send: "إرسال",
            botDefault: "عذرًا، لم أجد إجابة دقيقة في المحتوى التعليمي. يرجى التواصل مع المهندس طارق الصرفي عبر نموذج الاستشارات."
        },
        weather: {
            loading: "جاري تحميل بيانات الطقس...",
            humidity: "رطوبة",
            wind: "رياح",
            location: "المقع",
            defaultLoc: "صنعاء (افتراضي)",
            currentLoc: "موقعك الحالي",
            lastUpdate: "آخر تحديث",
            refresh: "تحديث 🔄"
        },
        actions: {
            print: "🖨️ طباعة",
            pdf: "📄 تحميل PDF"
        },
        consultationForm: {
            title: "طلب استشارة فنية",
            name: "الاسم الكامل",
            crop: "نوع المحصول",
            problem: "وصف المشكلة",
            phone: "رقم الهاتف",
            send: "إرسال الاستشارة"
        },
        owner: {
            analyticsTitle: "تحليلات المنصة والتقارير",
            totalFarmers: "إجمالي المزارعين",
            weeklyConsults: "استشارات هذا الأسبوع",
            contentEdits: "تعديلات المحتوى",
            viewsChartTitle: "زيارات الأقسام (آخر 30 يوم)",
            cropsChartTitle: "توزيع المحاصيل في الاستشارات",
            exportCSV: "📥 تصدير الإحصائيات كملف CSV",
            manageFarmersTitle: "إدارة المزارعين",
            addNewFarmer: "إضافة مزارع جديد",
            farmerName: "الاسم الكامل",
            farmerRegion: "المنطقة",
            farmerPhone: "رقم الهاتف",
            farmerCrops: "المحاصيل الأساسية",
            addBtn: "إضافة مزارع",
            farmersListTitle: "قائمة المزارعين",
            table: {
                name: "الاسم",
                region: "المنطقة",
                phone: "الهاتف",
                crops: "المحاصيل",
                date: "التاريخ",
                action: "إدارة"
            },
            deleteBtn: "حذف",
            consultationsTitle: "إدارة الاستشارات الواردة",
            visibilityTitle: "إدارة ظهور الأقسام",
            confirmDeleteFarmer: "هل أنت متأكد من حذف هذا المزارع؟",
            confirmDeleteConsult: "هل تريد حذف هذه الاستشارة؟",
            platformSettingsTitle: "إعدادات هوية المنصة",
            platformNameLabel: "اسم المنصة",
            platformColorLabel: "لون المنصة الأساسي",
            platformLogoLabel: "شعار المنصة",
            removeLogoBtn: "حذف الشعار",
            resetSettingsBtn: "إعادة ضبط الإعدادات الافتراضية",
            resetConfirm: "هل أنت متأكد من إعادة ضبط إعدادات الهوية؟ سيتم حذف اللون والشعار والاسم المخصص.",
            backupSuccess: "تم استعادة النسخة الاحتياطية بنجاح.",
            backupError: "خطأ في قراءة ملف النسخة الاحتياطية.",
            saveChanges: "حفظ التغييرات",
            editContent: "تعديل المحتوى",
            saveSuccess: "تم حفظ التعديلات بنجاح",
            sectionUpdateNote: "تم تحديث قسم",
            welcomeUser: "مرحباً يا",
            farmerMonitorTitle: "مراقبة نشاط المزارعين",
            suspiciousTitle: "محاولات دخول مشبوهة (بدون اسم)",
            monitoringTable: {
                name: "الاسم الحقيقي",
                lastLogin: "آخر دخول",
                counts: "مرات الدخول",
                status: "الحالة",
                action: "مدير"
            }
        }
    },
    en: {
        welcomeTitle: "Al-Thimar Bani Hushaysh Association",
        langBtn: "🌐 AR",
        dir: "ltr",
        menuItems: {
            landmarks: "Bani Hushaysh Landmarks",
            climate: "Weather Forecast",
            pests: "Pest Control",
            sharia: "Zakat Rules",
            irrigation: "Irrigation Management",
            soil: "Soil Testing",
            industry: "Agro-Processing",
            fertilization: "Fertilization Programs",
            pruning: "Pruning Art"
        },
        sidebar: {
            consultation: "Consult Eng. Tareq Al-Sarfi",
            ownerCenter: "Owner Control Center",
            viewConsultations: "📋 View Consultations",
            manageFarmers: "👨‍🌾 Manage Farmers",
            farmerMonitor: "👥 Farmer Monitor",
            viewAnalytics: "📊 Analytics & Reports",
            manageVisibility: "👁️ Manage Visibility",
            platformSettings: "⚙️ Platform Settings",
            logout: "Logout",
            backup: "Export Backup",
            restore: "Restore Backup",
            backupSettings: "⚙️ Auto-Backup Settings",
            backupPanel: {
                title: "Automatic Backup Settings",
                enable: "Enable automatic backup (every 24 hours)",
                available: "Available Backups",
                restoreLatest: "Restore from latest backup",
                deleteAll: "Delete all auto-backups",
                confirmRestore: "Warning: All current data will be replaced by the backup. Continue?",
                noBackups: "No automatic backups available currently."
            }
        },
        chat: {
            title: "Agricultural Assistant",
            placeholder: "Ask an agricultural question...",
            send: "Send",
            botDefault: "Sorry, I couldn't find a precise answer in the educational content. Please contact Engineer Tareq Al-Sarfi via the consultation form."
        },
        weather: {
            loading: "Loading weather data...",
            humidity: "Humidity",
            wind: "Wind",
            location: "Location",
            defaultLoc: "Sana'a (Default)",
            currentLoc: "Current Location",
            lastUpdate: "Last Update",
            refresh: "Refresh 🔄"
        },
        actions: {
            print: "🖨️ Print",
            pdf: "📄 Download PDF"
        },
        consultationForm: {
            title: "Technical Consultation Request",
            name: "Full Name",
            crop: "Crop Type",
            problem: "Problem Description",
            phone: "Phone Number",
            send: "Send Consultation"
        },
        owner: {
            analyticsTitle: "Platform Analytics & Reports",
            totalFarmers: "Total Farmers",
            weeklyConsults: "Weekly Consultations",
            contentEdits: "Content Edits",
            viewsChartTitle: "Section Views (Last 30 Days)",
            cropsChartTitle: "Crop Distribution in Consultations",
            exportCSV: "📥 Export Analytics as CSV",
            manageFarmersTitle: "Farmers Management",
            addNewFarmer: "Add New Farmer",
            farmerName: "Full Name",
            farmerRegion: "Region",
            farmerPhone: "Phone Number",
            farmerCrops: "Major Crops",
            addBtn: "Add Farmer",
            farmersListTitle: "Farmers List",
            table: {
                name: "Name",
                region: "Region",
                phone: "Phone",
                crops: "Crops",
                date: "Date",
                action: "Action"
            },
            deleteBtn: "Delete",
            consultationsTitle: "Manage Incoming Consultations",
            visibilityTitle: "Manage Section Visibility",
            confirmDeleteFarmer: "Are you sure you want to delete this farmer?",
            confirmDeleteConsult: "Do you want to delete this consultation?",
            platformSettingsTitle: "Platform Identity Settings",
            platformNameLabel: "Platform Name",
            platformColorLabel: "Primary Theme Color",
            platformLogoLabel: "Platform Logo",
            removeLogoBtn: "Remove Logo",
            resetSettingsBtn: "Reset to Default Settings",
            resetConfirm: "Are you sure you want to reset identity settings? This will clear custom color, logo, and name.",
            backupSuccess: "Backup restored successfully.",
            backupError: "Error reading backup file.",
            saveChanges: "Save Changes",
            editContent: "Edit Content",
            saveSuccess: "Edits saved successfully",
            sectionUpdateNote: "Section updated",
            welcomeUser: "Welcome,",
            farmerMonitorTitle: "Farmer Activity Monitor",
            suspiciousTitle: "Suspicious Attempts (Empty Name)",
            monitoringTable: {
                name: "Real Name",
                lastLogin: "Last Login",
                counts: "Login Count",
                status: "Status",
                action: "Action"
            }
        }
    }
};

// --- Customization Loading ---
window.applyCustomizations = () => {
    const color = localStorage.getItem('platformColor') || '#2e7d32';
    const name = localStorage.getItem('platformName') || (window.currentLang === 'ar' ? "جمعية الثمار بني حشيش النموذجية" : "Al-Thimar Bani Hushaysh Association");
    const logo = localStorage.getItem('platformLogo');

    // Apply Color via CSS Variables
    document.documentElement.style.setProperty('--primary-color', color);
    
    // Create/Update dynamic style tag for elements that don't use variables yet
    let styleTag = document.getElementById('dynamic-theme-style');
    if (!styleTag) {
        styleTag = document.createElement('style');
        styleTag.id = 'dynamic-theme-style';
        document.head.appendChild(styleTag);
    }
    styleTag.innerHTML = `
        .cta-button, .login-card button, .chat-bubble, .send-btn, .action-btn, .backup-btn, .export-analytics-btn, .toast-btn, .weather-refresh-btn, .reset-defaults-btn {
            background-color: var(--primary-color) !important;
        }
        .section-header h2, .welcome-title h1, .stat-value, .owner-section-title, .weather-temp, .forecast-day div:first-child {
            color: var(--primary-color) !important;
        }
        .active-section, .menu-item:hover {
            border-left: 4px solid var(--primary-color) !important;
        }
        .edit-fab {
            background: var(--primary-color) !important;
        }
    `;

    // Apply Name
    document.title = name;
    if (welcomeTitle) welcomeTitle.innerText = name;
    const loginHeader = document.querySelector('.login-card h1');
    if (loginHeader) loginHeader.innerText = name;

    // Apply Logo
    const headerLogoContainer = document.getElementById('headerLogoContainer');
    if (headerLogoContainer) {
        if (logo) {
            headerLogoContainer.innerHTML = `<img src="${logo}" alt="Logo" style="max-height: 50px; margin-bottom: 10px;">`;
        } else {
            headerLogoContainer.innerHTML = `<span style="font-size: 2rem;">🌿</span>`;
        }
    }
};

window.currentLang = localStorage.getItem('appLang') || 'ar';
setTimeout(applyCustomizations, 0);

const englishData = {
    landmarks: { title: "Bani Hushaysh Landmarks", text: "Bani Hushaysh is famous for its vast vineyards producing the finest grapes in Yemen. It features unique agricultural terraces and a rich history of innovative farming techniques." },
    climate: { title: "Weather Forecast", text: "The dry and temperate climate of Bani Hushaysh is ideal for grape cultivation. Monitoring temperature levels is crucial for successful harvests and protecting crops from diseases." },
    pests: { title: "Pest Control", text: "Integrated pest management is essential. Farmers are advised to use organic pesticides and monitor vineyards regularly to prevent the spread of fungal infections." },
    sharia: { title: "Zakat Rules", text: "Zakat on agricultural produce is calculated based on the irrigation method. If watered by rain, it's 10%; if by wells, it's 5%." },
    irrigation: { title: "Irrigation Management", text: "Efficient water use through drip irrigation systems is recommended. Proper scheduling based on soil moisture saves water and improves plant health." },
    soil: { title: "Soil Testing", text: "Conducting regular soil analysis helps determine missing nutrients. Adding the right balance of nitrogen and potassium is key for grape quality." },
    industry: { title: "Agro-Processing", text: "Processing grapes into raisins and secondary products adds value to the harvest. Modern drying methods preserve quality and extend shelf life." },
    fertilization: { title: "Fertilization Programs", text: "Balanced fertilization during the growth stages ensures strong vines. Avoid excessive nitrogen during the ripening phase." },
    pruning: { title: "Pruning Art", text: "Pruning is a critical skill for maximizing yield. Removing dead wood and properly shaping at the right time ensures healthy grape production next season." }
};

window.setLanguage = (lang) => {
    window.currentLang = lang;
    localStorage.setItem('appLang', lang);
    const t = translations[lang];
    document.body.dir = t.dir;
    document.body.className = `lang-${lang}`;
    langToggle.innerText = t.langBtn;

    // Static Elements
    welcomeTitle.innerText = t.welcomeTitle;
    
    // Login Card
    if (document.getElementById('loginCover').style.display !== 'none') {
        const card = document.querySelector('.login-card');
        card.querySelector('h1').innerText = t.welcomeTitle;
        document.getElementById('loginDesc').innerText = lang === 'ar' ? 'أدخل رقم المزارع أو رمز المالك' : 'Enter Farmer ID or Owner Code';
        document.getElementById('loginRealName').placeholder = lang === 'ar' ? 'الاسم الحقيقي / Real Name' : 'Real Name / الاسم الحقيقي';
        document.getElementById('loginWarning').innerText = lang === 'ar' 
            ? 'تحذير: إذا لم تدخل اسمك الحقيقي، فسيتم حذف حسابك فورًا من قبل المالك. / Warning: If you do not enter your real name, your account will be deleted immediately by the owner.'
            : 'Warning: If you do not enter your real name, your account will be deleted immediately by the owner. / تحذير: إذا لم تدخل اسمك الحقيقي، فسيتم حذف حسابك فورًا من قبل المالك.';
        document.getElementById('loginCode').placeholder = lang === 'ar' ? 'أدخل الرمز هنا' : 'Enter code here';
        document.getElementById('loginBtn').innerText = lang === 'ar' ? 'دخول' : 'Login';
        card.querySelector('.login-hint').innerText = lang === 'ar' 
            ? 'للمالك: 1234567890 | للمزارع: 11111' 
            : 'Owner: 1234567890 | Farmer: 11111';
    }

    document.querySelector('.notification-header').innerText = lang === 'ar' ? 'الإشعارات' : 'Notifications';
    document.querySelector('#chatWrapper span').innerText = t.chat.title;
    document.getElementById('chatInput').placeholder = t.chat.placeholder;
    document.getElementById('sendChat').innerText = t.chat.send;

    // Sidebar
    document.getElementById('consultBtn').innerText = t.sidebar.consultation;
    document.getElementById('consultBtn').setAttribute('aria-label', t.sidebar.consultation);

    const isOwner = sessionStorage.getItem('isOwner') === 'true';
    if (isOwner) {
        const ownerTitle = document.querySelector('.owner-section-title');
        if (ownerTitle) ownerTitle.innerText = t.sidebar.ownerCenter;
        
        const owners = [
            { id: 'viewConsultations', key: 'viewConsultations', icon: '📋' },
            { id: 'manageFarmers', key: 'manageFarmers', icon: '👨‍🌾' },
            { id: 'viewAnalytics', key: 'viewAnalytics', icon: '📊' },
            { id: 'manageVisibility', key: 'manageVisibility', icon: '👁️' },
            { id: 'autoBackupSettings', key: 'backupSettings', icon: '⚙️' }
        ];
        owners.forEach(o => {
            const el = document.getElementById(o.id);
            if (el) {
                el.innerHTML = `<span>${o.icon}</span> ${t.sidebar[o.key]}`;
                el.setAttribute('aria-label', t.sidebar[o.key]);
            }
        });
        
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.innerHTML = `<span>🚪</span> ${t.sidebar.logout}`;
            logoutBtn.setAttribute('aria-label', t.sidebar.logout);
        }
        
        const backupBtns = document.querySelectorAll('.backup-btn');
        if (backupBtns.length >= 2) {
            backupBtns[0].innerText = `📤 ${t.sidebar.backup}`;
            backupBtns[1].innerText = `📥 ${t.sidebar.restore}`;
            backupBtns[0].setAttribute('aria-label', t.sidebar.backup);
            backupBtns[1].setAttribute('aria-label', t.sidebar.restore);
        }
    }

    // Menu Items
    document.querySelectorAll('.menu-item[data-id]').forEach(item => {
        const id = item.getAttribute('data-id');
        const icon = item.querySelector('span')?.innerText || '';
        item.setAttribute('tabindex', '0');
        if (t.menuItems[id]) {
            item.innerHTML = `<span>${icon}</span> ${t.menuItems[id]}`;
        }
    });

    // Footer
    document.querySelector('footer p').innerText = lang === 'ar' 
        ? '© 2024 جمعية الثمار بني حشيش النموذجية - منطقة بني حشيش' 
        : '© 2024 Al-Thimar Bani Hushaysh Association - Bani Hushaysh Region';
    
    // Update User Info Language
    const infoEl = document.getElementById('userInfo');
    const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';
    if (infoEl && isLoggedIn) {
        const isOwner = sessionStorage.getItem('isOwner') === 'true';
        const userName = isOwner ? (lang === 'ar' ? 'المالك' : 'Owner') : (sessionStorage.getItem('farmerName') || '');
        infoEl.innerText = `${translations[lang].owner.welcomeUser} ${userName}`;
    }

    // If a section is currently open, refresh it
    if (window.currentSectionId) {
        const item = document.querySelector(`.menu-item[data-id="${window.currentSectionId}"]`);
        if (item) item.click();
    }

    if (typeof applyCustomizations === 'function') applyCustomizations();
};

langToggle.onclick = () => {
    const nextLang = window.currentLang === 'ar' ? 'en' : 'ar';
    window.setLanguage(nextLang);
};

// --- Auth & Initial State ---
const checkMainAuth = () => {
    try {
        const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';
        const isOwner = sessionStorage.getItem('isOwner') === 'true';

        if (isLoggedIn) {
            loginCover.style.display = 'none';
            notificationWrapper.style.display = 'flex';
            
            // Display User Name
            const lang = window.currentLang;
            const userName = isOwner ? (lang === 'ar' ? 'المالك' : 'Owner') : (sessionStorage.getItem('farmerName') || '');
            const infoEl = document.getElementById('userInfo');
            if (infoEl) infoEl.innerText = `${translations[lang].owner.welcomeUser} ${userName}`;

            // Securely load owner script only for owners
            if (isOwner && !document.getElementById('ownerScript')) {
                const script = document.createElement('script');
                script.id = 'ownerScript';
                script.src = 'owner.js';
                document.body.appendChild(script);
            }

            // Small delay to ensure owner.js loads if needed
            setTimeout(() => {
                if (typeof checkAuth === 'function') checkAuth();
                updateNotificationUI();
                setLanguage(window.currentLang);
            }, 100);
        } else {
            loginCover.style.display = 'flex';
            notificationWrapper.style.display = 'none';
            const infoEl = document.getElementById('userInfo');
            if (infoEl) infoEl.innerText = '';
        }
    } catch (err) {
        console.error("Auth check failed:", err);
    }
};

loginBtn.onclick = () => {
    const code = loginCode.value.trim();
    const realName = document.getElementById('loginRealName').value.trim();
    const lang = window.currentLang;
    if (code === '1234567890') {
        sessionStorage.setItem('isLoggedIn', 'true');
        sessionStorage.setItem('isOwner', 'true');
        alert(lang === 'ar' ? 'تم الدخول كمالك بنجاح' : 'Logged in as Owner successfully');
        location.reload();
    } else if (code === '11111') {
        if (!realName) {
            alert(lang === 'ar' ? 'يجب إدخال الاسم الحقيقي' : 'Real name is required');
            // Log suspicious attempt
            let suspicious = JSON.parse(localStorage.getItem('suspiciousLogins') || '[]');
            suspicious.push({ timestamp: new Date().toLocaleString(lang === 'ar' ? 'ar-YE' : 'en-US'), reason: 'Empty Name' });
            localStorage.setItem('suspiciousLogins', JSON.stringify(suspicious.slice(-50))); // Keep last 50
            return;
        }
        sessionStorage.setItem('isLoggedIn', 'true');
        sessionStorage.setItem('isOwner', 'false');
        sessionStorage.setItem('farmerName', realName);

        // Handle farmer monitor tracking
        let logins = JSON.parse(localStorage.getItem('farmerLogins') || '[]');
        let index = logins.findIndex(l => l.name === realName);
        const now = new Date().toLocaleString(lang === 'ar' ? 'ar-YE' : 'en-US');
        if (index > -1) {
            logins[index].lastLogin = now;
            logins[index].loginCount++;
        } else {
            logins.push({
                name: realName,
                lastLogin: now,
                loginCount: 1,
                status: 'active'
            });
        }
        localStorage.setItem('farmerLogins', JSON.stringify(logins));

        alert(lang === 'ar' ? 'تم الدخول كمزارع بنجاح' : 'Logged in as Farmer successfully');
        location.reload();
    } else {
        alert(lang === 'ar' ? 'الرمز المدخل غير صحيح' : 'Incorrect code entered');
    }
};

// --- Notification System ---

window.showToast = (message, actionText, actionFn) => {
    const lang = window.currentLang;
    const toast = document.createElement('div');
    toast.className = 'toast';
    const finalActionText = actionText || (lang === 'ar' ? 'عرض' : 'View');
    toast.innerHTML = `
        <div class="toast-content">${message}</div>
        <button class="toast-btn">${finalActionText}</button>
    `;
    toast.querySelector('.toast-btn').onclick = () => {
        if (actionFn) actionFn();
        toast.remove();
    };
    toastContainer.appendChild(toast);
    setTimeout(() => {
        if(toast.parentElement) toast.remove();
    }, 5000);
};

window.addNotification = (type, message, linkData) => {
    const lang = window.currentLang;
    const key = type === 'owner' ? 'ownerNotifications' : 'farmerNotifications';
    let notes = JSON.parse(localStorage.getItem(key) || '[]');
    const newNote = {
        id: Date.now(),
        message,
        linkData,
        unread: true,
        date: new Date().toLocaleString(lang === 'ar' ? 'ar-YE' : 'en-US')
    };
    notes.unshift(newNote);
    if(notes.length > 20) notes = notes.slice(0, 20); // Keep last 20
    localStorage.setItem(key, JSON.stringify(notes));
    updateNotificationUI();

    // Show toast if notification matches current role
    const isOwner = localStorage.getItem('isOwner') === 'true';
    if ((type === 'owner' && isOwner) || (type === 'farmer' && !isOwner)) {
        const tDesc = lang === 'ar' ? 'عرض' : 'View';
        if (type === 'owner' && linkData && linkData.type === 'consultation') {
            showToast(message, tDesc, () => {
                if(typeof viewConsultations !== 'undefined') viewConsultations.onclick();
            });
        } else {
            showToast(message, tDesc, () => {
                if (linkData && linkData.type === 'section') {
                    const item = document.querySelector(`.menu-item[data-id="${linkData.id}"]`);
                    if (item) item.click();
                }
            });
        }
    }
};

window.updateNotificationUI = () => {
    const isOwner = sessionStorage.getItem('isOwner') === 'true';
    const lang = window.currentLang;
    const key = isOwner ? 'ownerNotifications' : 'farmerNotifications';
    const notes = JSON.parse(localStorage.getItem(key) || '[]');
    const unreadCount = notes.filter(n => n.unread).length;

    if (unreadCount > 0) {
        notificationBadge.innerText = unreadCount;
        notificationBadge.style.display = 'flex';
    } else {
        notificationBadge.style.display = 'none';
    }

    const recent = notes.slice(0, 10);
    if (recent.length === 0) {
        const noMsg = lang === 'ar' ? 'لا توجد إشعارات جديدة' : 'No new notifications';
        notificationList.innerHTML = `
            <div class="no-notifications">${noMsg}</div>
        `;
    } else {
        const clearMsg = lang === 'ar' ? 'مسح الكل' : 'Clear All';
        notificationList.innerHTML = `
            <div style="display:flex; justify-content:flex-end; padding:10px;">
                <button class="clear-notifications-btn" onclick="clearAllNotifications('${key}')" style="font-size:0.7rem; color:#d32f2f; cursor:pointer; background:none; border:none; text-decoration:underline;">${clearMsg}</button>
            </div>
            ${recent.map(n => `
                <div class="notification-item ${n.unread ? 'unread' : ''}" onclick="handleNoteClick(${n.id}, '${key}')">
                    <div>${n.message}</div>
                    <div style="font-size:0.7rem; color:#999; margin-top:5px;">${n.date}</div>
                </div>
            `).join('')}
        `;
    }
};

window.clearAllNotifications = (key) => {
    const lang = window.currentLang;
    const confirmMsg = lang === 'ar' ? 'هل أنت متأكد من مسح جميع الإشعارات؟' : 'Are you sure you want to clear all notifications?';
    if (confirm(confirmMsg)) {
        localStorage.removeItem(key);
        updateNotificationUI();
    }
};

window.handleNoteClick = (id, key) => {
    let notes = JSON.parse(localStorage.getItem(key) || '[]');
    const note = notes.find(n => n.id === id);
    if (note) {
        note.unread = false;
        localStorage.setItem(key, JSON.stringify(notes));
        updateNotificationUI();
        
        if (note.linkData) {
            if (note.linkData.type === 'consultation' && typeof viewConsultations !== 'undefined') {
                viewConsultations.onclick();
            } else if (note.linkData.type === 'section') {
                const item = document.querySelector(`.menu-item[data-id="${note.linkData.id}"]`);
                if (item) item.click();
            }
        }
    }
    notificationDropdown.classList.remove('active');
};

bellIcon.onclick = (e) => {
    e.stopPropagation();
    notificationDropdown.classList.toggle('active');
};

document.addEventListener('click', () => {
    notificationDropdown.classList.remove('active');
});

// Keyboard Navigation: Escape to close and Enter to click
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        window.closeSidebar();
        notificationDropdown.classList.remove('active');
        chatWidget.classList.remove('active');
        chatBubble.style.display = 'flex';
    }
    if (e.key === 'Enter' && document.activeElement.classList.contains('menu-item')) {
        document.activeElement.click();
    }
});

// Optimization: Debounced resize handler
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        if (window.innerWidth > 992) {
            window.closeSidebar();
        }
    }, 250);
});
window.closeSidebar = () => {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
};

window.renderSidebar = () => {
    menuItems.forEach(item => {
        const id = item.getAttribute('data-id');
        if (id && !window.sectionVisibility[id]) {
            item.style.display = 'none';
        } else {
            item.style.display = 'flex';
        }
    });
};

hamburger.addEventListener('click', () => {
    sidebar.classList.add('active');
    overlay.classList.add('active');
});

closeBtn.addEventListener('click', window.closeSidebar);
overlay.addEventListener('click', window.closeSidebar);

menuItems.forEach(item => {
    item.addEventListener('click', () => {
        const id = item.getAttribute('data-id');
        const lang = window.currentLang;
        const data = lang === 'ar' ? window.agriculturalData : englishData;
        const t = translations[lang];

        if(id && data[id]) {
            // Track view
            trackSectionView(id);

            window.currentSectionId = id;
            welcomeTitle.style.display = 'none';
            contentArea.classList.add('active');
            
            // Special Case: Climate Section with Live Weather
            if (id === 'climate') {
                contentArea.innerHTML = `
                    <div id="printArea">
                        <h2>${data[id].title}</h2>
                        <div id="weatherWidgetContainer">
                            <div class="weather-loading">${t.weather.loading}</div>
                        </div>
                        <div id="editableText">${data[id].text}</div>
                    </div>
                    <div class="section-actions">
                        <button class="action-btn" onclick="window.print()">${t.actions.print}</button>
                        <button class="action-btn" onclick="exportSectionPDF('${id}')">${t.actions.pdf}</button>
                    </div>
                `;
                initWeatherWidget();
            } else {
                contentArea.innerHTML = `
                    <div id="printArea">
                        <h2>${data[id].title}</h2>
                        <div id="editableText">${data[id].text}</div>
                    </div>
                    <div class="section-actions">
                        <button class="action-btn" onclick="window.print()">${t.actions.print}</button>
                        <button class="action-btn" onclick="exportSectionPDF('${id}')">${t.actions.pdf}</button>
                    </div>
                `;
            }
            
            if (localStorage.getItem('isOwner') === 'true' && lang === 'ar') {
                const editFab = document.getElementById('editFab');
                if(editFab) {
                   editFab.style.display = 'block';
                   editFab.innerText = 'تعديل المحتوى';
                }
                window.isEditing = false;
                contentArea.contentEditable = "false";
            }
            window.closeSidebar();
        }
    });
});

// --- Weather API Implementation ---
const weatherMapping = {
    0: { desc: "سماء صافية", en: "Clear Sky", icon: "fa-sun" },
    1: { desc: "صافِ غالباً", en: "Mainly Clear", icon: "fa-cloud-sun" },
    2: { desc: "غائم جزئياً", en: "Partly Cloudy", icon: "fa-cloud-sun" },
    3: { desc: "غائم", en: "Overcast", icon: "fa-cloud" },
    45: { desc: "ضباب", en: "Fog", icon: "fa-smog" },
    48: { desc: "ضباب صقيعي", en: "Depositing Rime Fog", icon: "fa-smog" },
    51: { desc: "رذاذ خفيف", en: "Light Drizzle", icon: "fa-cloud-rain" },
    53: { desc: "رذاذ متوسط", en: "Moderate Drizzle", icon: "fa-cloud-rain" },
    55: { desc: "رذاذ كثيف", en: "Dense Drizzle", icon: "fa-cloud-showers-heavy" },
    61: { desc: "أمطار خفيفة", en: "Slight Rain", icon: "fa-cloud-rain" },
    63: { desc: "أمطار متوسطة", en: "Moderate Rain", icon: "fa-cloud-rain" },
    65: { desc: "أمطار غزيرة", en: "Heavy Rain", icon: "fa-cloud-showers-heavy" },
    80: { desc: "زخات مطر خفيفة", en: "Slight Rain Showers", icon: "fa-cloud-showers-water" },
    81: { desc: "زخات مطر متوسطة", en: "Moderate Rain Showers", icon: "fa-cloud-showers-water" },
    82: { desc: "زخات مطر عنيفة", en: "Violent Rain Showers", icon: "fa-cloud-showers-heavy" },
    95: { desc: "عواصف رعدية", en: "Thunderstorm", icon: "fa-bolt" }
};

window.initWeatherWidget = () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (pos) => fetchWeatherData(pos.coords.latitude, pos.coords.longitude, false),
            () => fetchWeatherData(15.3694, 44.1910, true) // Sana'a default
        );
    } else {
        fetchWeatherData(15.3694, 44.1910, true);
    }
};

const fetchWeatherData = async (lat, lon, isFallback) => {
    const container = document.getElementById('weatherWidgetContainer');
    if (!container) return;

    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('API Error');
        const data = await res.json();

        const current = data.current;
        const condition = weatherMapping[current.weather_code] || { desc: "N/A", icon: "fa-question" };
        const t = translations[window.currentLang];
        const now = new Date().toLocaleString(window.currentLang === 'ar' ? 'ar-YE' : 'en-US');

        let forecastHtml = '';
        for (let i = 1; i <= 3; i++) {
            const dayCode = data.daily.weather_code[i];
            const dayCondition = weatherMapping[dayCode] || { icon: "fa-question" };
            const date = new Date();
            date.setDate(date.getDate() + i);
            const dayName = date.toLocaleDateString(window.currentLang === 'ar' ? 'ar-YE' : 'en-US', { weekday: 'short' });

            forecastHtml += `
                <div class="forecast-day">
                    <div>${dayName}</div>
                    <i class="fas ${dayCondition.icon}" style="font-size:1.2rem; margin:8px 0; display:block"></i>
                    <div>${Math.round(data.daily.temperature_2m_max[i])}° / ${Math.round(data.daily.temperature_2m_min[i])}°</div>
                </div>
            `;
        }

        container.innerHTML = `
            <div class="weather-widget">
                <div class="weather-main">
                    <div class="weather-temp">${Math.round(current.temperature_2m)}°C</div>
                    <div class="weather-info">
                        <div class="weather-condition">${window.currentLang === 'ar' ? condition.desc : (condition.en || condition.desc)}</div>
                        <i class="fas ${condition.icon}" style="font-size:2.5rem"></i>
                    </div>
                </div>
                
                <div class="weather-details">
                    <div class="detail-item">${t.weather.humidity} <span>${current.relative_humidity_2m}%</span></div>
                    <div class="detail-item">${t.weather.wind} <span>${current.wind_speed_10m} km/h</span></div>
                    <div class="detail-item">${t.weather.location} <span>${isFallback ? t.weather.defaultLoc : t.weather.currentLoc}</span></div>
                </div>

                <div class="weather-forecast">
                    ${forecastHtml}
                </div>

                <div class="weather-footer">
                    <div>${t.weather.lastUpdate}: ${now}</div>
                    <button class="refresh-weather-btn" onclick="initWeatherWidget()">${t.weather.refresh}</button>
                </div>
            </div>
        `;
    } catch (err) {
        const t = translations[window.currentLang];
        container.innerHTML = `
            <div class="weather-error">
                <p>${lang === 'ar' ? 'عذراً، تعذر تحميل بيانات الطقس حالياً.' : 'Sorry, unable to load weather data at the moment.'}</p>
                <button class="refresh-weather-btn" onclick="initWeatherWidget()">${t.weather.refresh}</button>
            </div>
        `;
    }
};

const trackSectionView = (sectionId) => {
    let views = JSON.parse(localStorage.getItem('sectionViews') || '[]');
    views.push({
        id: sectionId,
        timestamp: Date.now()
    });
    // Optional: Keep only last 30 days to avoid bloat
    const thirtyDaysAgo = Date.now() - (30 * 24 * 60 * 60 * 1000);
    views = views.filter(v => v.timestamp > thirtyDaysAgo);
    localStorage.setItem('sectionViews', JSON.stringify(views));
};

window.exportSectionPDF = (sectionId) => {
    const element = document.getElementById('printArea');
    const sectionName = window.agriculturalData[sectionId].title;
    const opt = {
        margin: 1,
        filename: `Section_${sectionId}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
};

// --- Consultation System ---
consultBtn.onclick = () => {
    const lang = window.currentLang;
    const t = translations[lang].consultationForm;
    welcomeTitle.style.display = 'none';
    contentArea.classList.add('active');
    const editFab = document.getElementById('editFab');
    if(editFab) editFab.style.display = 'none';
    
    contentArea.innerHTML = `
        <h2>${t.title}</h2>
        <form id="consultForm">
            <input type="text" id="cName" placeholder="${t.name}" required>
            <input type="text" id="cCrop" placeholder="${t.crop}" required>
            <textarea id="cDesc" rows="5" placeholder="${t.problem}" required></textarea>
            <button type="submit">${t.send}</button>
        </form>
    `;
    window.closeSidebar();

    document.getElementById('consultForm').onsubmit = (e) => {
        e.preventDefault();
        const consult = {
            id: Date.now(),
            name: document.getElementById('cName').value,
            crop: document.getElementById('cCrop').value,
            desc: document.getElementById('cDesc').value,
            date: new Date().toLocaleString(lang === 'ar' ? 'ar-YE' : 'en-US')
        };
        let list = JSON.parse(localStorage.getItem('consultations') || '[]');
        list.unshift(consult);
        localStorage.setItem('consultations', JSON.stringify(list));
        
        // Notify Owner
        const noteMsg = lang === 'ar' ? `استشارة جديدة من: ${consult.name}` : `New consultation from: ${consult.name}`;
        addNotification('owner', noteMsg, { type: 'consultation' });
        
        const alertMsg = lang === 'ar' ? 'تم إرسال استشارتك بنجاح' : 'Your consultation has been sent successfully';
        alert(alertMsg);
        location.reload();
    };
};

// --- Chatbot Assistant ---
const chatBubble = document.getElementById('chatBubble');
const chatWidget = document.getElementById('chatWidget');
const chatBody = document.getElementById('chatBody');
const chatInput = document.getElementById('chatInput');
const sendChat = document.getElementById('sendChat');
const closeChat = document.getElementById('closeChat');

const getChatKey = () => {
    const role = localStorage.getItem('isOwner') === 'true' ? 'owner' : 'farmer';
    return `chatHistory_${role}`;
};

const renderChat = () => {
    const history = JSON.parse(localStorage.getItem(getChatKey()) || '[]');
    chatBody.innerHTML = history.map(msg => `
        <div class="chat-message ${msg.role}">
            ${msg.text}
        </div>
    `).join('');
    chatBody.scrollTop = chatBody.scrollHeight;
};

chatBubble.onclick = () => {
    chatWidget.classList.add('active');
    chatBubble.style.display = 'none';
    renderChat();
    chatInput.focus();
};

closeChat.onclick = () => {
    chatWidget.classList.remove('active');
    chatBubble.style.display = 'flex';
};

const saveMessage = (role, text) => {
    const key = getChatKey();
    let history = JSON.parse(localStorage.getItem(key) || '[]');
    history.push({ role, text });
    if (history.length > 10) history = history.slice(-10);
    localStorage.setItem(key, JSON.stringify(history));
    renderChat();
};

const getBotResponse = (query) => {
    const lang = window.currentLang;
    const t = translations[lang];
    const data = lang === 'ar' ? window.agriculturalData : englishData;
    
    const queryWords = query.toLowerCase().split(/\s+/).filter(w => w.length > 2);
    if (queryWords.length === 0) return lang === 'ar' ? "يرجى كتابة سؤال أو كلمات بحث واضحة." : "Please type a clear question or keywords.";

    let bestMatch = null;
    let maxMatches = 0;

    for (const key in data) {
        const section = data[key];
        const fullText = (section.title + " " + section.text).toLowerCase();
        
        let matchCount = 0;
        queryWords.forEach(word => {
            if (fullText.includes(word)) matchCount++;
        });

        if (matchCount > maxMatches) {
            maxMatches = matchCount;
            bestMatch = section;
        }
    }

    if (bestMatch && maxMatches > 0) {
        return lang === 'ar' 
            ? `وجدت لك هذه المعلومات في قسم "${bestMatch.title}": ${bestMatch.text.substring(0, 150)}...`
            : `I found this information in the "${bestMatch.title}" section: ${bestMatch.text.substring(0, 150)}...`;
    }

    return t.chat.botDefault;
};

const handleSendChat = () => {
    const text = chatInput.value.trim();
    if (!text) return;

    saveMessage('user', text);
    chatInput.value = '';

    setTimeout(() => {
        const response = getBotResponse(text);
        saveMessage('bot', response);
    }, 500);
};

sendChat.onclick = handleSendChat;
chatInput.onkeypress = (e) => { if (e.key === 'Enter') handleSendChat(); };

// Shared readiness check
document.addEventListener('DOMContentLoaded', () => {
    window.renderSidebar();
    checkMainAuth();
});
