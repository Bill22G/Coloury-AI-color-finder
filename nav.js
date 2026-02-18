
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('navToggle');
    const links = document.querySelector('.nav-links');

    if (toggle && links) {
        toggle.addEventListener('click', () => {
            links.classList.toggle('open');
            toggle.classList.toggle('open');
        });

        links.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                links.classList.remove('open');
                toggle.classList.remove('open');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (links.classList.contains('open') &&
                !links.contains(e.target) &&
                !toggle.contains(e.target)) {
                links.classList.remove('open');
                toggle.classList.remove('open');
            }
        });

        const langToggle = document.createElement('button');
        langToggle.className = 'lang-toggle';
        langToggle.innerHTML = '<span class="lang-opt" data-lang="id">ID</span> | <span class="lang-opt" data-lang="en">EN</span>';
        langToggle.onclick = toggleLanguage;
        links.appendChild(langToggle);

        const savedLang = localStorage.getItem('coloury_lang') || 'id';
        setLanguage(savedLang);
    }
});

const TRANSLATIONS = {
    id: {
        nav_home: "Home",
        nav_search: "Cari Warna",
        nav_random: "Random",
        nav_palette: "Palet",
        nav_extract: "Ekstrak Foto",

        hero_title: "Temukan Warna Sempurna dengan AI",
        hero_desc: "Eksplorasi jutaan kombinasi warna, cari berdasarkan suasana, atau ekstrak palet dari foto favoritmu.",
        btn_start: "Mulai Cari Warna",
        btn_random_hero: "Warna Random",

        feat_complete_title: "Fitur Lengkap",
        feat_search_title: "Cari Warna AI",
        feat_search_desc: "Ketik nama, deskripsi, atau suasana warna yang kamu inginkan. AI akan menemukan warna yang paling cocok.",
        feat_random_title: "Random Generator",
        feat_random_desc: "Dapatkan warna random dari 200+ warna dalam database. Temukan inspirasi warna baru setiap klik.",
        feat_palette_title: "Palet Harmonis",
        feat_palette_desc: "Masukkan warna dan dapatkan 7 warna harmonis termasuk komplementer, analog, triadik, dan variasi kecerahan.",
        feat_extract_title: "Ekstrak dari Foto",
        feat_extract_desc: "Upload foto dan ekstrak 7 warna dominan secara otomatis menggunakan algoritma AI k-means clustering.",

        showcase_title: "Warna Populer",
        showcase_desc: "Jelajahi warna-warna yang sedang tren saat ini",
        showcase_codes_title: "Kode Warna Lengkap",
        showcase_codes_desc: "Setiap warna tersedia dalam format HEX, RGB, HSL, dan CMYK — siap disalin dengan satu klik.",

        feat_advanced_title: "Palet Pilihan (Advanced)",
        feat_advanced_desc: "Koleksi palet warna profesional yang dikurasi khusus untuk berbagai kebutuhan desain.",

        page_search_title: "Cari Warna",
        page_search_desc: "Ketik nama warna, deskripsi, atau suasana yang kamu inginkan. AI akan menemukan warna yang cocok.",
        search_placeholder: "Coba 'sunset orange', 'lavender haze', 'tenang'...",
        mode_normal: "Cari Warna",
        mode_ai: "AI Referensi",
        preview_title: "Preview Warna",
        codes_title: "Kode Warna",
        adjust_title: "Atur Kecerahan & Kepekatan",
        harmony_title: "Palet Warna Harmonis",
        harmony_desc: "7 warna yang cocok dengan warna pilihanmu",
        no_results: "Warna tidak ditemukan. Coba kata kunci lain.",

        lbl_search_results: "Hasil Pencarian",
        lbl_search_hint: "Klik warna untuk melihat detail · Hover untuk kode HEX",
        lbl_try: "Coba:",
        lbl_colors_count: "{count} warna",

        page_random_title: "Random Warna",
        page_random_desc: "Klik tombol untuk mendapatkan warna acak beserta palet warna yang selaras dengannya.",
        click_start: "Klik tombol untuk mulai",
        btn_random_new: "Acak Warna Baru",
        lbl_harmony: "Warna Selaras:",
        lbl_try: "Coba:",

        // Search chips
        schip_red: "merah",
        schip_warm: "hangat",
        schip_pastel: "pastel",
        schip_darkblue: "biru tua",
        schip_sunset: "senja",
        schip_romantic: "romantis",
        schip_neon: "neon",
        schip_ocean: "lautan",
        schip_forest: "hutan",
        history_title: "Riwayat Random",
        history_desc: "Warna-warna yang sudah kamu acak",
        empty_history: "Belum ada riwayat",

        page_palette_title: "Palet Warna",
        page_palette_desc: "Masukkan warna dasar dan dapatkan 7 palet harmonis beserta atur kecerahan & kepekatan.",
        lbl_input_color: "Masukkan Warna",
        input_placeholder: "Nama warna atau kode HEX (#ff6347)...",
        lbl_brightness: "Kecerahan (Brightness)",
        lbl_saturation: "Kepekatan (Saturation)",
        palette_grid_title: "7 Palet Warna Harmonis",
        palette_grid_desc: "Klik warna untuk menyalin kodenya",

        page_extract_title: "Ekstrak Warna dari Foto",
        page_extract_desc: "Upload foto untuk memindai dan mengekstrak palet warna dominan menggunakan AI.",
        upload_text: "Seret & lepas foto di sini",
        upload_subtext: "atau klik untuk memilih file",
        extracted_title: "Warna yang Ditemukan",
        extracted_desc: "7 warna dominan yang diambil dari foto — klik untuk menyalin",
        selected_title: "Warna Terpilih",

        footer_text: "Kita selalu melakukan update untuk warna bervariasi",
        footer_credit: "Created by BillG",

        logo_alt: "Logo Coloury",
        toast_copied: "Disalin!",
        toast_generated: "Warna baru dihasilkan!",
        toast_palette_created: 'Palet untuk "{name}" dibuat!',
        toast_color_selected: "Warna {color} dipilih sebagai warna dasar!",
        toast_extracted: "Warna {color} dipilih dari foto!",

        // Dynamic Strings & Labels
        lbl_complementary: "Komplementer",
        lbl_analog_plus: "Analog +30°",
        lbl_analog_minus: "Analog -30°",
        lbl_triadic: "Triadik",
        lbl_split_comp: "Split Komplemen",
        lbl_lighter: "Lebih Terang",
        lbl_darker: "Lebih Gelap",
        lbl_exact: "Tepat",
        lbl_hex: "Kode HEX",
        lbl_ai_match: "AI Match",
        lbl_ai_mood: "AI Mood",
        lbl_similar: "Mirip",
        lbl_fuzzy: "Fuzzy",
        lbl_generated: "Generated",

        // Search Result Labels (Used in advancedSearch)
        res_mood_plus: "Mood + {fam}",
        res_family_combo: "Gabungan Family",
        res_exact_keyword: "Kata Kunci Tepat",
        res_related: "Terkait: {token}",
        res_similar_token: "Mirip: {token}",
        res_exact: "Tepat ✓",
        res_hex_code: "Kode HEX",
        res_hex_similar: "Mirip HEX",
        res_color_family: "Keluarga Warna",
        res_ai_modifier: "AI Modifier",
        res_ai_variation: "AI Variasi",
        res_ai_mood: "AI Mood: {mood}",
        res_mood_match: "Cocok Suasana",
        res_contains: "Mengandung",
        res_part_of: "Bagian Dari",
        res_fuzzy: "Fuzzy ({percent}%)",
        res_similar_color: "Warna Serupa",
        res_auto_var: "Variasi Auto",
        res_default: "Default",
        res_palette: "Palet",
        res_color_picker: "Color Picker",

        lbl_photo: "Foto",
        lbl_random_tag: "Random",

        toast_palette_selected: "Warna {name} dipilih!",
        toast_random: "🎲 Warna random: {name}",
        toast_copied_harmony: "Disalin: {color} ({label})",
        toast_copy_success: "Berhasil disalin: {text}",
        toast_copy_simple: "Disalin: {text}",

        // AI Reference Search
        ai_ref_title: "Cari Warna dari Referensi",
        ai_ref_desc: "Ketik objek atau alam sebagai referensi (laut, langit, daun, api, dll.) dan AI akan menghasilkan warna yang identik. Gabungkan beberapa referensi!",
        ai_ref_placeholder: "Ketik referensi, lalu tekan Enter...",
        ai_ref_generate: "Generate Warna",
        ai_ref_suggestions: "Coba:",
        ai_ref_results: "Hasil Referensi AI",
        lbl_colors_word: "warna",

        // Suggestion chips
        chip_sea: "🌊 Laut",
        chip_sky: "☁️ Langit",
        chip_leaf: "🍃 Daun",
        chip_fire: "🔥 Api",
        chip_flower: "🌸 Bunga",
        chip_sunset: "🌅 Senja",
        chip_snow: "❄️ Salju",
        chip_forest: "🌲 Hutan",
        chip_galaxy: "🌌 Galaksi",
        chip_honey: "🍯 Madu",
        chip_sakura: "🌸 Sakura",
        chip_aurora: "🌈 Aurora",
    },
    en: {
        nav_home: "Home",
        nav_search: "Search Color",
        nav_random: "Random",
        nav_palette: "Palette",
        nav_extract: "Photo Extract",

        hero_title: "Find Perfect Colors with AI",
        hero_desc: "Explore millions of color combinations, search by mood, or extract palettes from your favorite photos.",
        btn_start: "Start Searching",
        btn_random_hero: "Random Color",

        feat_complete_title: "Complete Features",
        feat_search_title: "AI Color Search",
        feat_search_desc: "Type a name, description, or mood. AI will find the most suitable color for you.",
        feat_random_title: "Random Generator",
        feat_random_desc: "Get a random color from 200+ database entries. Find new inspiration with every click.",
        feat_palette_title: "Harmonious Palette",
        feat_palette_desc: "Enter a color and get 7 harmonious variations including complementary, split, and triadic.",
        feat_extract_title: "Photo Extraction",
        feat_extract_desc: "Upload a photo and automatically extract 7 dominant colors using AI k-means clustering.",

        showcase_title: "Popular Colors",
        showcase_desc: "Explore trending colors right now",
        showcase_codes_title: "Complete Color Codes",
        showcase_codes_desc: "Every color available in HEX, RGB, HSL, and CMYK — ready to copy with one click.",

        feat_advanced_title: "Curated Palettes (Advanced)",
        feat_advanced_desc: "Professional color palettes curated for various design needs.",

        page_search_title: "Color Search",
        page_search_desc: "Type a color name, description, or mood. AI will find matching colors.",
        search_placeholder: "Try 'sunset orange', 'lavender haze', 'calm'...",
        mode_normal: "Color Search",
        mode_ai: "AI Reference",
        preview_title: "Color Preview",
        codes_title: "Color Codes",
        adjust_title: "Adjust Brightness & Saturation",
        harmony_title: "Harmonious Palette",
        harmony_desc: "7 colors matching your selection",
        no_results: "No colors found. Try another keyword.",

        lbl_search_results: "Search Results",
        lbl_search_hint: "Click color to view details · Hover for HEX code",
        lbl_try: "Try:",
        lbl_colors_count: "{count} colors",

        page_random_title: "Random Color",
        page_random_desc: "Click the button to get a random color and its harmonious palette.",
        click_start: "Click button to start",
        btn_random_new: "New Random Color",
        lbl_harmony: "Matching Colors:",
        // Search chips
        schip_red: "red",
        schip_warm: "warm",
        schip_pastel: "pastel",
        schip_darkblue: "dark blue",
        schip_sunset: "sunset",
        schip_romantic: "romantic",
        schip_neon: "neon",
        schip_ocean: "ocean",
        schip_forest: "forest",
        history_title: "Random History",
        history_desc: "Colors you have generated",
        empty_history: "No history yet",

        page_palette_title: "Color Palette",
        page_palette_desc: "Enter a base color to generate 7 harmonious palettes with adjustments.",
        lbl_input_color: "Enter Color",
        input_placeholder: "Color name or HEX code (#ff6347)...",
        lbl_brightness: "Brightness",
        lbl_saturation: "Saturation",
        palette_grid_title: "7 Harmonious Palettes",
        palette_grid_desc: "Click color to copy code",

        page_extract_title: "Extract from Photo",
        page_extract_desc: "Upload a photo to scan and extract dominant color palettes using AI.",
        upload_text: "Drag & drop photo here",
        upload_subtext: "or click to choose file",
        extracted_title: "Extracted Colors",
        extracted_desc: "7 dominant colors from photo — click to copy",
        selected_title: "Selected Color",

        footer_text: "We always update for varied colors",
        footer_credit: "Created by BillG",

        logo_alt: "Coloury Logo",
        toast_copied: "Copied!",
        toast_generated: "New color generated!",
        toast_palette_created: 'Palette for "{name}" created!',
        toast_color_selected: "Color {color} selected as base color!",
        toast_extracted: "Color {color} selected from photo!",

        // Dynamic Strings & Labels
        lbl_complementary: "Complementary",
        lbl_analog_plus: "Analog +30°",
        lbl_analog_minus: "Analog -30°",
        lbl_triadic: "Triadic",
        lbl_split_comp: "Split Comp.",
        lbl_lighter: "Lighter",
        lbl_darker: "Darker",
        lbl_exact: "Exact",
        lbl_hex: "HEX Code",
        lbl_ai_match: "AI Match",
        lbl_ai_mood: "AI Mood",
        lbl_similar: "Similar",
        lbl_fuzzy: "Fuzzy",
        lbl_generated: "Generated",

        // Search Result Labels
        res_mood_plus: "Mood + {fam}",
        res_family_combo: "Family Combo",
        res_exact_keyword: "Exact Keyword",
        res_related: "Related: {token}",
        res_similar_token: "Similar: {token}",
        res_exact: "Exact Match ✓",
        res_hex_code: "HEX Code",
        res_hex_similar: "Similar HEX",
        res_color_family: "Color Family",
        res_ai_modifier: "AI Modifier",
        res_ai_variation: "AI Variation",
        res_ai_mood: "AI Mood: {mood}",
        res_mood_match: "Mood Match",
        res_contains: "Contains",
        res_part_of: "Part of",
        res_fuzzy: "Fuzzy ({percent}%)",
        res_similar_color: "Similar Color",
        res_auto_var: "Auto Variation",
        res_default: "Default",
        res_palette: "Palette",
        res_color_picker: "Color Picker",

        lbl_photo: "Photo",
        lbl_random_tag: "Random",

        toast_palette_selected: "Color {name} selected!",
        toast_random: "🎲 Random color: {name}",
        toast_copied_harmony: "Copied: {color} ({label})",
        toast_copy_success: "Successfully copied: {text}",
        toast_copy_simple: "Copied: {text}",

        // AI Reference Search
        ai_ref_title: "Find Colors by Reference",
        ai_ref_desc: "Type objects or nature as references (sea, sky, leaf, fire, etc.) and AI will generate matching colors. Combine multiple references!",
        ai_ref_placeholder: "Type a reference, then press Enter...",
        ai_ref_generate: "Generate Colors",
        ai_ref_suggestions: "Try:",
        ai_ref_results: "AI Reference Results",
        lbl_colors_word: "colors",

        // Suggestion chips
        chip_sea: "🌊 Sea",
        chip_sky: "☁️ Sky",
        chip_leaf: "🍃 Leaf",
        chip_fire: "🔥 Fire",
        chip_flower: "🌸 Flower",
        chip_sunset: "🌅 Sunset",
        chip_snow: "❄️ Snow",
        chip_forest: "🌲 Forest",
        chip_galaxy: "🌌 Galaxy",
        chip_honey: "🍯 Honey",
        chip_sakura: "🌸 Sakura",
        chip_aurora: "🌈 Aurora",
    }
};

let currentLang = 'id';

function setLanguage(lang) {
    currentLang = lang;
    window.lang = lang;
    localStorage.setItem('coloury_lang', lang);

    document.querySelectorAll('.lang-opt').forEach(el => {
        el.classList.toggle('active', el.dataset.lang === lang);
    });

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (TRANSLATIONS[lang][key]) {
            if (el.tagName === 'INPUT' && el.type === 'text') {
                el.placeholder = TRANSLATIONS[lang][key];
            } else if (el.tagName === 'IMG') {
                el.alt = TRANSLATIONS[lang][key];
            } else {
                const icon = el.querySelector('svg');
                if (icon) {
                    el.childNodes.forEach(node => {
                        if (node.nodeType === 3 && node.textContent.trim()) {
                            node.textContent = ' ' + TRANSLATIONS[lang][key];
                        }
                    });
                } else {
                    el.innerHTML = TRANSLATIONS[lang][key];
                }
            }
        }
    });

    // Handle data-i18n-placeholder attributes
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (TRANSLATIONS[lang][key]) {
            el.placeholder = TRANSLATIONS[lang][key];
        }
    });

    document.documentElement.lang = lang;

    // Dispatch event for other scripts to re-render dynamic content
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
}

function toggleLanguage() {
    const newLang = currentLang === 'id' ? 'en' : 'id';
    setLanguage(newLang);
}

window.t = function (key, params = {}) {
    let text = TRANSLATIONS[currentLang][key] || key;
    for (const [k, v] of Object.entries(params)) {
        text = text.replace(`{${k}}`, v);
    }
    return text;
};

const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

function observeElements(root = document) {
    root.querySelectorAll('.scroll-float').forEach(el => {
        observer.observe(el);
    });
}

// Initial observation
observeElements();

// Watch for new elements
const mutationObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
            if (node.nodeType === 1) { // Element node
                if (node.classList && node.classList.contains('scroll-float')) {
                    observer.observe(node);
                }
                // Also check children
                node.querySelectorAll('.scroll-float').forEach(el => observer.observe(el));
            }
        });
    });
});

mutationObserver.observe(document.body, {
    childList: true,
    subtree: true
});
