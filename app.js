// import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
// import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-analytics.js";

// Firebase Configuration (New Project: scl-quran)
const firebaseConfig = {
    apiKey: "AIzaSyCHmCfiIVKtLclnUJgsEx8ZnAq2p4v1AMk",
    authDomain: "sancakuran.firebaseapp.com",
    projectId: "sancakuran",
    storageBucket: "sancakuran.firebasestorage.app",
    messagingSenderId: "875975613563",
    appId: "1:875975613563:web:0f52fc6aa50c1da03b96de",
    measurementId: "G-SCLZHMDVS4"
};

// Initialize Firebase (Sadece sunucuda veya CDN ile çalışır, yerel dosya açılışı için devredışı bırakıldı)
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
// console.log("Firebase initialized successfully for Sancakuran");

// State management
const surahNamesTr = {
    1: "Fatiha", 2: "Bakara", 3: "Ali İmran", 4: "Nisa", 5: "Maide", 6: "Enam", 7: "Araf", 8: "Enfal",
    9: "Tevbe", 10: "Yunus", 11: "Hud", 12: "Yusuf", 13: "Rad", 14: "İbrahim", 15: "Hicr", 16: "Nahl",
    17: "İsra", 18: "Kehf", 19: "Meryem", 20: "Taha", 21: "Enbiya", 22: "Hac", 23: "Müminun", 24: "Nur",
    25: "Furkan", 26: "Şuara", 27: "Neml", 28: "Kasas", 29: "Ankebut", 30: "Rum", 31: "Lokman", 32: "Secde",
    33: "Ahzab", 34: "Sebe", 35: "Fatır", 36: "Yasin", 37: "Saffat", 38: "Sad", 39: "Zümer", 40: "Mümin",
    41: "Fussilet", 42: "Şura", 43: "Zuhruf", 44: "Duhan", 45: "Casiye", 46: "Ahkaf", 47: "Muhammed", 48: "Fetih",
    49: "Hucurat", 50: "Kaf", 51: "Zariyat", 52: "Tur", 53: "Necm", 54: "Kamer", 55: "Rahman", 56: "Vakıa",
    57: "Hadid", 58: "Mücadele", 59: "Haşr", 60: "Mümtehine", 61: "Saf", 62: "Cuma", 63: "Münafikun", 64: "Teğabun",
    65: "Talak", 66: "Tahrim", 67: "Mülk", 68: "Kalem", 69: "Hakka", 70: "Mearic", 71: "Nuh", 72: "Cin",
    73: "Müzzemmil", 74: "Müddessir", 75: "Kıyamet", 76: "İnsan", 77: "Mürselat", 78: "Nebe", 79: "Naziat", 80: "Abese",
    81: "Tekvir", 82: "İnfitar", 83: "Mutaffifin", 84: "İnşikak", 85: "Buruc", 86: "Tarık", 87: "Ala", 88: "Gaşiye",
    89: "Fecr", 90: "Beled", 91: "Şems", 92: "Leyl", 93: "Duha", 94: "İnşirah", 95: "Tin", 96: "Alak",
    97: "Kadir", 98: "Beyyine", 99: "Zilzal", 100: "Adiyat", 101: "Karia", 102: "Tekasür", 103: "Asr", 104: "Hümeze",
    105: "Fil", 106: "Kureyş", 107: "Maun", 108: "Kevser", 109: "Kafirun", 110: "Nasr", 111: "Tebbet", 112: "İhlas",
    113: "Felak", 114: "Nas"
};

const state = {
    surahs: [],
    currentSurah: null,
    currentAyahs: [],
    currentAyahIndex: 0,
    isPlaying: false,
    isPlayingMeal: false,
    showTranslation: true,
    theme: 'dark',
    bookmarks: JSON.parse(localStorage.getItem('bookmarks') || '[]'),
    activeSection: 'surah-list-section'
};

// Selectors
const surahGrid = document.getElementById('surah-grid');
const surahSearch = document.getElementById('surah-search');
const sections = {
    'surah-list-section': document.getElementById('surah-list-section'),
    'elif-ba-section': document.getElementById('elif-ba-section'),
    'bookmarks-section': document.getElementById('bookmarks-section'),
    'reading-section': document.getElementById('reading-section')
};
const ayahContainer = document.getElementById('ayah-container');
const bookmarksContainer = document.getElementById('bookmarks-container');
const elifBaGrid = document.getElementById('elif-ba-grid');
const backToListBtn = document.getElementById('back-to-list');
const themeToggle = document.getElementById('theme-toggle');
const toggleTranslationBtn = document.getElementById('toggle-translation');
const audioPlayer = document.getElementById('audio-player');
const mainAudio = document.getElementById('main-audio');
const btnPlayPause = document.getElementById('btn-play-pause');
const progressBar = document.getElementById('progress-bar');
const currentSurahName = document.getElementById('current-surah-name');
const currentSurahDesc = document.getElementById('current-surah-desc');
const tefsirModal = document.getElementById('tefsir-modal');

// API URLs
const BASE_URL = 'https://api.alquran.cloud/v1';

// Elif Ba Data
const letters = [
    { ar: 'ا', tr: 'Elif', type: 'bold' }, { ar: 'ب', tr: 'Be', type: 'thin' }, { ar: 'ت', tr: 'Te' }, { ar: 'ث', tr: 'Se', type: 'peltek' },
    { ar: 'ج', tr: 'Cim', type: 'bold' }, { ar: 'ح', tr: 'Ha', type: 'thin' }, { ar: 'خ', tr: 'Hı', type: 'bold' }, { ar: 'د', tr: 'Dal', type: 'thin' },
    { ar: 'ذ', tr: 'Zel', type: 'peltek' }, { ar: 'ر', tr: 'Re', type: 'bold' }, { ar: 'ز', tr: 'Ze', type: 'thin' }, { ar: 'س', tr: 'Sin' },
    { ar: 'ش', tr: 'Şın', type: 'bold' }, { ar: 'ص', tr: 'Sad' }, { ar: 'ض', tr: 'Dad' }, { ar: 'ط', tr: 'Tı' },
    { ar: 'ظ', tr: 'Zı', type: 'peltek-bold' }, { ar: 'ع', tr: 'Ayın', type: 'thin' }, { ar: 'غ', tr: 'Ğayın', type: 'bold' }, { ar: 'ف', tr: 'Fe', type: 'thin' },
    { ar: 'ق', tr: 'Kaf', type: 'bold' }, { ar: 'ك', tr: 'Kef', type: 'thin' }, { ar: 'ل', tr: 'Lam' }, { ar: 'م', tr: 'Mim' },
    { ar: 'ن', tr: 'Nun' }, { ar: 'و', tr: 'Vav' }, { ar: 'ه', tr: 'He' }, { ar: 'ي', tr: 'Ye' }
];

const lessons = {
    cezm: [
        { ar: 'اَبْ', tr: 'Eb' }, { ar: 'اَتْ', tr: 'Et' }, { ar: 'اَثْ', tr: 'Es' },
        { ar: 'اَجْ', tr: 'Ec' }, { ar: 'اَحْ', tr: 'Eh' }, { ar: 'اَخْ', tr: 'Eh' },
        { ar: 'اَدْ', tr: 'Ed' }, { ar: 'اَذْ', tr: 'Ez' }, { ar: 'اَرْ', tr: 'Er' },
        { ar: 'اَزْ', tr: 'Ez' }, { ar: 'اَسْ', tr: 'Es' }, { ar: 'اَشْ', tr: 'Eş' },
        { ar: 'اَصْ', tr: 'Es' }, { ar: 'اَضْ', tr: 'Ed' }, { ar: 'اَطْ', tr: 'Et' }
    ],
    sedde: [
        { ar: 'اَبَّ', tr: 'Ebbe' }, { ar: 'اَتَّ', tr: 'Ette' }, { ar: 'اَثَّ', tr: 'Esse' },
        { ar: 'اَجَّ', tr: 'Ecce' }, { ar: 'اَحَّ', tr: 'Ehha' }, { ar: 'اَخَّ', tr: 'Ehha' },
        { ar: 'اَدَّ', tr: 'Edde' }, { ar: 'اَذَّ', tr: 'Ezze' }, { ar: 'اَرَّ', tr: 'Erra' }
    ],
    med: [
        { ar: 'بَا', tr: 'Baa' }, { ar: 'بِي', tr: 'Bii' }, { ar: 'بُو', tr: 'Buu' },
        { ar: 'تَا', tr: 'Taa' }, { ar: 'تِي', tr: 'Tii' }, { ar: 'تُو', tr: 'Tuu' },
        { ar: 'ثَا', tr: 'Saa' }, { ar: 'ثِي', tr: 'Sii' }, { ar: 'ثُو', tr: 'Suu' }
    ],
    tenvin: [
        { ar: 'بًا', tr: 'Ben' }, { ar: 'بٍ', tr: 'Bin' }, { ar: 'بٌ', tr: 'Bun' },
        { ar: 'تًا', tr: 'Ten' }, { ar: 'تٍ', tr: 'Tin' }, { ar: 'تٌ', tr: 'Tun' },
        { ar: 'ثًا', tr: 'Sen' }, { ar: 'ثٍ', tr: 'Sin' }, { ar: 'ثٌ', tr: 'Sun' }
    ]
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    fetchSurahs();
    updateLastReadUI();
    renderElifBa();
    setupEventListeners();
    
    // Windows/Edge online (Natural) sesleri asenkron yüklenir. Sayfa açılırken bunları arka planda indirmesi için tarayıcıyı uyarıyoruz:
    if ('speechSynthesis' in window) {
        window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
        window.speechSynthesis.getVoices(); // İlk tetikleme
    }
});

// Global functions
// (Eskiden type="module" olduğu için bunları window objesine atıyordun,
// artık doğrudan çalışacakları için buna gerek yok.)
function setupEventListeners() {
    // Bottom Nav
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            const sectionId = item.getAttribute('data-section');
            switchSection(sectionId);
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });


    surahSearch.addEventListener('input', (e) => {
        const term = e.target.value.toLocaleLowerCase('tr');
        const filtered = state.surahs.filter(s => {
            const trName = (surahNamesTr[s.number] || '').toLocaleLowerCase('tr');
            return s.englishName.toLowerCase().includes(term) ||
                s.name.includes(term) ||
                trName.includes(term);
        });
        renderSurahs(filtered);
    });

    // Back button
    backToListBtn.addEventListener('click', () => {
        switchSection('surah-list-section');
        stopAudio();
    });

    // Theme toggle
    themeToggle.addEventListener('click', () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        document.body.setAttribute('data-theme', state.theme);
    });

    // Reading modes toggle
    const readingModeSelect = document.getElementById('reading-mode-select');
    if(readingModeSelect) {
        readingModeSelect.addEventListener('change', (e) => {
            ayahContainer.className = 'ayah-container ' + 'reading-mode-' + e.target.value;
        });
    }

    // Translation toggle
    toggleTranslationBtn.addEventListener('click', () => {
        state.showTranslation = !state.showTranslation;
        toggleTranslationBtn.classList.toggle('active', !state.showTranslation);
        document.querySelectorAll('.translation-text').forEach(el => {
            el.style.display = state.showTranslation ? 'block' : 'none';
        });
    });

    // Modal close
    document.querySelector('.close-modal').onclick = () => tefsirModal.style.display = 'none';
    window.onclick = (e) => { if (e.target == tefsirModal) tefsirModal.style.display = 'none'; };

    // Audio controls
    btnPlayPause.onclick = togglePlay;
    mainAudio.ontimeupdate = () => {
        progressBar.style.width = `${(mainAudio.currentTime / mainAudio.duration) * 100}%`;
    };
    mainAudio.onended = () => {
        if (!state.isPlayingMeal) playNextAyah();
    };
    document.getElementById('next-ayah').onclick = () => { state.isPlayingMeal ? playNextMeal() : playNextAyah(); };
    document.getElementById('prev-ayah').onclick = () => { state.isPlayingMeal ? playPrevMeal() : playPrevAyah(); };
    document.getElementById('close-player').onclick = stopAudio;

    // Elif Ba Tabs
    document.querySelectorAll('.elif-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.elif-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(`tab-${tab.dataset.tab}`).classList.add('active');
        });
    });
}

function switchSection(sectionId) {
    Object.values(sections).forEach(s => s.classList.remove('active'));
    sections[sectionId].classList.add('active');
    state.activeSection = sectionId;
    if (sectionId === 'bookmarks-section') renderBookmarks();
}

async function fetchSurahs() {
    try {
        const response = await fetch(`${BASE_URL}/surah`);
        const data = await response.json();
        state.surahs = data.data;
        renderSurahs(state.surahs);
    } catch (err) {
        console.error(err);
    }
}



function renderSurahs(surahs) {
    surahGrid.innerHTML = surahs.map(s => {
        const trName = surahNamesTr[s.number] || s.englishName;
        return `
        <div class="surah-card" onclick="loadSurah(${s.number})">
            <div class="surah-number">${s.number}</div>
            <div class="surah-info">
                <span class="surah-name-tr">${trName} Suresi</span>
                <span class="surah-meta">${s.numberOfAyahs} Ayet • ${s.revelationType === 'Meccan' ? 'Mekke' : 'Medine'}</span>
            </div>
            <div class="surah-name-ar">${s.name}</div>
        </div>
    `}).join('');
}

async function loadSurah(num) {
    switchSection('reading-section');
    ayahContainer.innerHTML = '<div class="loading-state"><div class="loader"></div><p>Ayetler yükleniyor...</p></div>';
    try {
        const [ar, tr] = await Promise.all([
            fetch(`${BASE_URL}/surah/${num}/quran-uthmani`).then(r => r.json()),
            fetch(`${BASE_URL}/surah/${num}/tr.diyanet`).then(r => r.json())
        ]);
        state.currentSurah = ar.data;
        state.currentAyahs = ar.data.ayahs.map((a, i) => ({ ...a, translation: tr.data.ayahs[i].text }));

        const trName = surahNamesTr[ar.data.number] || ar.data.englishName;
        currentSurahName.innerText = `${trName} Suresi`;
        currentSurahDesc.innerText = `${ar.data.numberOfAyahs} Ayet • ${ar.data.revelationType === 'Meccan' ? 'Mekke' : 'Medine'}`;

        renderAyahs();
        localStorage.setItem('lastRead', JSON.stringify({ number: num, name: trName }));
        updateLastReadUI();
    } catch (err) {
        console.error(err);
        ayahContainer.innerHTML = '<p class="error">Ayetler yüklenirken bir hata oluştu.</p>';
    }
}

function renderAyahs() {
    ayahContainer.innerHTML = state.currentAyahs.map((a, i) => {
        const isBookmarked = state.bookmarks.some(b => b.surah === state.currentSurah.number && b.ayah === a.numberInSurah);
        const hasSajda = a.sajda && a.sajda !== false;
        const sajdaLabel = hasSajda ? '<span class="sajda-badge"><i class="fa-solid fa-person-praying"></i> Secde Ayeti</span>' : '';
        
        return `
        <div class="ayah-card" id="ayah-${i}">
            <div class="ayah-header">
                <span class="ayah-ref">${state.currentSurah.number}:${a.numberInSurah} ${sajdaLabel}</span>
                <div class="ayah-actions">
                    <button class="ayah-action-btn" onclick="showTefsir(${state.currentSurah.number}, ${a.numberInSurah})">
                        <i class="fa-solid fa-circle-info"></i> Tefsir
                    </button>
                    <button class="ayah-action-btn ${isBookmarked ? 'active' : ''}" onclick="toggleBookmark(${i})">
                        <i class="fa-solid fa-bookmark"></i> ${isBookmarked ? 'Kaydedildi' : 'Kaydet'}
                    </button>
                    <button class="ayah-action-btn" onclick="playAyah(${i})">
                        <i class="fa-solid fa-play"></i> Dinle
                    </button>
                    <button class="ayah-action-btn" onclick="speakTranslation(${i})">
                        <i class="fa-solid fa-volume-high"></i> Meal Dinle
                    </button>
                </div>
            </div>
            <div class="arabic-text">${a.text}</div>
            <div class="translation-text">${a.translation}</div>
        </div>
    `}).join('');
}

async function showTefsir(sNum, aNum) {
    tefsirModal.style.display = 'block';

    // Setup Modal Content with Tabs
    document.getElementById('modal-ayah-title').innerText = `Tefsir: ${sNum}:${aNum}`;
    const content = document.getElementById('modal-tefsir-text');

    // Initial Load State
    content.innerHTML = `
        <div class="tefsir-tabs">
            <button class="tefsir-tab active" onclick="switchTefsirTab('meal')">Özet (Meal)</button>
            <button class="tefsir-tab" onclick="switchTefsirTab('diyanet')">Diyanet (Detaylı)</button>
            <button class="tefsir-tab" onclick="switchTefsirTab('kuranmeali')">Karşılaştırmalı</button>
        </div>
        <div id="tefsir-pane-meal" class="tefsir-pane active">
            <div class="loader"></div>
        </div>
        <div id="tefsir-pane-diyanet" class="tefsir-pane"></div>
        <div id="tefsir-pane-kuranmeali" class="tefsir-pane"></div>
    `;

    // Fetch Meal Data
    try {
        const res = await fetch(`https://api.alquran.cloud/v1/ayah/${sNum}:${aNum}/tr.yazir`);
        const data = await res.json();
        const paneMeal = document.getElementById('tefsir-pane-meal');
        paneMeal.innerHTML = `
            <div class="tefsir-content">
                <div class="tefsir-source">Elmalılı Hamdi Yazır</div>
                <p class="tefsir-text">${data.data.text}</p>
                <div class="tefsir-info-box">
                    <i class="fa-solid fa-triangle-exclamation"></i>
                    <p>Tam tefsir metni teknik kısıtlamalar nedeniyle doğrudan görüntülenememektedir. Detaylı açıklama için yukarıdaki <strong>Diyanet (Detaylı)</strong> sekmesini kullanabilirsiniz.</p>
                </div>
            </div>
        `;
    } catch (err) {
        document.getElementById('tefsir-pane-meal').innerHTML = '<p class="error">İçerik yüklenemedi.</p>';
    }

    // Setup Iframes for other tabs (Lazy load)
    // Diyanet URL
    const diyanetUrl = `https://kuran.diyanet.gov.tr/tefsir/${state.currentSurah.englishName}-suresi/${sNum}/${aNum}-ayet-tefsiri`;
    // KuranMeali URL
    const kuranMealiUrl = `https://www.kuranmeali.com/AyetKarsilastirma.php?sure=${sNum}&ayet=${aNum}`;

    window.tefsirUrls = { diyanet: diyanetUrl, kuranmeali: kuranMealiUrl };
}

window.switchTefsirTab = async (tabName) => {
    // Update Tabs
    document.querySelectorAll('.tefsir-tab').forEach(t => t.classList.remove('active'));
    // Simple find matching button
    Array.from(document.querySelectorAll('.tefsir-tab')).find(b => b.innerText.toLowerCase().includes(tabName === 'meal' ? 'özet' : (tabName === 'diyanet' ? 'diyanet' : 'karşılaştırmalı'))).classList.add('active');

    // Update Panes
    document.querySelectorAll('.tefsir-pane').forEach(p => p.classList.remove('active'));
    const targetPane = document.getElementById(`tefsir-pane-${tabName}`);
    targetPane.classList.add('active');

    // Load Content if empty
    if (!targetPane.innerHTML || targetPane.innerHTML === '<div class="loader"></div>') {
        targetPane.innerHTML = `<div class="loader"></div>`;
        const url = window.tefsirUrls[tabName];

        if (tabName === 'diyanet') {
            try {
                // Use a CORS proxy to fetch Diyanet content directly
                // Note: We use a public proxy for demonstration. In production, a dedicated backend is better.
                const proxyUrl = 'https://api.allorigins.win/raw?url=' + encodeURIComponent(url);
                const response = await fetch(proxyUrl);
                if (!response.ok) throw new Error('Network response was not ok');
                const html = await response.text();

                // Parse the HTML to extract only the Tafsir text
                const parser = new DOMParser();
                const doc = parser.parseFromString(html, 'text/html');

                // Diyanet structure usually has content in specific divs. 
                // Based on analysis, text is often in a container or just paragraphs.
                // We will extract paragraphs from the main content area if possible.
                // The 'read_url_content' showed text directly under headers.
                // Let's try to find a container with class 'text-justify' or similar which Diyanet often uses,
                // or just extract p tags from the main article.

                // Helper to clean scripts and styles
                const cleanContent = (element) => {
                    element.querySelectorAll('script, style, .bread-crumb, .page-navigation').forEach(el => el.remove());
                    return element.innerHTML;
                };

                let contentHtml = '';
                // Try to find the specific content container (this selector is a guess based on common Diyanet structure, fallback to general)
                const specificContent = doc.querySelector('.tefsir-metni') || doc.querySelector('.text-justify') || doc.querySelector('article');

                if (specificContent) {
                    contentHtml = cleanContent(specificContent);
                } else {
                    // Fallback: extract all paragraphs from the body excluding nav/footer
                    const pTags = doc.querySelectorAll('main p, article p, .container p');
                    if (pTags.length > 0) {
                        contentHtml = Array.from(pTags).map(p => p.outerHTML).join('');
                    } else {
                        throw new Error('Content format not recognized');
                    }
                }

                targetPane.innerHTML = `
                    <div class="diyanet-text-content">
                        <h3>Diyanet İşleri Başkanlığı Tefsiri</h3>
                        ${contentHtml}
                        <br>
                        <small>Kaynak: <a href="${url}" target="_blank">kuran.diyanet.gov.tr</a></small>
                    </div>
                `;

            } catch (error) {
                console.error('Proxy fetch failed:', error);
                // Fallback to Iframe if direct fetch fails (CORS or proxy issues)
                targetPane.innerHTML = `
                    <div class="iframe-container">
                        <iframe src="${url}" id="iframe-${tabName}" title="${tabName}" allowfullscreen></iframe>
                         <div class="iframe-fallback" style="display:block">
                            <p>Doğrudan metin yüklenemedi (CORS/Proxy Hatası). Orijinal site gösteriliyor.</p>
                            <a href="${url}" target="_blank" class="fallback-btn">Tarayıcıda Aç</a>
                        </div>
                    </div>
                `;
            }
        } else if (tabName === 'kuranmeali') {
            // KuranMeali still uses iframe as it is a comparison tool better viewed in original layout
            targetPane.innerHTML = `
                <div class="iframe-container">
                    <iframe src="${url}" id="iframe-${tabName}" title="${tabName}" allowfullscreen></iframe>
                </div>
            `;
        }
    }
};

function toggleBookmark(idx) {
    const a = state.currentAyahs[idx];
    const trName = surahNamesTr[state.currentSurah.number] || state.currentSurah.englishName; // Türkçe isim ata
    const b = { surah: state.currentSurah.number, surahName: trName, ayah: a.numberInSurah, textAr: a.text, textTr: a.translation };
    const existing = state.bookmarks.findIndex(x => x.surah === b.surah && x.ayah === b.ayah);
    if (existing > -1) state.bookmarks.splice(existing, 1);
    else state.bookmarks.push(b);
    localStorage.setItem('bookmarks', JSON.stringify(state.bookmarks));
    renderAyahs();
}

function renderBookmarks() {
    if (state.bookmarks.length === 0) {
        bookmarksContainer.innerHTML = '<div class="empty-state">Henüz kaydedilmiş bir ayet yok.</div>';
        return;
    }
    bookmarksContainer.innerHTML = state.bookmarks.map(b => {
        // Eski kayıtlarda ingilizce kaldıysa dinamik düzelt
        const displayTrName = surahNamesTr[b.surah] || b.surahName;
        return `
        <div class="ayah-card">
            <div class="ayah-header">
                <span class="ayah-ref">${displayTrName} Suresi ${b.surah}:${b.ayah}</span>
            </div>
            <div class="arabic-text">${b.textAr}</div>
            <div class="translation-text">${b.textTr}</div>
        </div>
    `}).join('');
}

function renderElifBa() {
    elifBaGrid.innerHTML = letters.map(l => `
        <div class="letter-card" onclick="playArabicText('${l.ar}', '${l.tr}')">
            <span class="letter-ar">${l.ar}</span>
            <span class="letter-tr">${l.tr}</span>
        </div>
    `).join('');

    renderForms();
    loadLesson('cezm');
}

function renderForms() {
    const container = document.getElementById('forms-grid');
    if (!container) return;

    container.innerHTML = letters.map(l => {
        const zwj = '\u200D';
        return `
        <div class="form-row">
            <div class="form-letter" onclick="playArabicText('${l.ar}', '${l.tr}')">
                <span class="form-label">Yalın</span>
                <span class="form-ar">${l.ar}</span>
            </div>
            <div class="form-letter" onclick="playArabicText('${l.ar}', '${l.tr}')">
                <span class="form-label">Başta</span>
                <span class="form-ar">${l.ar + zwj}</span>
            </div>
            <div class="form-letter" onclick="playArabicText('${l.ar}', '${l.tr}')">
                <span class="form-label">Ortada</span>
                <span class="form-ar">${zwj + l.ar + zwj}</span>
            </div>
            <div class="form-letter" onclick="playArabicText('${l.ar}', '${l.tr}')">
                <span class="form-label">Sonda</span>
                <span class="form-ar">${zwj + l.ar}</span>
            </div>
            <div class="form-info">${l.tr}</div>
        </div>
    `}).join('');
}

function loadLesson(type) {
    // Update active button
    document.querySelectorAll('.lesson-btn').forEach(b => b.classList.remove('active'));
    // Find button with onclick containing type (a bit hacky but works for simple onclicks)
    const btn = Array.from(document.querySelectorAll('.lesson-btn')).find(b => b.getAttribute('onclick').includes(type));
    if (btn) btn.classList.add('active');

    const container = document.getElementById('hareke-grid');
    if (!container || !lessons[type]) return;

    container.innerHTML = lessons[type].map(l => `
        <div class="lesson-card" onclick="playArabicText('${l.ar}', '${l.tr}')">
            <span class="lesson-ar">${l.ar}</span>
            <span class="lesson-tr">${l.tr}</span>
        </div>
    `).join('');
}

// Yeni Nesil AI Arapça okuma motoru
function playArabicText(arText, trText) {
    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
    }
    
    let voices = window.speechSynthesis.getVoices();
    const arabicVoices = voices.filter(v => v.lang.includes('ar'));
    
    // Eğer cihazda Arapça ses destekleniyorsa
    if (arabicVoices.length > 0) {
        const utterance = new SpeechSynthesisUtterance(arText);
        utterance.lang = 'ar-SA';
        utterance.rate = 0.5; // Elif ba olduğu için çok yavaş okunmalı
        
        const naturalVoice = arabicVoices.find(v => v.name.toLowerCase().includes('natural') || v.name.toLowerCase().includes('online'));
        utterance.voice = naturalVoice || arabicVoices[0];
        window.speechSynthesis.speak(utterance);
    } else {
        // AKILLI ÇÖZÜM: Arapça (ar-SA) sesi cihazda/telefonda KURULU DEĞİLSE
        // Sessizce çökmek yerine, Türkçe ses asistanını uyanık tutup "trText" (Okunuş) metnini Türkçe aksanıyla konuşturuyoruz.
        // Yani "ا" harfini Arapçayla değil, Türkçe yapay zekayla "Elif" diye seslendirtiyoruz.
        const fallbackUtterance = new SpeechSynthesisUtterance(trText);
        fallbackUtterance.lang = 'tr-TR';
        fallbackUtterance.rate = 0.8;
        window.speechSynthesis.speak(fallbackUtterance);
    }
}


// Audio Player Functions
function playAyah(idx) {
    state.currentAyahIndex = idx;
    const a = state.currentAyahs[idx];
    mainAudio.src = `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${a.number}.mp3`;
    mainAudio.play();
    state.isPlaying = true;
    audioPlayer.classList.add('active');
    btnPlayPause.innerHTML = '<i class="fa-solid fa-pause"></i>';
    document.getElementById('player-ayah-number').innerText = `${state.currentSurah.number}:${a.numberInSurah}`;
    document.getElementById('player-ayah-text').innerText = a.translation;
    highlightAyah(idx);
}

function highlightAyah(idx) {
    document.querySelectorAll('.ayah-card').forEach(c => c.style.background = 'none');
    const el = document.getElementById(`ayah-${idx}`);
    if (el) {
        el.style.background = 'rgba(46,125,50,0.1)';
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

function togglePlay() {
    if (state.isPlaying) {
        if (state.isPlayingMeal) window.speechSynthesis.pause(); else mainAudio.pause();
    } else {
        if (state.isPlayingMeal) window.speechSynthesis.resume(); else mainAudio.play();
    }
    state.isPlaying = !state.isPlaying;
    btnPlayPause.innerHTML = state.isPlaying ? '<i class="fa-solid fa-pause"></i>' : '<i class="fa-solid fa-play"></i>';
}

function playNextAyah() {
    if (state.currentAyahIndex < state.currentAyahs.length - 1) playAyah(state.currentAyahIndex + 1); else stopAudio();
}

function playPrevAyah() {
    if (state.currentAyahIndex > 0) playAyah(state.currentAyahIndex - 1);
}

function playNextMeal() {
    if (state.currentAyahIndex < state.currentAyahs.length - 1) speakTranslation(state.currentAyahIndex + 1); else stopAudio();
}

function playPrevMeal() {
    if (state.currentAyahIndex > 0) speakTranslation(state.currentAyahIndex - 1);
}

function stopAudio() {
    mainAudio.pause();
    window.speechSynthesis.cancel();
    state.isPlaying = false;
    state.isPlayingMeal = false;
    audioPlayer.classList.remove('active');
}

function speakTranslation(idx) {
    stopAudio(); 
    const a = state.currentAyahs[idx];
    const textToSpeak = a.translation.replace(/<[^>]+>/g, '');
    
    // UI Player Update
    state.currentAyahIndex = idx;
    state.isPlaying = true;
    state.isPlayingMeal = true;
    
    audioPlayer.classList.add('active');
    btnPlayPause.innerHTML = '<i class="fa-solid fa-pause"></i>';
    document.getElementById('player-ayah-number').innerText = `Meal Okunuyor (${state.currentSurah.number}:${a.numberInSurah})`;
    document.getElementById('player-ayah-text').innerText = textToSpeak;
    highlightAyah(idx);
    
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = 'tr-TR';
    utterance.rate = 0.95; 
    
    let voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) {
        setTimeout(() => speakTranslation(idx), 200);
        return;
    }
    
    const turkishVoices = voices.filter(v => v.lang.includes('tr'));
    if (turkishVoices.length > 0) {
        const naturalVoice = turkishVoices.find(v => v.name.toLowerCase().includes('natural') || v.name.toLowerCase().includes('online'));
        const googleVoice = turkishVoices.find(v => v.name.toLowerCase().includes('google'));
        utterance.voice = naturalVoice || googleVoice || turkishVoices[0];
    }
    
    // Auto-play next meal section
    utterance.onend = () => {
        // Only auto-play if we weren't just manually stopped
        if (state.isPlaying && state.isPlayingMeal) {
            playNextMeal();
        }
    };
    
    window.speechSynthesis.speak(utterance);
}

function updateLastReadUI() {
    const lr = JSON.parse(localStorage.getItem('lastRead'));
    if (lr && document.getElementById('quick-stats')) {
        document.getElementById('quick-stats').innerHTML = `
            <div class="last-read-card" onclick="loadSurah(${lr.number})">
                <i class="fa-solid fa-history"></i>
                <div><span>Son Okunan</span><strong>${lr.name}</strong></div>
            </div>
        `;
    }
}
