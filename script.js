

const COLOR_DATABASE = {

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
    "sand": "#c2b280", "storm": "#4f5b66", "thunder": "#383838",
    "fire": "#ff4500", "flame": "#e25822", "ember": "#c04000",
    "smoke": "#848884", "cloud": "#ecf0f1", "rain": "#7ba7bc",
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
    return {
        h: Math.round(h * 360),
        s: Math.round(s * 100),
        l: Math.round(l * 100)
    };
}

function hslToRgb(h, s, l) {
    h /= 360; s /= 100; l /= 100;

    let r, g, b;

    if (s === 0) {
        r = g = b = l;
    } else {
        const hue2rgb = (p, q, t) => {
            if (t < 0) t += 1;
            if (t > 1) t -= 1;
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

    return {
        r: Math.round(r * 255),
        g: Math.round(g * 255),
        b: Math.round(b * 255)
    };
}

function rgbToCmyk(r, g, b) {
    if (r === 0 && g === 0 && b === 0) return { c: 0, m: 0, y: 0, k: 100 };

    let c = 1 - (r / 255);
    let m = 1 - (g / 255);
    let y = 1 - (b / 255);
    const k = Math.min(c, m, y);

    c = Math.round(((c - k) / (1 - k)) * 100);
    m = Math.round(((m - k) / (1 - k)) * 100);
    y = Math.round(((y - k) / (1 - k)) * 100);

    return { c, m, y, k: Math.round(k * 100) };
}

function getContrastColor(hex) {
    const { r, g, b } = hexToRgb(hex);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 128 ? 'rgba(0,0,0,0.7)' : 'rgba(255,255,255,0.85)';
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
                matrix[i][j] = Math.min(
                    matrix[i - 1][j - 1] + 1,
                    matrix[i][j - 1] + 1,
                    matrix[i - 1][j] + 1
                );
            }
        }
    }
    return matrix[b.length][a.length];
}

function searchColor(query) {
    query = query.trim().toLowerCase();
    if (!query) return null;

    if (COLOR_DATABASE[query]) {
        return { hex: COLOR_DATABASE[query], name: query, confidence: window.t('lbl_exact') };
    }

    if (/^#?[0-9a-f]{3,6}$/i.test(query)) {
        let hex = query.startsWith('#') ? query : '#' + query;
        if (hex.length === 4) hex = '#' + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
        return { hex, name: hex, confidence: window.t('lbl_hex') };
    }

    const modifiers = ['dark', 'light', 'pale', 'deep', 'bright', 'soft', 'pastel', 'vivid', 'neon', 'muted', 'gelap', 'terang', 'cerah', 'lembut'];
    let modifier = null;
    let baseQuery = query;

    for (const mod of modifiers) {
        if (query.startsWith(mod + ' ')) {
            modifier = mod;
            baseQuery = query.substring(mod.length + 1).trim();
            break;
        }
    }

    if (modifier && COLOR_DATABASE[baseQuery]) {
        let baseHex = COLOR_DATABASE[baseQuery];
        let { r, g, b } = hexToRgb(baseHex);
        let hsl = rgbToHsl(r, g, b);

        switch (modifier) {
            case 'dark': case 'gelap':
                hsl.l = Math.max(10, hsl.l - 25); break;
            case 'deep': case 'dalam':
                hsl.l = Math.max(10, hsl.l - 20); hsl.s = Math.min(100, hsl.s + 15); break;
            case 'light': case 'terang': case 'pale':
                hsl.l = Math.min(90, hsl.l + 25); break;
            case 'bright': case 'cerah': case 'vivid':
                hsl.s = Math.min(100, hsl.s + 25); hsl.l = Math.min(65, hsl.l + 5); break;
            case 'soft': case 'lembut':
                hsl.s = Math.max(10, hsl.s - 30); hsl.l = Math.min(85, hsl.l + 15); break;
            case 'pastel':
                hsl.s = Math.max(20, Math.min(50, hsl.s - 20)); hsl.l = Math.min(88, hsl.l + 25); break;
            case 'neon':
                hsl.s = 100; hsl.l = 55; break;
            case 'muted':
                hsl.s = Math.max(10, hsl.s - 40); break;
        }

        const rgb2 = hslToRgb(hsl.h, hsl.s, hsl.l);
        return { hex: rgbToHex(rgb2.r, rgb2.g, rgb2.b), name: query, confidence: window.t('lbl_ai_match') };
    }

    for (const [mood, params] of Object.entries(MOOD_ASSOCIATIONS)) {
        if (query === mood || query.includes(mood)) {
            const h = params.hRange[0] + Math.random() * (params.hRange[1] - params.hRange[0]);
            const rgb = hslToRgb(h, params.s, params.l);
            return { hex: rgbToHex(rgb.r, rgb.g, rgb.b), name: query, confidence: window.t('lbl_ai_mood') };
        }
    }

    let bestMatch = null;
    let bestDistance = Infinity;

    for (const [name, hex] of Object.entries(COLOR_DATABASE)) {

        if (name.includes(query) || query.includes(name)) {
            return { hex, name, confidence: window.t('lbl_similar') };
        }

        const dist = levenshteinDistance(query, name);
        if (dist < bestDistance) {
            bestDistance = dist;
            bestMatch = { hex, name };
        }
    }

    if (bestDistance <= 3) {
        return { hex: bestMatch.hex, name: bestMatch.name, confidence: window.t('lbl_fuzzy') };
    }

    let hash = 0;
    for (let i = 0; i < query.length; i++) {
        hash = query.charCodeAt(i) + ((hash << 5) - hash);
    }
    const h = Math.abs(hash % 360);
    const s = 50 + Math.abs((hash >> 8) % 40);
    const l = 40 + Math.abs((hash >> 16) % 30);
    const rgb = hslToRgb(h, s, l);

    return { hex: rgbToHex(rgb.r, rgb.g, rgb.b), name: query, confidence: window.t('lbl_generated') };
}

function generatePalette(hex) {
    const { r, g, b } = hexToRgb(hex);
    const hsl = rgbToHsl(r, g, b);

    const palette = [];

    const comp = hslToRgb((hsl.h + 180) % 360, hsl.s, hsl.l);
    palette.push(rgbToHex(comp.r, comp.g, comp.b));

    const ana1 = hslToRgb((hsl.h + 30) % 360, hsl.s, hsl.l);
    palette.push(rgbToHex(ana1.r, ana1.g, ana1.b));

    const ana2 = hslToRgb((hsl.h + 330) % 360, hsl.s, hsl.l);
    palette.push(rgbToHex(ana2.r, ana2.g, ana2.b));

    const tri = hslToRgb((hsl.h + 120) % 360, hsl.s, hsl.l);
    palette.push(rgbToHex(tri.r, tri.g, tri.b));

    const sc1 = hslToRgb((hsl.h + 150) % 360, hsl.s, hsl.l);
    palette.push(rgbToHex(sc1.r, sc1.g, sc1.b));

    const lighter = hslToRgb(hsl.h, Math.max(20, hsl.s - 10), Math.min(90, hsl.l + 20));
    palette.push(rgbToHex(lighter.r, lighter.g, lighter.b));

    const darker = hslToRgb(hsl.h, Math.min(100, hsl.s + 10), Math.max(15, hsl.l - 20));
    palette.push(rgbToHex(darker.r, darker.g, darker.b));

    return palette;
}

function extractColorsFromImage(imageData, k = 7, maxIterations = 15) {
    const pixels = [];
    const data = imageData.data;
    const step = Math.max(1, Math.floor(data.length / (4 * 5000)));

    for (let i = 0; i < data.length; i += 4 * step) {
        const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
        if (a > 128) pixels.push([r, g, b]);
    }

    if (pixels.length < k) return pixels.map(p => rgbToHex(p[0], p[1], p[2]));

    let centroids = [];
    const used = new Set();
    while (centroids.length < k) {
        const idx = Math.floor(Math.random() * pixels.length);
        if (!used.has(idx)) {
            used.add(idx);
            centroids.push([...pixels[idx]]);
        }
    }

    for (let iter = 0; iter < maxIterations; iter++) {

        const clusters = Array.from({ length: k }, () => []);

        for (const pixel of pixels) {
            let minDist = Infinity;
            let nearest = 0;
            for (let c = 0; c < k; c++) {
                const dist = Math.pow(pixel[0] - centroids[c][0], 2) +
                    Math.pow(pixel[1] - centroids[c][1], 2) +
                    Math.pow(pixel[2] - centroids[c][2], 2);
                if (dist < minDist) {
                    minDist = dist;
                    nearest = c;
                }
            }
            clusters[nearest].push(pixel);
        }

        let converged = true;
        for (let c = 0; c < k; c++) {
            if (clusters[c].length === 0) continue;
            const newCentroid = [0, 0, 0];
            for (const pixel of clusters[c]) {
                newCentroid[0] += pixel[0];
                newCentroid[1] += pixel[1];
                newCentroid[2] += pixel[2];
            }
            newCentroid[0] = Math.round(newCentroid[0] / clusters[c].length);
            newCentroid[1] = Math.round(newCentroid[1] / clusters[c].length);
            newCentroid[2] = Math.round(newCentroid[2] / clusters[c].length);

            if (newCentroid[0] !== centroids[c][0] ||
                newCentroid[1] !== centroids[c][1] ||
                newCentroid[2] !== centroids[c][2]) {
                converged = false;
            }
            centroids[c] = newCentroid;
        }

        if (converged) break;
    }

    centroids.sort((a, b) => {
        const lA = 0.299 * a[0] + 0.587 * a[1] + 0.114 * a[2];
        const lB = 0.299 * b[0] + 0.587 * b[1] + 0.114 * b[2];
        return lA - lB;
    });

    return centroids.map(c => rgbToHex(c[0], c[1], c[2]));
}

const $ = id => document.getElementById(id);

const searchInput = $('colorSearchInput');
const searchBtn = $('searchBtn');
const randomBtn = $('randomBtn');
const mainSwatch = $('mainColorSwatch');
const swatchLabel = $('swatchLabel');
const colorNameDisplay = $('colorNameDisplay');

const hexCode = $('hexCode');
const rgbCode = $('rgbCode');
const hslCode = $('hslCode');
const cmykCode = $('cmykCode');

const brightnessSlider = $('brightnessSlider');
const saturationSlider = $('saturationSlider');
const brightnessValue = $('brightnessValue');
const saturationValue = $('saturationValue');
const adjustedSwatch = $('adjustedSwatch');
const adjustedHex = $('adjustedHex');

const paletteGrid = $('paletteGrid');
const harmonyStrip = $('harmonyStrip');
const uploadArea = $('uploadArea');
const imageInput = $('imageInput');
const imagePreviewContainer = $('imagePreviewContainer');
const imagePreview = $('imagePreview');
const extractCanvas = $('extractCanvas');
const removeImageBtn = $('removeImageBtn');
const extractPalette = $('extractPalette');
const extractPaletteGrid = $('extractPaletteGrid');
const toast = $('toast');
const toastMessage = $('toastMessage');

let currentColor = { hex: '#3498db', name: 'blue' };
let originalHSL = { h: 210, s: 56, l: 53 };

function updateDisplay(hex, name, confidence) {
    currentColor.hex = hex;
    currentColor.name = name;

    const { r, g, b } = hexToRgb(hex);
    const hsl = rgbToHsl(r, g, b);
    const cmyk = rgbToCmyk(r, g, b);

    originalHSL = { ...hsl };

    mainSwatch.style.background = hex;
    swatchLabel.textContent = '';
    swatchLabel.style.display = 'none';

    const nameCapitalized = name.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    colorNameDisplay.innerHTML = `${nameCapitalized} <span style="color: var(--text-muted); font-size:12px; font-weight:400;">(${confidence})</span>`;

    hexCode.textContent = hex.toUpperCase();
    rgbCode.textContent = `rgb(${r}, ${g}, ${b})`;
    hslCode.textContent = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
    cmykCode.textContent = `cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)`;

    brightnessSlider.value = hsl.l;
    saturationSlider.value = hsl.s;
    brightnessValue.textContent = hsl.l + '%';
    saturationValue.textContent = hsl.s + '%';

    adjustedSwatch.style.background = hex;
    adjustedHex.textContent = hex.toUpperCase();

    updatePalette(hex);

    updateHarmonyStrip(hex);

    document.querySelectorAll('.preview-section, .adjustments-section, .palette-section').forEach(el => {
        el.style.opacity = '1';
    });
}

function updatePalette(hex) {
    const colors = generatePalette(hex);
    const labels = [
        window.t('lbl_complementary'),
        window.t('lbl_analog_plus'),
        window.t('lbl_analog_minus'),
        window.t('lbl_triadic'),
        window.t('lbl_split_comp'),
        window.t('lbl_lighter'),
        window.t('lbl_darker')
    ];

    paletteGrid.innerHTML = '';
    colors.forEach((color, i) => {
        const item = document.createElement('div');
        item.className = 'palette-item';
        item.innerHTML = `
            <div class="palette-color" style="background: ${color};" title="${labels[i]}"></div>
            <span class="palette-hex">${color.toUpperCase()}</span>
        `;
        item.addEventListener('click', () => {
            selectColorFromPalette(color, labels[i]);
        });
        paletteGrid.appendChild(item);
    });
}

function selectColorFromPalette(hex, name) {
    updateDisplay(hex, name, 'Palet');
    showToast(window.t('toast_palette_selected', { name: name }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleSearch() {
    const query = searchInput.value.trim();
    if (!query) return;

    const result = searchColor(query);
    if (result) {
        updateDisplay(result.hex, result.name, result.confidence);
    }
}

searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSearch();
});

document.querySelectorAll('.suggestion-chip').forEach(chip => {
    chip.addEventListener('click', () => {
        searchInput.value = chip.dataset.query;
        handleSearch();
    });
});

function getRandomColor() {
    const colorNames = Object.keys(COLOR_DATABASE);
    const randomIndex = Math.floor(Math.random() * colorNames.length);
    const name = colorNames[randomIndex];
    return { hex: COLOR_DATABASE[name], name };
}

randomBtn.addEventListener('click', () => {

    randomBtn.classList.add('spinning');
    setTimeout(() => randomBtn.classList.remove('spinning'), 500);

    const result = getRandomColor();
    searchInput.value = result.name;
    updateDisplay(result.hex, result.name, 'Random 🎲');
    showToast(window.t('toast_random', { name: result.name }));
});

function updateHarmonyStrip(hex) {
    const colors = generatePalette(hex);
    const labels = [
        window.t('lbl_complementary'),
        window.t('lbl_analog_plus'),
        window.t('lbl_analog_minus'),
        window.t('lbl_triadic'),
        window.t('lbl_split_comp'),
        window.t('lbl_lighter'),
        window.t('lbl_darker')
    ];

    harmonyStrip.innerHTML = '';
    colors.forEach((color, i) => {
        const dot = document.createElement('div');
        dot.className = 'harmony-dot';
        dot.style.background = color;
        dot.title = `${labels[i]}: ${color.toUpperCase()}`;
        dot.innerHTML = `<span class="harmony-tooltip">${color.toUpperCase()}</span>`;
        dot.addEventListener('click', () => {
            navigator.clipboard.writeText(color.toUpperCase()).then(() => {
                showToast(window.t('toast_copied_harmony', { color: color.toUpperCase(), label: labels[i] }));
            }).catch(() => showToast(`${color.toUpperCase()}`));
        });
        harmonyStrip.appendChild(dot);
    });
}

function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => toast.classList.remove('show'), 2200);
}

document.querySelectorAll('.btn-copy').forEach(btn => {
    btn.addEventListener('click', () => {
        const target = $(btn.dataset.target);
        if (target) {
            navigator.clipboard.writeText(target.textContent).then(() => {
                showToast(window.t('toast_copy_success', { text: target.textContent }));
                btn.classList.add('copied');
                setTimeout(() => btn.classList.remove('copied'), 1500);
            }).catch(() => {

                showToast(window.t('toast_copy_simple', { text: target.textContent }));
            });
        }
    });
});

document.querySelector('.btn-copy-small').addEventListener('click', () => {
    const code = adjustedHex.textContent;
    navigator.clipboard.writeText(code).then(() => {
        showToast(window.t('toast_copy_success', { text: code }));
    }).catch(() => showToast(window.t('toast_copy_simple', { text: code })));
});

function updateAdjustedColor() {
    const newL = parseInt(brightnessSlider.value);
    const newS = parseInt(saturationSlider.value);

    brightnessValue.textContent = newL + '%';
    saturationValue.textContent = newS + '%';

    const rgb = hslToRgb(originalHSL.h, newS, newL);
    const hex = rgbToHex(rgb.r, rgb.g, rgb.b);

    adjustedSwatch.style.background = hex;
    adjustedHex.textContent = hex.toUpperCase();

    const baseRgb = hslToRgb(originalHSL.h, 100, 50);
    const baseHex = rgbToHex(baseRgb.r, baseRgb.g, baseRgb.b);
    document.querySelector('.saturation-slider').style.background =
        `linear-gradient(90deg, #888, ${baseHex})`;
}

brightnessSlider.addEventListener('input', updateAdjustedColor);
saturationSlider.addEventListener('input', updateAdjustedColor);

uploadArea.addEventListener('click', () => imageInput.click());

uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('drag-over');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('drag-over');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('drag-over');
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
        processImage(file);
    }
});

imageInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) processImage(file);
});

removeImageBtn.addEventListener('click', () => {
    imagePreviewContainer.style.display = 'none';
    extractPalette.style.display = 'none';
    uploadArea.style.display = 'block';
    imageInput.value = '';
});

function processImage(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {

            imagePreview.src = e.target.result;
            imagePreviewContainer.style.display = 'block';
            uploadArea.style.display = 'none';

            const canvas = extractCanvas;
            const maxSize = 300;
            const scale = Math.min(maxSize / img.width, maxSize / img.height, 1);
            canvas.width = img.width * scale;
            canvas.height = img.height * scale;

            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const colors = extractColorsFromImage(imageData, 7);

            displayExtractedPalette(colors);
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

function displayExtractedPalette(colors) {
    extractPaletteGrid.innerHTML = '';
    extractPalette.style.display = 'block';

    colors.forEach(hex => {
        const item = document.createElement('div');
        item.className = 'extract-color-item';
        item.innerHTML = `
            <div class="extract-color-swatch" style="background: ${hex};"></div>
            <span class="extract-color-hex">${hex.toUpperCase()}</span>
        `;
        item.addEventListener('click', () => {
            const cleanName = findClosestName(hex);
            updateDisplay(hex, cleanName, 'Foto');
            showToast(window.t('toast_extracted', { color: hex.toUpperCase() }));
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        extractPaletteGrid.appendChild(item);
    });
}

function findClosestName(hex) {
    const target = hexToRgb(hex);
    let bestName = hex;
    let bestDist = Infinity;

    for (const [name, colorHex] of Object.entries(COLOR_DATABASE)) {
        const c = hexToRgb(colorHex);
        const dist = Math.pow(target.r - c.r, 2) + Math.pow(target.g - c.g, 2) + Math.pow(target.b - c.b, 2);
        if (dist < bestDist) {
            bestDist = dist;
            bestName = name;
        }
    }

    return bestName;
}

function init() {

    updateDisplay('#3498db', 'blue', 'Default');

    setTimeout(() => searchInput.focus(), 500);
}

document.addEventListener('DOMContentLoaded', init);

