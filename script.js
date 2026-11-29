
let currentLanguage = localStorage.getItem("smartAppsLanguage") || "en";

const translations = {
    en: {
        home: "Home",
        apps: "Apps",
        games: "Games",
        categories: "Categories",
        signIn: "Sign In",
        hero: "Discover Your Next Favorite App",
        description: "Explore thousands of apps and games in one place.",
        search: "Search apps and games...",
        explore: "Explore Categories",
        featured: "Featured Apps",
        searchButton: "Search",
        exploreButton: "Explore",
        popular: "Popular Apps",
        trending: "Trending Games",
        newReleases: "New Releases",
        topRated: "Top Rated",
        editorsChoice: "Editor's Choice",
        discoverMore: "Discover More",
        loading: "Loading apps...",
        noResults: "No matching apps found.",
        loadError: "Could not load apps. Check the server.",
        back: "Back to Apps",
        category: "Category:",
        version: "Version:",
        reviews: "reviews"
    },

    ar: {
        home: "الرئيسية",
        apps: "التطبيقات",
        games: "الألعاب",
        categories: "الأقسام",
        signIn: "تسجيل الدخول",
        hero: "اكتشف تطبيقك المفضل القادم",
        description: "اكتشف آلاف التطبيقات والألعاب في مكان واحد.",
        search: "ابحث عن التطبيقات والألعاب...",
        explore: "استكشف الأقسام",
        featured: "تطبيقات مميزة",
        searchButton: "بحث",
        exploreButton: "استكشف",
        popular: "التطبيقات الأكثر شعبية",
        trending: "الألعاب الرائجة",
        newReleases: "أحدث الإصدارات",
        topRated: "الأعلى تقييمًا",
        editorsChoice: "اختيارات المحررين",
        discoverMore: "اكتشف المزيد",
        loading: "جاري تحميل التطبيقات...",
        noResults: "لم يتم العثور على تطبيقات مطابقة.",
        loadError: "تعذر تحميل التطبيقات. تحقق من تشغيل السيرفر.",
        back: "العودة للتطبيقات",
        category: "القسم:",
        version: "الإصدار:",
        reviews: "تقييم"
    }
};

let allApps = [];
let currentFilter = "all";
let currentCategory = "all";
let currentPage = "home";

const appList = document.getElementById("appList");
const searchInput = document.querySelector(".search-box input");
const searchButton = document.querySelector(".search-box button");
const searchMessage = document.getElementById("searchMessage");

function getPageTitle(page) {
    const t = translations[currentLanguage];

    const titles = {
        home: t.featured,
        apps: t.apps,
        games: t.games,
        categories: t.explore,
        popular: t.popular,
        trending: t.trending,
        new: t.newReleases,
        "top-rated": t.topRated,
        "editors-choice": t.editorsChoice,
        category: currentCategory
    };

    return titles[page] || t.featured;
}

function applyLanguage() {
    const t = translations[currentLanguage];

    document.documentElement.lang = currentLanguage;
    document.documentElement.dir =
        currentLanguage === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("nav a").forEach((link, i) => {
        link.textContent = [
            t.home, t.apps, t.games, t.categories
        ][i];
    });

    document.querySelector(".login-btn").textContent = t.signIn;
    document.querySelector(".hero h1").textContent = t.hero;
    document.querySelector(".hero p").textContent = t.description;

    searchInput.placeholder = t.search;
    searchButton.textContent = t.searchButton;

    document.querySelector(".categories h2").textContent = t.explore;
    document.querySelector(".store-sections h2").textContent = t.discoverMore;

    document.getElementById("languageBtn").textContent =
        currentLanguage === "ar" ? "English" : "العربية";

    const storeNames = [
        t.popular,
        t.trending,
        t.newReleases,
        t.topRated,
        t.editorsChoice
    ];

    document.querySelectorAll(".store-card h3").forEach((title, index) => {
        if (storeNames[index]) {
            title.textContent = storeNames[index];
        }
    });

    renderCurrentPage();
}

function toggleLanguage() {
    currentLanguage = currentLanguage === "en" ? "ar" : "en";
    localStorage.setItem("smartAppsLanguage", currentLanguage);
    applyLanguage();
}

function navigateToPage(page, category) {
    let url = "index.html";

    if (page !== "home") {
        url += "?page=" + encodeURIComponent(page);
    }

    if (page === "category" && category) {
        url += "&category=" + encodeURIComponent(category);
    }

    history.pushState({}, "", url);

    closeMenu();
    readCurrentPage();
}

function readCurrentPage() {
    const params = new URLSearchParams(window.location.search);

    currentPage = params.get("page") || "home";
    currentCategory = params.get("category") || "all";

    renderCurrentPage();
}

function renderCurrentPage() {
    const t = translations[currentLanguage];

    const hero = document.querySelector(".hero");
    const categories = document.querySelector(".categories");
    const featured = document.querySelector(".featured");
    const storeSections = document.querySelector(".store-sections");

    hero.style.display = currentPage === "home" ? "" : "none";

    categories.style.display =
        currentPage === "home" || currentPage === "categories"
            ? ""
            : "none";

    featured.style.display =
        currentPage === "categories" ? "none" : "";

    storeSections.style.display =
        currentPage === "home" ? "" : "none";

    if (currentPage === "categories") {
        return;
    }

    document.querySelector(".featured h2").textContent =
        getPageTitle(currentPage);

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

    let results = [...allApps];

    const query = searchInput.value.trim().toLowerCase();

    if (query) {
        results = results.filter(app => {
            return String(app.name || "").toLowerCase().includes(query) ||
                   String(app.description || "").toLowerCase().includes(query);
        });
    }

    switch (currentPage) {
        case "apps":
            results = results.filter(app => app.type === "app");
            break;

        case "games":
        case "trending":
            results = results.filter(app => app.type === "game");
            break;

        case "category":
            results = results.filter(app =>
                app.category === currentCategory
            );
            break;

        case "popular":
            results.sort((a, b) => (b.reviews || 0) - (a.reviews || 0));
            break;

        case "new":
            results.sort((a, b) => b.id - a.id);
            break;

        case "top-rated":
            results.sort((a, b) => (b.rating || 0) - (a.rating || 0));
            break;

        case "editors-choice":
            results = results.filter(app => app.featured === true);
            break;
    }

    if (currentPage === "home") {
        results = results.filter(app => app.featured === true);
    }

    if (results.length === 0) {
        searchMessage.textContent = t.noResults;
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
        rating.innerHTML = `
            <span><span class="star-icon">★</span> ${app.rating || 0}</span>
            <small>(${app.reviews || 0} ${t.reviews})</small>
        `;

        const button = document.createElement("button");
        button.textContent = t.exploreButton;
        button.onclick = () => showAppDetails(app.id);

        card.appendChild(icon);
        card.appendChild(title);
        card.appendChild(desc);
        card.appendChild(rating);
        card.appendChild(button);

        appList.appendChild(card);
    });
}

async function loadApps() {
    appList.textContent = translations[currentLanguage].loading;

    try {
        const response = await fetch("data/apps.json");

        if (!response.ok) {
            throw new Error("HTTP error: " + response.status);
        }

        const data = await response.json();

        if (!Array.isArray(data.apps)) {
            throw new Error("Apps list is missing");
        }

        allApps = data.apps;
        readCurrentPage();

    } catch (error) {
        console.error("Apps loading error:", error);
        appList.textContent = translations[currentLanguage].loadError;
    }
}

function showAll() {
    navigateToPage("home");
}

function showApps() {
    navigateToPage("apps");
}

function showGames() {
    navigateToPage("games");
}

function showCategories() {
    navigateToPage("categories");
}

function filterCategory(category) {
    navigateToPage("category", category);
}

function showAppDetails(appId) {
    const app = allApps.find(item => item.id === appId);

    if (!app) return;

    history.pushState(
        {},
        "",
        "index.html?page=details&id=" + encodeURIComponent(appId)
    );

    currentPage = "details";

    document.querySelector(".hero").style.display = "none";
    document.querySelector(".categories").style.display = "none";
    document.querySelector(".store-sections").style.display = "none";
    document.querySelector(".featured").style.display = "";

    document.querySelector(".featured h2").textContent = app.name;

    appList.innerHTML = "";

    const details = document.createElement("div");
    details.className = "app-details";

    const icon = document.createElement("div");
    icon.className = "app-icon";
    icon.textContent = app.icon || "📱";

    const title = document.createElement("h2");
    title.textContent = app.name;

    const description = document.createElement("p");
    description.textContent = app.description || "";

    const category = document.createElement("p");
    category.textContent =
        translations[currentLanguage].category + " " + (app.category || "");

    const version = document.createElement("p");
    version.textContent =
        translations[currentLanguage].version + " " + (app.version || "1.0.0");

    const download = document.createElement("a");
    download.className = "download-btn";
    download.href = app.downloadUrl || "https://www.google.com/";
    download.target = "_blank";
    download.rel = "noopener noreferrer";
    download.textContent = "⬇ DOWNLOAD";

    const back = document.createElement("button");
    back.textContent = translations[currentLanguage].back;
    back.onclick = () => navigateToPage("apps");

    details.appendChild(icon);
    details.appendChild(title);
    details.appendChild(description);
    details.appendChild(category);
    details.appendChild(version);
    details.appendChild(download);
    details.appendChild(back);

    appList.appendChild(details);
}

function toggleMenu() {
    document.getElementById("mainNav").classList.toggle("active");
}

function closeMenu() {
    document.getElementById("mainNav").classList.remove("active");
}

searchButton.addEventListener("click", renderApps);

searchInput.addEventListener("input", renderApps);

searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        renderApps();
    }
});

window.addEventListener("popstate", function() {
    readCurrentPage();
});

applyLanguage();
loadApps();
