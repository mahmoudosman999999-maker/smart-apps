let currentLanguage = localStorage.getItem("smartAppsLanguage") || "en";
let currentTheme = localStorage.getItem("smartAppsTheme") || "light";

const AUTH_USERS_KEY = "smartAppsUsers";
const AUTH_SESSION_KEY = "smartAppsSession";
const FAVORITES_KEY = "smartAppsFavoritesByUser";
const REVIEWS_KEY = "smartAppsReviewsByApp";
let authMode = "login";

const translations = {
    en: {
        pageTitle: "SMART APPS - App Store",
        home: "Home",
        pcSoftware: "PC Software",
        mobileApps: "Mobile Apps",
        pcGames: "PC Games",
        mobileGames: "Mobile Games",
        categories: "Categories",
        favorites: "Favorites",
        apps: "Apps",
        games: "Games",
        photography: "Photography",
        music: "Music",
        education: "Education",
        tools: "Tools",
        allTypes: "All Types",
        typeApp: "Apps",
        typeGame: "Games",
        allPlatforms: "All Platforms",
        platformWindows: "Windows",
        platformAndroid: "Android",
        sortDefault: "Default Order",
        sortRating: "Top Rated",
        sortReviews: "Most Reviewed",
        sortNewest: "Newest",
        resetFilters: "Reset",
        signIn: "Sign In",
        createAccount: "Create Account",
        authSubtitleLogin: "Access your SMART APPS account.",
        authSubtitleRegister: "Create a new account to save your preferences.",
        fullName: "Full Name",
        fullNamePlaceholder: "Enter your name",
        email: "Email",
        password: "Password",
        passwordError: "Password must be at least 6 characters.",
        emailExists: "An account with this email already exists.",
        invalidCredentials: "Invalid email or password.",
        sessionGreeting: "Signed in as {name} ({email})",
        signOut: "Sign Out",
        accountBtnPrefix: "👤 ",
        saveFavorite: "Save",
        savedFavorite: "Saved",
        favoritesLoginRequired: "Sign in first to save apps to your favorites.",
        noFavorites: "No saved apps yet. Click Save on any app.",
        shareBtn: "Copy Link",
        linkCopied: "App link copied to clipboard.",
        developerLabel: "Developer",
        sizeLabel: "Size",
        platformLabel: "Platform",
        updatedLabel: "Updated",
        notSpecified: "Not specified",
        reviewsTitle: "User Reviews",
        reviewRatingLabel: "Rating",
        reviewPlaceholder: "Write a short review...",
        submitReview: "Post Review",
        reviewLoginRequired: "Sign in to post a review.",
        reviewEmptyError: "Please write a review before posting.",
        noReviewsYet: "No user reviews yet. Be the first to review.",
        guestUser: "Guest",
        hero: "Discover Your Next Favorite App",
        description: "Explore thousands of apps and games in one place.",
        search: "Search apps and games...",
        explore: "Explore Categories",
        browseSections: "Browse Store Sections",
        featured: "Featured Apps",
        searchButton: "Search",
        exploreButton: "Explore",
        popular: "Popular Apps",
        popularDesc: "Most popular applications",
        trending: "Trending Games",
        trendingDesc: "Games everyone is playing",
        newReleases: "New Releases",
        newReleasesDesc: "Discover the latest apps",
        topRated: "Top Rated",
        topRatedDesc: "Highest rated applications",
        editorsChoice: "Editor's Choice",
        editorsChoiceDesc: "Handpicked applications",
        discoverMore: "Discover More",
        loading: "Loading apps...",
        noResults: "No matching apps found.",
        loadError: "Could not load apps. Run the project on a local server.",
        back: "Back to Apps",
        category: "Category:",
        version: "Version:",
        reviews: "reviews",
        footer: "© 2026 SMART APPS. All Rights Reserved."
    },
    ar: {
        pageTitle: "سمارت أبس - متجر التطبيقات",
        home: "الرئيسية",
        pcSoftware: "برامج الكمبيوتر",
        mobileApps: "تطبيقات الموبايل",
        pcGames: "ألعاب الكمبيوتر",
        mobileGames: "ألعاب الموبايل",
        categories: "الأقسام",
        favorites: "المفضلة",
        apps: "التطبيقات",
        games: "الألعاب",
        photography: "التصوير",
        music: "الموسيقى",
        education: "التعليم",
        tools: "الأدوات",
        allTypes: "كل الأنواع",
        typeApp: "تطبيقات",
        typeGame: "ألعاب",
        allPlatforms: "كل الأنظمة",
        platformWindows: "ويندوز",
        platformAndroid: "أندرويد",
        sortDefault: "الترتيب الافتراضي",
        sortRating: "الأعلى تقييمًا",
        sortReviews: "الأكثر مراجعة",
        sortNewest: "الأحدث",
        resetFilters: "إعادة ضبط",
        signIn: "تسجيل الدخول",
        createAccount: "إنشاء حساب",
        authSubtitleLogin: "سجّل دخولك للوصول إلى حسابك في سمارت أبس.",
        authSubtitleRegister: "أنشئ حسابًا جديدًا لحفظ تفضيلاتك.",
        fullName: "الاسم الكامل",
        fullNamePlaceholder: "اكتب اسمك",
        email: "البريد الإلكتروني",
        password: "كلمة المرور",
        passwordError: "كلمة المرور يجب أن تكون 6 أحرف على الأقل.",
        emailExists: "يوجد حساب مسجل بهذا البريد الإلكتروني بالفعل.",
        invalidCredentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
        sessionGreeting: "تم تسجيل الدخول باسم {name} ({email})",
        signOut: "تسجيل الخروج",
        accountBtnPrefix: "👤 ",
        saveFavorite: "حفظ",
        savedFavorite: "محفوظ",
        favoritesLoginRequired: "سجّل دخولك أولاً لحفظ التطبيقات في المفضلة.",
        noFavorites: "لا توجد تطبيقات محفوظة بعد. اضغط «حفظ» على أي تطبيق.",
        shareBtn: "نسخ الرابط",
        linkCopied: "تم نسخ رابط التطبيق.",
        developerLabel: "المطور",
        sizeLabel: "الحجم",
        platformLabel: "المنصة",
        updatedLabel: "آخر تحديث",
        notSpecified: "غير محدد",
        reviewsTitle: "تقييمات المستخدمين",
        reviewRatingLabel: "التقييم",
        reviewPlaceholder: "اكتب مراجعة قصيرة...",
        submitReview: "إرسال التقييم",
        reviewLoginRequired: "سجّل دخولك لإضافة تقييم.",
        reviewEmptyError: "اكتب نص المراجعة أولاً.",
        noReviewsYet: "لا توجد تقييمات بعد. كن أول من يقيّم.",
        guestUser: "مستخدم",
        hero: "اكتشف تطبيقك المفضل القادم",
        description: "اكتشف آلاف التطبيقات والألعاب في مكان واحد.",
        search: "ابحث عن التطبيقات والألعاب...",
        explore: "استكشف الأقسام",
        browseSections: "تصفح أقسام المتجر",
        featured: "تطبيقات مميزة",
        searchButton: "بحث",
        exploreButton: "استكشف",
        popular: "التطبيقات الأكثر شعبية",
        popularDesc: "التطبيقات الأكثر استخدامًا",
        trending: "الألعاب الرائجة",
        trendingDesc: "ألعاب يلعبها الجميع الآن",
        newReleases: "أحدث الإصدارات",
        newReleasesDesc: "اكتشف أحدث التطبيقات المضافة",
        topRated: "الأعلى تقييمًا",
        topRatedDesc: "تطبيقات حاصلة على أعلى تقييم",
        editorsChoice: "اختيارات المحررين",
        editorsChoiceDesc: "ترشيحات مختارة بعناية",
        discoverMore: "اكتشف المزيد",
        loading: "جاري تحميل التطبيقات...",
        noResults: "لم يتم العثور على تطبيقات مطابقة.",
        loadError: "تعذر تحميل التطبيقات. شغّل المشروع عبر سيرفر محلي.",
        back: "العودة للتطبيقات",
        category: "القسم:",
        version: "الإصدار:",
        reviews: "تقييم",
        footer: "© 2026 سمارت أبس. جميع الحقوق محفوظة."
    }
};

let allApps = [];
let currentCategory = "all";
let currentPage = "home";
let currentAppId = null;

const appList = document.getElementById("appList");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const searchMessage = document.getElementById("searchMessage");
const typeFilter = document.getElementById("typeFilter");
const platformFilter = document.getElementById("platformFilter");
const sortSelect = document.getElementById("sortSelect");

function getStoredUsers() {
    try {
        return JSON.parse(localStorage.getItem(AUTH_USERS_KEY)) || [];
    } catch {
        return [];
    }
}

function getCurrentSession() {
    try {
        return JSON.parse(localStorage.getItem(AUTH_SESSION_KEY)) || null;
    } catch {
        return null;
    }
}

function getFavoritesMap() {
    try {
        return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || {};
    } catch {
        return {};
    }
}

function getUserFavorites() {
    const session = getCurrentSession();
    if (!session || !session.email) return [];
    const map = getFavoritesMap();
    return Array.isArray(map[session.email]) ? map[session.email] : [];
}

function isFavoriteApp(appId) {
    return getUserFavorites().some(id => String(id) === String(appId));
}

function toggleFavorite(appId) {
    const session = getCurrentSession();
    if (!session || !session.email) {
        openAuthModal("login");
        document.getElementById("authError").textContent =
            translations[currentLanguage].favoritesLoginRequired;
        return;
    }

    const map = getFavoritesMap();
    const key = session.email;
    const list = Array.isArray(map[key]) ? [...map[key]] : [];
    const targetId = String(appId);
    const exists = list.some(id => String(id) === targetId);

    map[key] = exists
        ? list.filter(id => String(id) !== targetId)
        : [...list, appId];

    localStorage.setItem(FAVORITES_KEY, JSON.stringify(map));

    if (currentPage === "details" && currentAppId !== null) {
        const app = allApps.find(item => String(item.id) === String(currentAppId));
        if (app) renderAppDetailsView(app);
    } else {
        renderApps();
    }
}

function getReviewsMap() {
    try {
        return JSON.parse(localStorage.getItem(REVIEWS_KEY)) || {};
    } catch {
        return {};
    }
}

function getAppReviews(appId) {
    const map = getReviewsMap();
    const list = map[String(appId)];
    return Array.isArray(list) ? list : [];
}

function handleReviewSubmit(event, appId) {
    event.preventDefault();
    const t = translations[currentLanguage];
    const session = getCurrentSession();

    if (!session || !session.email) {
        openAuthModal("login");
        document.getElementById("authError").textContent = t.reviewLoginRequired;
        return;
    }

    const ratingSelect = document.getElementById("reviewRating");
    const commentInput = document.getElementById("reviewComment");
    const comment = commentInput.value.trim();

    if (!comment) {
        document.getElementById("reviewStatus").textContent = t.reviewEmptyError;
        return;
    }

    const map = getReviewsMap();
    const key = String(appId);
    const list = Array.isArray(map[key]) ? [...map[key]] : [];

    list.unshift({
        author: session.name || session.email,
        rating: Number(ratingSelect.value) || 5,
        comment,
        date: new Date().toLocaleDateString(currentLanguage === "ar" ? "ar-EG" : "en-US")
    });

    map[key] = list;
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(map));

    const app = allApps.find(item => String(item.id) === String(appId));
    if (app) renderAppDetailsView(app);
}

async function copyAppLink(appId, statusEl) {
    const t = translations[currentLanguage];
    const shareUrl = `${window.location.origin}${window.location.pathname}${buildUrl("details", { id: appId })}`;

    try {
        await navigator.clipboard.writeText(shareUrl);
        statusEl.textContent = t.linkCopied;
    } catch {
        statusEl.textContent = shareUrl;
    }
}

function syncAuthUI() {
    const t = translations[currentLanguage];
    const session = getCurrentSession();
    const loginBtn = document.getElementById("loginBtn");

    if (session && session.email) {
        loginBtn.textContent = `${t.accountBtnPrefix}${session.name || session.email}`;
    } else {
        loginBtn.textContent = t.signIn;
    }

    document.getElementById("tabLogin").textContent = t.signIn;
    document.getElementById("tabRegister").textContent = t.createAccount;
    document.getElementById("labelName").textContent = t.fullName;
    document.getElementById("authName").placeholder = t.fullNamePlaceholder;
    document.getElementById("labelEmail").textContent = t.email;
    document.getElementById("labelPassword").textContent = t.password;
    document.getElementById("logoutBtn").textContent = t.signOut;

    const form = document.getElementById("authForm");
    const sessionBox = document.getElementById("authSessionBox");
    const tabs = document.querySelector(".auth-tabs");
    const title = document.getElementById("authModalTitle");
    const subtitle = document.getElementById("authSubtitle");

    if (session && session.email) {
        form.style.display = "none";
        tabs.style.display = "none";
        subtitle.style.display = "none";
        sessionBox.style.display = "";
        title.textContent = session.name || t.signIn;
        document.getElementById("sessionGreeting").textContent = t.sessionGreeting
            .replace("{name}", session.name || "User")
            .replace("{email}", session.email);
    } else {
        form.style.display = "";
        tabs.style.display = "grid";
        subtitle.style.display = "";
        sessionBox.style.display = "none";
        switchAuthMode(authMode);
    }
}

function openAuthModal(mode = "login") {
    authMode = mode;
    document.getElementById("authError").textContent = "";
    syncAuthUI();
    const modal = document.getElementById("authModal");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
}

function closeAuthModal() {
    const modal = document.getElementById("authModal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
}

function switchAuthMode(mode) {
    const t = translations[currentLanguage];
    authMode = mode;
    const isRegister = mode === "register";

    document.getElementById("tabLogin").classList.toggle("active", !isRegister);
    document.getElementById("tabRegister").classList.toggle("active", isRegister);
    document.getElementById("nameGroup").style.display = isRegister ? "" : "none";
    document.getElementById("authName").required = isRegister;
    document.getElementById("authModalTitle").textContent = isRegister ? t.createAccount : t.signIn;
    document.getElementById("authSubtitle").textContent = isRegister ? t.authSubtitleRegister : t.authSubtitleLogin;
    document.getElementById("authSubmitBtn").textContent = isRegister ? t.createAccount : t.signIn;
    document.getElementById("authError").textContent = "";
}

function handleAuthSubmit(event) {
    event.preventDefault();
    const t = translations[currentLanguage];
    const errorEl = document.getElementById("authError");

    const name = document.getElementById("authName").value.trim();
    const email = document.getElementById("authEmail").value.trim().toLowerCase();
    const password = document.getElementById("authPassword").value;

    if (password.length < 6) {
        errorEl.textContent = t.passwordError;
        return;
    }

    const users = getStoredUsers();

    if (authMode === "register") {
        if (users.some(u => u.email === email)) {
            errorEl.textContent = t.emailExists;
            return;
        }
        const displayName = name || email.split("@")[0];
        const newUser = { name: displayName, email, password };
        users.push(newUser);
        localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
        localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify({ name: displayName, email }));
    } else {
        const matched = users.find(u => u.email === email && u.password === password);
        if (!matched) {
            errorEl.textContent = t.invalidCredentials;
            return;
        }
        localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify({ name: matched.name, email: matched.email }));
    }

    document.getElementById("authForm").reset();
    errorEl.textContent = "";
    syncAuthUI();
    closeAuthModal();
    renderCurrentPage();
}

function handleLogout() {
    localStorage.removeItem(AUTH_SESSION_KEY);
    syncAuthUI();
    closeAuthModal();
    renderCurrentPage();
}

function syncFilterLabels() {
    const t = translations[currentLanguage];
    typeFilter.options[0].textContent = t.allTypes;
    typeFilter.options[1].textContent = t.typeApp;
    typeFilter.options[2].textContent = t.typeGame;

    platformFilter.options[0].textContent = t.allPlatforms;
    platformFilter.options[1].textContent = t.platformWindows;
    platformFilter.options[2].textContent = t.platformAndroid;

    sortSelect.options[0].textContent = t.sortDefault;
    sortSelect.options[1].textContent = t.sortRating;
    sortSelect.options[2].textContent = t.sortReviews;
    sortSelect.options[3].textContent = t.sortNewest;

    document.getElementById("resetFiltersBtn").textContent = t.resetFilters;
}

function resetFilters() {
    searchInput.value = "";
    typeFilter.value = "all";
    platformFilter.value = "all";
    sortSelect.value = "default";
    renderApps();
}

function getPageTitle(page) {
    const t = translations[currentLanguage];
    const titles = {
        home: t.featured,
        "pc-software": t.pcSoftware,
        "mobile-apps": t.mobileApps,
        "pc-games": t.pcGames,
        "mobile-games": t.mobileGames,
        apps: t.apps,
        games: t.games,
        categories: t.explore,
        favorites: t.favorites,
        popular: t.popular,
        trending: t.trending,
        new: t.newReleases,
        "top-rated": t.topRated,
        "editors-choice": t.editorsChoice,
        category: currentCategory
    };
    return titles[page] || t.featured;
}

function updateActiveNav() {
    const pages = ["home", "pc-software", "mobile-apps", "pc-games", "mobile-games", "categories", "favorites"];
    document.querySelectorAll("nav a").forEach((link, idx) => {
        link.classList.toggle("active", pages[idx] === currentPage);
    });
}

function applyLanguage() {
    const t = translations[currentLanguage];

    document.title = t.pageTitle;
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";

    const navLabels = [
        t.home,
        t.pcSoftware,
        t.mobileApps,
        t.pcGames,
        t.mobileGames,
        t.categories,
        t.favorites
    ];
    document.querySelectorAll("nav a").forEach((link, i) => {
        if (navLabels[i]) link.textContent = navLabels[i];
    });

    document.querySelector(".hero h1").textContent = t.hero;
    document.querySelector(".hero p").textContent = t.description;
    searchInput.placeholder = t.search;
    searchButton.textContent = t.searchButton;

    document.querySelector(".categories h2").textContent = t.explore;
    document.getElementById("storeSectionsTitle").textContent = t.browseSections;
    document.querySelector(".store-sections h2").textContent = t.discoverMore;
    document.querySelector("#footerText p").textContent = t.footer;

    document.getElementById("languageBtn").textContent =
        currentLanguage === "ar" ? "English" : "العربية";

    const categoryMap = {
        apps: t.apps,
        games: t.games,
        photography: t.photography,
        music: t.music,
        education: t.education,
        tools: t.tools
    };
    document.querySelectorAll(".categories .category").forEach((card) => {
        const key = card.dataset.categoryKey;
        const span = card.querySelector("span");
        if (key && categoryMap[key] && span) {
            span.textContent = categoryMap[key];
        }
    });

    const sectionMap = {
        pcSoftware: t.pcSoftware,
        mobileApps: t.mobileApps,
        pcGames: t.pcGames,
        mobileGames: t.mobileGames
    };
    document.querySelectorAll(".main-store-categories .category").forEach((card) => {
        const key = card.dataset.sectionKey;
        const span = card.querySelector("span");
        if (key && sectionMap[key] && span) {
            span.textContent = sectionMap[key];
        }
    });

    const storeCards = [
        [t.popular, t.popularDesc],
        [t.trending, t.trendingDesc],
        [t.newReleases, t.newReleasesDesc],
        [t.topRated, t.topRatedDesc],
        [t.editorsChoice, t.editorsChoiceDesc]
    ];
    document.querySelectorAll(".store-card").forEach((card, index) => {
        if (!storeCards[index]) return;
        card.querySelector("h3").textContent = storeCards[index][0];
        card.querySelector("p").textContent = storeCards[index][1];
    });

    syncFilterLabels();
    syncAuthUI();
    renderCurrentPage();
}

function toggleLanguage() {
    currentLanguage = currentLanguage === "en" ? "ar" : "en";
    localStorage.setItem("smartAppsLanguage", currentLanguage);
    applyLanguage();
}

function applyTheme() {
    document.body.classList.toggle("dark-mode", currentTheme === "dark");
    const themeBtn = document.getElementById("themeBtn");
    if (themeBtn) {
        themeBtn.textContent = currentTheme === "dark" ? "☀️" : "🌙";
        themeBtn.title = currentTheme === "dark"
            ? "Switch to Light Mode"
            : "Switch to Dark Mode";
    }
}

function toggleTheme() {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    localStorage.setItem("smartAppsTheme", currentTheme);
    applyTheme();
}

function buildUrl(page, extra = {}) {
    const params = new URLSearchParams();
    if (page && page !== "home") params.set("page", page);
    Object.entries(extra).forEach(([k, v]) => {
        if (v !== undefined && v !== null) params.set(k, String(v));
    });
    const query = params.toString();
    return query ? `?${query}` : window.location.pathname;
}

function navigateToPage(page, category) {
    const url = page === "category" && category
        ? buildUrl(page, { category })
        : buildUrl(page);

    history.pushState({ page, category }, "", url);
    closeMenu();
    readCurrentPage();
}

function readCurrentPage() {
    const params = new URLSearchParams(window.location.search);
    currentPage = params.get("page") || "home";
    currentCategory = params.get("category") || "all";
    currentAppId = params.get("id");
    updateActiveNav();
    renderCurrentPage();
}

function renderCurrentPage() {
    const t = translations[currentLanguage];
    const toolbar = document.getElementById("filterToolbar");

    if (currentPage === "details" && currentAppId !== null) {
        if (toolbar) toolbar.style.display = "none";
        const app = allApps.find(item => String(item.id) === String(currentAppId));
        if (app && appList) {
            renderAppDetailsView(app);
            return;
        }
    }

    if (toolbar) toolbar.style.display = currentPage === "categories" ? "none" : "";

    const hero = document.querySelector(".hero");
    const categories = document.querySelector(".categories");
    const mainStoreSections = document.querySelector(".main-store-categories");
    const featured = document.querySelector(".featured");
    const storeSections = document.querySelector(".store-sections");

    const isHome = currentPage === "home";
    hero.style.display = isHome ? "" : "none";
    categories.style.display = (isHome || currentPage === "categories") ? "" : "none";
    mainStoreSections.style.display = isHome ? "" : "none";
    storeSections.style.display = isHome ? "" : "none";
    featured.style.display = currentPage === "categories" ? "none" : "";

    if (currentPage === "categories") return;

    document.getElementById("featuredTitle").textContent = getPageTitle(currentPage);

    if (allApps.length > 0) {
        renderApps();
    } else {
        appList.textContent = t.loading;
    }
}

function renderApps() {
    const t = translations[currentLanguage];

    appList.innerHTML = "";
    searchMessage.textContent = "";

    if (currentPage === "favorites") {
        const session = getCurrentSession();
        if (!session || !session.email) {
            searchMessage.textContent = t.favoritesLoginRequired;
            return;
        }
    }

    let results = [...allApps];
    const query = searchInput.value.trim().toLowerCase();

    if (query) {
        results = results.filter(app =>
            String(app.name || "").toLowerCase().includes(query) ||
            String(app.description || "").toLowerCase().includes(query)
        );
    }

    switch (currentPage) {
        case "favorites": {
            const favIds = new Set(getUserFavorites().map(String));
            results = results.filter(app => favIds.has(String(app.id)));
            break;
        }
        case "apps":
            results = results.filter(app => app.type === "app");
            break;
        case "pc-software":
            results = results.filter(app => app.platform === "windows" && app.type !== "game");
            break;
        case "mobile-apps":
            results = results.filter(app => app.platform === "android" && app.type !== "game");
            break;
        case "pc-games":
            results = results.filter(app => app.platform === "windows" && app.type === "game");
            break;
        case "mobile-games":
            results = results.filter(app => app.platform === "android" && app.type === "game");
            break;
        case "games":
        case "trending":
            results = results.filter(app => app.type === "game");
            break;
        case "category":
            results = results.filter(app => app.category === currentCategory);
            break;
        case "popular":
            results.sort((a, b) => (Number(b.reviews) || 0) - (Number(a.reviews) || 0));
            break;
        case "new":
            results.sort((a, b) => (Number(b.id) || 0) - (Number(a.id) || 0));
            break;
        case "top-rated":
            results.sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0));
            break;
        case "editors-choice":
            results = results.filter(app =>
                app.editorsChoice === true || app.featured === true
            );
            break;
        case "home":
            results = results.filter(app => app.featured === true);
            break;
    }

    const selectedType = typeFilter.value;
    if (selectedType !== "all") {
        results = results.filter(app => app.type === selectedType);
    }

    const selectedPlatform = platformFilter.value;
    if (selectedPlatform !== "all") {
        results = results.filter(app => app.platform === selectedPlatform);
    }

    const sortMode = sortSelect.value;
    if (sortMode === "rating") {
        results.sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0));
    } else if (sortMode === "reviews") {
        results.sort((a, b) => (Number(b.reviews) || 0) - (Number(a.reviews) || 0));
    } else if (sortMode === "newest") {
        results.sort((a, b) => (Number(b.id) || 0) - (Number(a.id) || 0));
    }

    if (results.length === 0) {
        searchMessage.textContent = currentPage === "favorites" ? t.noFavorites : t.noResults;
        return;
    }

    results.forEach(app => {
        const card = document.createElement("div");
        card.className = "app-card";

        const icon = document.createElement("div");
        icon.className = "app-icon";
        icon.textContent = app.icon || "📱";

        const title = document.createElement("h3");
        title.textContent = app.name || "Unnamed App";

        const desc = document.createElement("p");
        desc.textContent = app.description || "";

        const rating = document.createElement("div");
        rating.className = "app-rating";

        const starWrap = document.createElement("span");
        const star = document.createElement("span");
        star.className = "star-icon";
        star.textContent = "★";
        starWrap.append(star, ` ${app.rating || 0} `);

        const reviewSmall = document.createElement("small");
        reviewSmall.textContent = `(${app.reviews || 0} ${t.reviews})`;
        rating.append(starWrap, reviewSmall);

        const actions = document.createElement("div");
        actions.className = "card-actions";

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = t.exploreButton;
        button.onclick = () => showAppDetails(app.id);

        const favBtn = document.createElement("button");
        favBtn.type = "button";
        const isFav = isFavoriteApp(app.id);
        favBtn.className = `fav-btn${isFav ? " active" : ""}`;
        favBtn.textContent = isFav ? `★ ${t.savedFavorite}` : `☆ ${t.saveFavorite}`;
        favBtn.onclick = () => toggleFavorite(app.id);

        actions.append(button, favBtn);
        card.append(icon, title, desc, rating, actions);
        appList.appendChild(card);
    });
}

function renderAppDetailsView(app) {
    const t = translations[currentLanguage];

    document.querySelector(".hero").style.display = "none";
    document.querySelector(".categories").style.display = "none";
    document.querySelector(".main-store-categories").style.display = "none";
    document.querySelector(".store-sections").style.display = "none";
    document.querySelector(".featured").style.display = "";
    document.getElementById("featuredTitle").textContent = app.name || "";
    searchMessage.textContent = "";

    appList.innerHTML = "";

    const details = document.createElement("div");
    details.className = "app-details";

    const icon = document.createElement("div");
    icon.className = "app-icon";
    icon.textContent = app.icon || "📱";

    const title = document.createElement("h2");
    title.textContent = app.name || "";

    const description = document.createElement("p");
    description.textContent = app.description || "";

    const metaGrid = document.createElement("div");
    metaGrid.className = "meta-grid";

    const metaEntries = [
        `${t.category} ${app.category || t.notSpecified}`,
        `${t.version} ${app.version || "1.0.0"}`,
        `${t.developerLabel}: ${app.developer || t.notSpecified}`,
        `${t.sizeLabel}: ${app.size || t.notSpecified}`,
        `${t.platformLabel}: ${app.platform || t.notSpecified}`,
        `${t.updatedLabel}: ${app.updatedAt || t.notSpecified}`
    ];

    metaEntries.forEach(text => {
        const item = document.createElement("div");
        item.className = "meta-item";
        item.textContent = text;
        metaGrid.appendChild(item);
    });

    const actions = document.createElement("div");
    actions.className = "details-actions";

    const download = document.createElement("a");
    download.className = "download-btn";
    download.href = app.downloadUrl || "https://www.google.com/";
    download.target = "_blank";
    download.rel = "noopener noreferrer";
    download.textContent = "⬇ DOWNLOAD";

    const favBtn = document.createElement("button");
    favBtn.type = "button";
    const isFav = isFavoriteApp(app.id);
    favBtn.className = `fav-btn${isFav ? " active" : ""}`;
    favBtn.textContent = isFav ? `★ ${t.savedFavorite}` : `☆ ${t.saveFavorite}`;
    favBtn.onclick = () => toggleFavorite(app.id);

    const shareBtn = document.createElement("button");
    shareBtn.type = "button";
    shareBtn.className = "share-btn";
    shareBtn.textContent = `🔗 ${t.shareBtn}`;

    const back = document.createElement("button");
    back.type = "button";
    back.textContent = t.back;
    back.onclick = () => navigateToPage("apps");

    const shareStatus = document.createElement("div");
    shareStatus.className = "share-status";
    shareBtn.onclick = () => copyAppLink(app.id, shareStatus);

    actions.append(download, favBtn, shareBtn, back);

    // Reviews section
    const reviewsSection = document.createElement("div");
    reviewsSection.className = "reviews-section";

    const reviewsHeading = document.createElement("h3");
    reviewsHeading.textContent = t.reviewsTitle;

    const reviewForm = document.createElement("form");
    reviewForm.className = "review-form";
    reviewForm.onsubmit = (e) => handleReviewSubmit(e, app.id);

    const reviewRow = document.createElement("div");
    reviewRow.className = "review-row";

    const ratingSelect = document.createElement("select");
    ratingSelect.id = "reviewRating";
    ratingSelect.setAttribute("aria-label", t.reviewRatingLabel);
    [5, 4, 3, 2, 1].forEach(num => {
        const opt = document.createElement("option");
        opt.value = String(num);
        opt.textContent = `${"★".repeat(num)} (${num}/5)`;
        ratingSelect.appendChild(opt);
    });

    const submitReviewBtn = document.createElement("button");
    submitReviewBtn.type = "submit";
    submitReviewBtn.textContent = t.submitReview;

    reviewRow.append(ratingSelect, submitReviewBtn);

    const commentInput = document.createElement("textarea");
    commentInput.id = "reviewComment";
    commentInput.placeholder = t.reviewPlaceholder;

    const reviewStatus = document.createElement("div");
    reviewStatus.id = "reviewStatus";
    reviewStatus.className = "share-status";

    reviewForm.append(reviewRow, commentInput, reviewStatus);

    const reviewList = document.createElement("div");
    reviewList.className = "review-list";

    const reviews = getAppReviews(app.id);
    if (reviews.length === 0) {
        const empty = document.createElement("p");
        empty.textContent = t.noReviewsYet;
        reviewList.appendChild(empty);
    } else {
        reviews.forEach(item => {
            const box = document.createElement("div");
            box.className = "review-item";

            const header = document.createElement("div");
            header.className = "review-item-header";
            header.textContent = `${item.author || t.guestUser} • ${"★".repeat(item.rating || 5)} • ${item.date || ""}`;

            const body = document.createElement("p");
            body.textContent = item.comment || "";

            box.append(header, body);
            reviewList.appendChild(box);
        });
    }

    reviewsSection.append(reviewsHeading, reviewForm, reviewList);
    details.append(icon, title, description, metaGrid, actions, shareStatus, reviewsSection);
    appList.appendChild(details);
}

function showAppDetails(appId) {
    const app = allApps.find(item => String(item.id) === String(appId));
    if (!app) return;

    currentPage = "details";
    currentAppId = app.id;
    updateActiveNav();
    history.pushState({ page: "details", id: app.id }, "", buildUrl("details", { id: app.id }));
    renderAppDetailsView(app);
}

async function loadApps() {
    appList.textContent = translations[currentLanguage].loading;

    try {
        const response = await fetch("data/apps.json");
        if (!response.ok) throw new Error("HTTP error: " + response.status);

        const data = await response.json();
        if (!Array.isArray(data.apps)) throw new Error("Apps list is missing");

        allApps = data.apps;
        readCurrentPage();
    } catch (error) {
        console.error("Apps loading error:", error);
        appList.textContent = translations[currentLanguage].loadError;
    }
}

function toggleMenu() {
    document.getElementById("mainNav").classList.toggle("active");
}

function closeMenu() {
    document.getElementById("mainNav").classList.remove("active");
}

document.getElementById("authModal").addEventListener("click", (event) => {
    if (event.target.id === "authModal") closeAuthModal();
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeAuthModal();
});

searchButton.addEventListener("click", renderApps);
searchInput.addEventListener("input", renderApps);
searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") renderApps();
});

window.addEventListener("popstate", readCurrentPage);

applyTheme();
applyLanguage();
loadApps();