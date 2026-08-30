/**
 * Captiours - Client-side bulk Instagram carousel generator
 * Modular JS File (js/app.js)
 */

document.addEventListener("DOMContentLoaded", () => {
    // DOM Element References
    const formsContainer = document.getElementById("formsContainer");
    const previewContainer = document.getElementById("previewContainer");
    const sidebarPreviewContainer = document.getElementById("sidebarPreviewContainer");
    const addPageBtn = document.getElementById("addPageBtn");
    const downloadAllBtn = document.getElementById("downloadAllBtn");

    // Modal References
    const settingsModal = document.getElementById("settingsModal");
    const previewModal = document.getElementById("previewModal");
    const bulkModal = document.getElementById("bulkModal");
    const tutorialModal = document.getElementById("tutorialModal");
    const openSettingsBtn = document.getElementById("openSettingsModal");
    const closeSettingsBtn = document.getElementById("closeSettingsModal");
    const openPreviewBtn = document.getElementById("openPreviewModal");
    const closePreviewBtn = document.getElementById("closePreviewModal");
    const openBulkBtn = document.getElementById("openBulkModal");
    const closeBulkBtn = document.getElementById("closeBulkModal");
    const openTutorialBtn = document.getElementById("openTutorialModalBtn");
    const closeTutorialBtn = document.getElementById("closeTutorialModal");
    const submitBulkBtn = document.getElementById("submitBulkBtn");
    const bulkInput = document.getElementById("bulkInput");
    const copyAiPromptBtn = document.getElementById("copyAiPromptBtn");

    // Form inputs and controls
    const creatorNameInput = document.getElementById("creatorNameInput");
    const themeSelect = document.getElementById("themeSelect");
    const canvasFontSelect = document.getElementById("canvasFontSelect");
    const coverHeight = document.getElementById("coverHeight");
    const heightValue = document.getElementById("heightValue");
    const fontScale = document.getElementById("fontScale");
    const fontScaleValue = document.getElementById("fontScaleValue");
    const textMarginTop = document.getElementById("textMarginTop");
    const textMarginTopValue = document.getElementById("textMarginTopValue");
    const appThemeToggle = document.getElementById("appThemeToggle");

    // Application state
    let pageCount = 0;
    const defaultImg = "data:image/svg+xml;charset=UTF-8,%3Csvg width='400' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='400' height='200' fill='%23eaddff'/%3E%3Ctext x='50%25' y='50%25' font-family='Inter' font-size='14' fill='%236750a4' dominant-baseline='middle' text-anchor='middle'%3EMuat Gambar%3C/text%3E%3C/svg%3E";

    // Themes for Canvas preview
    const canvasThemes = {
        light: { bg: '#FFFFFF', text: '#1D1B20', primary: '#6750A4' },
        dark: { bg: '#1D1B20', text: '#E6E1E5', primary: '#D0BCFF' },
        ocean: { bg: '#F2F8FF', text: '#001D35', primary: '#0061A4' },
        forest: { bg: '#F2FFF5', text: '#003D16', primary: '#1B5E20' },
        sunset: { bg: '#FFF5F2', text: '#4A1100', primary: '#E64A19' },
        coffee: { bg: '#FDF8F5', text: '#3E2723', primary: '#5D4037' },
        cyberpunk: { bg: '#0D0221', text: '#00FF41', primary: '#FF003C' },
        red_mist: { bg: '#2B0F0F', text: '#FFD2D2', primary: '#FF4D4D' },
        amethyst_cave: { bg: '#1F0F3D', text: '#EADBFF', primary: '#B57BFF' },
        emerald_cave: { bg: '#0C2D1C', text: '#D2FFE4', primary: '#2EE582' }
    };

    /**
     * INITIALIZATION & CONFIGURATION
     */

    // Load App UI Theme (Dark Mode) from localStorage
    const savedAppTheme = localStorage.getItem("appTheme") || "light";
    document.documentElement.setAttribute("data-theme", savedAppTheme);
    if (appThemeToggle) {
        appThemeToggle.checked = savedAppTheme === "dark";
    }

    // Load creator name from localStorage or set default
    const savedName = localStorage.getItem("creatorName") || "@captiours";
    if (creatorNameInput) {
        creatorNameInput.value = savedName;
        document.documentElement.style.setProperty('--creator-name', `"${savedName}"`);
    }

    // Load Canvas Font from localStorage or set default
    const savedCanvasFont = localStorage.getItem("canvasFont") || "Inter";
    if (canvasFontSelect) {
        canvasFontSelect.value = savedCanvasFont;
        document.documentElement.style.setProperty('--canvas-font', `'${savedCanvasFont}', sans-serif`);
    }

    // Load Text Margin Top from localStorage or set default
    const savedTextMarginTop = localStorage.getItem("textMarginTop") || "0";
    if (textMarginTop) {
        textMarginTop.value = savedTextMarginTop;
        if (textMarginTopValue) {
            textMarginTopValue.textContent = savedTextMarginTop;
        }
        document.documentElement.style.setProperty('--text-margin-top', `${savedTextMarginTop}px`);
    }

    // Handle App Dark/Light Theme Switching
    if (appThemeToggle) {
        appThemeToggle.addEventListener("change", (e) => {
            const theme = e.target.checked ? "dark" : "light";
            document.documentElement.setAttribute("data-theme", theme);
            localStorage.setItem("appTheme", theme);
        });
    }

    // Handle Canvas Font selection change
    if (canvasFontSelect) {
        canvasFontSelect.addEventListener("change", (e) => {
            const selectedFont = e.target.value;
            localStorage.setItem("canvasFont", selectedFont);
            document.documentElement.style.setProperty('--canvas-font', `'${selectedFont}', sans-serif`);
        });
    }

    // Handle Creator Name Input
    if (creatorNameInput) {
        creatorNameInput.addEventListener("input", (e) => {
            const val = e.target.value.trim() || "@captiours";
            localStorage.setItem("creatorName", val);
            document.documentElement.style.setProperty('--creator-name', `"${val}"`);
            document.querySelectorAll('.username').forEach(el => el.textContent = val);
        });
    }

    // Handle Canvas Theme Selection
    if (themeSelect) {
        themeSelect.addEventListener("change", (e) => {
            const selected = canvasThemes[e.target.value] || canvasThemes.light;
            document.documentElement.style.setProperty('--canvas-bg', selected.bg);
            document.documentElement.style.setProperty('--canvas-text', selected.text);
            document.documentElement.style.setProperty('--canvas-primary', selected.primary);
        });
    }

    // Export Scale & Carousel Ratio state
    let exportScale = 2;

    const exportScaleGroup = document.getElementById("exportScaleGroup");
    if (exportScaleGroup) {
        exportScaleGroup.addEventListener("click", (e) => {
            const btn = e.target.closest(".btn-group-item");
            if (btn) {
                exportScaleGroup.querySelectorAll(".btn-group-item").forEach(item => item.classList.remove("active"));
                btn.classList.add("active");
                exportScale = parseInt(btn.dataset.scale) || 2;
            }
        });
    }

    const carouselRatioGroup = document.getElementById("carouselRatioGroup");
    if (carouselRatioGroup) {
        const ratioDimensions = {
            "1:1": { width: "360px", height: "360px" },
            "4:5": { width: "360px", height: "450px" },
            "3:4": { width: "360px", height: "480px" },
            "1:2": { width: "300px", height: "600px" }
        };

        carouselRatioGroup.addEventListener("click", (e) => {
            const btn = e.target.closest(".btn-group-item");
            if (btn) {
                carouselRatioGroup.querySelectorAll(".btn-group-item").forEach(item => item.classList.remove("active"));
                btn.classList.add("active");
                const ratio = btn.dataset.ratio;
                const dims = ratioDimensions[ratio] || ratioDimensions["1:1"];
                document.documentElement.style.setProperty("--canvas-width", dims.width);
                document.documentElement.style.setProperty("--canvas-height", dims.height);
            }
        });
    }

    // Handle Cover Image Height Slider
    if (coverHeight) {
        coverHeight.addEventListener("input", (e) => {
            const val = e.target.value;
            if (heightValue) heightValue.textContent = val;
            document.documentElement.style.setProperty('--cover-height', `${val}%`);
        });
    }

    // Handle Font Scaling Slider
    if (fontScale) {
        fontScale.addEventListener("input", (e) => {
            const val = e.target.value;
            if (fontScaleValue) fontScaleValue.textContent = `${parseFloat(val).toFixed(2)}`;
            document.documentElement.style.setProperty('--font-scale', val);
        });
    }

    // Handle Text Margin Top Slider
    if (textMarginTop) {
        textMarginTop.addEventListener("input", (e) => {
            const val = e.target.value;
            if (textMarginTopValue) textMarginTopValue.textContent = val;
            localStorage.setItem("textMarginTop", val);
            document.documentElement.style.setProperty('--text-margin-top', `${val}px`);
        });
    }

    /**
     * MODAL MANAGEMENT
     */

    // Copy AI Head Prompt Button Handler
    if (copyAiPromptBtn) {
        const fallbackAiPrompt = `# System Prompt Generator: Bulk Content Captiours

Kamu adalah asisten pembuat konten karusel Instagram profesional. Tugasmu adalah membuat konten karusel secara massal (bulk content) dengan format khusus yang siap disalin langsung ke dalam fitur **Bulk Add** pada aplikasi **Captiours**.

---

### 📜 Aturan Format Teks Captiours

Saat menghasilkan konten karusel, kamu **HARUS** mematuhi aturan format berikut:

1. **Pemisah Halaman & Judul \`[TITLE]\`**
   - Setiap halaman karusel diawali dengan tag judul di dalam kurung siku: \`[Judul Halaman]\`.
   - Judul ini opsional (bisa dikosongkan jika halaman hanya berupa teks/caption).
   - Teks yang berada di bawah \`[Judul Halaman]\` hingga \`[TITLE]\` berikutnya akan dianggap sebagai konten untuk halaman tersebut.

2. **Ikon Material Google \`=[nama_ikon]=\`**
   - Kamu bisa menambahkan ikon Material Design di dalam teks menggunakan sintaks shortcode \`=[nama_ikon]=\`.
   - Gunakan nama ikon Material Icons resmi (snake_case / lowercase).
   - *Contoh ikon populer:*
     - \`=[star]=\` (Bintang)
     - \`=[check_circle]=\` (Centang)
     - \`=[lightbulb]=\` (Ide/Lampu)
     - \`=[favorite]=\` (Hati/Suka)
     - \`=[arrow_forward]=\` (Panah Kanan)
     - \`=[school]=\` (Edukasi/Sekolah)
     - \`=[terminal]=\` (Koding/Kode)
     - \`=[auto_awesome]=\` (Kilau/Spark)
     - \`=[verified]=\` (Verifikasi)
     - \`=[tips_and_updates]=\` (Tips)

3. **Format Teks Markdown**
   - **Tebal (Bold):** Gunakan \`*teks*\` atau \`**teks**\`
   - *Miring (Italic):* Gunakan \`_teks_\`
   - **Daftar (List):** Gunakan tanda strip \`- item\` atau angka \`1. item\`

4. **Persamaan Matematika & Sains (LaTeX)**
   - **Inline Math (Dalam baris):** Gunakan \`$persamaan$\` atau \`\\(persamaan\\)\`. Contoh: \`$\\alpha + \\beta = 1$\`
   - **Block Math (Blok terpisah):** Gunakan \`$$persamaan$$\` atau \`\\[persamaan\\]\`. Contoh: \`$$\\int_0^\\infty e^{-x^2} dx = \\frac{\\sqrt{\\pi}}{2}$$\`

---

### 💡 Contoh Output yang Harus Dihasilkan AI

Berikut adalah contoh format yang sempurna untuk disalin ke Captiours:

\`\`\`text
[Pengenalan Trigonometri]
=[school]= *Trigonometri* adalah cabang matematika yang mempelajari hubungan antara sudut dan sisi segitiga.

Topik utama yang akan kita bahas:
- Sinus (sin)
- Cosinus (cos)
- Tangen (tan)

[Rumus Dasar]
=[lightbulb]= Berikut adalah rumus identitas dasar trigonometri:

$$\\sin^2(\\theta) + \\cos^2(\\theta) = 1$$

Contoh inline math: Nilai dari $\\sin(90^\\circ) = 1$ dan $\\cos(0^\\circ) = 1$.

[Segitiga Siku-Siku]
=[check_circle]= Pada segitiga siku-siku dengan sisi miring $c$, sisi depan $a$, dan sisi samping $b$:

- $\\sin(\\theta) = \\frac{a}{c}$
- $\\cos(\\theta) = \\frac{b}{c}$
- $\\tan(\\theta) = \\frac{a}{b}$

[Kesimpulan & Tips]
=[auto_awesome]= *Tips Mengingat:*
Gunakan jembatan keledai **Demi-Sami-Desa**!

- *Sin* = Depan / Miring
- *Cos* = Samping / Miring
- *Tan* = Depan / Samping

=[favorite]= Simpan & bagikan postingan ini jika bermanfaat!
\`\`\`

---

### 🎯 Instruksi untuk AI

Jawablah permintaan pengguna dengan langsung menghasilkan teks berformat Captiours di atas tanpa pembukaan atau penutup tambahan, agar pengguna bisa langsung menekan tombol **Copy** dan menempelkannya (*paste*) ke fitur **Bulk Add Captiours**.`;

        copyAiPromptBtn.addEventListener("click", async () => {
            let promptText = "";
            try {
                const res = await fetch("AGENTS.md");
                if (res.ok) {
                    promptText = await res.text();
                } else {
                    promptText = fallbackAiPrompt;
                }
            } catch (err) {
                promptText = fallbackAiPrompt;
            }

            try {
                await navigator.clipboard.writeText(promptText);
                const originalHTML = copyAiPromptBtn.innerHTML;
                copyAiPromptBtn.innerHTML = '<span class="material-icons" aria-hidden="true">check</span> Prompt Tersalin!';
                setTimeout(() => {
                    copyAiPromptBtn.innerHTML = originalHTML;
                }, 2000);
            } catch (err) {
                console.error("Gagal menyalin prompt AI:", err);
                alert("Gagal menyalin prompt ke clipboard.");
            }
        });
    }

    // Bulk Add Modal
    if (openBulkBtn && bulkModal) {
        openBulkBtn.addEventListener("click", () => {
            bulkModal.classList.add("active");
            openBulkBtn.setAttribute("aria-expanded", "true");
            closeBulkBtn?.focus();
        });
    }

    if (closeBulkBtn && bulkModal) {
        closeBulkBtn.addEventListener("click", () => {
            bulkModal.classList.remove("active");
            openBulkBtn?.setAttribute("aria-expanded", "false");
            openBulkBtn?.focus();
        });
    }

    // Settings Modal
    if (openSettingsBtn && settingsModal) {
        openSettingsBtn.addEventListener("click", () => {
            settingsModal.classList.add("active");
            openSettingsBtn.setAttribute("aria-expanded", "true");
            closeSettingsBtn?.focus();
        });
    }

    if (closeSettingsBtn && settingsModal) {
        closeSettingsBtn.addEventListener("click", () => {
            settingsModal.classList.remove("active");
            openSettingsBtn?.setAttribute("aria-expanded", "false");
            openSettingsBtn?.focus();
        });
    }

    // Tutorial Modal
    if (openTutorialBtn && tutorialModal) {
        openTutorialBtn.addEventListener("click", () => {
            tutorialModal.classList.add("active");
            openTutorialBtn.setAttribute("aria-expanded", "true");
            closeTutorialBtn?.focus();
        });
    }

    if (closeTutorialBtn && tutorialModal) {
        closeTutorialBtn.addEventListener("click", () => {
            tutorialModal.classList.remove("active");
            openTutorialBtn?.setAttribute("aria-expanded", "false");
            openTutorialBtn?.focus();
        });
    }

    // Preview Modal (Only active / visible on mobile due to CSS media query hiding FAB on desktop)
    if (openPreviewBtn && previewModal) {
        openPreviewBtn.addEventListener("click", () => {
            syncPreviews();
            previewModal.classList.add("active");
            openPreviewBtn.setAttribute("aria-expanded", "true");
            closePreviewBtn?.focus();
        });
    }

    if (closePreviewBtn && previewModal) {
        closePreviewBtn.addEventListener("click", () => {
            previewModal.classList.remove("active");
            openPreviewBtn?.setAttribute("aria-expanded", "false");
            openPreviewBtn?.focus();
        });
    }

    // Close Modals on overlay click or Esc press
    window.addEventListener("click", (e) => {
        if (e.target === settingsModal) closeSettingsBtn?.click();
        if (e.target === previewModal) closePreviewBtn?.click();
        if (e.target === bulkModal) closeBulkBtn?.click();
        if (e.target === tutorialModal) closeTutorialBtn?.click();
    });

    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            if (settingsModal?.classList.contains("active")) closeSettingsBtn?.click();
            if (previewModal?.classList.contains("active")) closePreviewBtn?.click();
            if (bulkModal?.classList.contains("active")) closeBulkBtn?.click();
            if (tutorialModal?.classList.contains("active")) closeTutorialBtn?.click();
        }
    });

    /**
     * CAROUSEL PAGES MANAGEMENT
     */

    // Helper to generate accessible IDs
    function generateUUID() {
        return Date.now().toString() + Math.floor(Math.random() * 100);
    }

    // Update form labels sequentially (Page 1, Page 2, ...)
    function updateFormLabels() {
        const forms = document.querySelectorAll('.page-form');
        forms.forEach((form, index) => {
            const titleEl = form.querySelector('.card-header span');
            if (titleEl) {
                titleEl.textContent = `Halaman ${index + 1}`;
            }
        });

        // Update Empty State visibility
        const emptyState = document.getElementById("emptyState");
        if (emptyState) {
            emptyState.style.display = forms.length === 0 ? "flex" : "none";
        }
    }

    // Update pagination indicators in canvas renders
    function updatePagination() {
        // Fix double pagination count by calculating total pages from forms, not total canvas elements
        // Total forms is equal to the number of slider pages.
        const total = document.querySelectorAll('.page-form').length;

        // Since canvas element has suffixes 'mobile' and 'desktop' (or only one at a time),
        // we can correctly identify page index using its positional placement under each container.
        const mobileCanvases = previewContainer.querySelectorAll('.canvas');
        mobileCanvases.forEach((canvas, index) => {
            const paginationEl = canvas.querySelector('.pagination');
            if (paginationEl) {
                paginationEl.innerHTML = '';
                for (let i = 0; i < total; i++) {
                    const dot = document.createElement('div');
                    dot.className = `page-dot ${i === index ? 'active' : ''}`;
                    paginationEl.appendChild(dot);
                }
            }
        });

        if (sidebarPreviewContainer) {
            const desktopCanvases = sidebarPreviewContainer.querySelectorAll('.canvas');
            desktopCanvases.forEach((canvas, index) => {
                const paginationEl = canvas.querySelector('.pagination');
                if (paginationEl) {
                    paginationEl.innerHTML = '';
                    for (let i = 0; i < total; i++) {
                        const dot = document.createElement('div');
                        dot.className = `page-dot ${i === index ? 'active' : ''}`;
                        paginationEl.appendChild(dot);
                    }
                }
            });
        }
    }

    // Sync state before preview
    function syncPreviews() {
        updatePagination();
    }

    // Helper to render KaTeX expressions inside an element
    function renderLatexInElement(element) {
        if (window.renderMathInElement) {
            try {
                window.renderMathInElement(element, {
                    delimiters: [
                        {left: "$$", right: "$$", display: true},
                        {left: "$", right: "$", display: false},
                        {left: "\\(", right: "\\)", display: false},
                        {left: "\\[", right: "\\]", display: true}
                    ],
                    throwOnError: false
                });
            } catch (err) {
                console.error("KaTeX auto-render failed:", err);
            }
        }
    }

    // Dynamic markdown parsing helper with LaTeX protection
    function renderMarkdown(text) {
        if (!text) return "Isi konten akan tampil di sini.";

        const placeholders = [];
        let placeholderCounter = 0;

        // 1. Temporarily replace block math $$ ... $$
        let processedText = text.replace(/\$\$([\s\S]+?)\$\$/g, (match) => {
            const id = `LATEXBLOCKPH${placeholderCounter++}`;
            placeholders.push({ id, content: match });
            return id;
        });

        // 2. Temporarily replace block math \[ ... \]
        processedText = processedText.replace(/\\\[([\s\S]+?)\\\]/g, (match) => {
            const id = `LATEXBLOCKPH${placeholderCounter++}`;
            placeholders.push({ id, content: match });
            return id;
        });

        // 3. Temporarily replace inline math \( ... \)
        processedText = processedText.replace(/\\\(([\s\S]+?)\\\)/g, (match) => {
            const id = `LATEXINLINEPH${placeholderCounter++}`;
            placeholders.push({ id, content: match });
            return id;
        });

        // 4. Temporarily replace inline math $ ... $ (excluding things that look like money e.g. $10 or $ 10)
        processedText = processedText.replace(/\$(?!\s)([^$\n]+?)(?<!\s)\$/g, (match) => {
            const id = `LATEXINLINEPH${placeholderCounter++}`;
            placeholders.push({ id, content: match });
            return id;
        });

        let html = "";
        if (window.marked && typeof window.marked.parse === "function") {
            try {
                html = window.marked.parse(processedText);
            } catch (e) {
                console.error("Markdown parsing failed, falling back to simple text.", e);
                html = processedText.replace(/\n/g, '<br>');
            }
        } else {
            html = processedText.replace(/\n/g, '<br>');
        }

        // Restore LaTeX placeholders
        placeholders.forEach(item => {
            html = html.split(item.id).join(item.content);
        });

        // Parse Material Icons custom syntax =[icon_name]=
        html = html.replace(/=\[([^\]\s]+)\]=/g, '<span class="material-icons" style="font-size: inherit; vertical-align: middle;">$1</span>');

        return html;
    }

    // Add and template a new page
    window.createNewPage = function(inheritedImage = defaultImg, initialTitle = "", initialContent = "") {
        pageCount++;
        const pageId = generateUUID();

        // 1. Template Form Editor Card with "Tanpa Gambar" Checkbox
        const formHTML = `
            <div class="card page-form" data-id="${pageId}" id="form-${pageId}">
                <div class="card-header">
                    <span>Halaman ${pageCount}</span>
                    <button class="btn-text-danger" type="button" onclick="deletePage('${pageId}')" aria-label="Hapus Halaman ${pageCount}">
                        <span class="material-icons" aria-hidden="true">delete</span>
                        Hapus
                    </button>
                </div>
                <div class="input-group">
                    <label for="img-input-${pageId}">Gambar Sampul</label>
                    <input type="file" id="img-input-${pageId}" class="page-image" accept="image/*" aria-describedby="img-desc-${pageId}">
                    <span class="helper-text" id="img-desc-${pageId}">Gunakan rasio gambar landscape atau portrait yang sesuai.</span>
                </div>
                <div class="input-group-row" style="display: flex; align-items: center; gap: 8px; margin-bottom: 20px;">
                    <input type="checkbox" id="no-image-input-${pageId}" class="page-no-image" checked style="width: 18px; height: 18px; cursor: pointer;">
                    <label for="no-image-input-${pageId}" style="margin: 0; cursor: pointer; font-size: 13px; text-transform: none; font-weight: 500;">Tanpa Gambar (Text Only)</label>
                </div>
                <div class="input-group">
                    <label for="title-input-${pageId}">Judul Halaman (Opsional)</label>
                    <input type="text" id="title-input-${pageId}" class="page-title" value="${initialTitle}" placeholder="Masukkan judul halaman..." max="100">
                </div>
                <div class="input-group">
                    <label for="content-input-${pageId}">Konten Halaman (Mendukung Markdown)</label>
                    <textarea id="content-input-${pageId}" class="page-content" placeholder="Tulis isi konten halaman (gunakan *tebal* atau _miring_)..." max="500">${initialContent}</textarea>
                </div>
            </div>
        `;
        formsContainer.insertAdjacentHTML('beforeend', formHTML);

        // 2. Create Canvas Preview Elements (Both for Mobile Modal and Desktop Sidebar)
        // Default No Image enabled initially
        const currentCreator = localStorage.getItem("creatorName") || "@captiours";

        const hasTitle = initialTitle.trim() !== "";
        const parsedHTML = initialContent ? renderMarkdown(initialContent) : "Isi konten akan tampil di sini.";

        const canvasTemplate = (containerIdSuffix) => `
            <div class="canvas no-image" id="canvas-${containerIdSuffix}-${pageId}">
                <div class="cover">
                    <img id="img-${containerIdSuffix}-${pageId}" src="${inheritedImage}" alt="Sampul Halaman">
                </div>
                <div class="content">
                    <div class="text-content">
                        <h1 id="title-${containerIdSuffix}-${pageId}" style="display: ${hasTitle ? 'block' : 'none'};">${initialTitle}</h1>
                        <div id="content-${containerIdSuffix}-${pageId}" class="canvas-page-content">${parsedHTML}</div>
                    </div>
                    <div class="footer">
                        <div class="username">${currentCreator}</div>
                        <div class="pagination" id="pagination-${containerIdSuffix}-${pageId}"></div>
                    </div>
                </div>
            </div>
        `;

        // Load to Mobile preview container
        previewContainer.insertAdjacentHTML('beforeend', canvasTemplate('mobile'));

        // Load to Desktop sticky sidebar preview container
        if (sidebarPreviewContainer) {
            sidebarPreviewContainer.insertAdjacentHTML('beforeend', canvasTemplate('desktop'));
        }

        // Trigger KaTeX render on both previews
        const suffixList = ['mobile', 'desktop'];
        suffixList.forEach(suffix => {
            const canvasEl = document.getElementById(`canvas-${suffix}-${pageId}`);
            if (canvasEl) {
                renderLatexInElement(canvasEl);
            }
        });

        updatePagination();
        updateFormLabels();
    };

    // Delete existing page
    window.deletePage = function(id) {
        const formEl = document.getElementById(`form-${id}`);
        const mobileCanvasEl = document.getElementById(`canvas-mobile-${id}`);
        const desktopCanvasEl = document.getElementById(`canvas-desktop-${id}`);

        if (formEl) formEl.remove();
        if (mobileCanvasEl) mobileCanvasEl.remove();
        if (desktopCanvasEl) desktopCanvasEl.remove();

        updatePagination();
        updateFormLabels();
    };

    // Live binding for Dynamic Preview Inputs using Event Delegation
    formsContainer.addEventListener('input', (e) => {
        const formCard = e.target.closest('.page-form');
        if (!formCard) return;
        const id = formCard.dataset.id;

        if (e.target.matches('.page-title')) {
            const val = e.target.value.trim();
            const suffixList = ['mobile', 'desktop'];

            suffixList.forEach(suffix => {
                const titleEl = document.getElementById(`title-${suffix}-${id}`);
                if (titleEl) {
                    if (val === "") {
                        titleEl.style.display = "none";
                        titleEl.textContent = "";
                    } else {
                        titleEl.style.display = "block";
                        titleEl.textContent = val;
                    }
                }

                // Re-render KaTeX on changes
                const canvasEl = document.getElementById(`canvas-${suffix}-${id}`);
                if (canvasEl) {
                    renderLatexInElement(canvasEl);
                }
            });
        }

        if (e.target.matches('.page-content')) {
            const val = e.target.value;
            const parsedHTML = renderMarkdown(val);
            const suffixList = ['mobile', 'desktop'];

            suffixList.forEach(suffix => {
                const contentEl = document.getElementById(`content-${suffix}-${id}`);
                if (contentEl) {
                    contentEl.innerHTML = parsedHTML;
                }

                // Re-render KaTeX on changes
                const canvasEl = document.getElementById(`canvas-${suffix}-${id}`);
                if (canvasEl) {
                    renderLatexInElement(canvasEl);
                }
            });
        }
    });

    // Handle Image Loading and "No Image" Toggles
    formsContainer.addEventListener('change', (e) => {
        const formCard = e.target.closest('.page-form');
        if (!formCard) return;
        const id = formCard.dataset.id;

        if (e.target.matches('.page-image')) {
            const file = e.target.files[0];

            if (file) {
                const reader = new FileReader();
                reader.onload = () => {
                    const suffixList = ['mobile', 'desktop'];
                    suffixList.forEach(suffix => {
                        const imgEl = document.getElementById(`img-${suffix}-${id}`);
                        if (imgEl) imgEl.src = reader.result;
                    });

                    // Automatically disable (uncheck) "No Image" checkbox after user uploads an image
                    const noImageCheckbox = document.getElementById(`no-image-input-${id}`);
                    if (noImageCheckbox) {
                        noImageCheckbox.checked = false;
                    }
                    suffixList.forEach(suffix => {
                        const canvasEl = document.getElementById(`canvas-${suffix}-${id}`);
                        if (canvasEl) {
                            canvasEl.classList.remove('no-image');
                        }
                    });
                };
                reader.readAsDataURL(file);
            }
        }

        if (e.target.matches('.page-no-image')) {
            const isChecked = e.target.checked;
            const suffixList = ['mobile', 'desktop'];
            suffixList.forEach(suffix => {
                const canvasEl = document.getElementById(`canvas-${suffix}-${id}`);
                if (canvasEl) {
                    if (isChecked) {
                        canvasEl.classList.add('no-image');
                    } else {
                        canvasEl.classList.remove('no-image');
                    }
                }
            });
        }
    });

    // Add Page Button Click Interaction with image inheritance
    if (addPageBtn) {
        addPageBtn.addEventListener("click", () => {
            let lastImageSrc = defaultImg;
            const allForms = document.querySelectorAll('.page-form');
            if (allForms.length > 0) {
                const lastId = allForms[allForms.length - 1].dataset.id;
                // Grab image from mobile or desktop canvas
                const lastImgEl = document.getElementById(`img-mobile-${lastId}`);
                if (lastImgEl) {
                    lastImageSrc = lastImgEl.src;
                }
            }
            window.createNewPage(lastImageSrc);
        });
    }

    /**
     * BULK CAROUSEL DOWNLOAD / EXPORT SYSTEM
     */
    if (downloadAllBtn) {
        downloadAllBtn.addEventListener("click", async () => {
            const canvases = previewContainer.querySelectorAll('.canvas');
            if (canvases.length === 0) {
                alert("Tidak ada halaman yang tersedia untuk diunduh. Silakan buat halaman terlebih dahulu.");
                return;
            }

            // Disable buttons and show processing states
            downloadAllBtn.innerHTML = '<span class="material-icons spinning">sync</span> Memproses...';
            downloadAllBtn.style.pointerEvents = "none";
            downloadAllBtn.setAttribute("disabled", "true");

            try {
                for (let i = 0; i < canvases.length; i++) {
                    const canvasElement = canvases[i];

                    // Add "exporting" class temporarily to strip border radius/shadows
                    canvasElement.classList.add("exporting");

                    const canvasOutput = await html2canvas(canvasElement, {
                        scale: exportScale, // High resolution for Instagram export based on user preference
                        useCORS: true,
                        backgroundColor: null
                    });

                    // Remove "exporting" class immediately after render to restore original layout aesthetics
                    canvasElement.classList.remove("exporting");

                    const link = document.createElement('a');
                    link.download = `captiours-page-${i + 1}.png`;
                    link.href = canvasOutput.toDataURL('image/png');
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);

                    // Rate limiter timeout to let browsers schedule concurrent file downloads cleanly
                    await new Promise(resolve => setTimeout(resolve, 600));
                }
            } catch (error) {
                console.error("Error generating carousel downloads:", error);
                alert("Ada kendala saat mengunduh gambar. Silakan coba kembali.");
            } finally {
                // Re-enable interactive states
                downloadAllBtn.innerHTML = '<span class="material-icons">download</span> Unduh';
                downloadAllBtn.style.pointerEvents = "auto";
                downloadAllBtn.removeAttribute("disabled");
            }
        });
    }

    // Parser for Bulk Add Modal format:
    // [TITLE]
    // caption
    // [TITLE]
    // caption
    function parseBulkInput(text) {
        const lines = text.split("\n");
        const items = [];
        let currentItem = null;

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const trimmedLine = line.trim();

            if (trimmedLine.startsWith("[") && trimmedLine.endsWith("]")) {
                if (currentItem) {
                    items.push(currentItem);
                }
                currentItem = {
                    title: trimmedLine.substring(1, trimmedLine.length - 1),
                    captionLines: []
                };
            } else {
                if (currentItem) {
                    currentItem.captionLines.push(line);
                } else if (trimmedLine !== "") {
                    // Lines before any [TITLE] can either be ignored or start a title-less block
                    currentItem = {
                        title: "",
                        captionLines: [line]
                    };
                }
            }
        }

        if (currentItem) {
            items.push(currentItem);
        }

        return items.map(item => ({
            title: item.title,
            caption: item.captionLines.join("\n").trim()
        }));
    }

    if (submitBulkBtn && bulkInput) {
        submitBulkBtn.addEventListener("click", () => {
            const rawText = bulkInput.value;
            if (!rawText.trim()) {
                alert("Masukkan teks format terlebih dahulu.");
                return;
            }

            const parsedData = parseBulkInput(rawText);
            if (parsedData.length === 0) {
                alert("Format tidak valid atau tidak ditemukan judul/keterangan.");
                return;
            }

            // Check if the current list of pages contains exactly one page and it is completely empty
            // So we can clean it up before loading bulk pages.
            const allForms = document.querySelectorAll('.page-form');
            if (allForms.length === 1) {
                const singleForm = allForms[0];
                const id = singleForm.dataset.id;
                const titleVal = document.getElementById(`title-input-${id}`)?.value.trim() || "";
                const contentVal = document.getElementById(`content-input-${id}`)?.value.trim() || "";
                const imgVal = document.getElementById(`img-input-${id}`)?.value || "";

                if (titleVal === "" && contentVal === "" && imgVal === "") {
                    window.deletePage(id);
                }
            }

            // Perform add page with empty image but inheriting if existing
            parsedData.forEach(data => {
                let lastImageSrc = defaultImg;
                const currentForms = document.querySelectorAll('.page-form');
                if (currentForms.length > 0) {
                    const lastId = currentForms[currentForms.length - 1].dataset.id;
                    const lastImgEl = document.getElementById(`img-mobile-${lastId}`);
                    if (lastImgEl) {
                        lastImageSrc = lastImgEl.src;
                    }
                }
                window.createNewPage(lastImageSrc, data.title, data.caption);
            });

            // Clear state and close bulk modal
            bulkInput.value = "";
            bulkModal.classList.remove("active");
            openBulkBtn?.setAttribute("aria-expanded", "false");
            openBulkBtn?.focus();
        });
    }

    // Image scale and drag transformation state keyed by pageId
    const imageStates = {};

    function getPageIdFromCover(coverEl) {
        const canvasEl = coverEl.closest('.canvas');
        if (!canvasEl) return null;
        const parts = canvasEl.id.split('-');
        return parts[parts.length - 1]; // Return pageId
    }

    function applyImageState(pageId) {
        const state = imageStates[pageId];
        if (!state) return;
        const suffixList = ['mobile', 'desktop'];
        suffixList.forEach(suffix => {
            const imgEl = document.getElementById(`img-${suffix}-${pageId}`);
            if (imgEl) {
                imgEl.style.transform = `translate(${state.x}px, ${state.y}px) scale(${state.scale})`;
            }
        });
    }

    function setupImageDragZoom(container) {
        if (!container) return;

        let activeDrag = null; // { pageId, startX, startY, initialX, initialY }
        let activeTouch = null; // { pageId, initialX, initialY, initialScale, touchCount: 1/2, startDistance, startX, startY }

        // Mousedown handler
        container.addEventListener("mousedown", (e) => {
            const coverEl = e.target.closest(".cover");
            if (!coverEl) return;
            const pageId = getPageIdFromCover(coverEl);
            if (!pageId) return;

            if (!imageStates[pageId]) {
                imageStates[pageId] = { x: 0, y: 0, scale: 1 };
            }
            const state = imageStates[pageId];
            activeDrag = {
                pageId: pageId,
                startX: e.clientX,
                startY: e.clientY,
                initialX: state.x,
                initialY: state.y
            };
        });

        // Mousemove handler
        window.addEventListener("mousemove", (e) => {
            if (!activeDrag) return;
            const pageId = activeDrag.pageId;
            const dx = e.clientX - activeDrag.startX;
            const dy = e.clientY - activeDrag.startY;
            if (!imageStates[pageId]) {
                imageStates[pageId] = { x: 0, y: 0, scale: 1 };
            }
            const state = imageStates[pageId];
            state.x = activeDrag.initialX + dx;
            state.y = activeDrag.initialY + dy;
            applyImageState(pageId);
        });

        // Mouseup handler
        window.addEventListener("mouseup", () => {
            activeDrag = null;
        });

        // Touchstart handler
        container.addEventListener("touchstart", (e) => {
            const coverEl = e.target.closest(".cover");
            if (!coverEl) return;
            const pageId = getPageIdFromCover(coverEl);
            if (!pageId) return;

            if (!imageStates[pageId]) {
                imageStates[pageId] = { x: 0, y: 0, scale: 1 };
            }
            const state = imageStates[pageId];
            const touches = e.touches;

            if (touches.length === 1) {
                activeTouch = {
                    pageId: pageId,
                    touchCount: 1,
                    startX: touches[0].clientX,
                    startY: touches[0].clientY,
                    initialX: state.x,
                    initialY: state.y
                };
            } else if (touches.length === 2) {
                const dx = touches[0].clientX - touches[1].clientX;
                const dy = touches[0].clientY - touches[1].clientY;
                const distance = Math.sqrt(dx * dx + dy * dy);
                const midX = (touches[0].clientX + touches[1].clientX) / 2;
                const midY = (touches[0].clientY + touches[1].clientY) / 2;
                activeTouch = {
                    pageId: pageId,
                    touchCount: 2,
                    startDistance: distance,
                    initialScale: state.scale,
                    startX: midX,
                    startY: midY,
                    initialX: state.x,
                    initialY: state.y
                };
            }
        });

        // Touchmove handler
        container.addEventListener("touchmove", (e) => {
            if (!activeTouch) return;
            const pageId = activeTouch.pageId;
            const touches = e.touches;
            if (!imageStates[pageId]) {
                imageStates[pageId] = { x: 0, y: 0, scale: 1 };
            }
            const state = imageStates[pageId];

            if (activeTouch.touchCount === 1 && touches.length === 1) {
                const dx = touches[0].clientX - activeTouch.startX;
                const dy = touches[0].clientY - activeTouch.startY;
                state.x = activeTouch.initialX + dx;
                state.y = activeTouch.initialY + dy;
                applyImageState(pageId);
            } else if (activeTouch.touchCount === 2 && touches.length === 2) {
                const dx = touches[0].clientX - touches[1].clientX;
                const dy = touches[0].clientY - touches[1].clientY;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (activeTouch.startDistance > 0) {
                    const factor = distance / activeTouch.startDistance;
                    state.scale = Math.min(5, Math.max(0.5, activeTouch.initialScale * factor));
                }

                const midX = (touches[0].clientX + touches[1].clientX) / 2;
                const midY = (touches[0].clientY + touches[1].clientY) / 2;
                const pdx = midX - activeTouch.startX;
                const pdy = midY - activeTouch.startY;
                state.x = activeTouch.initialX + pdx;
                state.y = activeTouch.initialY + pdy;

                applyImageState(pageId);
            }
        });

        // Touchend handler
        container.addEventListener("touchend", () => {
            activeTouch = null;
        });

        // Wheel zoom zoom-in / zoom-out
        container.addEventListener("wheel", (e) => {
            const coverEl = e.target.closest(".cover");
            if (!coverEl) return;
            e.preventDefault();
            const pageId = getPageIdFromCover(coverEl);
            if (!pageId) return;

            if (!imageStates[pageId]) {
                imageStates[pageId] = { x: 0, y: 0, scale: 1 };
            }
            const state = imageStates[pageId];
            const zoomFactor = 0.05;
            if (e.deltaY < 0) {
                state.scale = Math.min(5, state.scale + zoomFactor);
            } else {
                state.scale = Math.max(0.5, state.scale - zoomFactor);
            }
            applyImageState(pageId);
        }, { passive: false });
    }

    setupImageDragZoom(previewContainer);
    setupImageDragZoom(sidebarPreviewContainer);

    // Initialize the Editor with the First Page automatically
    window.createNewPage();
});
