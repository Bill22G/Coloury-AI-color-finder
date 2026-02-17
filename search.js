

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const mainSwatch = document.getElementById('mainColorSwatch');
    const swatchLabel = document.getElementById('swatchLabel');
    const colorNameDisplay = document.getElementById('colorNameDisplay');
    const hexCode = document.getElementById('hexCode');
    const rgbCode = document.getElementById('rgbCode');
    const hslCode = document.getElementById('hslCode');
    const cmykCode = document.getElementById('cmykCode');
    const brightnessSlider = document.getElementById('brightnessSlider');
    const saturationSlider = document.getElementById('saturationSlider');
    const brightnessValue = document.getElementById('brightnessValue');
    const saturationValue = document.getElementById('saturationValue');
    const adjustedSwatch = document.getElementById('adjustedSwatch');
    const adjustedHex = document.getElementById('adjustedHex');
    const paletteGrid = document.getElementById('paletteGrid');
    const harmonyStrip = document.getElementById('harmonyStrip');

    const searchResultsSection = document.getElementById('searchResultsSection');
    const searchResultsGrid = document.getElementById('searchResultsGrid');
    const resultsCount = document.getElementById('resultsCount');

    let originalHSL = { h: 0, s: 0, l: 0 };

    function updateDisplay(hex, name, confidence) {
        const { r, g, b } = hexToRgb(hex);
        const hsl = rgbToHsl(r, g, b);
        const cmyk = rgbToCmyk(r, g, b);
        originalHSL = { ...hsl };

        mainSwatch.style.background = hex;
        swatchLabel.textContent = '';
        swatchLabel.style.display = 'none';

        colorNameDisplay.innerHTML = `${capitalizeName(name)} <span style="color:var(--text-muted);font-size:12px;font-weight:400;">(${confidence})</span>`;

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

        renderPaletteGrid(paletteGrid, hex, (color, label) => {
            updateDisplay(color, label, window.t('res_palette'));
            highlightActiveResult(color);
            showToast(window.t('toast_palette_selected', { name: label }));
        });

        renderHarmonyStrip(harmonyStrip, hex);
    }

    function renderSearchResults(results) {
        searchResultsGrid.innerHTML = '';

        if (!results.length) {
            searchResultsSection.style.display = 'none';
            return;
        }

        searchResultsSection.style.display = 'block';
        resultsCount.textContent = window.t('lbl_colors_count', { count: results.length });

        results.forEach((result, index) => {
            const item = document.createElement('div');
            item.className = 'search-result-item';
            item.dataset.hex = result.hex.toLowerCase();

            const { r, g, b } = hexToRgb(result.hex);
            const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
            const textColor = luminance > 0.6 ? '#1a1a2e' : '#ffffff';

            item.innerHTML = `
                <div class="search-result-swatch" style="background:${result.hex};">
                    <span class="search-result-hex" style="color:${textColor};">${result.hex.toUpperCase()}</span>
                </div>
                <div class="search-result-info">
                    <span class="search-result-name">${capitalizeName(result.name)}</span>
                    <span class="search-result-confidence">${result.confidence}</span>
                </div>
            `;

            item.addEventListener('click', () => {
                updateDisplay(result.hex, result.name, result.confidence);
                highlightActiveResult(result.hex);
                showToast(window.t('toast_palette_selected', { name: capitalizeName(result.name) }));

                document.getElementById('previewSection').scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            });

            item.style.animationDelay = `${Math.min(index * 30, 600)}ms`;
            item.classList.add('result-enter');

            searchResultsGrid.appendChild(item);
        });

        if (results.length > 0) {
            updateDisplay(results[0].hex, results[0].name, results[0].confidence);
            highlightActiveResult(results[0].hex);
        }
    }

    function highlightActiveResult(hex) {
        document.querySelectorAll('.search-result-item').forEach(item => {
            item.classList.toggle('active', item.dataset.hex === hex.toLowerCase());
        });
    }

    function handleSearch() {
        const query = searchInput.value.trim();
        if (!query) return;

        const results = advancedSearch(query);
        renderSearchResults(results);
    }

    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleSearch(); });

    let searchTimeout;
    searchInput.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        const query = searchInput.value.trim();
        if (query.length >= 2) {
            searchTimeout = setTimeout(handleSearch, 350);
        } else if (query.length === 0) {
            searchResultsSection.style.display = 'none';
        }
    });

    document.querySelectorAll('.suggestion-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            searchInput.value = chip.dataset.query;
            handleSearch();
        });
    });

    document.querySelectorAll('.btn-copy').forEach(btn => {
        btn.addEventListener('click', () => {
            const target = document.getElementById(btn.dataset.target);
            if (target) {
                copyToClipboard(target.textContent);
                btn.classList.add('copied');
                setTimeout(() => btn.classList.remove('copied'), 1500);
            }
        });
    });

    document.querySelector('.btn-copy-small').addEventListener('click', () => {
        copyToClipboard(adjustedHex.textContent);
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

    updateDisplay('#3498db', 'blue', window.t('res_default'));
    setTimeout(() => searchInput.focus(), 300);


    // ===== Search Mode Toggle =====
    const tabNormal = document.getElementById('tabNormal');
    const tabAI = document.getElementById('tabAI');
    const panelNormal = document.getElementById('panelNormal');
    const panelAI = document.getElementById('panelAI');

    function setSearchMode(mode) {
        if (mode === 'normal') {
            tabNormal.classList.add('active');
            tabAI.classList.remove('active');
            panelNormal.style.display = 'block';
            panelAI.style.display = 'none';
            searchInput.focus();
            // Hide AI results, keep normal results visible
        } else {
            tabAI.classList.add('active');
            tabNormal.classList.remove('active');
            panelNormal.style.display = 'none';
            panelAI.style.display = 'block';
            const aiInputRef = document.getElementById('aiInput');
            if (aiInputRef) aiInputRef.focus();
            // Hide normal search results when in AI mode
            searchResultsSection.style.display = 'none';
        }
    }

    if (tabNormal) tabNormal.addEventListener('click', () => setSearchMode('normal'));
    if (tabAI) tabAI.addEventListener('click', () => setSearchMode('ai'));


    // ===== AI Reference Search =====
    const aiInput = document.getElementById('aiInput');
    const btnGenerate = document.getElementById('btnGenerate');
    const btnRegenerate = document.getElementById('btnRegenerate');
    const refResultsArea = document.getElementById('refResultsArea');
    const refResultsGrid = document.getElementById('refResultsGrid');
    const refResultsCount = document.getElementById('refResultsCount');

    // --- Rate Limit (15 uses/day) ---
    const AI_DAILY_LIMIT = 15;
    let isGenerating = false; // Input lock flag

    /**
     * Token System:
     * - User gets 15 tokens
     * - Tokens persist across days (no auto-reset)
     * - Tokens ONLY refresh when: exhausted (0 left) AND a new day starts
     * 
     * localStorage format:
     * { count: number, exhaustedDate: string|null }
     *   count = number of tokens USED
     *   exhaustedDate = date string when tokens ran out (null if still available)
     */

    function getTokenData() {
        const stored = localStorage.getItem('coloury_ai_tokens');
        if (stored) {
            const data = JSON.parse(stored);
            const today = new Date().toDateString();

            // If tokens were exhausted and a new day has started → reset
            if (data.exhaustedDate && data.exhaustedDate !== today) {
                const fresh = { count: 0, exhaustedDate: null };
                localStorage.setItem('coloury_ai_tokens', JSON.stringify(fresh));
                return fresh;
            }
            return data;
        }
        // First time user
        return { count: 0, exhaustedDate: null };
    }

    function useToken() {
        const data = getTokenData();
        data.count += 1;

        // Check if just exhausted
        if (data.count >= AI_DAILY_LIMIT) {
            data.exhaustedDate = new Date().toDateString();
        }

        localStorage.setItem('coloury_ai_tokens', JSON.stringify(data));
        updateUsageDisplay();
    }

    function getRemainingUses() {
        const data = getTokenData();
        return Math.max(0, AI_DAILY_LIMIT - data.count);
    }

    function updateUsageDisplay() {
        const remaining = getRemainingUses();
        let badge = document.getElementById('aiUsageBadge');
        if (!badge && btnGenerate) {
            badge = document.createElement('div');
            badge.id = 'aiUsageBadge';
            badge.style.cssText = 'text-align:center;font-size:12px;margin-top:8px;opacity:0.75;';
            btnGenerate.parentNode.insertBefore(badge, btnGenerate.nextSibling);
        }
        if (badge) {
            if (remaining <= 0) {
                const msg = window.lang === 'id'
                    ? '🪙 Token habis! Akan diperbarui besok.'
                    : '🪙 Tokens exhausted! Refreshes tomorrow.';
                badge.textContent = msg;
                badge.style.color = '#ff6b6b';
            } else {
                const label = window.lang === 'id' ? '🪙 Token tersisa' : '🪙 Tokens left';
                badge.textContent = `${label}: ${remaining}/${AI_DAILY_LIMIT}`;
                badge.style.color = remaining <= 3 ? '#ff6b6b' : '';
            }
        }
    }

    // Show token count on load
    updateUsageDisplay();

    function updateGenerateBtn() {
        if (btnGenerate && aiInput) {
            btnGenerate.disabled = isGenerating || !aiInput.value.trim();
        }
    }

    if (aiInput) {
        aiInput.addEventListener('input', updateGenerateBtn);
        aiInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && aiInput.value.trim()) {
                e.preventDefault();
                if (!isGenerating) runReferenceSearch();
            }
        });
    }

    // Suggestion chip clicks - populate input
    document.querySelectorAll('.ref-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            if (isGenerating) return; // Block during generation
            if (aiInput) {
                aiInput.value = chip.dataset.ref;
                aiInput.focus();
                updateGenerateBtn();
            }
        });
    });

    async function runReferenceSearch() {
        const prompt = aiInput ? aiInput.value.trim() : '';
        if (!prompt || isGenerating) return;

        // Check rate limit
        if (getRemainingUses() <= 0) {
            const limitMsg = window.lang === 'id'
                ? 'Batas pemakaian AI hari ini sudah habis (15x). Coba lagi besok!'
                : 'Daily AI limit reached (15 uses). Try again tomorrow!';
            if (typeof showToast === 'function') showToast(limitMsg);
            return;
        }

        // Lock input
        isGenerating = true;
        if (aiInput) aiInput.readOnly = true;
        if (btnGenerate) btnGenerate.disabled = true;
        if (btnRegenerate) btnRegenerate.disabled = true;

        // Show loading state
        refResultsArea.style.display = 'block';
        refResultsGrid.innerHTML = '<div class="loading-spinner"><div class="spinner"></div></div>';
        const generatingText = window.t ? (window.lang === 'id' ? 'Sedang membuat...' : 'Generating...') : 'Generating...';
        refResultsCount.textContent = generatingText;

        try {
            const results = await aiColorSearch(prompt);
            renderRefResults(results);
            useToken(); // Count only on success
        } catch (error) {
            console.error("Search error:", error);
            refResultsGrid.innerHTML = '<div class="error-msg" style="padding:20px;text-align:center;width:100%;">Gagal memuat warna. Coba lagi.</div>';
        } finally {
            // Unlock input
            isGenerating = false;
            if (aiInput) aiInput.readOnly = false;
            if (btnGenerate) btnGenerate.disabled = false;
            if (btnRegenerate) btnRegenerate.disabled = false;
            updateGenerateBtn();
        }
    }

    function renderRefResults(results) {
        refResultsGrid.innerHTML = '';
        if (!results || !results.length) {
            refResultsArea.style.display = 'none';
            return;
        }

        refResultsArea.style.display = 'block';
        const colorsWord = window.t ? window.t('lbl_colors_word') : 'warna';
        refResultsCount.textContent = results.length + ' ' + colorsWord;

        results.forEach((result, index) => {
            const item = document.createElement('div');
            item.className = 'ref-color-item';
            item.dataset.hex = result.hex.toLowerCase();

            const { r, g, b } = hexToRgb(result.hex);
            const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
            const textColor = luminance > 0.6 ? '#1a1a2e' : '#ffffff';

            item.innerHTML = `
                <div class="ref-color-swatch" style="background:${result.hex};">
                    <span class="ref-color-hex" style="color:${textColor};">${result.hex.toUpperCase()}</span>
                </div>
                <div class="ref-color-info">
                    <span class="ref-color-name">${capitalizeName(result.name)}</span>
                    <span class="ref-color-conf">${result.confidence}</span>
                </div>
            `;

            item.style.animationDelay = `${Math.min(index * 40, 800)}ms`;

            item.addEventListener('click', () => {
                updateDisplay(result.hex, result.name, result.confidence);
                document.querySelectorAll('.ref-color-item').forEach(el => {
                    el.classList.toggle('active', el.dataset.hex === result.hex.toLowerCase());
                });
                showToast(window.t ? window.t('toast_palette_selected', { name: capitalizeName(result.name) }) : `Selected: ${result.name}`);
                document.getElementById('previewSection').scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            });

            refResultsGrid.appendChild(item);
        });

        if (results.length > 0) {
            updateDisplay(results[0].hex, results[0].name, results[0].confidence);
        }

        refResultsArea.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    if (btnGenerate) {
        btnGenerate.addEventListener('click', runReferenceSearch);
    }

    if (btnRegenerate) {
        btnRegenerate.addEventListener('click', runReferenceSearch);
    }

    updateGenerateBtn();
});

