// Multi-language support
const translations = {
    en: {
        home: "Home",
        search: "Search",
        popular: "Popular",
        heroTitle: "Find Your Perfect Movie",
        heroSubtitle: "Describe what you want to watch, and our AI will find the most suitable options for you",
        searchPlaceholder: "Describe a movie or series you want to watch...",
        example1: "I want a romantic comedy in 90s style",
        example2: "A series similar to \"Stranger Things\"",
        example3: "A movie with a good plot and unexpected ending",
        popularQueries: "Popular Queries",
        query1Title: "Superhero Comedy",
        query1Desc: "Superhero movie with sarcastic humor",
        query2Title: "Winter Detective",
        query2Desc: "Scandinavian detective series with cold climate atmosphere",
        query3Title: "Psychological Thriller",
        query3Desc: "Psychological thriller with unexpected plot twist",
        query4Title: "Family Animation",
        query4Desc: "Animated movie for the whole family with deep message",
        searchResults: "Search Results",
        refinePlaceholder: "Refine your search query...",
        genre: "Genre",
        comedy: "Comedy",
        drama: "Drama",
        action: "Action",
        romance: "Romance",
        thriller: "Thriller",
        year: "Year",
        allYears: "All years",
        before2000: "Before 2000",
        watchTrailer: "Watch Trailer",
        whereToWatch: "Where to Watch",
        description: "Description",
        cast: "Cast",
        information: "Information",
        director: "Director",
        genres: "Genres",
        country: "Country",
        language: "Language",
        releaseDate: "Release Date",
        similarMovies: "Similar Movies",
        about: "About Us",
        contact: "Contact",
        privacy: "Privacy",
        terms: "Terms",
        allRights: "All rights reserved",
        moreInfo: "More Info",
        noResults: "No results found. Try changing your search query."
    },
    lv: {
        home: "Sākums",
        search: "Meklēt",
        popular: "Populāri",
        heroTitle: "Atrodi savu perfekto filmu",
        heroSubtitle: "Apraksti, ko vēlies noskatīties, un mūsu AI atradīs tev pilnīgi piemērotākos variantus",
        searchPlaceholder: "Apraksti filmu vai seriālu, kuru vēlies noskatīties...",
        example1: "Vēlos romantisku komēdiju 90. gadu stilā",
        example2: "Kāds seriāls līdzīgs \"Stranger Things\"",
        example3: "Filma ar labu sižetu un negaidītu beigām",
        popularQueries: "Populāri vaicājumi",
        query1Title: "Supervaroņu komēdija",
        query1Desc: "Filma par supervaroni ar sarkastisku humoru",
        query2Title: "Ziemas detektīvs",
        query2Desc: "Skandināvu detektīvseriāls ar aukstā klimata noskaņu",
        query3Title: "Psiholoģisks trilleris",
        query3Desc: "Psiholoģisks trilleris ar negaidītu sižeta pagriezienu",
        query4Title: "Ģimenes animācija",
        query4Desc: "Animācijas filma priekš visas ģimenes ar dziļu vēstījumu",
        searchResults: "Meklēšanas rezultāti",
        refinePlaceholder: "Precizējiet savu meklēšanas vaicājumu...",
        genre: "Žanrs",
        comedy: "Komēdija",
        drama: "Drāma",
        action: "Akcija",
        romance: "Romantika",
        thriller: "Trilleris",
        year: "Gads",
        allYears: "Visi gadi",
        before2000: "Pirms 2000",
        watchTrailer: "Skatīt treileri",
        whereToWatch: "Kur skatīties",
        description: "Apraksts",
        cast: "Aktieri",
        information: "Informācija",
        director: "Režisors",
        genres: "Žanri",
        country: "Valsts",
        language: "Valoda",
        releaseDate: "Izlaišanas datums",
        similarMovies: "Līdzīgas filmas",
        about: "Par mums",
        contact: "Kontakti",
        privacy: "Konfidencialitāte",
        terms: "Noteikumi",
        allRights: "Visas tiesības aizsargātas",
        moreInfo: "Vairāk informācijas",
        noResults: "Nav atrasts neviens rezultāts. Mēģiniet mainīt meklēšanas vaicājumu."
    },
    ru: {
        home: "Главная",
        search: "Поиск",
        popular: "Популярные",
        heroTitle: "Найди свой идеальный фильм",
        heroSubtitle: "Опиши, что хочешь посмотреть, и наш ИИ найдет самые подходящие варианты",
        searchPlaceholder: "Опишите фильм или сериал, который хотите посмотреть...",
        example1: "Хочу романтическую комедию в стиле 90-х",
        example2: "Сериал похожий на \"Очень странные дела\"",
        example3: "Фильм с хорошим сюжетом и неожиданной концовкой",
        popularQueries: "Популярные запросы",
        query1Title: "Комедия о супергероях",
        query1Desc: "Фильм о супергерое с саркастичным юмором",
        query2Title: "Зимний детектив",
        query2Desc: "Скандинавский детективный сериал с атмосферой холодного климата",
        query3Title: "Психологический триллер",
        query3Desc: "Психологический триллер с неожиданным поворотом сюжета",
        query4Title: "Семейная анимация",
        query4Desc: "Анимационный фильм для всей семьи с глубоким посылом",
        searchResults: "Результаты поиска",
        refinePlaceholder: "Уточните ваш поисковый запрос...",
        genre: "Жанр",
        comedy: "Комедия",
        drama: "Драма",
        action: "Экшен",
        romance: "Романтика",
        thriller: "Триллер",
        year: "Год",
        allYears: "Все годы",
        before2000: "До 2000",
        watchTrailer: "Смотреть трейлер",
        whereToWatch: "Где смотреть",
        description: "Описание",
        cast: "Актеры",
        information: "Информация",
        director: "Режиссер",
        genres: "Жанры",
        country: "Страна",
        language: "Язык",
        releaseDate: "Дата выхода",
        similarMovies: "Похожие фильмы",
        about: "О нас",
        contact: "Контакты",
        privacy: "Конфиденциальность",
        terms: "Правила",
        allRights: "Все права защищены",
        moreInfo: "Подробнее",
        noResults: "Результатов не найдено. Попробуйте изменить поисковый запрос."
    }
};

// Current language
let currentLanguage = 'en';

// DOM Elements
const homePage = document.getElementById('home-page');
const resultsPage = document.getElementById('results-page');
const detailPage = document.getElementById('detail-page');
const mainSearch = document.getElementById('main-search');
const searchButton = document.getElementById('search-button');
const refineSearch = document.getElementById('refine-search');
const refineButton = document.getElementById('refine-button');
const resultsContainer = document.getElementById('results-container');
const resultsTitle = document.getElementById('results-title');
const exampleTags = document.querySelectorAll('.example-tag');
const queryCards = document.querySelectorAll('.query-card');
const homeLink = document.getElementById('home-link');
const languageSelect = document.getElementById('language-select');

// Search Functions
function performSearch() {
    const query = mainSearch.value.trim();
    console.log("Search button clicked, query:", query);
    
    if (query) {
        performAISearch(query);
    } else {
        console.log("Empty query");
        alert("Please enter a search query");
    }
}

function performRefinedSearch() {
    const query = refineSearch.value.trim();
    console.log("Refine search clicked, query:", query);
    
    if (query) {
        performAISearch(query);
    } else {
        console.log("Empty refine query");
    }
}

async function performAISearch(query) {
    try {
        showLoading(true);
        console.log("Sending request to server...");
        
        const response = await fetch('/api/search', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ query: query })
        });
        
        console.log("Response status:", response.status);
        const data = await response.json();
        console.log("Response data:", data);
        
        showLoading(false);
        
        if (data.success && data.results && data.results.length > 0) {
            displayTMDBResults(data.results, query);
        } else {
            showNoResults(query);
        }
    } catch (error) {
        console.error('Search error:', error);
        showLoading(false);
        showNoResults(query);
    }
}

function displayTMDBResults(movies, query) {
    resultsContainer.innerHTML = '';
    
    movies.forEach(movie => {
        const movieCard = createTMDBMovieCard(movie);
        resultsContainer.appendChild(movieCard);
    });
    
    resultsTitle.textContent = `${translations[currentLanguage].searchResults}: "${query}" (${movies.length} found)`;
    
    homePage.style.display = 'none';
    resultsPage.style.display = 'block';
    detailPage.style.display = 'none';
}

function createTMDBMovieCard(movie) {
    const posterUrl = movie.poster || 'https://via.placeholder.com/200x300/1A1A1A/FFFFFF?text=No+Poster';
    const rating = movie.rating_display || `⭐ ${movie.rating}/10`;
    
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
        <img src="${posterUrl}" alt="${movie.title}" class="movie-poster" 
             onerror="this.src='https://via.placeholder.com/200x300/1A1A1A/FFFFFF?text=No+Poster'">
        <div class="movie-info">
            <h3 class="movie-title">${movie.title}</h3>
            <div class="movie-meta">${movie.year} • ${movie.genres.join(', ')}</div>
            <div class="movie-rating">${rating}</div>
            <p class="movie-explanation">${movie.reason}</p>
            <p style="color: var(--text-gray); margin-bottom: 15px; font-size: 0.9rem; line-height: 1.4;">
                ${movie.description}
            </p>
            <div class="movie-actions">
                <button class="btn btn-primary" onclick="showTMDBMovieDetails(${movie.id})">${translations[currentLanguage].moreInfo}</button>
                <button class="btn btn-secondary">${translations[currentLanguage].whereToWatch}</button>
            </div>
        </div>
    `;
    return card;
}

function showNoResults(query) {
    resultsContainer.innerHTML = `<p>${translations[currentLanguage].noResults}</p>`;
    resultsTitle.textContent = `${translations[currentLanguage].searchResults}: "${query}"`;
    
    homePage.style.display = 'none';
    resultsPage.style.display = 'block';
    detailPage.style.display = 'none';
}

// Popular Movies Functions
async function loadPopularMovies() {
    try {
        showLoading(true);
        console.log("Loading popular movies...");
        
        const response = await fetch('/api/popular', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            }
        });
        
        console.log("Popular movies response status:", response.status);
        const data = await response.json();
        console.log("Popular movies data:", data);
        
        showLoading(false);
        
        if (data.success && data.results && data.results.length > 0) {
            displayPopularResults(data.results);
        } else {
            showNoResults("popular movies");
        }
    } catch (error) {
        console.error('Popular movies error:', error);
        showLoading(false);
        showNoResults("popular movies");
    }
}

function displayPopularResults(movies) {
    resultsContainer.innerHTML = '';
    
    movies.forEach(movie => {
        const movieCard = createTMDBMovieCard(movie);
        resultsContainer.appendChild(movieCard);
    });
    
    resultsTitle.textContent = `${translations[currentLanguage].popular} Movies`;
    
    homePage.style.display = 'none';
    resultsPage.style.display = 'block';
    detailPage.style.display = 'none';
}

function showLoading(show) {
    let loader = document.getElementById('loading-spinner');
    if (!loader && show) {
        loader = document.createElement('div');
        loader.id = 'loading-spinner';
        loader.innerHTML = '<div class="spinner"></div><p>Searching movies...</p>';
        loader.style.cssText = `
            position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
            background: var(--bg-card); padding: 20px; border-radius: 10px; z-index: 1000;
            text-align: center; color: var(--text-white);
        `;
        document.body.appendChild(loader);
    } else if (loader && !show) {
        loader.remove();
    }
}

// Language functions
function changeLanguage() {
    currentLanguage = languageSelect.value;
    updateTextContent();
}

function updateTextContent() {
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (translations[currentLanguage][key]) {
            if (element.tagName === 'INPUT' && element.type === 'text') {
                element.placeholder = translations[currentLanguage][key];
            } else {
                element.textContent = translations[currentLanguage][key];
            }
        }
    });
}

// Navigation Functions
function goHome() {
    homePage.style.display = 'block';
    resultsPage.style.display = 'none';
    detailPage.style.display = 'none';
    mainSearch.value = '';
}

// Detail Page Functions
window.showTMDBMovieDetails = function(movieId) {
    alert(`Movie details for ID: ${movieId}\nThis feature would show detailed information about the movie.`);
};

// Initialize buttons
document.getElementById('trailer-btn')?.addEventListener('click', () => {
    alert("Trailer feature would open here");
});

document.getElementById('watch-btn')?.addEventListener('click', () => {
    alert("Where to watch feature would show streaming platforms here");
});

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log("ShowMe initialized");
    
    // Назначаем обработчики
    const searchButton = document.getElementById('search-button');
    const refineButton = document.getElementById('refine-button');
    const languageSelect = document.getElementById('language-select');
    const popularLink = document.querySelector('.nav-links a[data-key="popular"]');
    const homeLink = document.getElementById('home-link');
    
    if (searchButton) {
        searchButton.addEventListener('click', performSearch);
        console.log("Search button event listener added");
    }
    
    if (refineButton) {
        refineButton.addEventListener('click', performRefinedSearch);
        console.log("Refine button event listener added");
    }
    
    if (languageSelect) {
        languageSelect.addEventListener('change', changeLanguage);
        console.log("Language selector event listener added");
    }
    
    if (popularLink) {
        popularLink.addEventListener('click', function(e) {
            e.preventDefault();
            loadPopularMovies();
        });
        console.log("Popular link event listener added");
    }
    
    if (homeLink) {
        homeLink.addEventListener('click', function(e) {
            e.preventDefault();
            goHome();
        });
    }
    
    // Обработчики для примеров поиска
    document.querySelectorAll('.example-tag').forEach(tag => {
        tag.addEventListener('click', () => {
            mainSearch.value = tag.textContent;
            performSearch();
        });
    });
    
    // Обработчики для популярных запросов
    document.querySelectorAll('.query-card').forEach(card => {
        card.addEventListener('click', () => {
            mainSearch.value = card.getAttribute('data-query');
            performSearch();
        });
    });
    
    // Инициализация языка
    updateTextContent();
});

console.log("Script.js loaded successfully!");