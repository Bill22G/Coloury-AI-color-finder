

const COLOR_DATABASE = {

    "electric plum": "#B481F1",
    "dreamy peach": "#F9ECCD",
    "asphalt": "#302f2c",
    "paper": "#efede3",
    "pale ash": "#E5E5E5",
    "black ink": "#1C1C1C",
    "lavender haze": "#D2C3F6",
    "velvet grape": "#36255C",
    "matcha mist": "#C2D8C4",
    "dusty coal": "#222222",
    "ocean breeze": "#009DC4",
    "cherry blossom": "#FFB7C5",
    "lemon chiffon": "#FFFACD",

    "red": "#e74c3c", "crimson": "#dc143c", "scarlet": "#ff2400",
    "cherry": "#de3163", "ruby": "#e0115f", "wine": "#722f37",
    "maroon": "#800000", "burgundy": "#800020", "blood": "#8a0303",
    "rose": "#ff007f", "raspberry": "#e30b5c", "strawberry": "#fc5a8d",
    "brick": "#cb4154", "garnet": "#733635", "carmine": "#960018",
    "vermillion": "#e34234", "tomato": "#ff6347", "firebrick": "#b22222",

    "orange": "#ff8c00", "tangerine": "#ff9966", "peach": "#ffcba4",
    "apricot": "#fbceb1", "amber": "#ffbf00", "copper": "#b87333",
    "rust": "#b7410e", "burnt orange": "#cc5500", "pumpkin": "#ff7518",
    "terracotta": "#e2725b", "sienna": "#a0522d", "cinnamon": "#d2691e",
    "coral": "#ff7f50", "salmon": "#fa8072", "melon": "#febaad",

    "yellow": "#ffd700", "gold": "#ffd700", "golden": "#daa520",
    "lemon": "#fff44f", "mustard": "#ffdb58", "canary": "#ffef00",
    "sunflower": "#ffda03", "honey": "#eb9605", "butter": "#fffdd0",
    "cream": "#fffdd0", "vanilla": "#f3e5ab", "champagne": "#f7e7ce",
    "saffron": "#f4c430", "maize": "#fbec5d", "flax": "#eedc82",

    "green": "#2ecc71", "emerald": "#50c878", "jade": "#00a86b",
    "forest": "#228b22", "olive": "#808000", "lime": "#32cd32",
    "mint": "#98fb98", "sage": "#bcb88a", "pine": "#01796f",
    "teal": "#008080", "moss": "#8a9a5b", "fern": "#4f7942",
    "spring": "#00ff7f", "clover": "#009e60", "pistachio": "#93c572",
    "avocado": "#568203", "chartreuse": "#7fff00", "seafoam": "#93e9be",
    "shamrock": "#45cea2", "juniper": "#3a5311", "seaweed": "#35654d",
    "basil": "#5d7b3a",

    "blue": "#3498db", "navy": "#001f3f", "royal blue": "#4169e1",
    "sky": "#87ceeb", "sky blue": "#87ceeb", "ocean": "#006994",
    "azure": "#007fff", "cobalt": "#0047ab", "sapphire": "#0f52ba",
    "cerulean": "#007ba7", "turquoise": "#40e0d0", "aqua": "#00ffff",
    "cyan": "#00ffff", "baby blue": "#89cff0", "powder blue": "#b0e0e6",
    "steel blue": "#4682b4", "midnight": "#191970", "midnight blue": "#191970",
    "denim": "#1560bd", "ice": "#d6fffa", "arctic": "#81d8d0",
    "cornflower": "#6495ed", "periwinkle": "#ccccff", "electric blue": "#7df9ff",
    "pacific": "#1ca9c9", "marine": "#042e60",

    "purple": "#9b59b6", "violet": "#7f00ff", "lavender": "#e6e6fa",
    "lilac": "#c8a2c8", "plum": "#8e4585", "mauve": "#e0b0ff",
    "orchid": "#da70d6", "magenta": "#ff00ff", "fuchsia": "#ff00ff",
    "amethyst": "#9966cc", "grape": "#6f2da8", "indigo": "#4b0082",
    "eggplant": "#614051", "mulberry": "#c54b8c", "iris": "#5a4fcf",
    "heather": "#b7c9e2", "wisteria": "#c9a0dc", "thistle": "#d8bfd8",

    "pink": "#ff69b4", "hot pink": "#ff69b4", "blush": "#de5d83",
    "pastel pink": "#ffd1dc", "bubblegum": "#fd6c9e", "flamingo": "#fc8eac",
    "cerise": "#de3163", "carnation": "#ffa6c9", "watermelon": "#fd4659",
    "rouge": "#a94064", "tea rose": "#f4c2c2", "cotton candy": "#ffbcd9",

    "brown": "#8b4513", "chocolate": "#7b3f00", "coffee": "#6f4e37",
    "mocha": "#967969", "espresso": "#3c1414", "cocoa": "#d2691e",
    "caramel": "#ffddaf", "tan": "#d2b48c", "khaki": "#c3b091",
    "sand": "#c2b280", "beige": "#f5f5dc", "taupe": "#483c32",
    "walnut": "#773f1a", "mahogany": "#c04000", "chestnut": "#954535",
    "umber": "#635147", "bronze": "#cd7f32", "wooden": "#deb887",

    "white": "#ffffff", "snow": "#fffafa", "ivory": "#fffff0",
    "pearl": "#eae0c8", "alabaster": "#edeae0", "silver": "#c0c0c0",
    "gray": "#808080", "grey": "#808080", "charcoal": "#36454f",
    "slate": "#708090", "ash": "#b2beb5", "smoke": "#848884",
    "fog": "#dcdcdc", "platinum": "#e5e4e2", "lead": "#212121",

    "black": "#000000", "onyx": "#353839", "jet": "#343434",
    "obsidian": "#1c1c2d", "ebony": "#555d50", "ink": "#1a1a2e",
    "raven": "#0d0d0d", "shadow": "#1a1a1a",

    "sunset": "#fd5e53", "sunrise": "#ffcf48", "autumn": "#cc7722",
    "spring green": "#00ff7f", "winter": "#a8c8e8", "summer": "#fddc5c",
    "earth": "#8b6c5c", "clay": "#b66a50", "stone": "#928e85",
    "storm": "#4f5b66", "thunder": "#383838",
    "fire": "#ff4500", "flame": "#e25822", "ember": "#c04000",
    "cloud": "#ecf0f1", "rain": "#7ba7bc",
    "dusk": "#4e4187", "dawn": "#e4a672", "twilight": "#5b2c6f",
    "moonlight": "#c4c9d4", "starlight": "#f4f1de", "galaxy": "#2c003e",
    "nebula": "#6a0dad", "cosmos": "#1b1464", "aurora": "#78ffd6",

    "candy": "#e4007c", "cotton": "#fbfbfb", "denim blue": "#1560bd",
    "steel": "#71797e", "iron": "#48494b", "titanium": "#878681",
    "neon green": "#39ff14", "neon pink": "#ff6ec7", "neon blue": "#1b03a3",
    "neon yellow": "#ccff00", "neon orange": "#ff6700",

    "pastel blue": "#aec6cf", "pastel green": "#77dd77",
    "pastel yellow": "#fdfd96", "pastel purple": "#b39eb5",
    "pastel orange": "#ffb347", "pastel red": "#ff6961",
};

const MOOD_ASSOCIATIONS = {
    "warm": { hRange: [0, 60], s: 70, l: 55 },
    "panas": { hRange: [0, 60], s: 70, l: 55 },
    "hangat": { hRange: [20, 50], s: 60, l: 60 },
    "cold": { hRange: [180, 260], s: 50, l: 55 },
    "dingin": { hRange: [180, 260], s: 50, l: 55 },
    "cool": { hRange: [180, 240], s: 45, l: 60 },
    "sejuk": { hRange: [180, 240], s: 45, l: 60 },
    "dark": { hRange: [0, 360], s: 40, l: 20 },
    "gelap": { hRange: [0, 360], s: 40, l: 20 },
    "light": { hRange: [0, 360], s: 40, l: 80 },
    "terang": { hRange: [0, 360], s: 40, l: 80 },
    "cerah": { hRange: [0, 360], s: 80, l: 60 },
    "bright": { hRange: [0, 360], s: 80, l: 60 },
    "muted": { hRange: [0, 360], s: 20, l: 50 },
    "redup": { hRange: [0, 360], s: 20, l: 50 },
    "pastel": { hRange: [0, 360], s: 40, l: 82 },
    "lembut": { hRange: [0, 360], s: 40, l: 82 },
    "neon": { hRange: [0, 360], s: 100, l: 55 },
    "vibrant": { hRange: [0, 360], s: 90, l: 55 },
    "soft": { hRange: [0, 360], s: 30, l: 75 },
    "deep": { hRange: [0, 360], s: 70, l: 30 },
    "dalam": { hRange: [0, 360], s: 70, l: 30 },
    "rich": { hRange: [0, 360], s: 80, l: 40 },
    "kaya": { hRange: [0, 360], s: 80, l: 40 },
    "earthy": { hRange: [20, 50], s: 40, l: 40 },
    "natural": { hRange: [60, 160], s: 35, l: 50 },
    "alami": { hRange: [60, 160], s: 35, l: 50 },
    "romantic": { hRange: [330, 360], s: 50, l: 65 },
    "romantis": { hRange: [330, 360], s: 50, l: 65 },
    "elegant": { hRange: [260, 300], s: 30, l: 30 },
    "elegan": { hRange: [260, 300], s: 30, l: 30 },
    "fresh": { hRange: [100, 180], s: 60, l: 60 },
    "segar": { hRange: [100, 180], s: 60, l: 60 },
    "tropical": { hRange: [40, 180], s: 75, l: 55 },
    "tropis": { hRange: [40, 180], s: 75, l: 55 },
    "dusty": { hRange: [0, 360], s: 18, l: 58 },
    "metallic": { hRange: [30, 60], s: 15, l: 55 },
    "metalik": { hRange: [30, 60], s: 15, l: 55 },
    "electric": { hRange: [200, 280], s: 100, l: 55 },
    "calm": { hRange: [180, 240], s: 30, l: 65 },
    "tenang": { hRange: [180, 240], s: 30, l: 65 },
    "happy": { hRange: [40, 70], s: 85, l: 60 },
    "bahagia": { hRange: [40, 70], s: 85, l: 60 },
    "sad": { hRange: [210, 250], s: 25, l: 35 },
    "sedih": { hRange: [210, 250], s: 25, l: 35 },
};

function hexToRgb(hex) {
    hex = hex.replace('#', '');
    if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    return { r, g, b };
}

function rgbToHex(r, g, b) {
    return '#' + [r, g, b].map(x => {
        const hex = Math.max(0, Math.min(255, Math.round(x))).toString(16);
        return hex.length === 1 ? '0' + hex : hex;
    }).join('');
}

function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;
    if (max === min) {
        h = s = 0;
    } else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
            case g: h = ((b - r) / d + 2) / 6; break;
            case b: h = ((r - g) / d + 4) / 6; break;
        }
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function hslToRgb(h, s, l) {
    h /= 360; s /= 100; l /= 100;
    let r, g, b;
    if (s === 0) {
        r = g = b = l;
    } else {
        const hue2rgb = (p, q, t) => {
            if (t < 0) t += 1; if (t > 1) t -= 1;
            if (t < 1 / 6) return p + (q - p) * 6 * t;
            if (t < 1 / 2) return q;
            if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
            return p;
        };
        const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
        const p = 2 * l - q;
        r = hue2rgb(p, q, h + 1 / 3);
        g = hue2rgb(p, q, h);
        b = hue2rgb(p, q, h - 1 / 3);
    }
    return { r: Math.round(r * 255), g: Math.round(g * 255), b: Math.round(b * 255) };
}

function rgbToCmyk(r, g, b) {
    if (r === 0 && g === 0 && b === 0) return { c: 0, m: 0, y: 0, k: 100 };
    let c = 1 - (r / 255), m = 1 - (g / 255), y = 1 - (b / 255);
    const k = Math.min(c, m, y);
    c = Math.round(((c - k) / (1 - k)) * 100);
    m = Math.round(((m - k) / (1 - k)) * 100);
    y = Math.round(((y - k) / (1 - k)) * 100);
    return { c, m, y, k: Math.round(k * 100) };
}

function levenshteinDistance(a, b) {
    const matrix = [];
    for (let i = 0; i <= b.length; i++) matrix[i] = [i];
    for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
    for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
            if (b.charAt(i - 1) === a.charAt(j - 1)) {
                matrix[i][j] = matrix[i - 1][j - 1];
            } else {
                matrix[i][j] = Math.min(matrix[i - 1][j - 1] + 1, matrix[i][j - 1] + 1, matrix[i - 1][j] + 1);
            }
        }
    }
    return matrix[b.length][a.length];
}

function searchColor(query) {
    query = query.trim().toLowerCase();
    if (!query) return null;

    if (COLOR_DATABASE[query]) return { hex: COLOR_DATABASE[query], name: query, confidence: "Tepat" };

    if (/^#?[0-9a-f]{3,6}$/i.test(query)) {
        let hex = query.startsWith('#') ? query : '#' + query;
        if (hex.length === 4) hex = '#' + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
        return { hex, name: hex, confidence: "Kode HEX" };
    }

    const modifiers = ['dark', 'light', 'pale', 'deep', 'bright', 'soft', 'pastel', 'vivid', 'neon', 'muted', 'gelap', 'terang', 'cerah', 'lembut'];
    let modifier = null, baseQuery = query;
    for (const mod of modifiers) {
        if (query.startsWith(mod + ' ')) { modifier = mod; baseQuery = query.substring(mod.length + 1).trim(); break; }
    }

    if (modifier && COLOR_DATABASE[baseQuery]) {
        let { r, g, b } = hexToRgb(COLOR_DATABASE[baseQuery]);
        let hsl = rgbToHsl(r, g, b);
        switch (modifier) {
            case 'dark': case 'gelap': hsl.l = Math.max(10, hsl.l - 25); break;
            case 'deep': case 'dalam': hsl.l = Math.max(10, hsl.l - 20); hsl.s = Math.min(100, hsl.s + 15); break;
            case 'light': case 'terang': case 'pale': hsl.l = Math.min(90, hsl.l + 25); break;
            case 'bright': case 'cerah': case 'vivid': hsl.s = Math.min(100, hsl.s + 25); hsl.l = Math.min(65, hsl.l + 5); break;
            case 'soft': case 'lembut': hsl.s = Math.max(10, hsl.s - 30); hsl.l = Math.min(85, hsl.l + 15); break;
            case 'pastel': hsl.s = Math.max(20, Math.min(50, hsl.s - 20)); hsl.l = Math.min(88, hsl.l + 25); break;
            case 'neon': hsl.s = 100; hsl.l = 55; break;
            case 'muted': hsl.s = Math.max(10, hsl.s - 40); break;
        }
        const rgb2 = hslToRgb(hsl.h, hsl.s, hsl.l);
        return { hex: rgbToHex(rgb2.r, rgb2.g, rgb2.b), name: query, confidence: "AI Match" };
    }

    for (const [mood, params] of Object.entries(MOOD_ASSOCIATIONS)) {
        if (query === mood || query.includes(mood)) {
            const h = params.hRange[0] + Math.random() * (params.hRange[1] - params.hRange[0]);
            const rgb = hslToRgb(h, params.s, params.l);
            return { hex: rgbToHex(rgb.r, rgb.g, rgb.b), name: query, confidence: "AI Mood" };
        }
    }

    let bestMatch = null, bestDistance = Infinity;
    for (const [name, hex] of Object.entries(COLOR_DATABASE)) {
        if (name.includes(query) || query.includes(name)) return { hex, name, confidence: "Mirip" };
        const dist = levenshteinDistance(query, name);
        if (dist < bestDistance) { bestDistance = dist; bestMatch = { hex, name }; }
    }
    if (bestDistance <= 3) return { hex: bestMatch.hex, name: bestMatch.name, confidence: "Fuzzy" };

    let hash = 0;
    for (let i = 0; i < query.length; i++) hash = query.charCodeAt(i) + ((hash << 5) - hash);
    const h = Math.abs(hash % 360), s = 50 + Math.abs((hash >> 8) % 40), l = 40 + Math.abs((hash >> 16) % 30);
    const rgb = hslToRgb(h, s, l);
    return { hex: rgbToHex(rgb.r, rgb.g, rgb.b), name: query, confidence: "Generated" };
}

const COLOR_FAMILIES = {
    "red": ["red", "crimson", "scarlet", "cherry", "ruby", "wine", "maroon", "burgundy", "blood", "rose", "raspberry", "strawberry", "brick", "garnet", "carmine", "vermillion", "tomato", "firebrick"],
    "orange": ["orange", "tangerine", "peach", "apricot", "amber", "copper", "rust", "burnt orange", "pumpkin", "terracotta", "sienna", "cinnamon", "coral", "salmon", "melon"],
    "yellow": ["yellow", "gold", "golden", "lemon", "mustard", "canary", "sunflower", "honey", "butter", "cream", "vanilla", "champagne", "saffron", "maize", "flax"],
    "green": ["green", "emerald", "jade", "forest", "olive", "lime", "mint", "sage", "pine", "teal", "moss", "fern", "spring", "clover", "pistachio", "avocado", "chartreuse", "seafoam", "shamrock", "juniper", "seaweed", "basil", "spring green"],
    "blue": ["blue", "navy", "royal blue", "sky", "sky blue", "ocean", "azure", "cobalt", "sapphire", "cerulean", "turquoise", "aqua", "cyan", "baby blue", "powder blue", "steel blue", "midnight", "midnight blue", "denim", "ice", "arctic", "cornflower", "periwinkle", "electric blue", "pacific", "marine", "denim blue"],
    "purple": ["purple", "violet", "lavender", "lilac", "plum", "mauve", "orchid", "magenta", "fuchsia", "amethyst", "grape", "indigo", "eggplant", "mulberry", "iris", "heather", "wisteria", "thistle"],
    "pink": ["pink", "hot pink", "blush", "pastel pink", "bubblegum", "flamingo", "cerise", "carnation", "watermelon", "rouge", "tea rose", "cotton candy"],
    "brown": ["brown", "chocolate", "coffee", "mocha", "espresso", "cocoa", "caramel", "tan", "khaki", "sand", "beige", "taupe", "walnut", "mahogany", "chestnut", "umber", "bronze", "wooden"],
    "gray": ["white", "snow", "ivory", "pearl", "alabaster", "silver", "gray", "grey", "charcoal", "slate", "ash", "smoke", "fog", "platinum", "lead"],
    "black": ["black", "onyx", "jet", "obsidian", "ebony", "ink", "raven", "shadow"],
    "nature": ["sunset", "sunrise", "autumn", "winter", "summer", "earth", "clay", "stone", "storm", "thunder", "fire", "flame", "ember", "cloud", "rain", "dusk", "dawn", "twilight", "moonlight", "starlight", "galaxy", "nebula", "cosmos", "aurora"],
    "neon": ["neon green", "neon pink", "neon blue", "neon yellow", "neon orange", "candy"],
    "pastel": ["pastel blue", "pastel green", "pastel yellow", "pastel purple", "pastel orange", "pastel red", "pastel pink", "lavender", "baby blue", "mint", "cream", "butter"],
    "metallic": ["silver", "gold", "golden", "copper", "bronze", "steel", "iron", "titanium", "platinum", "lead"],
};

const CATEGORY_KEYWORDS = {
    "merah": "red", "biru": "blue", "hijau": "green", "kuning": "yellow",
    "ungu": "purple", "oranye": "orange", "jingga": "orange",
    "pink": "pink", "merah muda": "pink", "cokelat": "brown", "coklat": "brown",
    "abu": "gray", "abu-abu": "gray", "hitam": "black", "putih": "gray",
    "alam": "nature", "neon": "neon", "pastel": "pastel", "metalik": "metallic", "metallic": "metallic",
    "reds": "red", "blues": "blue", "greens": "green", "yellows": "yellow",
    "purples": "purple", "oranges": "orange", "pinks": "pink", "browns": "brown",
    "grays": "gray", "blacks": "black", "neutrals": "gray",
    "warm colors": "warm", "cool colors": "cool", "cold colors": "cool",
    "warna hangat": "warm", "warna dingin": "cool", "warna cerah": "bright",
    "warna gelap": "dark", "warna lembut": "pastel",
};

function applyModifier(hex, modifier) {
    const { r, g, b } = hexToRgb(hex);
    let hsl = rgbToHsl(r, g, b);
    switch (modifier) {
        case 'dark': case 'gelap': hsl.l = Math.max(10, hsl.l - 25); break;
        case 'deep': case 'dalam': hsl.l = Math.max(10, hsl.l - 20); hsl.s = Math.min(100, hsl.s + 15); break;
        case 'light': case 'terang': case 'pale': hsl.l = Math.min(90, hsl.l + 25); break;
        case 'bright': case 'cerah': case 'vivid': hsl.s = Math.min(100, hsl.s + 25); hsl.l = Math.min(65, hsl.l + 5); break;
        case 'soft': case 'lembut': hsl.s = Math.max(10, hsl.s - 30); hsl.l = Math.min(85, hsl.l + 15); break;
        case 'pastel': hsl.s = Math.max(20, Math.min(50, hsl.s - 20)); hsl.l = Math.min(88, hsl.l + 25); break;
        case 'neon': hsl.s = 100; hsl.l = 55; break;
        case 'muted': case 'redup': hsl.s = Math.max(10, hsl.s - 40); break;
        default: return hex;
    }
    const rgb2 = hslToRgb(hsl.h, hsl.s, hsl.l);
    return rgbToHex(rgb2.r, rgb2.g, rgb2.b);
}

function advancedSearch(query) {
    query = query.trim().toLowerCase();
    if (!query) return [];

    const results = [];
    const seen = new Set();

    function addResult(hex, name, confidence, score) {
        const key = hex.toLowerCase();
        if (seen.has(key)) return;
        seen.add(key);
        results.push({ hex, name, confidence, score });
    }

    const tokens = query.split(/\s+/).filter(t => t.length > 2 || t === 'red' || t === 'ice');

    if (tokens.length > 1) {

        let targetFamilies = [];
        let targetModifiers = [];
        let targetMoods = [];
        const modifiersList = ['dark', 'light', 'pale', 'deep', 'bright', 'soft', 'pastel', 'vivid', 'neon', 'muted', 'gelap', 'terang', 'cerah', 'lembut', 'redup'];

        tokens.forEach(token => {

            if (modifiersList.includes(token)) targetModifiers.push(token);

            const fam = CATEGORY_KEYWORDS[token] || (COLOR_FAMILIES[token] ? token : null);
            if (fam) targetFamilies.push(fam);

            if (MOOD_ASSOCIATIONS[token]) targetMoods.push(token);
        });

        if (targetFamilies.length > 0 && targetModifiers.length > 0) {
            targetFamilies.forEach(fam => {
                targetModifiers.forEach(mod => {
                    if (COLOR_FAMILIES[fam]) {
                        COLOR_FAMILIES[fam].forEach(name => {
                            if (COLOR_DATABASE[name]) {
                                const modified = applyModifier(COLOR_DATABASE[name], mod);
                                addResult(modified, `${mod} ${name}`, 'Multi-Keyword', 95);
                            }
                        });
                    }
                });
            });
        }

        if (targetFamilies.length > 0 && targetMoods.length > 0) {
            targetFamilies.forEach(fam => {
                if (COLOR_FAMILIES[fam]) {
                    COLOR_FAMILIES[fam].forEach(name => {
                        const hex = COLOR_DATABASE[name];
                        if (hex) {
                            const { r, g, b } = hexToRgb(hex);
                            const hsl = rgbToHsl(r, g, b);
                            let score = 0;

                            targetMoods.forEach(mood => {
                                const params = MOOD_ASSOCIATIONS[mood];
                                if (!params) return;

                                const sDiff = Math.abs(hsl.s - params.s);
                                const lDiff = Math.abs(hsl.l - params.l);
                                if (sDiff < 30 && lDiff < 30) score += 20;
                            });

                            if (score > 0) {
                                addResult(hex, name, window.t('res_mood_plus', { fam }), 80 + score);
                            }
                        }
                    });
                }
            });
        }

        if (targetFamilies.length > 1) {
            targetFamilies.forEach(fam => {
                if (COLOR_FAMILIES[fam]) {
                    COLOR_FAMILIES[fam].forEach(name => {
                        if (COLOR_DATABASE[name]) addResult(COLOR_DATABASE[name], name, window.t('res_family_combo'), 85);
                    });
                }
            });
        }

        tokens.forEach(token => {
            if (COLOR_DATABASE[token]) {
                addResult(COLOR_DATABASE[token], token, window.t('res_exact_keyword'), 90);

                const pal = generatePalette(COLOR_DATABASE[token]);
                pal.slice(0, 3).forEach((hex, i) => {
                    const name = findClosestName(hex);
                    addResult(hex, name, window.t('res_related', { token }), 70 - i * 5);
                });
            } else {

                let bestMatch = null, bestDist = Infinity;
                for (const [name, hex] of Object.entries(COLOR_DATABASE)) {
                    const dist = levenshteinDistance(token, name);
                    if (dist < bestDist) { bestDist = dist; bestMatch = { hex, name }; }
                }
                if (bestMatch && bestDist <= 2) {
                    addResult(bestMatch.hex, bestMatch.name, window.t('res_similar_token', { token }), 80);
                }
            }
        });
    }

    if (COLOR_DATABASE[query]) {
        addResult(COLOR_DATABASE[query], query, window.t('res_exact'), 100);
    }

    if (/^#?[0-9a-f]{3,6}$/i.test(query)) {
        let hex = query.startsWith('#') ? query : '#' + query;
        if (hex.length === 4) hex = '#' + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
        addResult(hex, hex, window.t('res_hex_code'), 100);

        const target = hexToRgb(hex);
        for (const [name, colorHex] of Object.entries(COLOR_DATABASE)) {
            const c = hexToRgb(colorHex);
            const dist = Math.sqrt((target.r - c.r) ** 2 + (target.g - c.g) ** 2 + (target.b - c.b) ** 2);
            if (dist < 100) {
                addResult(colorHex, name, window.t('res_hex_similar'), Math.round(80 - dist / 2));
            }
        }
        results.sort((a, b) => b.score - a.score);
        return results;
    }

    const familyKey = CATEGORY_KEYWORDS[query] || null;
    if (familyKey && COLOR_FAMILIES[familyKey]) {
        COLOR_FAMILIES[familyKey].forEach(name => {
            if (COLOR_DATABASE[name]) addResult(COLOR_DATABASE[name], name, window.t('res_color_family'), 85);
        });
    }

    const modifiers = ['dark', 'light', 'pale', 'deep', 'bright', 'soft', 'pastel', 'vivid', 'neon', 'muted', 'gelap', 'terang', 'cerah', 'lembut', 'redup'];
    let foundModifier = null, baseQuery = query;
    for (const mod of modifiers) {
        if (query.startsWith(mod + ' ')) {
            foundModifier = mod;
            baseQuery = query.substring(mod.length + 1).trim();
            break;
        }
    }

    if (foundModifier) {

        for (const [name, hex] of Object.entries(COLOR_DATABASE)) {
            if (name === baseQuery || name.includes(baseQuery) || baseQuery.includes(name)) {
                const modified = applyModifier(hex, foundModifier);
                addResult(modified, `${foundModifier} ${name}`, window.t('res_ai_modifier'), 90);
            }
        }

        const fam = CATEGORY_KEYWORDS[baseQuery] || null;
        if (fam && COLOR_FAMILIES[fam]) {
            COLOR_FAMILIES[fam].forEach(name => {
                if (COLOR_DATABASE[name]) {
                    const modified = applyModifier(COLOR_DATABASE[name], foundModifier);
                    addResult(modified, `${foundModifier} ${name}`, window.t('res_ai_variation'), 75);
                }
            });
        }
    }

    for (const [mood, params] of Object.entries(MOOD_ASSOCIATIONS)) {
        if (query === mood || query.includes(mood)) {

            for (let i = 0; i < 8; i++) {
                const h = params.hRange[0] + (i / 7) * (params.hRange[1] - params.hRange[0]);
                const sVar = params.s + (Math.random() * 20 - 10);
                const lVar = params.l + (Math.random() * 16 - 8);
                const rgb = hslToRgb(h, Math.max(0, Math.min(100, sVar)), Math.max(10, Math.min(90, lVar)));
                const hex = rgbToHex(rgb.r, rgb.g, rgb.b);
                const closestName = findClosestName(hex);
                addResult(hex, closestName, window.t('res_ai_mood', { mood }), 70 - i);
            }

            for (const [name, hex] of Object.entries(COLOR_DATABASE)) {
                const { r, g, b } = hexToRgb(hex);
                const hsl = rgbToHsl(r, g, b);
                let hInRange;
                if (params.hRange[0] <= params.hRange[1]) {
                    hInRange = hsl.h >= params.hRange[0] && hsl.h <= params.hRange[1];
                } else {
                    hInRange = hsl.h >= params.hRange[0] || hsl.h <= params.hRange[1];
                }
                const sClose = Math.abs(hsl.s - params.s) < 35;
                const lClose = Math.abs(hsl.l - params.l) < 30;
                if (hInRange && sClose && lClose) {
                    addResult(hex, name, window.t('res_mood_match'), 65);
                }
            }
        }
    }

    for (const [name, hex] of Object.entries(COLOR_DATABASE)) {
        if (name.includes(query)) {
            addResult(hex, name, window.t('res_contains'), 80);
        } else if (query.includes(name) && name.length >= 3) {
            addResult(hex, name, window.t('res_part_of'), 75);
        }
    }

    const fuzzyMatches = [];
    for (const [name, hex] of Object.entries(COLOR_DATABASE)) {
        const dist = levenshteinDistance(query, name);
        const maxLen = Math.max(query.length, name.length);
        const similarity = 1 - (dist / maxLen);
        if (similarity >= 0.4) {
            fuzzyMatches.push({ name, hex, dist, similarity });
        }
    }
    fuzzyMatches.sort((a, b) => b.similarity - a.similarity);
    fuzzyMatches.forEach((m, i) => {
        const score = Math.round(60 * m.similarity);
        addResult(m.hex, m.name, window.t('res_fuzzy', { percent: Math.round(m.similarity * 100) }), score);
    });

    if (results.length > 0 && results.length < 15) {
        const bestHex = results[0].hex;
        const bestRgb = hexToRgb(bestHex);
        const bestHsl = rgbToHsl(bestRgb.r, bestRgb.g, bestRgb.b);

        for (const [name, hex] of Object.entries(COLOR_DATABASE)) {
            const { r, g, b } = hexToRgb(hex);
            const hsl = rgbToHsl(r, g, b);
            const hueDiff = Math.abs(hsl.h - bestHsl.h);
            const hueClose = Math.min(hueDiff, 360 - hueDiff) < 30;
            if (hueClose && Math.abs(hsl.s - bestHsl.s) < 40) {
                addResult(hex, name, window.t('res_similar_color'), 40);
            }
        }
    }

    if (results.length > 0 && results.length < 20) {
        const baseResults = results.slice(0, 5);
        const autoMods = ['dark', 'light', 'pastel', 'neon', 'soft'];
        for (const res of baseResults) {
            for (const mod of autoMods) {
                const variant = applyModifier(res.hex, mod);
                addResult(variant, `${mod} ${res.name}`, window.t('res_auto_var'), 30);
            }
        }
    }

    results.sort((a, b) => b.score - a.score);

    return results;
}

function generatePalette(hex) {
    const { r, g, b } = hexToRgb(hex);
    const hsl = rgbToHsl(r, g, b);
    const palette = [];

    const pairs = [
        [(hsl.h + 180) % 360, hsl.s, hsl.l],
        [(hsl.h + 30) % 360, hsl.s, hsl.l],
        [(hsl.h + 330) % 360, hsl.s, hsl.l],
        [(hsl.h + 120) % 360, hsl.s, hsl.l],
        [(hsl.h + 150) % 360, hsl.s, hsl.l],
        [hsl.h, Math.max(20, hsl.s - 10), Math.min(90, hsl.l + 20)],
        [hsl.h, Math.min(100, hsl.s + 10), Math.max(15, hsl.l - 20)],
    ];

    for (const [ph, ps, pl] of pairs) {
        const c = hslToRgb(ph, ps, pl);
        palette.push(rgbToHex(c.r, c.g, c.b));
    }
    return palette;
}

const PALETTE_LABELS = ['Komplementer', 'Analog +30°', 'Analog -30°', 'Triadik', 'Split Komplemen', 'Lebih Terang', 'Lebih Gelap'];

function extractColorsFromImage(imageData, k = 7, maxIterations = 15) {
    const pixels = [];
    const data = imageData.data;
    const step = Math.max(1, Math.floor(data.length / (4 * 5000)));
    for (let i = 0; i < data.length; i += 4 * step) {
        if (data[i + 3] > 128) pixels.push([data[i], data[i + 1], data[i + 2]]);
    }
    if (pixels.length < k) return pixels.map(p => rgbToHex(p[0], p[1], p[2]));

    let centroids = [];
    const used = new Set();
    while (centroids.length < k) {
        const idx = Math.floor(Math.random() * pixels.length);
        if (!used.has(idx)) { used.add(idx); centroids.push([...pixels[idx]]); }
    }

    for (let iter = 0; iter < maxIterations; iter++) {
        const clusters = Array.from({ length: k }, () => []);
        for (const pixel of pixels) {
            let minDist = Infinity, nearest = 0;
            for (let c = 0; c < k; c++) {
                const dist = (pixel[0] - centroids[c][0]) ** 2 + (pixel[1] - centroids[c][1]) ** 2 + (pixel[2] - centroids[c][2]) ** 2;
                if (dist < minDist) { minDist = dist; nearest = c; }
            }
            clusters[nearest].push(pixel);
        }
        let converged = true;
        for (let c = 0; c < k; c++) {
            if (!clusters[c].length) continue;
            const nc = [0, 0, 0];
            for (const p of clusters[c]) { nc[0] += p[0]; nc[1] += p[1]; nc[2] += p[2]; }
            nc[0] = Math.round(nc[0] / clusters[c].length);
            nc[1] = Math.round(nc[1] / clusters[c].length);
            nc[2] = Math.round(nc[2] / clusters[c].length);
            if (nc[0] !== centroids[c][0] || nc[1] !== centroids[c][1] || nc[2] !== centroids[c][2]) converged = false;
            centroids[c] = nc;
        }
        if (converged) break;
    }

    centroids.sort((a, b) => (0.299 * a[0] + 0.587 * a[1] + 0.114 * a[2]) - (0.299 * b[0] + 0.587 * b[1] + 0.114 * b[2]));
    return centroids.map(c => rgbToHex(c[0], c[1], c[2]));
}

function findClosestName(hex) {
    const target = hexToRgb(hex);
    let bestName = hex, bestDist = Infinity;
    for (const [name, colorHex] of Object.entries(COLOR_DATABASE)) {
        const c = hexToRgb(colorHex);
        const dist = (target.r - c.r) ** 2 + (target.g - c.g) ** 2 + (target.b - c.b) ** 2;
        if (dist < bestDist) { bestDist = dist; bestName = name; }
    }
    return bestName;
}

function getRandomColor() {
    const names = Object.keys(COLOR_DATABASE);
    const name = names[Math.floor(Math.random() * names.length)];
    return { hex: COLOR_DATABASE[name], name };
}

function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    if (!toast || !toastMessage) return;
    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

function copyToClipboard(text) {
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
        showToast(t('toast_copied'));
    }).catch(err => {
        console.error('Gagal menyalin:', err);
    });
}

function capitalizeName(name) {
    return name.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

function renderHarmonyStrip(container, hex) {
    const colors = generatePalette(hex);
    const labels = ['Komplementer', 'Analog +30°', 'Analog -30°', 'Triadik', 'Split Komp.', 'Terang', 'Gelap'];
    container.innerHTML = '';
    colors.forEach((color, i) => {
        const dot = document.createElement('div');
        dot.className = 'harmony-dot';
        dot.style.background = color;
        dot.title = `${labels[i]}: ${color.toUpperCase()}`;
        dot.innerHTML = `<span class="harmony-tooltip">${color.toUpperCase()}</span>`;
        dot.addEventListener('click', () => copyToClipboard(color.toUpperCase()));
        container.appendChild(dot);
    });
}

function renderPaletteGrid(container, hex, onClick) {
    const colors = generatePalette(hex);
    container.innerHTML = '';
    colors.forEach((color, i) => {
        const item = document.createElement('div');
        item.className = 'palette-item';
        item.innerHTML = `
            <div class="palette-color" style="background:${color};" title="${PALETTE_LABELS[i]}"></div>
            <span class="palette-hex">${color.toUpperCase()}</span>
            <span class="palette-label">${PALETTE_LABELS[i]}</span>
        `;
        item.addEventListener('click', () => {
            if (onClick) onClick(color, PALETTE_LABELS[i]);
            else copyToClipboard(color.toUpperCase());
        });
        container.appendChild(item);
    });
}


// --- Advanced Palettes Feature ---
const ADVANCED_PALETTES = [
    { name: "Red Pear", colors: [{ name: "Red Pear", hex: "#7B3539" }, { name: "Celestial", hex: "#006380" }, { name: "Coral Rose", hex: "#A12A4F" }, { name: "Harmony", hex: "#6EB7AE" }] },
    { name: "Lady Pink", colors: [{ name: "Lady Pink", hex: "#C46998" }, { name: "Milk Glass", hex: "#FAF7F0" }, { name: "Aqua Island", hex: "#A1DAD7" }, { name: "Velvet Black", hex: "#0C070B" }] },
    { name: "Cherry Lush", colors: [{ name: "Cherry Lush", hex: "#A82635" }, { name: "Swan White", hex: "#F7F1E2" }, { name: "Peach Puree", hex: "#EFCFBA" }, { name: "Mango", hex: "#FFBF34" }] },
    { name: "Fuchsia Rose", colors: [{ name: "Fuchsia Rose", hex: "#C74375" }, { name: "Bubblegum", hex: "#FFC1CC" }, { name: "Briquette", hex: "#DF5B5E" }, { name: "Coconut Pulp", hex: "#79513E" }] },
    { name: "Pale Daffodil", colors: [{ name: "Pale Daffodil", hex: "#FDE89A" }, { name: "Soft Orange", hex: "#FFB347" }, { name: "Cheesecake", hex: "#FFFCF0" }, { name: "Tropical Light", hex: "#7FFFD4" }] },
    { name: "Whitewashed", colors: [{ name: "Whitewashed", hex: "#EEEEE0" }, { name: "Lusty Lips", hex: "#D21F3C" }, { name: "Smudged Lips", hex: "#9E2A2B" }, { name: "Rose White", hex: "#FFF5EE" }] },
    { name: "Dreamsicle", colors: [{ name: "Dreamsicle", hex: "#FF9966" }, { name: "Blackout", hex: "#0E0E10" }, { name: "Saffron Mango", hex: "#F4C430" }, { name: "Daisy White", hex: "#FAFAFA" }] },
    { name: "Red Flag", colors: [{ name: "Red Flag", hex: "#D62828" }, { name: "Safflower Red", hex: "#BC4639" }, { name: "Bonfire", hex: "#F75C03" }, { name: "Birch White", hex: "#F2F0E6" }] },
    { name: "Foggy Gray", colors: [{ name: "Foggy Gray", hex: "#A8A9AD" }, { name: "Carbon", hex: "#333333" }, { name: "Oily Steel", hex: "#5C5C68" }, { name: "Arctic Fox", hex: "#D6D6D2" }] },
    { name: "Foggy Dew", colors: [{ name: "Foggy Dew", hex: "#E3E4D6" }, { name: "Bright Lettuce", hex: "#9FE2BF" }, { name: "Aloe Cream", hex: "#DBE5B9" }, { name: "Milk Glass", hex: "#FAF7F0" }] },
    { name: "Pale Beryl", colors: [{ name: "Pale Beryl", hex: "#C6DFC7" }, { name: "Fence White", hex: "#EFF3E7" }, { name: "Tamy Thyme", hex: "#7B8C65" }, { name: "Bright Rose", hex: "#C51D34" }] },
    { name: "Moonlight", colors: [{ name: "Moonlight", hex: "#FDFDFF" }, { name: "Yellow Jelly", hex: "#FFEF00" }, { name: "Nasturtium Flower", hex: "#E34526" }, { name: "Bright", hex: "#FFD700" }] },
    { name: "Winter Cloud", colors: [{ name: "Winter Cloud", hex: "#C2D4D8" }, { name: "Cameo Rose", hex: "#C08A8C" }, { name: "Scotchtone", hex: "#3A453C" }, { name: "Stormy", hex: "#4F5D75" }] },
    { name: "Aubergine", colors: [{ name: "Aubergine", hex: "#3B0910" }, { name: "Brownish Purple", hex: "#63404D" }, { name: "Parchment", hex: "#F1E9D2" }, { name: "Watercress Pesto", hex: "#7F894E" }] },
    { name: "Plum Purple", colors: [{ name: "Plum Purple", hex: "#5D3E5C" }, { name: "Autumn Glory", hex: "#E27B58" }, { name: "Milk Soda", hex: "#F6F9ED" }, { name: "Frozen Margarita", hex: "#A6D3A0" }] },
    { name: "Tropical Freeze", colors: [{ name: "Tropical Freeze", hex: "#7CD8D4" }, { name: "Spring Lily", hex: "#E9F5DB" }, { name: "Chamomile Tea", hex: "#E5D3B3" }, { name: "Chamoisee", hex: "#A0785A" }] },
    { name: "Cream Gold", colors: [{ name: "Cream Gold", hex: "#F8E4BE" }, { name: "Sunny", hex: "#FFF9D1" }, { name: "Red Safflower", hex: "#BC4639" }, { name: "Red Claret", hex: "#7F1734" }] },
    { name: "Tangerine Cream", colors: [{ name: "Tangerine Cream", hex: "#FFCC99" }, { name: "Sweet Peach", hex: "#FFADAD" }, { name: "Rose Sugar", hex: "#F6C1C1" }, { name: "Sweet Aqua", hex: "#C7F9CC" }] },
    { name: "Molten Lava", colors: [{ name: "Molten Lava", hex: "#CF1020" }, { name: "Lime Meringue", hex: "#E9F7CA" }, { name: "Coconut Cream", hex: "#F8F7E8" }, { name: "Tropical Light", hex: "#7FFFD4" }] },
    { name: "Wood Charcoal", colors: [{ name: "Wood Charcoal", hex: "#46423E" }, { name: "Mist Grey", hex: "#C4C4C4" }, { name: "White Smoke", hex: "#F5F5F5" }, { name: "Shy Beige", hex: "#F0EAD6" }] },
    { name: "Strait Green", colors: [{ name: "Strait Green", hex: "#799C74" }, { name: "Sunflower Yellow", hex: "#FFDA03" }, { name: "White Romance", hex: "#EFEFE8" }, { name: "Magic Mint", hex: "#AAF0D1" }] },
    { name: "Strawberry", colors: [{ name: "Strawberry", hex: "#FC5A8D" }, { name: "Dark Indigo", hex: "#310062" }, { name: "Light Turquoise", hex: "#AFEEEE" }, { name: "Vanilla Shake", hex: "#F7E7CE" }] },
    { name: "Midday Sun", colors: [{ name: "Midday Sun", hex: "#FFD700" }, { name: "Pink Sapphire", hex: "#FF69B4" }, { name: "Midnight Badger", hex: "#333333" }, { name: "Quiet Grey", hex: "#D3D3D3" }] },
    { name: "Classic Chalk", colors: [{ name: "Classic Chalk", hex: "#FBFBF9" }, { name: "Wolf Grey", hex: "#D7D7D9" }, { name: "Neon Fuchsia", hex: "#FE4164" }, { name: "Peach Fizz", hex: "#FFDAB9" }] },
    { name: "Clear Moon", colors: [{ name: "Clear Moon", hex: "#F4F6F0" }, { name: "Nightly Aurora", hex: "#63CAA7" }, { name: "Majestic Magenta", hex: "#8B008B" }, { name: "Pisco Sour", hex: "#CADC7D" }] },
    { name: "Risotto", colors: [{ name: "Risotto", hex: "#F0E68C" }, { name: "Satin Latour", hex: "#D2C5A1" }, { name: "Mousse Pink", hex: "#F2C7D1" }, { name: "Blush Lavender", hex: "#FFF0F5" }] },
    { name: "Pink Dogwood", colors: [{ name: "Pink Dogwood", hex: "#FFDDE2" }, { name: "Turquoise Gemstone", hex: "#40E0D0" }, { name: "Diamond Dust", hex: "#F0F8FF" }, { name: "Green", hex: "#2ECC71" }] },
    { name: "Luxor Gold", colors: [{ name: "Luxor Gold", hex: "#AB8D3F" }, { name: "Olive Hint", hex: "#808000" }, { name: "Dirty White", hex: "#E8E4C9" }, { name: "Cinnamon Stick", hex: "#D2691E" }] },
    { name: "Royal Fuchsia", colors: [{ name: "Royal Fuchsia", hex: "#CA2C92" }, { name: "Bright Sun", hex: "#FCD12A" }, { name: "Glamour White", hex: "#FDFDFD" }, { name: "Bright Teal", hex: "#008080" }] },
    { name: "Shimmering Blush", colors: [{ name: "Shimmering Blush", hex: "#D98695" }, { name: "Matte Pink", hex: "#FFB6C1" }, { name: "Cosmic Latte", hex: "#FFF8E7" }, { name: "Beryl Green", hex: "#B8C9B9" }] },
    { name: "Cocoa Bean", colors: [{ name: "Cocoa Bean", hex: "#483C32" }, { name: "Malibu Beige", hex: "#E5D3B3" }, { name: "Foggy Day", hex: "#E2E2E2" }, { name: "Burlwood", hex: "#DEB887" }] },
    { name: "Gooseberry", colors: [{ name: "Gooseberry", hex: "#D0D58C" }, { name: "Blackcurrant", hex: "#2E183B" }, { name: "Illusion Blue", hex: "#B9D9EB" }, { name: "White Smoke", hex: "#F5F5F5" }] },
    { name: "Silver Lake", colors: [{ name: "Silver Lake", hex: "#C0C0C0" }, { name: "Pearl Grey", hex: "#EAE0C8" }, { name: "Ambitious Rose", hex: "#C96D73" }, { name: "Tropical Peach", hex: "#FFCC99" }] },
    { name: "Floral White", colors: [{ name: "Floral White", hex: "#FFFAF0" }, { name: "Lemon Meringue", hex: "#F6EABE" }, { name: "Coal Black", hex: "#2E2E2E" }, { name: "Gothic Gold", hex: "#D4AF37" }] },
    { name: "Vintage Ephemera", colors: [{ name: "Vintage Ephemera", hex: "#E3CAA5" }, { name: "Red Berry", hex: "#990000" }, { name: "Soft Cashmere", hex: "#D1C0A8" }, { name: "Risotto", hex: "#F0E68C" }] },
    { name: "Rose Sangria", colors: [{ name: "Rose Sangria", hex: "#9E2938" }, { name: "Turquoise Blue", hex: "#00FFEF" }, { name: "Watermelon", hex: "#FD4659" }, { name: "Antarctic Deep", hex: "#30323D" }] },
    { name: "Woodland", colors: [{ name: "Woodland", hex: "#4D5D53" }, { name: "Apple White", hex: "#EBF0E6" }, { name: "Moorland Mist", hex: "#DACDCD" }, { name: "Bonfire", hex: "#F75C03" }] },
    { name: "Backlight", colors: [{ name: "Backlight", hex: "#FADADD" }, { name: "Golden Rambler", hex: "#E2B056" }, { name: "Nocturnal Sea", hex: "#093847" }, { name: "Aquamarine Blue", hex: "#7FFFD4" }] },
    { name: "Mint Macaroon", colors: [{ name: "Mint Macaroon", hex: "#98FF98" }, { name: "White Desert", hex: "#F8F9F5" }, { name: "Lavender Cream", hex: "#E6E6FA" }, { name: "Heavy Charcoal", hex: "#333333" }] },
    { name: "Mystic Mist", colors: [{ name: "Mystic Mist", hex: "#D9D9D9" }, { name: "Hurricane Haze", hex: "#9FA0A5" }, { name: "Concrete Jungle", hex: "#999999" }, { name: "Purple Starburst", hex: "#8A2BE2" }] },
    { name: "Taffy Pink", colors: [{ name: "Taffy Pink", hex: "#F987C5" }, { name: "Girly Nursery", hex: "#FFC0CB" }, { name: "Antique Mauve", hex: "#CDA4DE" }, { name: "Candy Lavender", hex: "#E3C8E6" }] },
    { name: "Blush Aquarelle", colors: [{ name: "Blush Aquarelle", hex: "#F3CFC6" }, { name: "Jazzy Jade", hex: "#5F9EA0" }, { name: "Ambrosia Cake", hex: "#F9E0D4" }, { name: "Whitewash", hex: "#FEFEFE" }] },
    { name: "Storm Blue", colors: [{ name: "Storm Blue", hex: "#4F5D75" }, { name: "Alpaca Wool", hex: "#F4EBD3" }, { name: "Coral Rose", hex: "#FD7C6E" }, { name: "Brownish Red", hex: "#A52A2A" }] },
    { name: "Smoked Purple", colors: [{ name: "Smoked Purple", hex: "#5C4D5D" }, { name: "Lavender Haze", hex: "#766898" }, { name: "Violet Hush", hex: "#9F8CB0" }, { name: "Ghostly Grey", hex: "#DCDCDC" }] },
    { name: "Sparkling Pink", colors: [{ name: "Sparkling Pink", hex: "#FFB7C5" }, { name: "Milk Glass", hex: "#FAF7F0" }, { name: "Snow Mint", hex: "#DFFFFF" }, { name: "Mint Macaroon", hex: "#98FF98" }] },
    { name: "Soft Blush", colors: [{ name: "Soft Blush", hex: "#F1ABB9" }, { name: "White Smoke", hex: "#F5F5F5" }, { name: "Silver Lake", hex: "#C0C0C0" }, { name: "Glacier Grey", hex: "#C5D3E0" }] },
    { name: "Blue Haze", colors: [{ name: "Blue Haze", hex: "#BDBBD7" }, { name: "White Lilac", hex: "#F8F8FF" }, { name: "Lilac Frost", hex: "#E3D7E6" }, { name: "Heliotrope Grey", hex: "#AA98A9" }] },
    { name: "Brem Cake", colors: [{ name: "Brem Cake", hex: "#F5DEB3" }, { name: "Milk Glass", hex: "#FAF7F0" }, { name: "Frosty Day", hex: "#E9E9F0" }, { name: "Azure Sky", hex: "#007FFF" }] },
    { name: "Cherry Bomb", colors: [{ name: "Cherry Bomb", hex: "#B90E0A" }, { name: "Rice Bowl", hex: "#F5F5F5" }, { name: "Barley Seeds", hex: "#DABF8C" }, { name: "Shadow Purple", hex: "#5E4B57" }] },
    { name: "Twilight Lavender", colors: [{ name: "Twilight Lavender", hex: "#8A496B" }, { name: "Snow Plum", hex: "#DDA0DD" }, { name: "Rose Marble", hex: "#E8C3BA" }, { name: "Archipelago Green", hex: "#7FFFD4" }] },
    { name: "Shallow White", colors: [{ name: "Shallow White", hex: "#F3F6F6" }, { name: "Shallow Blue", hex: "#B9D9EB" }, { name: "Beachy Blue", hex: "#C2D2E9" }, { name: "Blossom Pink", hex: "#FFB7C5" }] },
    { name: "Fresh Guacamole", colors: [{ name: "Fresh Guacamole", hex: "#9CB86C" }, { name: "Wood Bark", hex: "#5C4033" }, { name: "Creamy Mushroom", hex: "#D8C8B8" }, { name: "Dry Maple Leaf", hex: "#B22222" }] },
    { name: "Wild Brown", colors: [{ name: "Wild Brown", hex: "#8B4513" }, { name: "Rose Taupe", hex: "#905D5D" }, { name: "Auburn Wave", hex: "#A52A2A" }, { name: "Aria Ivory", hex: "#E9DCC9" }] },
    { name: "Veronese Peach", colors: [{ name: "Veronese Peach", hex: "#FAAFBE" }, { name: "Nyctophile Blue", hex: "#191970" }, { name: "Blue Dacnis", hex: "#4169E1" }, { name: "Chilly White", hex: "#F0F8FF" }] },
    { name: "Morning Breeze", colors: [{ name: "Morning Breeze", hex: "#E0FFFF" }, { name: "Black Safflower", hex: "#4B0082" }, { name: "Chanterelle", hex: "#AA856C" }, { name: "Wild Oats", hex: "#C8B560" }] },
    { name: "Sweet Cherry Red", colors: [{ name: "Sweet Cherry Red", hex: "#D2042D" }, { name: "Rosewood Raw", hex: "#65000B" }, { name: "Sunset", hex: "#FD5E53" }, { name: "Anemone White", hex: "#F9F6F2" }] },
    { name: "Novelle Peach", colors: [{ name: "Novelle Peach", hex: "#FADAD8" }, { name: "Heirloom Rose", hex: "#E7A1B0" }, { name: "Tropical Peach", hex: "#FFCC99" }, { name: "Cosmic Latte", hex: "#FFF8E7" }] },
    { name: "Magic Mint", colors: [{ name: "Magic Mint", hex: "#AAF0D1" }, { name: "Calestra Grey", hex: "#A0A0A0" }, { name: "Offshore Mint", hex: "#7FFFD4" }, { name: "Frosted Glass", hex: "#D3D3D3" }] },
    { name: "Rhythmic Blue", colors: [{ name: "Rhythmic Blue", hex: "#2A52BE" }, { name: "Great Canyon", hex: "#C2B280" }, { name: "Cashew Delight", hex: "#F4E0C0" }, { name: "Dulce De Leche", hex: "#C68E17" }] },
    { name: "Cocoa Dust", colors: [{ name: "Cocoa Dust", hex: "#5C4033" }, { name: "Chocolate Eclair", hex: "#412111" }, { name: "Dark Marmalade", hex: "#D67119" }, { name: "Pinkish Grey", hex: "#C8ACA9" }] },
    { name: "Grim White", colors: [{ name: "Grim White", hex: "#F0F0F0" }, { name: "Shy Pink", hex: "#F4C2C2" }, { name: "Blush Grey Rose", hex: "#C2A3A6" }, { name: "Pepper Jelly", hex: "#B83C08" }] },
    { name: "Blazing Autumn", colors: [{ name: "Blazing Autumn", hex: "#FF4500" }, { name: "Rustic Cream", hex: "#F5F5DC" }, { name: "Green Daze", hex: "#008000" }, { name: "Majestic Mist", hex: "#B8B8C8" }] },
    { name: "Naturally Calm", colors: [{ name: "Naturally Calm", hex: "#A8B5A9" }, { name: "Bright Grey", hex: "#E6E6E6" }, { name: "Ash Violet", hex: "#9FA0B5" }, { name: "Maple Red", hex: "#C62D42" }] },
    { name: "Pumpkin Latte", colors: [{ name: "Pumpkin Latte", hex: "#FF7518" }, { name: "Dying Leaves", hex: "#A0522D" }, { name: "Dark Oak", hex: "#4B3621" }, { name: "Wisteria", hex: "#C9A0DC" }] },
    { name: "Gossamer Pink", colors: [{ name: "Gossamer Pink", hex: "#F9CCCA" }, { name: "Risotto Green", hex: "#7E9B66" }, { name: "Chalk", hex: "#F6F5F2" }, { name: "Red Berry", hex: "#990000" }] },
    { name: "Cinnamon Baked", colors: [{ name: "Cinnamon Baked", hex: "#D2691E" }, { name: "Powder Cake", hex: "#FDF5E6" }, { name: "Blueberry Bark", hex: "#5C335C" }, { name: "Toasted Barley", hex: "#C8A165" }] },
    { name: "Pink Nectar", colors: [{ name: "Pink Nectar", hex: "#FFDBE9" }, { name: "Pale Rose", hex: "#FFE4E1" }, { name: "Milk Grass", hex: "#E8F5E9" }, { name: "Winter Frost", hex: "#D6EAF8" }] },
    { name: "Bonfire", colors: [{ name: "Bonfire", hex: "#F75C03" }, { name: "Golden Rambler", hex: "#E2B056" }, { name: "Apple White", hex: "#EBF0E6" }, { name: "Moorland Mist", hex: "#DACDCD" }] },
    { name: "Honey Butter", colors: [{ name: "Honey Butter", hex: "#FEF0C9" }, { name: "French Toast", hex: "#DEBA9D" }, { name: "Tomato Soup", hex: "#FF6347" }, { name: "Tomato Sauce", hex: "#B21807" }] },
    { name: "Gingerbread Latte", colors: [{ name: "Gingerbread Latte", hex: "#9F6F4C" }, { name: "Dark Raspberry", hex: "#872657" }, { name: "Momo Peach", hex: "#FAD6A5" }, { name: "Glamour White", hex: "#FDFDFD" }] },
    { name: "Dark Purple", colors: [{ name: "Dark Purple", hex: "#301934" }, { name: "Imaginary Mauve", hex: "#B784A7" }, { name: "Coral Mantle", hex: "#FF7F50" }, { name: "White Lace", hex: "#F0E9D1" }] },
    { name: "Luminescent Blue", colors: [{ name: "Luminescent Blue", hex: "#00EEEE" }, { name: "Red Wrath", hex: "#AA1111" }, { name: "Winter's Day", hex: "#DDEEFF" }, { name: "Sky Of The Ocean", hex: "#00BFFF" }] },
    { name: "Night Dive", colors: [{ name: "Night Dive", hex: "#001F3F" }, { name: "Frozen Wave", hex: "#B0E0E6" }, { name: "Midwinter Mist", hex: "#D1EAF0" }, { name: "Snowbelt", hex: "#ECECEC" }] },
    { name: "Dreamy Cloud", colors: [{ name: "Dreamy Cloud", hex: "#E9F6FF" }, { name: "Pink Pickled", hex: "#FDDDE6" }, { name: "Rose Sangria", hex: "#9E2938" }, { name: "Floral White", hex: "#FFFAF0" }] },
    { name: "Frosty Day", colors: [{ name: "Frosty Day", hex: "#E9E9F0" }, { name: "Azure Sky", hex: "#007FFF" }, { name: "Dusty Purple", hex: "#826C7F" }, { name: "Coral Mantle", hex: "#FF7F50" }] },
    { name: "White Lace", colors: [{ name: "White Lace", hex: "#F0E9D1" }, { name: "Sweet Aqua", hex: "#C7F9CC" }, { name: "Maroon Oak", hex: "#800000" }, { name: "Vintage Red", hex: "#990000" }] },
    { name: "Soy Milk", colors: [{ name: "Soy Milk", hex: "#FDFCF2" }, { name: "Majestic Beige", hex: "#E1D5C9" }, { name: "Almond Rose", hex: "#E0B0FF" }, { name: "Coral Dune", hex: "#FF7F50" }] },
    { name: "Cosmic Latte", colors: [{ name: "Cosmic Latte", hex: "#FFF8E7" }, { name: "Meadow Grass", hex: "#597D35" }, { name: "Dusty Olive", hex: "#B8B89F" }, { name: "Pearl Sugar", hex: "#F5F5DC" }] },
    { name: "Alpine Frost", colors: [{ name: "Alpine Frost", hex: "#E0F2F7" }, { name: "Hurricane Haze", hex: "#9FA0A5" }, { name: "Turnips", hex: "#F8F6F9" }, { name: "Lychee Pulp", hex: "#F2D8D8" }] },
    { name: "Caramelized Pears", colors: [{ name: "Caramelized Pears", hex: "#C08A3E" }, { name: "Green Jelly", hex: "#98FB98" }, { name: "Emerald Wave", hex: "#046307" }, { name: "Brook Green", hex: "#D3D9D0" }] },
    { name: "Baby Powder", colors: [{ name: "Baby Powder", hex: "#FEFEFA" }, { name: "Stem Green", hex: "#A9BA9D" }, { name: "Wormwood Green", hex: "#869986" }, { name: "Snowflake", hex: "#F0F4F8" }] },
    { name: "Wayward Willow", colors: [{ name: "Wayward Willow", hex: "#BFCDAF" }, { name: "Hazel Gaze", hex: "#C7B49B" }, { name: "Glacial Green", hex: "#D6F6DD" }, { name: "Lychee Pulp", hex: "#F2D8D8" }] },
    { name: "Vintage Red", colors: [{ name: "Vintage Red", hex: "#990000" }, { name: "Hurricane Haze", hex: "#9FA0A5" }, { name: "Alpine Frost", hex: "#E0F2F7" }, { name: "Milk Grass", hex: "#E8F5E9" }] },
    { name: "Purple Kiss", colors: [{ name: "Purple Kiss", hex: "#800080" }, { name: "Dark Desire", hex: "#5C3C4F" }, { name: "Rose Snowpink", hex: "#FFB3DE" }, { name: "Cupcake Rose", hex: "#F8C3CD" }] },
    { name: "Christmas Eve", colors: [{ name: "Christmas Eve", hex: "#2B3C4E" }, { name: "Christmas Red", hex: "#D90429" }, { name: "Crystal Rose", hex: "#FFD0D2" }, { name: "Backlight", hex: "#FADADD" }] },
    { name: "Sandy Beach", colors: [{ name: "Sandy Beach", hex: "#F4A460" }, { name: "Desert Sand", hex: "#EDC9AF" }, { name: "Deep Azure", hex: "#007FFF" }, { name: "Midwinter Mist", hex: "#D1EAF0" }] },
    { name: "Snowbelt", colors: [{ name: "Snowbelt", hex: "#ECECEC" }, { name: "Early Frost", hex: "#B0C4DE" }, { name: "Cosmic Sky", hex: "#483D8B" }, { name: "Hailstorm", hex: "#7E8489" }] },
    { name: "Bright Grey", colors: [{ name: "Bright Grey", hex: "#E6E6E6" }, { name: "Purple Amethyst", hex: "#9966CC" }, { name: "Coral Cove", hex: "#FF7F50" }, { name: "Gossamer Pink", hex: "#F9CCCA" }] },
    { name: "Rustic Cream", colors: [{ name: "Rustic Cream", hex: "#F5F5DC" }, { name: "Rich Honey", hex: "#E8A359" }, { name: "Berrie Popsicle", hex: "#B3446C" }, { name: "Pink Frosting", hex: "#FFDDE2" }] },
    { name: "Soft Breeze", colors: [{ name: "Soft Breeze", hex: "#E0FFFF" }, { name: "Nordic Breeze", hex: "#ADD8E6" }, { name: "Christmas Vanilla", hex: "#F3E5AB" }, { name: "Fresh Guacamole", hex: "#9CB86C" }] },
    { name: "Aloe Cream", colors: [{ name: "Aloe Cream", hex: "#DBE5B9" }, { name: "White Lace", hex: "#F0E9D1" }, { name: "Brook Green", hex: "#D3D9D0" }, { name: "Earthy Cane", hex: "#C5A986" }] },
    { name: "Caraway Seeds", colors: [{ name: "Caraway Seeds", hex: "#DBC6A0" }, { name: "Swan White", hex: "#F5F3E6" }, { name: "Frosty Pine", hex: "#B8C9B9" }, { name: "Aurora Red", hex: "#B93A32" }] },
    { name: "Incarnadine", colors: [{ name: "Incarnadine", hex: "#A62C2B" }, { name: "Sizzling Sunset", hex: "#FF7D49" }, { name: "Dark Scarlet Red", hex: "#560319" }, { name: "Frozen Wave", hex: "#B0E0E6" }] }
];

// Integrate Advanced Palette colors into the main search database
ADVANCED_PALETTES.forEach(palette => {
    palette.colors.forEach(color => {
        const key = color.name.toLowerCase();
        if (!COLOR_DATABASE[key]) {
            COLOR_DATABASE[key] = color.hex;
        }
    });
});

// Listen for language changes to re-render
window.addEventListener('languageChanged', () => {
    // Re-render advanced palettes
    renderAdvancedPalettes();

    // Re-render search results if they exist and we are on the search page
    // (This requires a bit more logic if search results are currently shown, 
    // but for now let's focus on the palettes which are the main static content here)
});

function renderAdvancedPalettes() {
    const container = document.getElementById('advancedPalettesContainer');
    if (!container) return;

    container.innerHTML = '';

    ADVANCED_PALETTES.forEach(palette => {

        const card = document.createElement('div');
        card.className = 'adv-palette-card';

        const header = document.createElement('div');
        header.className = 'adv-palette-header';
        header.textContent = palette.name;
        card.appendChild(header);

        const grid = document.createElement('div');
        grid.className = 'adv-palette-colors';

        palette.colors.forEach(color => {
            const colorDiv = document.createElement('div');
            colorDiv.className = 'adv-color-item';
            colorDiv.style.backgroundColor = color.hex;
            colorDiv.title = color.name + ' (' + color.hex + ')';

            const label = document.createElement('span');
            label.className = 'adv-color-label';
            label.textContent = color.hex;

            colorDiv.appendChild(label);

            colorDiv.addEventListener('click', () => {
                navigator.clipboard.writeText(color.hex).then(() => {
                    if (window.showToast) {
                        window.showToast(window.t('toast_copy_success', { text: color.name + ' ' + color.hex }));
                    } else {
                        alert(window.t('toast_copy_simple', { text: color.hex }));
                    }
                });
            });

            grid.appendChild(colorDiv);
        });

        card.appendChild(grid);
        container.appendChild(card);
    });
}

// ========== AI REFERENCE COLOR SEARCH ==========

const REFERENCE_COLOR_MAP = {
    // Water & Sea
    "laut": {
        colors: [
            { h: [195, 220], s: [60, 90], l: [35, 55], name: "deep ocean" },
            { h: [185, 210], s: [50, 80], l: [55, 70], name: "sea wave" },
            { h: [175, 200], s: [40, 70], l: [70, 85], name: "shallow water" },
            { h: [200, 230], s: [70, 95], l: [25, 40], name: "abyss blue" },
            { h: [170, 190], s: [45, 75], l: [45, 65], name: "marine teal" },
        ]
    },
    "sea": "laut", "ocean": "laut", "samudra": "laut",

    // Sky
    "langit": {
        colors: [
            { h: [200, 220], s: [60, 85], l: [65, 80], name: "clear sky" },
            { h: [195, 215], s: [70, 95], l: [50, 65], name: "midday sky" },
            { h: [210, 235], s: [40, 60], l: [75, 90], name: "pale sky" },
            { h: [190, 210], s: [80, 100], l: [40, 55], name: "vivid sky" },
            { h: [215, 240], s: [30, 50], l: [80, 92], name: "hazy sky" },
        ]
    },
    "sky": "langit", "angkasa": "langit",

    // Leaf & Plants
    "daun": {
        colors: [
            { h: [100, 140], s: [50, 80], l: [30, 50], name: "deep leaf" },
            { h: [90, 130], s: [40, 70], l: [50, 65], name: "fresh leaf" },
            { h: [80, 120], s: [60, 90], l: [35, 50], name: "tropical leaf" },
            { h: [70, 100], s: [30, 55], l: [55, 70], name: "spring leaf" },
            { h: [110, 150], s: [20, 45], l: [25, 40], name: "dark foliage" },
        ]
    },
    "leaf": "daun", "leaves": "daun", "dedaunan": "daun",

    // Fire
    "api": {
        colors: [
            { h: [0, 15], s: [85, 100], l: [45, 60], name: "blazing fire" },
            { h: [15, 35], s: [90, 100], l: [50, 65], name: "orange flame" },
            { h: [40, 55], s: [85, 100], l: [50, 60], name: "golden fire" },
            { h: [350, 360], s: [80, 100], l: [35, 50], name: "deep ember" },
            { h: [5, 20], s: [70, 90], l: [30, 45], name: "smoldering coal" },
        ]
    },
    "fire": "api", "bara": "api", "flame": "api",

    // Sun
    "matahari": {
        colors: [
            { h: [40, 55], s: [90, 100], l: [50, 60], name: "bright sun" },
            { h: [30, 45], s: [85, 100], l: [55, 70], name: "golden ray" },
            { h: [45, 60], s: [75, 95], l: [60, 75], name: "sunlight" },
            { h: [20, 35], s: [80, 100], l: [50, 60], name: "warm glow" },
            { h: [50, 65], s: [70, 90], l: [70, 85], name: "pale sunshine" },
        ]
    },
    "sun": "matahari", "sunshine": "matahari", "surya": "matahari",

    // Snow & Ice
    "salju": {
        colors: [
            { h: [200, 220], s: [10, 30], l: [90, 97], name: "fresh snow" },
            { h: [190, 210], s: [30, 55], l: [80, 90], name: "icy blue" },
            { h: [210, 230], s: [15, 35], l: [85, 95], name: "frost" },
            { h: [180, 200], s: [20, 45], l: [75, 88], name: "glacier" },
            { h: [0, 0], s: [0, 5], l: [92, 99], name: "pure white snow" },
        ]
    },
    "snow": "salju", "ice": "salju", "es": "salju", "frost": "salju",

    // Flower
    "bunga": {
        colors: [
            { h: [330, 350], s: [60, 85], l: [55, 70], name: "rose petal" },
            { h: [280, 310], s: [50, 75], l: [55, 70], name: "orchid bloom" },
            { h: [0, 15], s: [70, 90], l: [60, 75], name: "hibiscus" },
            { h: [40, 55], s: [80, 100], l: [55, 70], name: "sunflower petal" },
            { h: [300, 330], s: [45, 70], l: [70, 85], name: "lavender blossom" },
        ]
    },
    "flower": "bunga", "bunga-bunga": "bunga", "blossom": "bunga", "bloom": "bunga",

    // Mountain
    "gunung": {
        colors: [
            { h: [200, 230], s: [10, 25], l: [40, 55], name: "mountain mist" },
            { h: [30, 50], s: [15, 35], l: [35, 50], name: "rocky earth" },
            { h: [0, 0], s: [0, 10], l: [50, 65], name: "stone gray" },
            { h: [210, 240], s: [20, 40], l: [65, 80], name: "distant peak" },
            { h: [20, 40], s: [25, 45], l: [25, 40], name: "dark rock" },
        ]
    },
    "mountain": "gunung", "pegunungan": "gunung", "bukit": "gunung",

    // Forest
    "hutan": {
        colors: [
            { h: [120, 150], s: [40, 65], l: [20, 35], name: "deep forest" },
            { h: [100, 130], s: [35, 60], l: [30, 45], name: "mossy floor" },
            { h: [80, 110], s: [25, 50], l: [35, 50], name: "woodland" },
            { h: [140, 170], s: [30, 55], l: [25, 40], name: "pine shade" },
            { h: [90, 120], s: [20, 40], l: [15, 30], name: "dark canopy" },
        ]
    },
    "forest": "hutan", "rimba": "hutan", "woods": "hutan", "jungle": "hutan",

    // Sunset
    "senja": {
        colors: [
            { h: [10, 30], s: [80, 100], l: [50, 65], name: "sunset orange" },
            { h: [340, 360], s: [60, 85], l: [45, 60], name: "sunset red" },
            { h: [30, 50], s: [75, 95], l: [55, 70], name: "golden hour" },
            { h: [270, 300], s: [40, 65], l: [30, 50], name: "twilight purple" },
            { h: [0, 10], s: [70, 90], l: [35, 50], name: "dusk crimson" },
        ]
    },
    "sunset": "senja", "twilight": "senja", "sore": "senja", "dusk": "senja",

    // Wood
    "kayu": {
        colors: [
            { h: [20, 40], s: [40, 65], l: [30, 45], name: "dark wood" },
            { h: [25, 45], s: [50, 75], l: [45, 60], name: "warm wood" },
            { h: [30, 50], s: [30, 55], l: [55, 70], name: "light wood" },
            { h: [15, 35], s: [55, 80], l: [25, 38], name: "mahogany" },
            { h: [35, 55], s: [25, 45], l: [65, 78], name: "birch" },
        ]
    },
    "wood": "kayu", "timber": "kayu", "wooden": "kayu",

    // Stone & Rock
    "batu": {
        colors: [
            { h: [0, 30], s: [5, 15], l: [45, 60], name: "stone gray" },
            { h: [200, 220], s: [8, 20], l: [50, 65], name: "blue stone" },
            { h: [30, 50], s: [10, 25], l: [40, 55], name: "sandstone" },
            { h: [0, 0], s: [0, 8], l: [30, 45], name: "dark granite" },
            { h: [210, 230], s: [10, 25], l: [60, 75], name: "slate" },
        ]
    },
    "stone": "batu", "rock": "batu", "batu-batuan": "batu",

    // Sand & Desert
    "pasir": {
        colors: [
            { h: [35, 50], s: [40, 65], l: [65, 78], name: "beach sand" },
            { h: [30, 45], s: [50, 75], l: [55, 70], name: "desert sand" },
            { h: [40, 55], s: [30, 50], l: [75, 88], name: "pale sand" },
            { h: [25, 40], s: [55, 80], l: [50, 62], name: "golden sand" },
            { h: [38, 48], s: [20, 40], l: [60, 72], name: "wet sand" },
        ]
    },
    "sand": "pasir", "desert": "pasir", "gurun": "pasir", "beach": "pasir", "pantai": "pasir",

    // Gold
    "emas": {
        colors: [
            { h: [42, 52], s: [80, 100], l: [45, 55], name: "pure gold" },
            { h: [38, 48], s: [70, 90], l: [55, 65], name: "bright gold" },
            { h: [45, 55], s: [60, 80], l: [65, 75], name: "light gold" },
            { h: [35, 42], s: [75, 95], l: [35, 48], name: "antique gold" },
            { h: [48, 55], s: [65, 85], l: [50, 60], name: "amber gold" },
        ]
    },
    "gold": "emas", "golden": "emas",

    // Earth & Soil
    "tanah": {
        colors: [
            { h: [15, 30], s: [40, 65], l: [25, 40], name: "dark earth" },
            { h: [20, 40], s: [35, 55], l: [35, 50], name: "rich soil" },
            { h: [25, 45], s: [30, 50], l: [45, 58], name: "clay" },
            { h: [10, 25], s: [45, 70], l: [20, 35], name: "deep mud" },
            { h: [30, 50], s: [25, 45], l: [50, 65], name: "sandy earth" },
        ]
    },
    "earth": "tanah", "soil": "tanah", "dirt": "tanah", "mud": "tanah", "lumpur": "tanah",

    // Rain
    "hujan": {
        colors: [
            { h: [200, 225], s: [20, 40], l: [55, 70], name: "rain cloud" },
            { h: [210, 235], s: [30, 50], l: [65, 80], name: "light rain" },
            { h: [195, 215], s: [15, 35], l: [45, 60], name: "storm gray" },
            { h: [180, 200], s: [35, 55], l: [70, 82], name: "droplet" },
            { h: [215, 240], s: [10, 25], l: [40, 55], name: "overcast" },
        ]
    },
    "rain": "hujan", "rainy": "hujan",

    // Night
    "malam": {
        colors: [
            { h: [230, 260], s: [40, 70], l: [10, 25], name: "midnight" },
            { h: [240, 270], s: [50, 80], l: [15, 30], name: "deep night" },
            { h: [220, 250], s: [30, 55], l: [20, 35], name: "evening sky" },
            { h: [260, 290], s: [35, 60], l: [12, 22], name: "dark purple night" },
            { h: [210, 240], s: [20, 40], l: [8, 18], name: "pitch dark" },
        ]
    },
    "night": "malam", "nighttime": "malam",

    // Sunrise / Dawn
    "fajar": {
        colors: [
            { h: [15, 35], s: [70, 95], l: [60, 75], name: "dawn glow" },
            { h: [35, 55], s: [80, 100], l: [65, 78], name: "morning gold" },
            { h: [330, 350], s: [50, 75], l: [55, 70], name: "dawn pink" },
            { h: [270, 300], s: [30, 50], l: [50, 65], name: "early violet" },
            { h: [5, 20], s: [75, 95], l: [55, 68], name: "sunrise coral" },
        ]
    },
    "dawn": "fajar", "sunrise": "fajar", "pagi": "fajar",

    // Fruit
    "buah": {
        colors: [
            { h: [0, 10], s: [80, 100], l: [45, 55], name: "cherry red" },
            { h: [50, 65], s: [75, 95], l: [50, 65], name: "lemon yellow" },
            { h: [20, 35], s: [85, 100], l: [50, 62], name: "orange citrus" },
            { h: [120, 145], s: [55, 80], l: [35, 50], name: "green apple" },
            { h: [300, 320], s: [50, 75], l: [35, 50], name: "grape purple" },
        ]
    },
    "fruit": "buah",

    // Grass
    "rumput": {
        colors: [
            { h: [90, 130], s: [50, 75], l: [40, 55], name: "fresh grass" },
            { h: [80, 110], s: [40, 65], l: [50, 65], name: "spring grass" },
            { h: [100, 140], s: [30, 55], l: [30, 45], name: "deep grass" },
            { h: [70, 95], s: [55, 80], l: [55, 70], name: "lime grass" },
            { h: [95, 125], s: [25, 45], l: [55, 70], name: "dry grass" },
        ]
    },
    "grass": "rumput", "meadow": "rumput", "padang": "rumput",

    // Moon
    "bulan": {
        colors: [
            { h: [40, 55], s: [15, 35], l: [80, 92], name: "moonlight" },
            { h: [210, 230], s: [10, 25], l: [75, 88], name: "cool moonbeam" },
            { h: [45, 60], s: [25, 50], l: [70, 82], name: "harvest moon" },
            { h: [0, 0], s: [0, 8], l: [85, 95], name: "pale moon" },
            { h: [200, 220], s: [15, 30], l: [82, 93], name: "silver moon" },
        ]
    },
    "moon": "bulan", "lunar": "bulan", "moonlight": "bulan",

    // Coral & Reef
    "karang": {
        colors: [
            { h: [0, 15], s: [65, 90], l: [55, 70], name: "coral reef" },
            { h: [10, 30], s: [60, 80], l: [60, 75], name: "salmon coral" },
            { h: [340, 355], s: [55, 75], l: [55, 68], name: "pink coral" },
            { h: [170, 195], s: [45, 70], l: [45, 60], name: "sea foam" },
            { h: [25, 40], s: [50, 70], l: [65, 78], name: "peach coral" },
        ]
    },
    "coral": "karang", "reef": "karang", "terumbu": "karang",

    // Lavender
    "lavender": {
        colors: [
            { h: [260, 280], s: [40, 65], l: [65, 80], name: "lavender field" },
            { h: [270, 290], s: [35, 55], l: [70, 85], name: "soft lavender" },
            { h: [250, 270], s: [50, 75], l: [55, 70], name: "rich lavender" },
            { h: [280, 300], s: [30, 50], l: [75, 88], name: "pale lavender" },
            { h: [255, 275], s: [45, 65], l: [60, 72], name: "violet lavender" },
        ]
    },

    // Cherry Blossom / Sakura
    "sakura": {
        colors: [
            { h: [335, 350], s: [50, 75], l: [75, 88], name: "sakura petal" },
            { h: [340, 355], s: [55, 80], l: [65, 78], name: "cherry blossom" },
            { h: [330, 345], s: [40, 60], l: [80, 90], name: "pale sakura" },
            { h: [345, 360], s: [60, 85], l: [60, 72], name: "deep sakura" },
            { h: [320, 340], s: [35, 55], l: [70, 82], name: "soft pink" },
        ]
    },
    "cherry blossom": "sakura",

    // Galaxy / Space
    "galaksi": {
        colors: [
            { h: [260, 290], s: [60, 90], l: [15, 30], name: "deep space" },
            { h: [230, 260], s: [50, 80], l: [20, 35], name: "nebula dark" },
            { h: [280, 310], s: [55, 80], l: [40, 55], name: "cosmic purple" },
            { h: [200, 230], s: [70, 95], l: [25, 40], name: "stellar blue" },
            { h: [300, 330], s: [45, 70], l: [30, 45], name: "galactic pink" },
        ]
    },
    "galaxy": "galaksi", "space": "galaksi", "cosmos": "galaksi", "antariksa": "galaksi",

    // Autumn
    "musim gugur": {
        colors: [
            { h: [15, 35], s: [65, 90], l: [40, 55], name: "autumn orange" },
            { h: [0, 12], s: [55, 80], l: [35, 50], name: "maple red" },
            { h: [35, 50], s: [60, 85], l: [45, 58], name: "amber leaf" },
            { h: [20, 40], s: [40, 60], l: [30, 42], name: "burnt sienna" },
            { h: [40, 55], s: [50, 75], l: [55, 70], name: "golden fall" },
        ]
    },
    "autumn": "musim gugur", "fall": "musim gugur", "gugur": "musim gugur",

    // Rainbow
    "pelangi": {
        colors: [
            { h: [0, 0], s: [80, 95], l: [50, 55], name: "rainbow red" },
            { h: [30, 30], s: [85, 100], l: [50, 55], name: "rainbow orange" },
            { h: [55, 55], s: [85, 100], l: [50, 55], name: "rainbow yellow" },
            { h: [120, 120], s: [60, 75], l: [40, 50], name: "rainbow green" },
            { h: [210, 210], s: [70, 85], l: [50, 55], name: "rainbow blue" },
            { h: [260, 260], s: [60, 80], l: [45, 55], name: "rainbow indigo" },
            { h: [290, 290], s: [50, 70], l: [50, 60], name: "rainbow violet" },
        ]
    },
    "rainbow": "pelangi",

    // Chocolate
    "cokelat": {
        colors: [
            { h: [15, 25], s: [60, 85], l: [20, 30], name: "dark chocolate" },
            { h: [20, 35], s: [55, 75], l: [30, 42], name: "milk chocolate" },
            { h: [25, 40], s: [50, 70], l: [40, 52], name: "cocoa" },
            { h: [18, 28], s: [65, 85], l: [25, 35], name: "truffle" },
            { h: [30, 45], s: [45, 65], l: [48, 60], name: "caramel chocolate" },
        ]
    },
    "chocolate": "cokelat", "coklat": "cokelat", "kakao": "cokelat",

    // Cotton Candy
    "permen kapas": {
        colors: [
            { h: [300, 320], s: [55, 80], l: [75, 88], name: "cotton candy pink" },
            { h: [200, 220], s: [55, 80], l: [75, 88], name: "cotton candy blue" },
            { h: [270, 290], s: [50, 75], l: [75, 88], name: "cotton candy purple" },
            { h: [330, 350], s: [55, 80], l: [78, 90], name: "fairy floss" },
            { h: [180, 200], s: [50, 70], l: [78, 90], name: "mint candy" },
        ]
    },
    "cotton candy": "permen kapas", "candy": "permen kapas",

    // Rose
    "mawar": {
        colors: [
            { h: [340, 355], s: [65, 90], l: [40, 55], name: "deep rose" },
            { h: [345, 360], s: [55, 80], l: [55, 70], name: "classic rose" },
            { h: [335, 350], s: [50, 75], l: [65, 80], name: "soft rose" },
            { h: [350, 360], s: [70, 95], l: [35, 48], name: "crimson rose" },
            { h: [330, 345], s: [40, 60], l: [75, 88], name: "blush rose" },
        ]
    },
    "rose": "mawar",

    // Emerald
    "zamrud": {
        colors: [
            { h: [140, 165], s: [60, 85], l: [30, 45], name: "deep emerald" },
            { h: [145, 170], s: [55, 80], l: [40, 55], name: "emerald green" },
            { h: [135, 155], s: [50, 70], l: [50, 63], name: "light emerald" },
            { h: [150, 175], s: [45, 65], l: [55, 68], name: "jade" },
            { h: [155, 180], s: [40, 60], l: [60, 75], name: "sea emerald" },
        ]
    },
    "emerald": "zamrud",

    // Aurora
    "aurora": {
        colors: [
            { h: [150, 170], s: [70, 95], l: [50, 65], name: "aurora green" },
            { h: [270, 300], s: [55, 80], l: [45, 60], name: "aurora purple" },
            { h: [180, 200], s: [65, 90], l: [55, 70], name: "aurora teal" },
            { h: [100, 130], s: [60, 85], l: [45, 60], name: "aurora lime" },
            { h: [300, 330], s: [50, 75], l: [50, 65], name: "aurora pink" },
        ]
    },
    "aurora borealis": "aurora", "northern lights": "aurora",

    // Bamboo
    "bambu": {
        colors: [
            { h: [70, 90], s: [30, 55], l: [45, 60], name: "bamboo green" },
            { h: [45, 65], s: [25, 45], l: [60, 75], name: "dried bamboo" },
            { h: [80, 100], s: [35, 55], l: [55, 68], name: "young bamboo" },
            { h: [55, 75], s: [20, 40], l: [65, 78], name: "bamboo stalk" },
            { h: [90, 110], s: [25, 45], l: [35, 48], name: "bamboo shade" },
        ]
    },
    "bamboo": "bambu",

    // Volcano
    "gunung berapi": {
        colors: [
            { h: [0, 10], s: [85, 100], l: [40, 52], name: "lava red" },
            { h: [15, 30], s: [90, 100], l: [45, 58], name: "molten lava" },
            { h: [35, 50], s: [80, 100], l: [48, 58], name: "lava glow" },
            { h: [0, 0], s: [0, 10], l: [15, 28], name: "volcanic rock" },
            { h: [5, 15], s: [70, 90], l: [30, 42], name: "deep magma" },
        ]
    },
    "volcano": "gunung berapi", "lava": "gunung berapi", "magma": "gunung berapi",

    // Waterfall
    "air terjun": {
        colors: [
            { h: [185, 205], s: [50, 75], l: [65, 80], name: "cascade blue" },
            { h: [170, 190], s: [40, 65], l: [70, 85], name: "mist water" },
            { h: [190, 210], s: [55, 80], l: [50, 65], name: "deep pool" },
            { h: [0, 0], s: [0, 5], l: [90, 98], name: "white foam" },
            { h: [160, 180], s: [45, 65], l: [60, 75], name: "emerald pool" },
        ]
    },
    "waterfall": "air terjun",

    // Honey
    "madu": {
        colors: [
            { h: [35, 48], s: [80, 100], l: [42, 55], name: "rich honey" },
            { h: [40, 52], s: [75, 95], l: [55, 68], name: "golden honey" },
            { h: [30, 42], s: [70, 90], l: [45, 55], name: "dark honey" },
            { h: [42, 55], s: [65, 85], l: [65, 78], name: "light honey" },
            { h: [38, 48], s: [80, 100], l: [38, 48], name: "amber honey" },
        ]
    },
    "honey": "madu",

    // ===== FRUITS & VEGETABLES (Extended) =====
    "apel": {
        colors: [
            { h: [350, 10], s: [70, 95], l: [45, 60], name: "apple red" },
            { h: [80, 110], s: [50, 80], l: [55, 70], name: "granny smith" },
            { h: [40, 60], s: [60, 85], l: [70, 85], name: "yellow apple" },
            { h: [15, 30], s: [70, 90], l: [40, 55], name: "gala apple" },
            { h: [340, 360], s: [60, 80], l: [30, 45], name: "dark cherry" }
        ]
    },
    "apple": "apel",

    "jeruk": {
        colors: [
            { h: [25, 45], s: [85, 100], l: [50, 65], name: "orange peel" },
            { h: [20, 35], s: [80, 100], l: [45, 60], name: "tangerine" },
            { h: [30, 50], s: [90, 100], l: [55, 70], name: "citrus" },
            { h: [15, 30], s: [70, 95], l: [50, 65], name: "blood orange" },
            { h: [40, 55], s: [80, 100], l: [60, 75], name: "mandarin" }
        ]
    },
    "orange": "jeruk", "citrus": "jeruk",

    "pisang": {
        colors: [
            { h: [45, 60], s: [80, 100], l: [60, 75], name: "banana yellow" },
            { h: [50, 65], s: [70, 95], l: [70, 85], name: "ripe banana" },
            { h: [35, 50], s: [60, 85], l: [55, 70], name: "banana skin" },
            { h: [70, 90], s: [50, 75], l: [60, 75], name: "green banana" },
            { h: [25, 40], s: [40, 60], l: [40, 55], name: "brown spots" }
        ]
    },
    "banana": "pisang",

    "anggur": {
        colors: [
            { h: [260, 290], s: [40, 70], l: [30, 50], name: "purple grape" },
            { h: [70, 100], s: [35, 60], l: [60, 75], name: "green grape" },
            { h: [330, 350], s: [45, 70], l: [40, 55], name: "red grape" },
            { h: [280, 310], s: [30, 55], l: [20, 35], name: "dark raisin" },
            { h: [270, 300], s: [25, 50], l: [65, 80], name: "pale grape" }
        ]
    },
    "grape": "anggur", "grapes": "anggur",

    "semangka": {
        colors: [
            { h: [340, 360], s: [65, 90], l: [50, 65], name: "watermelon red" },
            { h: [100, 140], s: [45, 75], l: [30, 45], name: "watermelon rind" },
            { h: [350, 10], s: [60, 85], l: [60, 75], name: "pink flesh" },
            { h: [90, 120], s: [30, 55], l: [60, 75], name: "light rind" },
            { h: [0, 0], s: [0, 10], l: [10, 25], name: "seed black" }
        ]
    },
    "watermelon": "semangka",

    "alpukat": {
        colors: [
            { h: [70, 100], s: [35, 65], l: [45, 60], name: "avocado green" },
            { h: [60, 90], s: [40, 70], l: [70, 85], name: "avocado flesh" },
            { h: [120, 150], s: [20, 45], l: [20, 35], name: "dark skin" },
            { h: [40, 60], s: [25, 50], l: [40, 55], name: "avocado pit" },
            { h: [80, 110], s: [45, 75], l: [55, 70], name: "fresh green" }
        ]
    },
    "avocado": "alpukat",

    "wortel": {
        colors: [
            { h: [20, 40], s: [80, 100], l: [50, 65], name: "carrot orange" },
            { h: [25, 45], s: [70, 95], l: [60, 75], name: "bright carrot" },
            { h: [15, 30], s: [60, 85], l: [40, 55], name: "deep orange" },
            { h: [30, 50], s: [50, 75], l: [70, 85], name: "pale orange" },
            { h: [120, 150], s: [40, 70], l: [35, 50], name: "carrot top" }
        ]
    },
    "carrot": "wortel",

    "brokoli": {
        colors: [
            { h: [100, 140], s: [40, 70], l: [30, 45], name: "broccoli florets" },
            { h: [90, 120], s: [35, 65], l: [40, 55], name: "broccoli stem" },
            { h: [110, 150], s: [50, 80], l: [20, 35], name: "deep green" },
            { h: [80, 110], s: [25, 50], l: [60, 75], name: "pale green" },
            { h: [120, 160], s: [30, 60], l: [25, 40], name: "forest veg" }
        ]
    },
    "broccoli": "brokoli",

    "terong": {
        colors: [
            { h: [260, 290], s: [35, 65], l: [20, 35], name: "eggplant purple" },
            { h: [250, 280], s: [45, 75], l: [15, 30], name: "deep violet" },
            { h: [80, 110], s: [30, 60], l: [40, 55], name: "eggplant stem" },
            { h: [270, 300], s: [25, 50], l: [35, 50], name: "light purple" },
            { h: [0, 0], s: [0, 5], l: [90, 98], name: "flesh white" }
        ]
    },
    "eggplant": "terong", "aubergine": "terong",

    "cabai": {
        colors: [
            { h: [0, 15], s: [85, 100], l: [40, 55], name: "chili red" },
            { h: [350, 10], s: [80, 100], l: [30, 45], name: "spicy red" },
            { h: [80, 120], s: [60, 90], l: [35, 50], name: "green chili" },
            { h: [15, 35], s: [85, 100], l: [45, 60], name: "orange chili" },
            { h: [0, 20], s: [70, 90], l: [25, 40], name: "dried chili" }
        ]
    },
    "chili": "cabai", "cabe": "cabai", "pepper": "cabai", "pedas": "cabai", "spicy": "cabai",

    // ===== FOOD & DRINKS =====
    "kopi": {
        colors: [
            { h: [20, 40], s: [40, 70], l: [15, 25], name: "espresso" },
            { h: [25, 45], s: [35, 60], l: [30, 45], name: "roasted bean" },
            { h: [30, 50], s: [30, 55], l: [50, 65], name: "latte foam" },
            { h: [15, 35], s: [45, 75], l: [20, 35], name: "black coffee" },
            { h: [35, 55], s: [25, 50], l: [70, 85], name: "creamy milk" }
        ]
    },
    "coffee": "kopi", "espresso": "kopi", "cafe": "kopi", "latte": "kopi",

    "teh": {
        colors: [
            { h: [25, 45], s: [50, 80], l: [30, 45], name: "black tea" },
            { h: [80, 120], s: [30, 60], l: [60, 75], name: "green tea" },
            { h: [30, 50], s: [40, 70], l: [20, 35], name: "oolong" },
            { h: [15, 35], s: [45, 75], l: [40, 55], name: "red tea" },
            { h: [40, 60], s: [25, 50], l: [75, 90], name: "chamomile" }
        ]
    },
    "tea": "teh", "matcha": "teh",

    "cokelat makanan": {
        colors: [
            { h: [10, 30], s: [45, 70], l: [20, 35], name: "dark chocolate" },
            { h: [20, 40], s: [40, 65], l: [35, 50], name: "milk chocolate" },
            { h: [30, 50], s: [25, 50], l: [80, 95], name: "white chocolate" },
            { h: [15, 35], s: [35, 60], l: [25, 40], name: "cocoa powder" },
            { h: [25, 45], s: [50, 75], l: [45, 60], name: "caramel filling" }
        ]
    },
    // distinct from basic color category

    "roti": {
        colors: [
            { h: [30, 50], s: [40, 70], l: [55, 70], name: "bread crust" },
            { h: [40, 60], s: [25, 55], l: [80, 92], name: "bread crumb" },
            { h: [25, 45], s: [50, 75], l: [45, 60], name: "toasted" },
            { h: [35, 55], s: [30, 60], l: [70, 85], name: "wheat" },
            { h: [20, 40], s: [45, 70], l: [30, 45], name: "rye" }
        ]
    },
    "bread": "roti", "toast": "roti", "bakery": "roti",

    "pizza": {
        colors: [
            { h: [340, 15], s: [70, 95], l: [45, 60], name: "tomato sauce" },
            { h: [40, 60], s: [60, 85], l: [65, 80], name: "melted cheese" },
            { h: [30, 50], s: [40, 70], l: [55, 70], name: "crust" },
            { h: [350, 10], s: [65, 90], l: [35, 50], name: "pepperoni" },
            { h: [90, 130], s: [40, 70], l: [30, 45], name: "herb garnish" }
        ]
    },

    "burger": {
        colors: [
            { h: [25, 45], s: [50, 80], l: [55, 70], name: "bun" },
            { h: [15, 35], s: [40, 70], l: [25, 40], name: "patty" },
            { h: [80, 120], s: [50, 80], l: [45, 60], name: "lettuce" },
            { h: [350, 10], s: [70, 95], l: [45, 60], name: "tomato" },
            { h: [45, 65], s: [75, 100], l: [55, 70], name: "cheese" }
        ]
    },
    "hamburger": "burger",

    "sushi": {
        colors: [
            { h: [0, 0], s: [0, 5], l: [90, 98], name: "rice white" },
            { h: [0, 0], s: [0, 10], l: [10, 25], name: "nori black" },
            { h: [5, 25], s: [60, 85], l: [55, 70], name: "salmon orange" },
            { h: [345, 10], s: [65, 90], l: [40, 55], name: "tuna red" },
            { h: [80, 110], s: [40, 70], l: [45, 60], name: "wasabi" }
        ]
    },

    "es krim": {
        colors: [
            { h: [340, 360], s: [50, 80], l: [75, 90], name: "strawberry cream" },
            { h: [40, 60], s: [40, 70], l: [75, 90], name: "vanilla bean" },
            { h: [25, 45], s: [45, 70], l: [35, 50], name: "chocolate scoop" },
            { h: [160, 190], s: [40, 70], l: [70, 85], name: "mint chip" },
            { h: [260, 290], s: [30, 60], l: [70, 85], name: "taro" }
        ]
    },
    "ice cream": "es krim", "gelato": "es krim", "sorbet": "es krim",

    "kue": {
        colors: [
            { h: [330, 350], s: [50, 80], l: [80, 92], name: "pink frosting" },
            { h: [40, 60], s: [40, 70], l: [85, 95], name: "cake batter" },
            { h: [20, 40], s: [50, 80], l: [40, 55], name: "chocolate sponge" },
            { h: [180, 210], s: [40, 70], l: [75, 90], name: "blue icing" },
            { h: [50, 70], s: [60, 90], l: [70, 85], name: "lemon glaze" }
        ]
    },
    "cake": "kue", "pastry": "kue", "cupcake": "kue",

    // ===== OBJECTS (Items) =====
    "buku": {
        colors: [
            { h: [30, 50], s: [20, 50], l: [80, 92], name: "old page" },
            { h: [10, 30], s: [30, 60], l: [30, 45], name: "leather cover" },
            { h: [200, 230], s: [40, 70], l: [35, 50], name: "textbook blue" },
            { h: [0, 0], s: [0, 10], l: [15, 30], name: "ink black" },
            { h: [40, 60], s: [50, 80], l: [60, 75], name: "gold lettering" }
        ]
    },
    "book": "buku", "paper": "buku", "kertas": "buku",

    "pensil": {
        colors: [
            { h: [35, 55], s: [60, 90], l: [55, 70], name: "pencil yellow" },
            { h: [0, 0], s: [0, 5], l: [30, 45], name: "graphite" },
            { h: [350, 15], s: [40, 70], l: [60, 75], name: "eraser pink" },
            { h: [30, 50], s: [30, 60], l: [70, 85], name: "wood shaving" },
            { h: [0, 0], s: [0, 10], l: [70, 85], name: "silver ferrule" }
        ]
    },
    "pencil": "pensil",

    "uang": {
        colors: [
            { h: [90, 130], s: [30, 60], l: [50, 65], name: "dollar green" },
            { h: [40, 60], s: [20, 50], l: [80, 92], name: "paper bill" },
            { h: [45, 60], s: [40, 70], l: [60, 75], name: "gold coin" },
            { h: [0, 0], s: [0, 5], l: [60, 75], name: "silver coin" },
            { h: [140, 170], s: [35, 65], l: [40, 55], name: "emerald note" }
        ]
    },
    "money": "uang", "cash": "uang", "dollar": "uang", "coin": "uang",

    "mobil": {
        colors: [
            { h: [0, 10], s: [70, 95], l: [45, 60], name: "sports red" },
            { h: [0, 0], s: [0, 5], l: [10, 25], name: "asphalt black" },
            { h: [0, 0], s: [0, 5], l: [70, 85], name: "metallic silver" },
            { h: [210, 240], s: [60, 90], l: [40, 55], name: "electric blue" },
            { h: [40, 60], s: [80, 100], l: [50, 65], name: "taxi yellow" }
        ]
    },
    "car": "mobil", "vehicle": "mobil", "kendaraan": "mobil",

    "baju": {
        colors: [
            { h: [200, 230], s: [40, 70], l: [50, 65], name: "denim blue" },
            { h: [0, 0], s: [0, 5], l: [90, 98], name: "cotton white" },
            { h: [0, 0], s: [0, 5], l: [15, 30], name: "fabric black" },
            { h: [350, 20], s: [50, 80], l: [55, 70], name: "red textile" },
            { h: [40, 60], s: [20, 50], l: [75, 90], name: "linen beige" }
        ]
    },
    "clothes": "baju", "shirt": "baju", "denim": "baju", "fabric": "baju",

    // ===== MOODS & EMOTIONS =====
    "senang": {
        colors: [
            { h: [45, 65], s: [80, 100], l: [60, 75], name: "joyful yellow" },
            { h: [20, 40], s: [70, 95], l: [60, 75], name: "happy orange" },
            { h: [330, 350], s: [60, 90], l: [65, 80], name: "cheerful pink" },
            { h: [180, 210], s: [50, 80], l: [60, 75], name: "bright sky" },
            { h: [80, 110], s: [60, 90], l: [65, 80], name: "lively green" }
        ]
    },
    "happy": "senang", "joy": "senang", "ria": "senang", "gembira": "senang",

    "sedih": {
        colors: [
            { h: [200, 230], s: [20, 45], l: [45, 60], name: "melancholy blue" },
            { h: [0, 0], s: [0, 10], l: [50, 65], name: "gloomy gray" },
            { h: [230, 260], s: [15, 40], l: [30, 45], name: "deep sorrow" },
            { h: [210, 240], s: [10, 30], l: [70, 85], name: "pale tears" },
            { h: [260, 290], s: [10, 30], l: [40, 55], name: "muted purple" }
        ]
    },
    "sad": "sedih", "blue": "sedih", "gloomy": "sedih", "galau": "sedih",

    "marah": {
        colors: [
            { h: [0, 10], s: [80, 100], l: [40, 55], name: "furious red" },
            { h: [350, 10], s: [70, 95], l: [30, 45], name: "dark rage" },
            { h: [15, 30], s: [90, 100], l: [45, 60], name: "fiery temper" },
            { h: [0, 0], s: [0, 5], l: [10, 20], name: "intense black" },
            { h: [340, 360], s: [60, 85], l: [35, 50], name: "blood crimson" }
        ]
    },
    "angry": "marah", "anger": "marah", "furious": "marah", "rage": "marah",

    "tenang": {
        colors: [
            { h: [180, 210], s: [30, 60], l: [70, 85], name: "calm aqua" },
            { h: [200, 230], s: [25, 55], l: [75, 90], name: "serene blue" },
            { h: [260, 290], s: [15, 40], l: [80, 92], name: "soft lavender" },
            { h: [140, 170], s: [20, 50], l: [75, 90], name: "gentle mint" },
            { h: [30, 50], s: [20, 45], l: [85, 95], name: "peaceful beige" }
        ]
    },
    "calm": "tenang", "peace": "tenang", "serene": "tenang", "relax": "tenang", "damai": "tenang",

    "cinta": {
        colors: [
            { h: [340, 360], s: [70, 100], l: [55, 70], name: "love pink" },
            { h: [0, 15], s: [80, 100], l: [50, 65], name: "passion red" },
            { h: [330, 350], s: [60, 90], l: [65, 80], name: "sweet rose" },
            { h: [320, 340], s: [50, 80], l: [75, 90], name: "blush" },
            { h: [270, 300], s: [40, 70], l: [45, 60], name: "purple heart" }
        ]
    },
    "love": "cinta", "romantis": "cinta", "romantic": "cinta", "passion": "cinta",

    "kreatif": {
        colors: [
            { h: [270, 300], s: [60, 90], l: [50, 65], name: "creative purple" },
            { h: [20, 40], s: [80, 100], l: [55, 70], name: "inspired orange" },
            { h: [170, 200], s: [50, 80], l: [55, 70], name: "fresh turquoise" },
            { h: [320, 350], s: [60, 90], l: [50, 65], name: "magneta spark" },
            { h: [50, 70], s: [70, 100], l: [60, 75], name: "bright idea" }
        ]
    },
    "creative": "kreatif", "art": "kreatif", "seni": "kreatif",

    // ===== PROFESSIONS =====
    "dokter": {
        colors: [
            { h: [190, 220], s: [50, 80], l: [60, 75], name: "scrub blue" },
            { h: [0, 0], s: [0, 5], l: [92, 99], name: "coat white" },
            { h: [160, 190], s: [40, 70], l: [65, 80], name: "surgical teal" },
            { h: [0, 10], s: [60, 90], l: [50, 65], name: "red cross" },
            { h: [200, 230], s: [10, 30], l: [85, 95], name: "sterile gray" }
        ]
    },
    "doctor": "dokter", "nurse": "dokter", "medic": "dokter", "medis": "dokter",

    "polisi": {
        colors: [
            { h: [210, 240], s: [50, 80], l: [20, 35], name: "police navy" },
            { h: [190, 220], s: [60, 90], l: [40, 55], name: "siren blue" },
            { h: [0, 10], s: [70, 100], l: [45, 60], name: "siren red" },
            { h: [0, 0], s: [0, 5], l: [10, 25], name: "uniform black" },
            { h: [40, 60], s: [70, 100], l: [50, 65], name: "badge gold" }
        ]
    },
    "police": "polisi", "cop": "polisi",

    "bomba": {
        colors: [
            { h: [0, 15], s: [80, 100], l: [40, 55], name: "firefighter red" },
            { h: [40, 60], s: [90, 100], l: [50, 65], name: "hazard yellow" },
            { h: [0, 0], s: [0, 5], l: [20, 35], name: "soot black" },
            { h: [20, 40], s: [80, 100], l: [55, 70], name: "safety orange" },
            { h: [200, 230], s: [40, 70], l: [60, 75], name: "water blue" }
        ]
    },
    "firefighter": "bomba", "pemadam": "bomba", "damkar": "bomba",

    "tentara": {
        colors: [
            { h: [80, 110], s: [30, 60], l: [30, 45], name: "army green" },
            { h: [40, 70], s: [25, 50], l: [40, 55], name: "camo olive" },
            { h: [30, 50], s: [20, 45], l: [35, 50], name: "khaki earth" },
            { h: [100, 130], s: [20, 45], l: [25, 40], name: "forest camo" },
            { h: [0, 0], s: [0, 10], l: [20, 35], name: "tactical gray" }
        ]
    },
    "soldier": "tentara", "army": "tentara", "military": "tentara",

    "pilot": {
        colors: [
            { h: [200, 230], s: [50, 80], l: [25, 40], name: "navy blue" },
            { h: [0, 0], s: [0, 5], l: [90, 98], name: "shirt white" },
            { h: [45, 55], s: [60, 90], l: [50, 65], name: "gold stripes" },
            { h: [195, 215], s: [40, 70], l: [60, 75], name: "sky view" },
            { h: [0, 0], s: [0, 5], l: [15, 30], name: "black tie" }
        ]
    },
    "pilot": "pilot", "aviation": "pilot",

    "koki": {
        colors: [
            { h: [0, 0], s: [0, 5], l: [92, 99], name: "chef white" },
            { h: [0, 0], s: [0, 5], l: [15, 30], name: "apron black" },
            { h: [0, 10], s: [60, 90], l: [45, 60], name: "garnish red" },
            { h: [20, 40], s: [50, 80], l: [35, 50], name: "baked brown" },
            { h: [90, 120], s: [40, 70], l: [40, 55], name: "fresh herbs" }
        ]
    },
    "chef": "koki", "cook": "koki", "masak": "koki",
    "air": "laut", "water": "laut",
};

function resolveReference(keyword) {
    keyword = keyword.trim().toLowerCase();
    let ref = REFERENCE_COLOR_MAP[keyword];
    // Follow alias chain
    while (typeof ref === 'string') {
        ref = REFERENCE_COLOR_MAP[ref];
    }
    return ref || null;
}

function generateColorsFromRef(refData, count = 8) {
    const colors = [];
    const ranges = refData.colors;
    for (let i = 0; i < count; i++) {
        const range = ranges[i % ranges.length];
        const h = range.h[0] + Math.random() * (range.h[1] - range.h[0]);
        const s = range.s[0] + Math.random() * (range.s[1] - range.s[0]);
        const l = range.l[0] + Math.random() * (range.l[1] - range.l[0]);
        const rgb = hslToRgb(
            Math.round(h) % 360,
            Math.round(Math.max(0, Math.min(100, s))),
            Math.round(Math.max(5, Math.min(95, l)))
        );
        const hex = rgbToHex(rgb.r, rgb.g, rgb.b);
        // Generate varied names
        const suffix = i >= ranges.length ? ` ${i - ranges.length + 2}` : '';
        colors.push({ hex, name: range.name + suffix, confidence: 'AI Reference' });
    }
    return colors;
}

function blendTwoColors(hex1, hex2, ratio = 0.5) {
    const c1 = hexToRgb(hex1);
    const c2 = hexToRgb(hex2);
    const r = Math.round(c1.r * (1 - ratio) + c2.r * ratio);
    const g = Math.round(c1.g * (1 - ratio) + c2.g * ratio);
    const b = Math.round(c1.b * (1 - ratio) + c2.b * ratio);
    return rgbToHex(r, g, b);
}

function referenceSearch(keywords) {
    if (!keywords || keywords.length === 0) return [];

    const allResults = [];
    const seen = new Set();

    function addUnique(color) {
        const key = color.hex.toLowerCase();
        if (seen.has(key)) return;
        seen.add(key);
        allResults.push(color);
    }

    // Generate colors for each keyword
    const perKeywordColors = [];
    keywords.forEach(kw => {
        const ref = resolveReference(kw);
        if (ref) {
            const count = keywords.length === 1 ? 12 : 8;
            const colors = generateColorsFromRef(ref, count);
            perKeywordColors.push({ keyword: kw, colors });
            colors.forEach(c => addUnique(c));
        } else {
            // Fallback: use existing advancedSearch for unknown keywords
            const existing = advancedSearch(kw);
            if (existing.length > 0) {
                const subset = existing.slice(0, 6);
                perKeywordColors.push({ keyword: kw, colors: subset });
                subset.forEach(c => addUnique(c));
            }
        }
    });

    // If multiple keywords, generate blend colors
    if (perKeywordColors.length >= 2) {
        for (let i = 0; i < perKeywordColors.length - 1; i++) {
            for (let j = i + 1; j < perKeywordColors.length; j++) {
                const colorsA = perKeywordColors[i].colors;
                const colorsB = perKeywordColors[j].colors;
                const blendCount = Math.min(4, Math.max(2, Math.floor(8 / perKeywordColors.length)));
                for (let k = 0; k < blendCount; k++) {
                    const a = colorsA[k % colorsA.length];
                    const b = colorsB[k % colorsB.length];
                    const ratio = 0.3 + Math.random() * 0.4; // 30%-70%
                    const blended = blendTwoColors(a.hex, b.hex, ratio);
                    const closestName = findClosestName(blended);
                    addUnique({
                        hex: blended,
                        name: closestName,
                        confidence: `Blend: ${perKeywordColors[i].keyword} + ${perKeywordColors[j].keyword}`
                    });
                }
            }
        }
    }

    return allResults;
}

// ===== AI Integration (Serverless Proxy) =====

async function aiColorSearch(input) {
    // If empty input, fallback immediately
    if (!input || (Array.isArray(input) && input.length === 0)) return [];

    // Normalize input for prompt and fallback
    const promptText = Array.isArray(input) ? input.join(', ') : input;
    const fallbackKeywords = Array.isArray(input) ? input : input.split(/[\s,]+/).filter(k => k.length > 2);
    const fallbackResults = referenceSearch(fallbackKeywords);

    try {
        const response = await fetch("/api/ai-search", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ prompt: promptText })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `Server Error: ${response.status}`);
        }

        const data = await response.json();

        if (data.colors && Array.isArray(data.colors)) {
            const aiResults = data.colors.map(c => ({
                hex: c.hex.toUpperCase(),
                name: c.name,
                confidence: c.rationale || "AI Generated"
            }));

            // Combine AI first, then local fallback
            const seen = new Set(aiResults.map(c => c.hex.toUpperCase()));
            const uniqueFallback = fallbackResults.filter(c => !seen.has(c.hex.toUpperCase()));

            return [...aiResults, ...uniqueFallback];
        } else {
            throw new Error("Invalid response format from API");
        }

    } catch (error) {
        console.error("AI Search Failed:", error);
        if (typeof showToast === 'function') {
            showToast(`Mencoba mode offline: ${error.message || 'Koneksi AI gagal'}`);
        }
        return fallbackResults;
    }
}
