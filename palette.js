

document.addEventListener('DOMContentLoaded', () => {
    const colorInput = document.getElementById('paletteColorInput');
    const colorPicker = document.getElementById('paletteColorPicker');
    const generateBtn = document.getElementById('paletteGenerateBtn');
    const baseSwatch = document.getElementById('paletteBaseSwatch');
    const baseName = document.getElementById('paletteBaseName');
    const baseHex = document.getElementById('paletteBaseHex');
    const brightnessSlider = document.getElementById('palBrightnessSlider');
    const saturationSlider = document.getElementById('palSaturationSlider');
    const brightnessValue = document.getElementById('palBrightnessValue');
    const saturationValue = document.getElementById('palSaturationValue');
    const adjustedSwatch = document.getElementById('palAdjustedSwatch');
    const adjustedHex = document.getElementById('palAdjustedHex');
    const copyAdjusted = document.getElementById('palCopyAdjusted');
    const paletteGrid = document.getElementById('palPaletteGrid');

    let originalHSL = { h: 0, s: 0, l: 0 };
    let currentHex = '#8b5cf6';

    function updatePalette(hex, name, confidence) {
        currentHex = hex;
        const { r, g, b } = hexToRgb(hex);
        const hsl = rgbToHsl(r, g, b);
        originalHSL = { ...hsl };

        baseSwatch.style.background = hex;
        baseName.textContent = name ? capitalizeName(name) : hex.toUpperCase();
        if (confidence) {
            baseName.innerHTML += ` <span style="color:var(--text-muted);font-size:12px;">(${confidence})</span>`;
        }
        baseHex.textContent = hex.toUpperCase();

        brightnessSlider.value = hsl.l;
        saturationSlider.value = hsl.s;
        brightnessValue.textContent = hsl.l + '%';
        saturationValue.textContent = hsl.s + '%';

        adjustedSwatch.style.background = hex;
        adjustedHex.textContent = hex.toUpperCase();

        renderLargePalette(hex);
    }

    function renderLargePalette(hex) {
        const colors = generatePalette(hex);
        paletteGrid.innerHTML = '';
        colors.forEach((color, i) => {
            const { r, g, b } = hexToRgb(color);
            const hsl = rgbToHsl(r, g, b);
            const cmyk = rgbToCmyk(r, g, b);

            const item = document.createElement('div');
            item.className = 'palette-large-item';
            item.innerHTML = `
                <div class="palette-large-swatch" style="background:${color};"></div>
                <div class="palette-large-info">
                    <span class="palette-large-label">${PALETTE_LABELS[i]}</span>
                    <span class="palette-large-hex">${color.toUpperCase()}</span>
                    <span class="palette-large-code">rgb(${r},${g},${b})</span>
                    <span class="palette-large-code">hsl(${hsl.h},${hsl.s}%,${hsl.l}%)</span>
                </div>
                <button class="btn-copy-palette" title="Salin HEX">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                </button>
            `;
            item.querySelector('.btn-copy-palette').addEventListener('click', (e) => {
                e.stopPropagation();
                copyToClipboard(color.toUpperCase());
            });
            item.addEventListener('click', () => {
                updatePalette(color, PALETTE_LABELS[i], window.t('res_palette'));
                showToast(window.t('toast_color_selected', { color: PALETTE_LABELS[i] }));
            });
            paletteGrid.appendChild(item);
        });
    }

    function handleGenerate() {
        const query = colorInput.value.trim();
        if (!query) return;
        const result = searchColor(query);
        if (result) {
            updatePalette(result.hex, result.name, result.confidence);
            showToast(window.t('toast_palette_created', { name: capitalizeName(result.name) }));
        }
    }

    generateBtn.addEventListener('click', handleGenerate);
    colorInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleGenerate(); });

    colorPicker.addEventListener('input', () => {
        const hex = colorPicker.value;
        colorInput.value = hex;
        updatePalette(hex, findClosestName(hex), window.t('res_color_picker'));
    });

    function updateAdjusted() {
        const newL = parseInt(brightnessSlider.value);
        const newS = parseInt(saturationSlider.value);
        brightnessValue.textContent = newL + '%';
        saturationValue.textContent = newS + '%';
        const rgb = hslToRgb(originalHSL.h, newS, newL);
        const hex = rgbToHex(rgb.r, rgb.g, rgb.b);
        adjustedSwatch.style.background = hex;
        adjustedHex.textContent = hex.toUpperCase();
    }

    brightnessSlider.addEventListener('input', updateAdjusted);
    saturationSlider.addEventListener('input', updateAdjusted);

    copyAdjusted.addEventListener('click', () => copyToClipboard(adjustedHex.textContent));

    updatePalette('#8b5cf6', 'violet', window.t('res_default'));
});

