

document.addEventListener('DOMContentLoaded', () => {
    const randomSwatch = document.getElementById('randomSwatch');
    const randomLabel = document.getElementById('randomLabel');
    const randomColorName = document.getElementById('randomColorName');
    const randomBtn = document.getElementById('randomBtn');
    const rHex = document.getElementById('rHex');
    const rRgb = document.getElementById('rRgb');
    const rHsl = document.getElementById('rHsl');
    const harmonyStrip = document.getElementById('randomHarmonyStrip');
    const paletteGrid = document.getElementById('randomPaletteGrid');
    const historyGrid = document.getElementById('historyGrid');

    const history = [];

    function updateRandom() {
        const result = getRandomColor();
        const hex = result.hex;
        const { r, g, b } = hexToRgb(hex);
        const hsl = rgbToHsl(r, g, b);

        randomSwatch.style.background = hex;
        randomLabel.textContent = '';
        randomLabel.style.display = 'none';

        randomColorName.innerHTML = `${capitalizeName(result.name)} <span style="color:var(--text-muted);font-size:12px;font-weight:400;">(${window.t('lbl_random_tag')})</span>`;

        rHex.textContent = hex.toUpperCase();
        rRgb.textContent = `rgb(${r},${g},${b})`;
        rHsl.textContent = `hsl(${hsl.h},${hsl.s}%,${hsl.l}%)`;

        renderHarmonyStrip(harmonyStrip, hex);

        renderPaletteGrid(paletteGrid, hex, (color, label) => {
            copyToClipboard(color.toUpperCase());
        });

        addToHistory(hex, result.name);
    }

    function addToHistory(hex, name) {
        history.unshift({ hex, name });
        if (history.length > 14) history.pop();
        renderHistory();
    }

    function renderHistory() {
        historyGrid.innerHTML = '';
        if (!history.length) {
            historyGrid.innerHTML = `<p class="empty-state" data-i18n="empty_history">${window.t('empty_history')}</p>`;
            return;
        }
        history.forEach(item => {
            const el = document.createElement('div');
            el.className = 'history-item';
            el.innerHTML = `
                <div class="history-swatch" style="background:${item.hex};"></div>
                <div class="history-info">
                    <span class="history-name">${capitalizeName(item.name)}</span>
                    <span class="history-hex">${item.hex.toUpperCase()}</span>
                </div>
            `;
            el.addEventListener('click', () => copyToClipboard(item.hex.toUpperCase()));
            historyGrid.appendChild(el);
        });
    }

    randomBtn.addEventListener('click', () => {
        randomBtn.classList.add('spinning');
        setTimeout(() => randomBtn.classList.remove('spinning'), 500);
        updateRandom();
        showToast(t('toast_generated'));
    });

    [rHex, rRgb, rHsl].forEach(el => {
        el.addEventListener('click', () => copyToClipboard(el.textContent));
    });

    updateRandom();
});

