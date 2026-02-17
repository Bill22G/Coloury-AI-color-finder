

document.addEventListener('DOMContentLoaded', () => {
    const uploadArea = document.getElementById('uploadArea');
    const imageInput = document.getElementById('imageInput');
    const imagePreviewContainer = document.getElementById('imagePreviewContainer');
    const imagePreview = document.getElementById('imagePreview');
    const extractCanvas = document.getElementById('extractCanvas');
    const removeImageBtn = document.getElementById('removeImageBtn');
    const extractResultSection = document.getElementById('extractResultSection');
    const extractPaletteGrid = document.getElementById('extractPaletteGrid');
    const extractDetailSection = document.getElementById('extractDetailSection');
    const extractSelectedSwatch = document.getElementById('extractSelectedSwatch');
    const extractSelectedName = document.getElementById('extractSelectedName');
    const extractHarmonyStrip = document.getElementById('extractHarmonyStrip');
    const extHexCode = document.getElementById('extHexCode');
    const extRgbCode = document.getElementById('extRgbCode');
    const extHslCode = document.getElementById('extHslCode');
    const extCmykCode = document.getElementById('extCmykCode');

    uploadArea.addEventListener('click', () => imageInput.click());

    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('drag-over');
    });

    uploadArea.addEventListener('dragleave', () => uploadArea.classList.remove('drag-over'));

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('drag-over');
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) processImage(file);
    });

    imageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) processImage(file);
    });

    removeImageBtn.addEventListener('click', () => {
        imagePreviewContainer.style.display = 'none';
        extractResultSection.style.display = 'none';
        extractDetailSection.style.display = 'none';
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
        extractResultSection.style.display = 'block';

        colors.forEach(hex => {
            const item = document.createElement('div');
            item.className = 'extract-color-item';
            item.innerHTML = `
                <div class="extract-color-swatch" style="background:${hex};"></div>
                <span class="extract-color-hex">${hex.toUpperCase()}</span>
            `;
            item.addEventListener('click', () => selectExtractedColor(hex));
            extractPaletteGrid.appendChild(item);
        });

        if (colors.length) selectExtractedColor(colors[0]);
    }

    function selectExtractedColor(hex) {
        const name = findClosestName(hex);
        const { r, g, b } = hexToRgb(hex);
        const hsl = rgbToHsl(r, g, b);
        const cmyk = rgbToCmyk(r, g, b);

        extractDetailSection.style.display = 'block';
        extractSelectedSwatch.style.background = hex;
        extractSelectedName.innerHTML = `${capitalizeName(name)} <span style="color:var(--text-muted);font-size:12px;">(${window.t('lbl_photo')})</span>`;

        extHexCode.textContent = hex.toUpperCase();
        extRgbCode.textContent = `rgb(${r}, ${g}, ${b})`;
        extHslCode.textContent = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
        extCmykCode.textContent = `cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)`;

        renderHarmonyStrip(extractHarmonyStrip, hex);
        showToast(t('toast_extracted', { color: hex.toUpperCase() }));
    }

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
});

