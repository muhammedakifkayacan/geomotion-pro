/**
 * GeoMotion Pro v4.5 — Professional Map & Satellite Motion Engine for After Effects
 *
 * Key Upgrades in v4.5:
 *   1. Seamless Full-Frame Stitched Map Atlas Engine (2304 x 1792 px per Zoom Level):
 *      - Stitches 9x7 (63 tiles) onto a single gap-free 2304x1792 PNG Atlas!
 *      - Automatically builds both a High-Res Detail Atlas (Z) AND a Wide Horizon Base Atlas (Z-2)
 *        so the entire 1920x1080 frame + 3D tilt horizon is 100% filled with zero seams or black gaps!
 *      - Includes multi-subdomain retry + parent-tile (Z-1) quadrant fallback so no missing tile
 *        ever renders as a black square!
 */

(function () {
    "use strict";

    var csInterface = new CSInterface();
    var map = null;
    var activeTileLayer = null;
    var previewGeoJSONLayer = null;
    var previewRouteLayer = null;
    var liveLinkEnabled = true;

    var featureCollection = [];
    var selectedFeatureId = null;

    var maptilerApiKey = "";
    var currentLang = "tr";
    var selectedModalStyleId = "esri_sat";
    var currentUiScale = "115";
    var activeMapLabelLang = "tr";

    var I18N = {
        tr: {
            langTag: "🇹🇷 TR",
            newComp: "Yeni",
            keyframeBtn: "Keyframe",
            finalizeBtn: "Finalize (İşle)",
            searchPlaceholder: "Yer, Ülke, Şehir, Bölge veya Enlem,Boylam Ara...",
            searchBtn: "Ara",
            mtKeyBadge: "🔑 MapTiler API Key:",
            saveKey: "Kaydet",
            getFreeKey: "Ücretsiz Key Al ↗",
            openModalBtn: "Harita Stili Seç",
            tabCollection: "Vektör Gezgini",
            tabStyles: "Katman Stilleri",
            tabLabels: "Etiketler & Pin",
            tabRoutes: "Rota Bağla & Uçuş",
            tabPrefs: "3D DEM & Ayarlar",
            boundaryBtn: "+ Sınır Ekle",
            roadsBtn: "+ Yollar",
            riversBtn: "+ Nehirler",
            fileBtn: "+ GeoJSON Dosyası",
            collectionTitle: "Vektör Koleksiyonu",
            selectHint: "İncelemek veya çizmek için bir özellik seçin",
            drawFeatureBtn: "Vektörü Çiz (Shape Layer)",
            fitViewBtn: "Görünüme Sığdır",
            addLabelBtn: "+ Etiket",
            stylePresetsTitle: "Shape Katman Stili Hazır Ayarları",
            saveStyleBtn: "+ Stili Kaydet",
            fillColor: "Dolgu Rengi",
            strokeColor: "Çizgi Rengi",
            strokeWidth: "Çizgi Kalınlığı (px)",
            fillOpacity: "Dolgu Opaklığı (%)",
            extrudeDepth: "3D Ekstrüzyon Derinliği",
            trimDuration: "Çizim Süresi (sn)",
            animateTrim: "Çizgiyi Animasyonla Çiz (Trim)",
            dashedStroke: "Kesik Çizgili Kenarlık",
            labelsTitle: "Dinamik Etiket & Pin Şablonları",
            labelTitleInput: "Etiket Başlığı",
            labelSubInput: "Alt Başlık / Koordinat",
            labelTemplate: "Etiket Şablonu",
            accentColor: "Vurgu Rengi",
            fontSize: "Yazı Boyutu (pt)",
            lockScale: "Ekrana Sabitle (Otomatik Ölçek)",
            faceCamera: "Kameraya Dönük Kal (3D Billboard)",
            addPinCenter: "+ Harita Merkezine Etiket Ekle",
            routesTitle: "Özellikleri Bağla (OSRM Karayolu & Uçuş Yayı)",
            originPlace: "Başlangıç (A Noktası)",
            destPlace: "Varış (B Noktası)",
            routeMode: "Rota Motoru",
            routeDuration: "Süre (sn)",
            dashedPath: "Kesik Çizgi",
            pinTracker: "Hareketli Pin",
            followView: "Görünümü Takip Et",
            previewPath: "Rotayı Önizle",
            drawRouteBtn: "Haritada Bağla ve Çiz",
            flyToTitle: "2-Nokta Arası Yumuşak Uçuş Geçişi (◆ → ◆)",
            fromPlace: "Nereden",
            toPlace: "Nereye",
            generateFlyTo: "Parabolik Uçuş Keyframeleri Üret",
            compSettingsTitle: "Mapcomp Ayarları & Finalize Seçenekleri",
            compName: "Mapcomp Adı",
            resolution: "Çözünürlük",
            gridSize: "Atlas Izgara Boyutu",
            fps: "Kare Hızı (FPS)",
            duration: "Süre (sn)",
            oceanColor: "Taban / Okyanus Rengi",
            multiZoomBlend: "Çoklu-Zoom Opaklık Harmanlama",
            writeAttribution: "Telif / Kaynak Metnini Yaz",
            demTitle: "3D DEM Yükseklik & Veri Sütunları",
            demExaggeration: "DEM Yükselti Çarpanı",
            demDensity: "DEM Örnekleme Yoğunluğu",
            buildDemBtn: "3D DEM Rölyefini Oluştur",
            drawDataBarsBtn: "3D Veri Sütunlarını Çiz",
            motionBlurCardTitle: "Motion Blur & AE Render Ayarları",
            mblurToggleLabel: "Motion Blur Durumu",
            shutterAngleLabel: "Shutter Angle (°)",
            shutterPhaseLabel: "Shutter Phase (°)",
            applyMotionBlurBtn: "Motion Blur'u After Effects'e Uygula",
            accessCardTitle: "UI / UX Erişilebilirlik & Harita Dili",
            prefsMapLangLabel: "Harita Üzerindeki Şehir/Ülke Yazı Dili",
            prefsUiScaleLabel: "Panel Yazı & Arayüz Ölçeği (UI Scale)",
            compSettingsBtn: "Ayar",
            compModalTitle: "Kompozisyon Ayarları & Format Yöneticisi",
            compModalSubtitle: "Mevcut kompozisyon ölçülerini değiştirin, Reels/4K formatlarına çoğaltın veya animasyonu optimize edin.",
            cmTabResize: "Ölçü Değiştir (Resize)",
            cmTabDuplicate: "Yeni Formata Çoğalt (Duplicate)",
            cmTabTools: "Animasyon, Easing & Performans",
            modalTitle: "Harita Stili Galerisi",
            modalSubtitle: "Kullanmak istediğiniz harita tipini görsel önizlemesine bakarak seçin",
            filterAll: "Tümü (17)",
            filterFree: "Ücretsiz (6)",
            filterSat: "Uydu",
            filterDark: "Koyu",
            filterMaptiler: "MapTiler Cloud (11)",
            modalSelectedLabel: "Seçili Harita:",
            modalApplyBtn: "✓ Bu Harita Stilini Seç",
            modalMtKeyBtn: "MapTiler API Key Ayarla",
            statusReady: "Mapcomp 1 Hazır — Haritayı kaydırın/yakınlaştırın ve [◆ Keyframe] veya [Finalize] butonuna tıklayın."
        },
        en: {
            langTag: "EN",
            newComp: "New",
            keyframeBtn: "Keyframe",
            finalizeBtn: "Finalize",
            searchPlaceholder: "Search Places, Countries, Cities, Regions or Lat,Lon...",
            searchBtn: "Search",
            mtKeyBadge: "MapTiler API Key:",
            saveKey: "Save Key",
            getFreeKey: "Get Free Key ↗",
            openModalBtn: "Select Map Style",
            tabCollection: "Feature Browser",
            tabStyles: "Layer Styles",
            tabLabels: "Labels",
            tabRoutes: "Connect & Fly",
            tabPrefs: "3D DEM & Prefs",
            boundaryBtn: "+ Boundary",
            roadsBtn: "+ Roads in View",
            riversBtn: "+ Rivers in View",
            fileBtn: "+ GeoJSON File",
            collectionTitle: "Feature Collection",
            selectHint: "Select a feature to inspect or draw",
            drawFeatureBtn: "Draw Feature (Shape Layer)",
            fitViewBtn: "Fit View",
            addLabelBtn: "+ Label",
            stylePresetsTitle: "Shape Layer Style Presets",
            saveStyleBtn: "+ Save Style",
            fillColor: "Fill Color",
            strokeColor: "Stroke Color",
            strokeWidth: "Stroke Width (px)",
            fillOpacity: "Fill Opacity (%)",
            extrudeDepth: "3D Extrude Depth",
            trimDuration: "Trim Duration (s)",
            animateTrim: "Animate Trim Paths In",
            dashedStroke: "Dashed Border Stroke",
            labelsTitle: "Dynamic Label & Pin Templates",
            labelTitleInput: "Label Title",
            labelSubInput: "Subtitle / Coordinates",
            labelTemplate: "Label Template",
            accentColor: "Accent Color",
            fontSize: "Font Size (pt)",
            lockScale: "Lock Scale to Screen (Auto-Scale)",
            faceCamera: "Always Face Camera (3D Billboard)",
            addPinCenter: "+ Add Label at Mapcomp Center",
            routesTitle: "Connect Features (OSRM Road & Flight Arcs)",
            originPlace: "Origin (Feature A)",
            destPlace: "Destination (Feature B)",
            routeMode: "Routing Engine",
            routeDuration: "Duration (s)",
            dashedPath: "Dashed Path",
            pinTracker: "Pin Tracker",
            followView: "Follow View",
            previewPath: "Preview Path",
            drawRouteBtn: "Connect & Draw in Mapcomp",
            flyToTitle: "2-Point Mapcomp Fly-To Transition (◆ → ◆)",
            fromPlace: "From Place",
            toPlace: "To Place",
            generateFlyTo: "Generate Parabolic Fly-To Keyframes",
            compSettingsTitle: "Mapcomp Settings & Finalize Options",
            compName: "Mapcomp Name",
            resolution: "Resolution",
            gridSize: "Tile Grid Size",
            fps: "Frame Rate (FPS)",
            duration: "Duration (s)",
            oceanColor: "Ocean Base Color",
            multiZoomBlend: "Multi-Zoom Opacity Blend",
            writeAttribution: "Write Map Attribution",
            demTitle: "3D DEM Elevation & Data-Driven Bars",
            demExaggeration: "DEM Exaggeration",
            demDensity: "DEM Sample Grid",
            buildDemBtn: "Build 3D DEM Relief",
            drawDataBarsBtn: "Draw 3D Data Bars",
            motionBlurCardTitle: "Motion Blur & AE Render Settings",
            mblurToggleLabel: "Motion Blur State",
            shutterAngleLabel: "Shutter Angle (°)",
            shutterPhaseLabel: "Shutter Phase (°)",
            applyMotionBlurBtn: "Apply Motion Blur to After Effects",
            accessCardTitle: "UI / UX Accessibility & Map Language",
            prefsMapLangLabel: "Map Labels Language",
            prefsUiScaleLabel: "Panel Typography & UI Scale",
            compSettingsBtn: "Settings",
            compModalTitle: "Mapcomp Settings & Format Manager",
            compModalSubtitle: "Resize active composition, duplicate to Reels/4K formats, or optimize camera animation.",
            cmTabResize: "Resize Mapcomp",
            cmTabDuplicate: "Duplicate to New Format",
            cmTabTools: "Animation, Easing & Performance",
            modalTitle: "Map Style Gallery",
            modalSubtitle: "Choose your desired map style with visual live previews",
            filterAll: "All (17)",
            filterFree: "Free (6)",
            filterSat: "Satellite",
            filterDark: "Dark",
            filterMaptiler: "MapTiler Cloud (11)",
            modalSelectedLabel: "Selected Style:",
            modalApplyBtn: "✓ Select This Map Style",
            modalMtKeyBtn: "Configure MapTiler Key",
            statusReady: "Mapcomp 1 Ready — Pan/Zoom map and click [◆ Keyframe] or [Finalize]."
        }
    };

    var STYLE_CATALOG = [
        {
            id: "esri_sat",
            name_tr: "Esri World Imagery (Uydu)",
            name_en: "Esri World Imagery (Satellite)",
            desc_tr: "Yüksek çözünürlüklü küresel gerçek dünya uydu fotoğrafı. Dağlar, denizler ve doğal topoğrafya için en popüler seçim.",
            desc_en: "High-resolution global satellite imagery. Best for realistic natural terrain and relief.",
            tags: ["free", "sat", "popular"],
            badge_tr: "Ücretsiz • Çok Popüler",
            badge_en: "Free • Most Popular",
            badgeClass: "free",
            requiresKey: false,
            previewUrl: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/5/11/18"
        },
        {
            id: "carto_dark",
            name_tr: "CartoDB Dark Matter (Koyu)",
            name_en: "CartoDB Dark Matter (Dark)",
            desc_tr: "Sinematik karanlık harita stili. Neon rotalar, parlak sınır çizgileri ve veri animasyonları için mükemmel kontrast.",
            desc_en: "Cinematic dark theme with maximum contrast for vector boundaries and motion graphics.",
            tags: ["free", "dark", "popular"],
            badge_tr: "Ücretsiz • Sinematik Koyu",
            badge_en: "Free • Cinematic Dark",
            badgeClass: "free",
            requiresKey: false,
            previewUrl: "https://a.basemaps.cartocdn.com/dark_all/5/18/11.png"
        },
        {
            id: "osm_std",
            name_tr: "OpenStreetMap Standart",
            name_en: "OpenStreetMap Standard",
            desc_tr: "Detaylı otoyollar, sokaklar, yerleşim yerleri ve sınırlar içeren klasik küresel açık kaynak harita.",
            desc_en: "Detailed community-driven global street and boundary map.",
            tags: ["free", "street"],
            badge_tr: "Ücretsiz • Sokak & Şehir",
            badge_en: "Free • Street & City",
            badgeClass: "free",
            requiresKey: false,
            previewUrl: "https://a.tile.openstreetmap.org/5/18/11.png"
        },
        {
            id: "opentopo",
            name_tr: "OpenTopoMap (Topoğrafik)",
            name_en: "OpenTopoMap (Topographic)",
            desc_tr: "Yükseklik eğrileri, eşyükselti konturları ve belirgin dağ gölgelendirmesi içeren arazi haritası.",
            desc_en: "Topographic map with contour lines and mountain relief shading.",
            tags: ["free", "topo"],
            badge_tr: "Ücretsiz • Topoğrafik",
            badge_en: "Free • Topographic",
            badgeClass: "free",
            requiresKey: false,
            previewUrl: "https://a.tile.opentopomap.org/5/18/11.png"
        },
        {
            id: "carto_voyager",
            name_tr: "CartoDB Voyager (Canlı)",
            name_en: "CartoDB Voyager (Clean)",
            desc_tr: "Temiz ve modern açık renkli gezi haritası. Açıklayıcı infografikler ve tanıtım videoları için harika.",
            desc_en: "Clean, elegant travel and infographic map with balanced pastel tones.",
            tags: ["free", "street", "light"],
            badge_tr: "Ücretsiz • Temiz Açık",
            badge_en: "Free • Clean & Bright",
            badgeClass: "free",
            requiresKey: false,
            previewUrl: "https://a.basemaps.cartocdn.com/rastertiles/voyager/5/18/11.png"
        },
        {
            id: "carto_light",
            name_tr: "CartoDB Positron (Açık Gri)",
            name_en: "CartoDB Positron (Minimal Light)",
            desc_tr: "Minimalist açık gri harita. Renkli rota ve bölge vurgularını öne çıkarmak için tasarlanmıştır.",
            desc_en: "Minimal light gray basemap designed to emphasize colored routes.",
            tags: ["free", "light"],
            badge_tr: "Ücretsiz • Minimal Açık",
            badge_en: "Free • Minimal Light",
            badgeClass: "free",
            requiresKey: false,
            previewUrl: "https://a.basemaps.cartocdn.com/light_all/5/18/11.png"
        },
        {
            id: "maptiler_hybrid",
            name_tr: "MapTiler Satellite Hybrid",
            name_en: "MapTiler Satellite Hybrid",
            desc_tr: "Yüksek çözünürlüklü uydu görüntüsü üzerinde ülke sınırları, otoyollar ve şehir isimleri etiketleri.",
            desc_en: "Satellite imagery with overlaid borders, highways, and place labels.",
            tags: ["maptiler", "sat"],
            badge_tr: "MapTiler • Uydu + Sınır",
            badge_en: "MapTiler • Satellite + Labels",
            badgeClass: "maptiler",
            requiresKey: true,
            previewPattern: "https://api.maptiler.com/maps/hybrid/256/5/18/11.jpg?key={key}"
        },
        {
            id: "maptiler_satellite",
            name_tr: "MapTiler Satellite V2",
            name_en: "MapTiler Satellite V2",
            desc_tr: "Yazısız ve etiketsiz saf uydu fotoğrafı. Arka plan animasyonları için temiz zemin.",
            desc_en: "Pure satellite imagery without any labels or overlays.",
            tags: ["maptiler", "sat"],
            badge_tr: "MapTiler • Saf Uydu",
            badge_en: "MapTiler • Pure Satellite",
            badgeClass: "maptiler",
            requiresKey: true,
            previewPattern: "https://api.maptiler.com/maps/satellite/256/5/18/11.jpg?key={key}"
        },
        {
            id: "maptiler_dataviz_dark",
            name_tr: "MapTiler Dataviz Dark",
            name_en: "MapTiler Dataviz Dark",
            desc_tr: "Orijinal GEOlayers 3'ün vazgeçilmez karanlık veri görselleştirme stili.",
            desc_en: "Iconic GEOlayers 3 dark style crafted for broadcast and motion design.",
            tags: ["maptiler", "dark"],
            badge_tr: "MapTiler • GEOlayers Klasik",
            badge_en: "MapTiler • GEOlayers Classic",
            badgeClass: "maptiler",
            requiresKey: true,
            previewPattern: "https://api.maptiler.com/maps/dataviz-dark/256/5/18/11.png?key={key}"
        },
        {
            id: "maptiler_dataviz_light",
            name_tr: "MapTiler Dataviz Light",
            name_en: "MapTiler Dataviz Light",
            desc_tr: "Açık renkli veri görselleştirme ve infografik harita stili.",
            desc_en: "Light theme optimized for clean data visualization and charts.",
            tags: ["maptiler", "light"],
            badge_tr: "MapTiler • Dataviz Açık",
            badge_en: "MapTiler • Dataviz Light",
            badgeClass: "maptiler",
            requiresKey: true,
            previewPattern: "https://api.maptiler.com/maps/dataviz-light/256/5/18/11.png?key={key}"
        },
        {
            id: "maptiler_streets",
            name_tr: "MapTiler Streets V2",
            name_en: "MapTiler Streets V2",
            desc_tr: "Yüksek çözünürlüklü sokak, bina ve yerleşim haritası.",
            desc_en: "High-resolution streets, building footprints, and city landmarks.",
            tags: ["maptiler", "street"],
            badge_tr: "MapTiler • Şehir & Sokak",
            badge_en: "MapTiler • Streets V2",
            badgeClass: "maptiler",
            requiresKey: true,
            previewPattern: "https://api.maptiler.com/maps/streets-v2/256/5/18/11.png?key={key}"
        },
        {
            id: "maptiler_backdrop",
            name_tr: "MapTiler Backdrop",
            name_en: "MapTiler Backdrop",
            desc_tr: "Yumuşak kabartmalı, sakin ve dikkat dağıtmayan arka plan haritası.",
            desc_en: "Subtle shaded relief background basemap.",
            tags: ["maptiler", "topo"],
            badge_tr: "MapTiler • Sade Rölyef",
            badge_en: "MapTiler • Soft Relief",
            badgeClass: "maptiler",
            requiresKey: true,
            previewPattern: "https://api.maptiler.com/maps/backdrop/256/5/18/11.png?key={key}"
        },
        {
            id: "maptiler_ocean",
            name_tr: "MapTiler Ocean & Batimetri",
            name_en: "MapTiler Ocean & Bathymetry",
            desc_tr: "Deniz derinlikleri, okyanus batimetrisi ve su altı kabartması.",
            desc_en: "Detailed bathymetry, ocean floor relief, and marine depths.",
            tags: ["maptiler", "topo"],
            badge_tr: "MapTiler • Okyanus",
            badge_en: "MapTiler • Ocean",
            badgeClass: "maptiler",
            requiresKey: true,
            previewPattern: "https://api.maptiler.com/maps/ocean/256/5/18/11.png?key={key}"
        },
        {
            id: "maptiler_topo",
            name_tr: "MapTiler Topo V2 (3D Dağ)",
            name_en: "MapTiler Topo V2 (3D Mountain)",
            desc_tr: "Güçlü 3D gölgelendirmeli dağ ve kanyon topoğrafyası.",
            desc_en: "Dramatic 3D hillshaded topography and natural terrain contours.",
            tags: ["maptiler", "topo"],
            badge_tr: "MapTiler • 3D Gölgeli",
            badge_en: "MapTiler • 3D Hillshade",
            badgeClass: "maptiler",
            requiresKey: true,
            previewPattern: "https://api.maptiler.com/maps/topo-v2/256/5/18/11.png?key={key}"
        },
        {
            id: "maptiler_outdoor",
            name_tr: "MapTiler Outdoor V2",
            name_en: "MapTiler Outdoor V2",
            desc_tr: "Doğa yürüyüşü, milli parklar, zirveler ve açık hava rotaları.",
            desc_en: "Outdoor trails, hiking tracks, elevation contours, and parks.",
            tags: ["maptiler", "topo"],
            badge_tr: "MapTiler • Doğa & Parklar",
            badge_en: "MapTiler • Outdoor",
            badgeClass: "maptiler",
            requiresKey: true,
            previewPattern: "https://api.maptiler.com/maps/outdoor-v2/256/5/18/11.png?key={key}"
        },
        {
            id: "maptiler_winter",
            name_tr: "MapTiler Winter V2 (Kar)",
            name_en: "MapTiler Winter V2 (Snow)",
            desc_tr: "Karlı dağlar, kayak pistleri ve kış temalı soğuk renk paleti.",
            desc_en: "Winter sports theme with snow-capped peaks and ski slopes.",
            tags: ["maptiler", "topo"],
            badge_tr: "MapTiler • Kış & Kar",
            badge_en: "MapTiler • Winter Snow",
            badgeClass: "maptiler",
            requiresKey: true,
            previewPattern: "https://api.maptiler.com/maps/winter-v2/256/5/18/11.png?key={key}"
        },
        {
            id: "maptiler_aquarelle",
            name_tr: "MapTiler Aquarelle (Suluboya)",
            name_en: "MapTiler Aquarelle (Watercolor)",
            desc_tr: "Suluboya sanatsal fırça darbeleriyle çizilmiş estetik harita.",
            desc_en: "Artistic watercolor style with hand-painted textures.",
            tags: ["maptiler", "art"],
            badge_tr: "MapTiler • Suluboya Sanatı",
            badge_en: "MapTiler • Watercolor Art",
            badgeClass: "maptiler",
            requiresKey: true,
            previewPattern: "https://api.maptiler.com/maps/aquarelle/256/5/18/11.png?key={key}"
        }
    ];

    var TILE_PROVIDERS = {
        // --- Free Open Providers (Zero API Key Required) ---
        carto_dark: {
            name: "CartoDB Dark Matter",
            url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png",
            subdomains: ["a", "b", "c"],
            attribution: "© OpenStreetMap contributors • © CARTO"
        },
        esri_sat: {
            name: "Esri World Imagery",
            url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
            subdomains: ["a"],
            attribution: "© Esri — Source: Esri, Maxar, Earthstar Geographics"
        },
        osm_std: {
            name: "OpenStreetMap Standard",
            url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
            subdomains: ["a"],
            attribution: "© OpenStreetMap contributors"
        },
        opentopo: {
            name: "OpenTopoMap",
            url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
            subdomains: ["a", "b", "c"],
            attribution: "© OpenTopoMap (CC-BY-SA) • © OpenStreetMap"
        },
        carto_voyager: {
            name: "CartoDB Voyager",
            url: "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png",
            subdomains: ["a", "b", "c"],
            attribution: "© OpenStreetMap contributors • © CARTO"
        },
        carto_light: {
            name: "CartoDB Positron",
            url: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png",
            subdomains: ["a", "b", "c"],
            attribution: "© OpenStreetMap contributors • © CARTO"
        },

        // --- MapTiler Cloud Providers (Free API Key at cloud.maptiler.com) ---
        maptiler_hybrid: {
            name: "MapTiler Satellite Hybrid",
            url: "https://api.maptiler.com/maps/hybrid/256/{z}/{x}/{y}.jpg?key={key}",
            subdomains: ["a"],
            requiresKey: true,
            attribution: "© MapTiler • © OpenStreetMap contributors"
        },
        maptiler_satellite: {
            name: "MapTiler Satellite V2",
            url: "https://api.maptiler.com/maps/satellite/256/{z}/{x}/{y}.jpg?key={key}",
            subdomains: ["a"],
            requiresKey: true,
            attribution: "© MapTiler • © OpenStreetMap contributors"
        },
        maptiler_dataviz_dark: {
            name: "MapTiler Dataviz Dark",
            url: "https://api.maptiler.com/maps/dataviz-dark/256/{z}/{x}/{y}.png?key={key}",
            subdomains: ["a"],
            requiresKey: true,
            attribution: "© MapTiler • © OpenStreetMap contributors"
        },
        maptiler_dataviz_light: {
            name: "MapTiler Dataviz Light",
            url: "https://api.maptiler.com/maps/dataviz-light/256/{z}/{x}/{y}.png?key={key}",
            subdomains: ["a"],
            requiresKey: true,
            attribution: "© MapTiler • © OpenStreetMap contributors"
        },
        maptiler_streets: {
            name: "MapTiler Streets V2",
            url: "https://api.maptiler.com/maps/streets-v2/256/{z}/{x}/{y}.png?key={key}",
            subdomains: ["a"],
            requiresKey: true,
            attribution: "© MapTiler • © OpenStreetMap contributors"
        },
        maptiler_backdrop: {
            name: "MapTiler Backdrop",
            url: "https://api.maptiler.com/maps/backdrop/256/{z}/{x}/{y}.png?key={key}",
            subdomains: ["a"],
            requiresKey: true,
            attribution: "© MapTiler • © OpenStreetMap contributors"
        },
        maptiler_ocean: {
            name: "MapTiler Ocean & Bathymetry",
            url: "https://api.maptiler.com/maps/ocean/256/{z}/{x}/{y}.png?key={key}",
            subdomains: ["a"],
            requiresKey: true,
            attribution: "© MapTiler • © OpenStreetMap contributors"
        },
        maptiler_topo: {
            name: "MapTiler Topo V2 (3D Hillshade)",
            url: "https://api.maptiler.com/maps/topo-v2/256/{z}/{x}/{y}.png?key={key}",
            subdomains: ["a"],
            requiresKey: true,
            attribution: "© MapTiler • © OpenStreetMap contributors"
        },
        maptiler_outdoor: {
            name: "MapTiler Outdoor V2",
            url: "https://api.maptiler.com/maps/outdoor-v2/256/{z}/{x}/{y}.png?key={key}",
            subdomains: ["a"],
            requiresKey: true,
            attribution: "© MapTiler • © OpenStreetMap contributors"
        },
        maptiler_winter: {
            name: "MapTiler Winter V2",
            url: "https://api.maptiler.com/maps/winter-v2/256/{z}/{x}/{y}.png?key={key}",
            subdomains: ["a"],
            requiresKey: true,
            attribution: "© MapTiler • © OpenStreetMap contributors"
        },
        maptiler_aquarelle: {
            name: "MapTiler Aquarelle (Watercolor)",
            url: "https://api.maptiler.com/maps/aquarelle/256/{z}/{x}/{y}.png?key={key}",
            subdomains: ["a"],
            requiresKey: true,
            attribution: "© MapTiler • © OpenStreetMap contributors"
        }
    };

    function getConfigFilePath() {
        if (typeof window.require !== "function") return null;
        try {
            var os = window.require("os");
            var path = window.require("path");
            return path.join(os.homedir(), ".opengeolayers_config.json");
        } catch (e) {
            return null;
        }
    }

    function loadSavedMapTilerKey() {
        var k = "";
        try {
            k = (localStorage.getItem("opengeolayers_maptiler_key") || "").trim();
        } catch (e) {}
        if (!k) {
            var cfgPath = getConfigFilePath();
            if (cfgPath) {
                try {
                    var fs = window.require("fs");
                    if (fs.existsSync(cfgPath)) {
                        var parsed = JSON.parse(fs.readFileSync(cfgPath, "utf8"));
                        if (parsed && parsed.maptilerKey) {
                            k = String(parsed.maptilerKey).trim();
                        }
                    }
                } catch (e2) {}
            }
        }
        maptilerApiKey = k;
        syncMapTilerInputsAndBadges();
        return k;
    }

    function saveMapTilerKey(rawKey) {
        var clean = String(rawKey || "").trim();
        maptilerApiKey = clean;
        try {
            if (clean) {
                localStorage.setItem("opengeolayers_maptiler_key", clean);
            } else {
                localStorage.removeItem("opengeolayers_maptiler_key");
            }
        } catch (e) {}

        var cfgPath = getConfigFilePath();
        if (cfgPath) {
            try {
                var fs = window.require("fs");
                fs.writeFileSync(cfgPath, JSON.stringify({ maptilerKey: clean, updatedAt: new Date().toISOString() }, null, 2), "utf8");
            } catch (e2) {}
        }
        syncMapTilerInputsAndBadges();
    }

    function syncMapTilerInputsAndBadges() {
        var qInp = document.getElementById("inpMapTilerKeyQuick");
        var pInp = document.getElementById("inpMapTilerKeyPrefs");
        var floatBtn = document.getElementById("btnToggleMapTilerDrawer");
        var floatLbl = document.getElementById("lblMapTilerKeyBtn");
        var prefsBadge = document.getElementById("maptilerPrefsBadge");

        if (qInp && qInp.value !== maptilerApiKey) qInp.value = maptilerApiKey;
        if (pInp && pInp.value !== maptilerApiKey) pInp.value = maptilerApiKey;

        var hasKey = maptilerApiKey.length > 4;
        if (floatBtn) floatBtn.classList.toggle("has-key", hasKey);
        if (floatLbl) floatLbl.textContent = hasKey ? "✓ MapTiler Active" : "🔑 MapTiler Key";
        if (prefsBadge) {
            prefsBadge.textContent = hasKey ? "✓ MapTiler Active" : "Optional / No Key";
            prefsBadge.style.color = hasKey ? "#6ee7b7" : "";
        }
    }

    function openMapTilerKeyPortal() {
        var url = "https://cloud.maptiler.com/account/keys/";
        try {
            if (csInterface && typeof csInterface.openURLInDefaultBrowser === "function") {
                csInterface.openURLInDefaultBrowser(url);
                setStatus("Tarayıcıda MapTiler API Keys sayfası açıldı: " + url);
                return;
            }
        } catch (e) {}
        if (typeof window.require === "function") {
            try {
                var cp = window.require("child_process");
                var cmd = process.platform === "win32" ? 'start "" "' + url + '"' : 'open "' + url + '"';
                cp.exec(cmd);
                setStatus("Tarayıcıda MapTiler API Keys sayfası açıldı.");
                return;
            } catch (e2) {}
        }
        window.open(url, "_blank");
    }

    function verifyAndSaveMapTilerKey(rawKey) {
        var clean = String(rawKey || "").trim();
        if (!clean) {
            saveMapTilerKey("");
            setStatus("MapTiler API anahtarı temizlendi. Ücretsiz açık kaynak haritalar aktif.");
            var sel = document.getElementById("tileProviderSelect");
            if (sel && sel.value.indexOf("maptiler_") === 0) {
                sel.value = "esri_sat";
                switchTileProvider("esri_sat");
            }
            return;
        }

        setStatus("MapTiler API anahtarı doğrulanıyor...");
        var testUrl = "https://api.maptiler.com/maps/hybrid/256/2/2/1.jpg?key=" + encodeURIComponent(clean);
        fetch(testUrl, { mode: "cors" })
            .then(function (resp) {
                if (!resp.ok) throw new Error("Geçersiz API Key (HTTP " + resp.status + ")");
                saveMapTilerKey(clean);
                var drawer = document.getElementById("maptilerQuickDrawer");
                if (drawer) drawer.classList.add("hidden");
                var sel = document.getElementById("tileProviderSelect");
                if (sel) {
                    if (sel.value.indexOf("maptiler_") !== 0) {
                        sel.value = "maptiler_hybrid";
                    }
                    switchTileProvider(sel.value);
                }
                setStatus("✓ MapTiler Cloud API anahtarı doğrulandı ve kaydedildi! MapTiler katmanları ve Geocoding aktif.");
            })
            .catch(function (err) {
                // Save anyway in case offline, but notify user
                saveMapTilerKey(clean);
                setStatus("MapTiler API Key kaydedildi, ancak doğrulama yanıtı alınamadı: " + err.message, true);
            });
    }

    function setStatus(message, isError) {
        var el = document.getElementById("toastStatusMsg");
        if (!el) return;
        el.textContent = message;
        el.style.color = isError ? "#fb7185" : "#7dd3fc";
    }

    function getPreviewToCompZoomOffset() {
        var box = document.getElementById("mapcompGuideBox");
        var resEl = document.getElementById("compResPreset");
        var resVal = ((resEl && resEl.value) ? resEl.value : "1920x1080").split("x");
        var compW = window.__activeCompWidth || parseInt(resVal[0], 10) || 1920;
        var compH = window.__activeCompHeight || parseInt(resVal[1], 10) || 1080;
        var boxH = (box && box.clientHeight > 40) ? box.clientHeight : 240;
        var pitchEl = document.getElementById("inpViewPitch");
        var pitch = pitchEl ? (parseFloat(pitchEl.value) || 0) : 0;
        var scaleCompensate = 1 + (pitch / 160);
        var ratio = (compH / boxH) * scaleCompensate;
        return Math.log(Math.max(1.0, ratio)) / Math.LN2;
    }

    function getMapcompSettings() {
        var resVal = (document.getElementById("compResPreset").value || "1920x1080").split("x");
        var lat = parseFloat(document.getElementById("inpViewLat").value) || 39.9255;
        var lon = parseFloat(document.getElementById("inpViewLon").value) || 32.8663;
        var previewZoom = parseFloat(document.getElementById("inpViewZoom").value) || 6.0;
        var zoom = Math.min(18.5, Math.max(2.8, previewZoom + getPreviewToCompZoomOffset()));
        var pitch = parseFloat(document.getElementById("inpViewPitch").value) || 0;
        var bearing = parseFloat(document.getElementById("inpViewBearing").value) || 0;
        var provKey = document.getElementById("tileProviderSelect").value || "carto_dark";
        var prov = TILE_PROVIDERS[provKey] || TILE_PROVIDERS.carto_dark;
        var isMotionBlur = document.getElementById("chkMotionBlur") ? document.getElementById("chkMotionBlur").checked : true;
        var sAngle = document.getElementById("compShutterAngle") ? (parseFloat(document.getElementById("compShutterAngle").value) || 180) : 180;
        var sPhase = document.getElementById("compShutterPhase") ? (parseFloat(document.getElementById("compShutterPhase").value) || -90) : -90;
        return {
            compName: document.getElementById("compNameInput").value || "Mapcomp 1",
            width: parseInt(resVal[0], 10) || 1920,
            height: parseInt(resVal[1], 10) || 1080,
            fps: parseFloat(document.getElementById("compFpsInput").value) || 30,
            duration: parseFloat(document.getElementById("compDurationInput").value) || 15,
            bgColor: document.getElementById("compBgColorInput").value || "#0b1120",
            centerLat: lat,
            centerLon: lon,
            zoom: zoom,
            pitch: pitch,
            bearing: bearing,
            autoZoomArc: document.getElementById("chkAutoZoomArc").checked,
            multiZoomBlend: document.getElementById("chkMultiZoomBlend").checked,
            showAttribution: document.getElementById("chkShowAttribution").checked,
            attributionText: prov.attribution,
            motionBlur: isMotionBlur,
            shutterAngle: sAngle,
            shutterPhase: sPhase,
            placerMode: (document.getElementById("placerModeSelect") && document.getElementById("placerModeSelect").value) || "01_place_top",
            mapLabelLang: activeMapLabelLang || "tr",
            is3D: true
        };
    }

    function getActiveShapeStyle() {
        return {
            fillColor: document.getElementById("borderFillColor").value || "#38bdf8",
            strokeColor: document.getElementById("borderStrokeColor").value || "#f8fafc",
            strokeWidth: parseFloat(document.getElementById("borderStrokeWidth").value) || 4,
            fillOpacity: parseFloat(document.getElementById("borderFillOpacity").value) || 35,
            extrudeDepth: parseFloat(document.getElementById("borderExtrudeDepth").value) || 0,
            animDuration: parseFloat(document.getElementById("borderAnimDuration").value) || 2.5,
            animateTrim: document.getElementById("borderAnimateTrim").checked,
            dashed: document.getElementById("borderDashedStroke").checked
        };
    }

    function ensureHostScriptLoaded(callback) {
        if (!csInterface || !csInterface.isInsideAE()) {
            if (callback) callback();
            return;
        }
        try {
            var raw = csInterface.getSystemPath(window.SystemPath ? window.SystemPath.EXTENSION : "extension");
            var clean = decodeURIComponent(raw.replace(/^file:\/\//, ""));
            var jsx = clean + "/host/index.jsx";
            var script = 'try { $.evalFile(new File("' + jsx + '")); "OK"; } catch(e) { "ERR:" + e.toString(); }';
            csInterface.evalScript(script, function (res) {
                console.log("[GeoMotion] Host script evaluated:", res);
                if (callback) callback();
            });
        } catch (e) {
            console.error("[GeoMotion] Failed to load host script:", e);
            if (callback) callback();
        }
    }

    function callHost(fnName, payloadObj, callback) {
        var jsonStr = JSON.stringify(payloadObj);
        var escaped = jsonStr.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
        var script = "(typeof GeoMotionHost !== 'undefined' ? GeoMotionHost : OpenGeoLayersHost)." + fnName + "('" + escaped + "')";
        csInterface.evalScript(script, function (resStr) {
            try {
                var parsed = JSON.parse(resStr);
                if (parsed.ok) {
                    if (parsed.message) setStatus(parsed.message);
                } else {
                    setStatus("AE Hatası: " + (parsed.error || "Bilinmeyen hata"), true);
                }
                if (callback) callback(parsed);
            } catch (e) {
                if (callback) callback({ ok: true, raw: resStr });
            }
        });
    }

    function updateMapPerspectivePreview() {
        var pitch = parseFloat(document.getElementById("inpViewPitch").value) || 0;
        var bearing = parseFloat(document.getElementById("inpViewBearing").value) || 0;
        var stage = document.getElementById("mapPerspectiveContainer");
        if (stage) {
            var scaleCompensate = 1 + (pitch / 160);
            stage.style.transform =
                "scale(" + scaleCompensate.toFixed(2) + ") rotateX(" + (pitch * 0.65).toFixed(1) + "deg) rotateZ(" + bearing.toFixed(1) + "deg)";
        }
        var needle = document.getElementById("compassNeedle");
        if (needle) {
            needle.style.transform = "rotate(" + bearing + "deg)";
        }
        var bBadge = document.getElementById("lblBearingBadge");
        if (bBadge) {
            var bRound = Math.round(bearing);
            bBadge.textContent = (bRound === 0) ? "0\u00b0 N" : (bRound + "\u00b0");
        }
    }

    var activeGalleryFilter = "all";

    function loadSavedUiScale() {
        var s = "115";
        try {
            s = localStorage.getItem("opengeolayers_ui_scale") || "115";
        } catch (e) {}
        setUiScale(s);
    }

    function setUiScale(scale) {
        currentUiScale = scale || "115";
        try {
            localStorage.setItem("opengeolayers_ui_scale", currentUiScale);
        } catch (e) {}
        document.body.classList.remove("gl-ui-scale-115", "gl-ui-scale-130");
        if (currentUiScale === "115") {
            document.body.classList.add("gl-ui-scale-115");
        } else if (currentUiScale === "130") {
            document.body.classList.add("gl-ui-scale-130");
        }
        var btnLbl = document.getElementById("lblUiScale");
        if (btnLbl) {
            btnLbl.textContent = (currentUiScale === "130") ? "A++ %130" : ((currentUiScale === "115") ? "A+ %115" : "A %100");
        }
        var sel = document.getElementById("prefsUiScaleSelect");
        if (sel) sel.value = currentUiScale;
    }

    function cycleUiScale() {
        if (currentUiScale === "100") setUiScale("115");
        else if (currentUiScale === "115") setUiScale("130");
        else setUiScale("100");
        setStatus(currentLang === "tr" ? ("Panel Yazı & Arayüz Ölçeği: %" + currentUiScale) : ("Panel UI Scale: " + currentUiScale + "%"));
    }

    function loadSavedMapLabelLang() {
        var l = "tr";
        try {
            l = localStorage.getItem("opengeolayers_map_label_lang") || "tr";
        } catch (e) {}
        setMapLabelLang(l, true);
    }

    function setMapLabelLang(lang, skipReload) {
        activeMapLabelLang = lang || "tr";
        try {
            localStorage.setItem("opengeolayers_map_label_lang", activeMapLabelLang);
        } catch (e) {}
        var s1 = document.getElementById("mapLabelLangSelect");
        if (s1 && s1.value !== activeMapLabelLang) s1.value = activeMapLabelLang;
        var s2 = document.getElementById("prefsMapLabelLangSelect");
        if (s2 && s2.value !== activeMapLabelLang) s2.value = activeMapLabelLang;

        if (!skipReload) {
            var curProv = document.getElementById("tileProviderSelect").value;
            if (curProv && curProv.indexOf("maptiler") === 0) {
                switchTileProvider(curProv);
            }
        }
        var langNames = { tr: "Türkçe", en: "English", local: "Yerel / Local", de: "Deutsch", fr: "Français", es: "Español" };
        var lName = langNames[activeMapLabelLang] || activeMapLabelLang;
        setStatus(currentLang === "tr" ? ("Harita Yazı Dili: " + lName) : ("Map Labels Language: " + lName));
    }

    function applyMotionBlurToAE(enabled) {
        var chk = document.getElementById("chkMotionBlur");
        var sel = document.getElementById("compMotionBlurSelect");
        if (typeof enabled === "boolean") {
            if (chk) chk.checked = enabled;
            if (sel) sel.value = enabled ? "true" : "false";
        } else {
            enabled = chk ? chk.checked : true;
        }
        var pill = document.getElementById("lblMotionBlurPill");
        if (pill) pill.classList.toggle("active", enabled);

        var tag = document.getElementById("tagMotionBlurStatus");
        if (tag) {
            tag.textContent = enabled ? (currentLang === "tr" ? "Aktif (Açık)" : "Active (Enabled)") : (currentLang === "tr" ? "Kapalı" : "Disabled");
            tag.style.color = enabled ? "#38bdf8" : "#94a3b8";
        }

        var sAngle = document.getElementById("compShutterAngle") ? (parseFloat(document.getElementById("compShutterAngle").value) || 180) : 180;
        var sPhase = document.getElementById("compShutterPhase") ? (parseFloat(document.getElementById("compShutterPhase").value) || -90) : -90;

        callHost("setMapcompMotionBlur", {
            motionBlur: enabled,
            shutterAngle: sAngle,
            shutterPhase: sPhase
        }, function (res) {
            if (res && res.message) {
                setStatus(res.message);
            }
        });
    }

    function loadSavedLanguage() {
        var l = "tr";
        try {
            l = localStorage.getItem("opengeolayers_lang") || "tr";
        } catch (e) {}
        currentLang = (l === "en") ? "en" : "tr";
        applyLanguage(currentLang);
        return currentLang;
    }

    function setLanguage(lang) {
        currentLang = (lang === "en") ? "en" : "tr";
        try {
            localStorage.setItem("opengeolayers_lang", currentLang);
        } catch (e) {}
        applyLanguage(currentLang);
        renderMapStyleGallery(activeGalleryFilter);
        setStatus(currentLang === "tr" ? "Dil Türkçe olarak ayarlandı." : "Language switched to English.");
    }

    function applyLanguage(lang) {
        var t = I18N[lang] || I18N.tr;
        var isTr = (lang === "tr");

        var langBadge = document.getElementById("lblCurrentLang");
        if (langBadge) langBadge.textContent = t.langTag;

        var newBtnSpan = document.querySelector("#btnCreateMapcomp span");
        if (newBtnSpan) newBtnSpan.textContent = t.newComp;

        var kfBtn = document.getElementById("lblKeyframeBtn");
        if (kfBtn) kfBtn.textContent = t.keyframeBtn;

        var finBtn = document.getElementById("lblFinalizeBtn");
        if (finBtn) finBtn.textContent = isTr ? "Finalize (İşle)" : "Finalize";

        var searchInp = document.getElementById("globalSearchInput");
        if (searchInp) searchInp.placeholder = t.searchPlaceholder;

        var searchBtn = document.getElementById("btnSearchGo");
        if (searchBtn) searchBtn.textContent = t.searchBtn;

        // Navigation Tabs
        var tabList = document.querySelectorAll(".gl-tab");
        if (tabList.length >= 5) {
            tabList[0].textContent = t.tabCollection;
            tabList[1].textContent = t.tabStyles;
            tabList[2].textContent = t.tabLabels;
            tabList[3].textContent = t.tabRoutes;
            tabList[4].textContent = t.tabPrefs;
        }

        // Feature Browser Buttons
        var btnAddB = document.getElementById("btnDownloadFeatureToCollection");
        if (btnAddB) btnAddB.textContent = t.boundaryBtn;
        var btnRds = document.getElementById("btnOverpassRoads");
        if (btnRds) btnRds.textContent = t.roadsBtn;
        var btnRvs = document.getElementById("btnOverpassRivers");
        if (btnRvs) btnRvs.textContent = t.riversBtn;
        var lblFile = document.querySelector(".gl-file-label span");
        if (lblFile) lblFile.textContent = t.fileBtn;
        var btnDrawF = document.getElementById("btnDrawSelectedFeature");
        if (btnDrawF) {
            var txtSpan = btnDrawF.querySelector("span");
            if (txtSpan) txtSpan.textContent = t.drawFeatureBtn;
        }
        var btnFitF = document.getElementById("btnFitSelectedFeature");
        if (btnFitF) btnFitF.textContent = t.fitViewBtn;
        var btnLblF = document.getElementById("btnLabelSelectedFeature");
        if (btnLblF) btnLblF.textContent = t.addLabelBtn;

        // Route & Animate Buttons
        var btnPrevR = document.getElementById("btnCalcRoutePreview");
        if (btnPrevR) btnPrevR.textContent = t.previewPath;
        var btnSendR = document.getElementById("btnSendRouteToAE");
        if (btnSendR) btnSendR.textContent = t.drawRouteBtn;
        var btnFlyTo = document.getElementById("btnAnimateCameraFlyTo");
        if (btnFlyTo) btnFlyTo.textContent = t.generateFlyTo;

        // 3D DEM Buttons
        var btnDem = document.getElementById("btnGenerate3DTerrain");
        if (btnDem) btnDem.textContent = t.buildDemBtn;
        var btnBars = document.getElementById("btnCreateDataChart");
        if (btnBars) btnBars.textContent = t.drawDataBarsBtn;

        // Motion Blur & UI Cards
        var mbCard = document.getElementById("i18n_motionBlurCardTitle");
        if (mbCard) mbCard.textContent = t.motionBlurCardTitle;
        var mbToggleLbl = document.getElementById("i18n_mblurToggleLabel");
        if (mbToggleLbl) mbToggleLbl.textContent = t.mblurToggleLabel;
        var shAngLbl = document.getElementById("i18n_shutterAngleLabel");
        if (shAngLbl) shAngLbl.textContent = t.shutterAngleLabel;
        var shPhLbl = document.getElementById("i18n_shutterPhaseLabel");
        if (shPhLbl) shPhLbl.textContent = t.shutterPhaseLabel;
        var btnApplyMb = document.getElementById("btnApplyMotionBlurNow");
        if (btnApplyMb) btnApplyMb.textContent = t.applyMotionBlurBtn;

        var accCard = document.getElementById("i18n_accessCardTitle");
        if (accCard) accCard.textContent = t.accessCardTitle;
        var mapLangLbl = document.getElementById("i18n_prefsMapLangLabel");
        if (mapLangLbl) mapLangLbl.textContent = t.prefsMapLangLabel;
        var uiScaleLbl = document.getElementById("i18n_prefsUiScaleLabel");
        if (uiScaleLbl) uiScaleLbl.textContent = t.prefsUiScaleLabel;

        // Comp Manager Modal Texts
        var btnCompSet = document.querySelector("#btnOpenCompSettings span");
        if (btnCompSet) btnCompSet.textContent = t.compSettingsBtn;
        var cmTitle = document.getElementById("i18n_compModalTitle");
        if (cmTitle) cmTitle.textContent = t.compModalTitle;
        var cmSub = document.getElementById("i18n_compModalSubtitle");
        if (cmSub) cmSub.textContent = t.compModalSubtitle;
        var cmTabR = document.getElementById("i18n_cmTabResize");
        if (cmTabR) cmTabR.textContent = t.cmTabResize;
        var cmTabD = document.getElementById("i18n_cmTabDuplicate");
        if (cmTabD) cmTabD.textContent = t.cmTabDuplicate;
        var cmTabT = document.getElementById("i18n_cmTabTools");
        if (cmTabT) cmTabT.textContent = t.cmTabTools;

        // Modal Texts
        var mTitle = document.getElementById("i18n_modalTitle");
        if (mTitle) mTitle.textContent = t.modalTitle;
        var mSub = document.getElementById("i18n_modalSubtitle");
        if (mSub) mSub.textContent = t.modalSubtitle;
        var mSelLbl = document.getElementById("i18n_modalSelectedLabel");
        if (mSelLbl) mSelLbl.textContent = t.modalSelectedLabel;
        var mApply = document.getElementById("btnConfirmMapStyle");
        if (mApply) mApply.textContent = t.modalApplyBtn;
        var mMtKey = document.getElementById("btnModalOpenMapTiler");
        if (mMtKey) mMtKey.textContent = t.modalMtKeyBtn;

        // Filter tabs
        var fAll = document.getElementById("filter_all");
        if (fAll) fAll.textContent = t.filterAll;
        var fFree = document.getElementById("filter_free");
        if (fFree) fFree.textContent = t.filterFree;
        var fSat = document.getElementById("filter_sat");
        if (fSat) fSat.textContent = t.filterSat;
        var fDark = document.getElementById("filter_dark");
        if (fDark) fDark.textContent = t.filterDark;
        var fMt = document.getElementById("filter_maptiler");
        if (fMt) fMt.textContent = t.filterMaptiler;

        updateActiveMapStylePillLabel();
    }

    function openMapStyleModal() {
        var modal = document.getElementById("mapStyleModal");
        if (!modal) return;
        modal.classList.remove("hidden");
        var curVal = document.getElementById("tileProviderSelect").value || "esri_sat";
        selectedModalStyleId = curVal;
        renderMapStyleGallery(activeGalleryFilter);
        updateModalSelectionFooter(curVal);
    }

    function closeMapStyleModal() {
        var modal = document.getElementById("mapStyleModal");
        if (modal) modal.classList.add("hidden");
    }

    var isDraftModeActive = false;
    var isLayersLocked = false;
    var activeStretchFactor = 2.0;

    function openCompSettingsModal() {
        var modal = document.getElementById("compSettingsModal");
        if (!modal) return;
        modal.classList.remove("hidden");
        refreshActiveCompDetails();
    }

    function closeCompSettingsModal() {
        var modal = document.getElementById("compSettingsModal");
        if (modal) modal.classList.add("hidden");
    }

    function refreshActiveCompDetails(callback) {
        var curName = document.getElementById("compNameInput").value || "Mapcomp 1";
        callHost("getMapcompDetails", { compName: curName }, function (res) {
            if (res && res.ok) {
                var badge = document.getElementById("lblModalActiveCompBadge");
                if (badge) {
                    badge.textContent = res.name + " • " + res.width + "×" + res.height + " (" + res.fps + " FPS, " + parseFloat(res.duration).toFixed(1) + "s)";
                }
                var wInp = document.getElementById("cmResizeWidth");
                if (wInp) wInp.value = res.width;
                var hInp = document.getElementById("cmResizeHeight");
                if (hInp) hInp.value = res.height;
                var fpsSel = document.getElementById("cmResizeFps");
                if (fpsSel) fpsSel.value = String(res.fps);
                var durInp = document.getElementById("cmResizeDuration");
                if (durInp) durInp.value = res.duration;

                // Set suggested duplicate name
                var dupNameInp = document.getElementById("cmDupTargetName");
                if (dupNameInp) {
                    dupNameInp.value = res.name + " (Reels 9:16)";
                }

                // Sync active comp real dimensions to Guide Box & preset
                if (res.width && res.height) {
                    window.__activeCompWidth = parseInt(res.width, 10);
                    window.__activeCompHeight = parseInt(res.height, 10);
                    var presetEl = document.getElementById("compResPreset");
                    if (presetEl) {
                        var dimKey = window.__activeCompWidth + "x" + window.__activeCompHeight;
                        for (var oi = 0; oi < presetEl.options.length; oi++) {
                            if (presetEl.options[oi].value === dimKey) {
                                presetEl.value = dimKey;
                                break;
                            }
                        }
                    }
                    updateMapcompGuideBox(window.__activeCompWidth, window.__activeCompHeight);
                }

                // Sync allMapcomps dropdown if returned
                if (res.allMapcomps && res.allMapcomps.length) {
                    syncMapcompDropdown(res.allMapcomps, res.name);
                }
            }
            if (typeof callback === "function") callback(res);
        });
    }

    function syncMapcompDropdown(compList, currentActive) {
        var sel = document.getElementById("activeMapcompSelect");
        if (!sel || !compList || !compList.length) return;
        sel.innerHTML = "";
        for (var i = 0; i < compList.length; i++) {
            var opt = document.createElement("option");
            opt.value = compList[i];
            opt.textContent = compList[i];
            if (compList[i] === currentActive) opt.selected = true;
            sel.appendChild(opt);
        }
    }

    function updateModalSelectionFooter(styleId) {
        var st = STYLE_CATALOG.find(function (s) { return s.id === styleId; }) || STYLE_CATALOG[0];
        var isTr = (currentLang === "tr");
        var nameEl = document.getElementById("modalSelectedName");
        var badgeEl = document.getElementById("modalSelectedBadge");
        if (nameEl) nameEl.textContent = isTr ? st.name_tr : st.name_en;
        if (badgeEl) {
            badgeEl.textContent = isTr ? st.badge_tr : st.badge_en;
            badgeEl.className = "gl-badge-pill " + (st.badgeClass || (st.requiresKey ? "maptiler" : "free"));
        }
    }

    function renderMapStyleGallery(filterTag) {
        activeGalleryFilter = filterTag || "all";
        var grid = document.getElementById("mapGalleryGrid");
        if (!grid) return;
        grid.innerHTML = "";
        var isTr = (currentLang === "tr");

        STYLE_CATALOG.forEach(function (st) {
            if (activeGalleryFilter !== "all") {
                if (activeGalleryFilter === "free" && st.requiresKey) return;
                if (activeGalleryFilter === "maptiler" && !st.requiresKey) return;
                if (activeGalleryFilter === "sat" && st.tags.indexOf("sat") === -1) return;
                if (activeGalleryFilter === "dark" && st.tags.indexOf("dark") === -1) return;
            }

            var card = document.createElement("div");
            card.className = "gl-map-card" + (st.id === selectedModalStyleId ? " selected" : "");
            card.setAttribute("data-id", st.id);

            var thumbWrap = document.createElement("div");
            thumbWrap.className = "gl-card-thumb-wrap";

            var previewSrc = "";
            if (st.previewUrl) {
                previewSrc = st.previewUrl;
            } else if (st.previewPattern) {
                previewSrc = st.previewPattern.replace("{key}", encodeURIComponent(maptilerApiKey || ""));
            }

            var img = document.createElement("img");
            img.className = "gl-card-thumb-img";
            img.alt = st.name_en;
            img.loading = "lazy";
            img.crossOrigin = "anonymous";
            img.src = previewSrc;

            img.onerror = function () {
                this.style.display = "none";
                thumbWrap.style.background = st.requiresKey
                    ? "linear-gradient(135deg, #1e293b, #0f172a)"
                    : "linear-gradient(135deg, #0f172a, #1e3a8a)";
            };

            var badge = document.createElement("span");
            badge.className = "gl-card-badge " + (st.badgeClass || (st.requiresKey ? "maptiler" : "free"));
            badge.textContent = isTr ? st.badge_tr : st.badge_en;

            var check = document.createElement("div");
            check.className = "gl-card-check";
            check.textContent = "✓";

            thumbWrap.appendChild(img);
            thumbWrap.appendChild(badge);
            thumbWrap.appendChild(check);

            var details = document.createElement("div");
            details.className = "gl-card-details";

            var title = document.createElement("div");
            title.className = "gl-card-title";
            title.textContent = isTr ? st.name_tr : st.name_en;

            var desc = document.createElement("div");
            desc.className = "gl-card-desc";
            desc.textContent = isTr ? st.desc_tr : st.desc_en;

            details.appendChild(title);
            details.appendChild(desc);

            card.appendChild(thumbWrap);
            card.appendChild(details);

            card.addEventListener("click", function () {
                selectedModalStyleId = st.id;
                var allCards = grid.querySelectorAll(".gl-map-card");
                allCards.forEach(function (c) { c.classList.remove("selected"); });
                card.classList.add("selected");
                updateModalSelectionFooter(st.id);
            });

            card.addEventListener("dblclick", function () {
                selectedModalStyleId = st.id;
                applySelectedMapStyle(st.id);
                closeMapStyleModal();
            });

            grid.appendChild(card);
        });
    }

    function updateActiveMapStylePillLabel() {
        var sel = document.getElementById("tileProviderSelect");
        var curVal = sel ? sel.value : "esri_sat";
        var st = STYLE_CATALOG.find(function (s) { return s.id === curVal; }) || STYLE_CATALOG[0];
        var isTr = (currentLang === "tr");
        var lbl = document.getElementById("lblActiveMapStyleName");
        if (lbl) lbl.textContent = isTr ? st.name_tr : st.name_en;

        var dot = document.getElementById("miniStyleDot");
        if (dot) {
            dot.style.background = (st.tags.indexOf("sat") !== -1)
                ? "#10b981"
                : (st.tags.indexOf("dark") !== -1 ? "#6366f1" : "#38bdf8");
        }
    }

    function applySelectedMapStyle(styleId) {
        var sel = document.getElementById("tileProviderSelect");
        if (sel) {
            sel.value = styleId;
        }
        switchTileProvider(styleId);
        updateActiveMapStylePillLabel();
    }

    function initMap() {
        map = L.map("leafletMap", {
            center: [39.9255, 32.8663],
            zoom: 6,
            minZoom: 2.0,
            maxZoom: 19,
            zoomControl: false,
            attributionControl: false
        });

        switchTileProvider("esri_sat");
        updateMapPerspectivePreview();
        updateActiveMapStylePillLabel();

        map.on("move zoom", function () {
            var c = map.getCenter();
            var z = map.getZoom();
            var inpLat = document.getElementById("inpViewLat");
            if (inpLat) inpLat.value = c.lat.toFixed(4);
            var inpLon = document.getElementById("inpViewLon");
            if (inpLon) inpLon.value = c.lng.toFixed(4);
            var inpZoom = document.getElementById("inpViewZoom");
            if (inpZoom) inpZoom.value = z;

            var slider = document.getElementById("mapZoomSlider");
            if (slider && !slider.matches(":active")) {
                slider.value = z.toFixed(1);
            }
            var lblZ = document.getElementById("lblZoomLevel");
            if (lblZ) {
                lblZ.textContent = "Z: " + z.toFixed(1);
            }
        });

        // Initialize safe camera guide box matching active comp resolution
        function syncGuideToPreset() {
            if (window.__activeCompWidth && window.__activeCompHeight) {
                updateMapcompGuideBox(window.__activeCompWidth, window.__activeCompHeight);
                return;
            }
            var resEl = document.getElementById("compResPreset");
            var parts = ((resEl && resEl.value) ? resEl.value : "1920x1080").split("x");
            updateMapcompGuideBox(parseInt(parts[0], 10) || 1920, parseInt(parts[1], 10) || 1080);
        }
        var lastSyncedAEStateKey = "";
        window.__suppressNextMoveEndSync = false;
        window.__lastUserMapInteractTs = 0;
        window.__activeCompDuration = 15.0;
        window.__activeCompKeyframes = [];

        function renderMiniTimeline(curTime, duration, keyframes) {
            var dur = Math.max(1.0, parseFloat(duration) || window.__activeCompDuration || 15.0);
            var t = Math.max(0, Math.min(dur, parseFloat(curTime) || 0));
            window.__activeCompDuration = dur;
            if (Array.isArray(keyframes)) {
                window.__activeCompKeyframes = keyframes;
            }
            var kfs = window.__activeCompKeyframes || [];

            var lblTime = document.getElementById("lblMiniTimelineReadout");
            if (lblTime) lblTime.textContent = t.toFixed(1) + "s / " + dur.toFixed(1) + "s";

            var pct = Math.max(0, Math.min(100, (t / dur) * 100));
            var prog = document.getElementById("miniTimelineProgress");
            if (prog) prog.style.width = pct.toFixed(2) + "%";
            var head = document.getElementById("miniTimelinePlayhead");
            if (head) head.style.left = pct.toFixed(2) + "%";

            var countLbl = document.getElementById("lblKeyframeCountBadge");
            if (countLbl) countLbl.textContent = kfs.length + " \u25c6";

            var dWrap = document.getElementById("miniTimelineDiamonds");
            if (dWrap) {
                var kfSignature = kfs.join(",") + "|" + dur.toFixed(2) + "|" + Math.round(t * 10);
                if (dWrap.getAttribute("data-sig") !== kfSignature) {
                    dWrap.setAttribute("data-sig", kfSignature);
                    dWrap.innerHTML = "";
                    kfs.forEach(function (kt) {
                        var dPct = Math.max(1.5, Math.min(98.5, (kt / dur) * 100));
                        var span = document.createElement("span");
                        span.className = "gl-tl-diamond" + (Math.abs(kt - t) < 0.08 ? " active-cti" : "");
                        span.style.left = dPct.toFixed(2) + "%";
                        span.textContent = "\u25c6";
                        span.title = "Keyframe: " + kt.toFixed(2) + "s (Sol Tık: Git • Sağ Tık: Sil)";
                        span.addEventListener("mousedown", function (ev) { ev.stopPropagation(); });
                        span.addEventListener("click", function (ev) {
                            ev.stopPropagation();
                            var cName = (document.getElementById("compNameInput") && document.getElementById("compNameInput").value) || "Mapcomp 1";
                            callHost("setMapcompTime", { compName: cName, time: kt }, function () {
                                syncPreviewFromAE(true);
                                setStatus("\u25c6 " + kt.toFixed(2) + "s keyframe konumuna gidildi.");
                            });
                        });
                        span.addEventListener("contextmenu", function (ev) {
                            ev.preventDefault();
                            ev.stopPropagation();
                            var cName = (document.getElementById("compNameInput") && document.getElementById("compNameInput").value) || "Mapcomp 1";
                            callHost("deleteMapcompKeyframe", { compName: cName, time: kt }, function (res) {
                                syncPreviewFromAE(true);
                                if (res && res.message) setStatus(res.message);
                            });
                        });
                        dWrap.appendChild(span);
                    });
                }
            }
        }
        window.renderMiniTimeline = renderMiniTimeline;

        function syncPreviewFromAE(force) {
            if (!map) return;
            if (!force && !liveLinkEnabled) return;
            if (!force && (Date.now() - window.__lastUserMapInteractTs < 1200)) return;
            var curName = (document.getElementById("compNameInput") && document.getElementById("compNameInput").value) || "Mapcomp 1";
            callHost("getCurrentMapcompViewState", { compName: curName }, function (res) {
                if (!res || !res.ok) return;
                renderMiniTimeline(res.time, res.duration, res.keyframes);
                var stateKey = [
                    res.compName,
                    res.width, res.height,
                    Number(res.time || 0).toFixed(2),
                    (res.keyframes || []).join(","),
                    Number(res.lat).toFixed(5),
                    Number(res.lon).toFixed(5),
                    Number(res.zoom).toFixed(3),
                    Number(res.pitch).toFixed(1),
                    Number(res.bearing).toFixed(1)
                ].join("|");
                if (!force && stateKey === lastSyncedAEStateKey) return;
                lastSyncedAEStateKey = stateKey;

                if (res.width && res.height) {
                    window.__activeCompWidth = parseInt(res.width, 10);
                    window.__activeCompHeight = parseInt(res.height, 10);
                    updateMapcompGuideBox(window.__activeCompWidth, window.__activeCompHeight);
                }

                var inpPitch = document.getElementById("inpViewPitch");
                if (inpPitch) inpPitch.value = Math.round(res.pitch || 0);
                var inpBearing = document.getElementById("inpViewBearing");
                if (inpBearing) inpBearing.value = Math.round(res.bearing || 0);
                var badge = document.getElementById("lblTiltBadge");
                if (badge) badge.textContent = Math.round(res.pitch || 0) + "\u00b0 Tilt";
                updateMapPerspectivePreview();

                var offset = getPreviewToCompZoomOffset();
                var targetPreviewZoom = Math.max(2.0, Math.min(19.0, (parseFloat(res.zoom) || 6) - offset));
                window.__suppressNextMoveEndSync = true;
                map.setView([res.lat, res.lon], targetPreviewZoom, { animate: false });
            });
        }
        window.syncPreviewFromAE = syncPreviewFromAE;

        setTimeout(function () {
            syncGuideToPreset();
            if (typeof refreshActiveCompDetails === "function") {
                refreshActiveCompDetails();
            }
            syncPreviewFromAE(true);
        }, 220);
        setInterval(function () { syncPreviewFromAE(false); }, 450);
        window.addEventListener("resize", syncGuideToPreset);

        map.on("movestart zoomstart", function () {
            if (!window.__suppressNextMoveEndSync) {
                window.__lastUserMapInteractTs = Date.now();
            }
        });

        map.on("moveend", function () {
            if (window.__suppressNextMoveEndSync) {
                window.__suppressNextMoveEndSync = false;
                return;
            }
            window.__lastUserMapInteractTs = Date.now();
            if (!liveLinkEnabled) return;
            var settings = getMapcompSettings();
            settings.setKeyframe = false;
            callHost("setMapcompViewKeyframe", settings);
        });

        // Interactive Right-Click Drag for 3D Pitch & Bearing (GEOlayers 3 standard)
        var mapEl = document.getElementById("leafletMap");
        if (mapEl) {
            var isRightDragging = false;
            var rStartX = 0, rStartY = 0, rStartPitch = 0, rStartBearing = 0;
            mapEl.addEventListener("contextmenu", function (ev) { ev.preventDefault(); });
            mapEl.addEventListener("mousedown", function (ev) {
                if (ev.button === 2) {
                    ev.preventDefault();
                    isRightDragging = true;
                    rStartX = ev.clientX;
                    rStartY = ev.clientY;
                    rStartPitch = parseFloat(document.getElementById("inpViewPitch").value) || 0;
                    rStartBearing = parseFloat(document.getElementById("inpViewBearing").value) || 0;
                }
            });
            window.addEventListener("mousemove", function (ev) {
                if (!isRightDragging) return;
                var dx = ev.clientX - rStartX;
                var dy = rStartY - ev.clientY;
                var newPitch = Math.max(0, Math.min(60, Math.round(rStartPitch + dy * 0.35)));
                var newBearing = Math.round(rStartBearing + dx * 0.6);
                if (newBearing > 180) newBearing -= 360;
                if (newBearing < -180) newBearing += 360;
                document.getElementById("inpViewPitch").value = newPitch;
                document.getElementById("inpViewBearing").value = newBearing;
                updateMapPerspectivePreview();
            });
            window.addEventListener("mouseup", function (ev) {
                if (isRightDragging && ev.button === 2) {
                    isRightDragging = false;
                    if (liveLinkEnabled) {
                        var s = getMapcompSettings();
                        s.setKeyframe = false;
                        callHost("setMapcompViewKeyframe", s);
                    }
                }
            });
        }

        // Click-to-Route (Manual Multi-Waypoint Builder) & Click-to-Select Feature on Map
        map.on("click", function (ev) {
            if (window.__manualRouteMode && typeof window.__addManualRouteWaypoint === "function") {
                window.__addManualRouteWaypoint(ev.latlng.lat, ev.latlng.lng);
                return;
            }
            if (!window.__pickFeatureOnMapMode) return;
            var lat = ev.latlng.lat;
            var lon = ev.latlng.lng;
            var zoomLvl = Math.min(14, Math.max(3, Math.round(map.getZoom())));
            setStatus("🎯 Haritadan bölge seçiliyor (" + lat.toFixed(3) + ", " + lon.toFixed(3) + ")...");
            var revUrl = "https://nominatim.openstreetmap.org/reverse?format=json&addressdetails=1&lat=" + lat + "&lon=" + lon + "&polygon_geojson=1&zoom=" + zoomLvl;
            fetch(revUrl, { headers: { "Accept-Language": currentLang || "tr" } })
                .then(function (r) { return r.json(); })
                .then(function (item) {
                    if (!item || !item.display_name) {
                        setStatus("Seçilen noktada idari sınır bulunamadı.", true);
                        return;
                    }
                    resolveNominatimItemToFeature(item, function (feat) {
                        pushUniqueFeature(feat);
                        selectFeature(feat.id, false);
                        setStatus("🎯 Haritadan seçildi ve Feature Collection'a eklendi: " + feat.name);
                    });
                })
                .catch(function (err) {
                    setStatus("Reverse Geocode hatası: " + err.message, true);
                });
        });
    }

    function switchTileProvider(providerKey) {
        var p = TILE_PROVIDERS[providerKey] || TILE_PROVIDERS.esri_sat;
        if (p.requiresKey && !maptilerApiKey) {
            var drawer = document.getElementById("maptilerQuickDrawer");
            if (drawer) drawer.classList.remove("hidden");
            var inp = document.getElementById("inpMapTilerKeyQuick");
            if (inp) inp.focus();
            setStatus(currentLang === "tr"
                ? "🔑 '" + p.name + "' için ücretsiz MapTiler API anahtarınızı girin veya 'Get Free Key ↗'e tıklayın."
                : "🔑 Please enter free MapTiler API key for '" + p.name + "'.", true);
            return;
        }
        if (activeTileLayer) map.removeLayer(activeTileLayer);
        var resolvedUrl = p.url.replace("{key}", encodeURIComponent(maptilerApiKey || ""));
        if (p.requiresKey && activeMapLabelLang && activeMapLabelLang !== "local") {
            resolvedUrl += (resolvedUrl.indexOf("?") === -1 ? "?" : "&") + "language=" + encodeURIComponent(activeMapLabelLang);
        }
        activeTileLayer = L.tileLayer(resolvedUrl, {
            subdomains: p.subdomains,
            maxZoom: 19,
            crossOrigin: "anonymous"
        }).addTo(map);
        updateActiveMapStylePillLabel();
        setStatus((currentLang === "tr" ? "Harita Stili: " : "Mapstyle Imagery: ") + p.name + (p.requiresKey ? " (MapTiler Cloud)" : ""));
    }

    function searchMapTilerGeocoding(query) {
        if (!maptilerApiKey) return Promise.resolve([]);
        var langParam = (activeMapLabelLang && activeMapLabelLang !== "local") ? (activeMapLabelLang + ",en") : "tr,en";
        var url = "https://api.maptiler.com/geocoding/" + encodeURIComponent(query) + ".json?key=" +
            encodeURIComponent(maptilerApiKey) + "&limit=5&language=" + encodeURIComponent(langParam);
        return fetch(url)
            .then(function (r) {
                if (!r.ok) return { features: [] };
                return r.json();
            })
            .then(function (data) {
                var feats = (data && data.features) || [];
                return feats.map(function (f) {
                    var center = f.center || (f.geometry && f.geometry.coordinates) || [32.85, 39.92];
                    return {
                        display_name: "[MapTiler] " + (f.place_name || f.text || query),
                        lat: String(center[1]),
                        lon: String(center[0]),
                        geojson: (f.geometry && f.geometry.type !== "Point") ? f.geometry : null,
                        source: "MapTiler"
                    };
                });
            })
            .catch(function () { return []; });
    }

    function searchPhotonPOI(query) {
        var center = (map && map.getCenter) ? map.getCenter() : { lat: 39.9255, lng: 32.8663 };
        var url = "https://photon.komoot.io/api/?q=" + encodeURIComponent(query) +
            "&limit=6&lat=" + center.lat.toFixed(4) + "&lon=" + center.lng.toFixed(4);
        return fetch(url)
            .then(function (r) {
                if (!r.ok) return { features: [] };
                return r.json();
            })
            .then(function (data) {
                var feats = (data && data.features) || [];
                return feats.map(function (f) {
                    var p = f.properties || {};
                    var c = (f.geometry && f.geometry.coordinates) || [0, 0];
                    var name = p.name || query;
                    var parts = [p.district, p.city || p.state, p.country];
                    var sub = parts.filter(Boolean).join(", ");
                    var tag = p.osm_value ? (" [" + p.osm_value + "]") : "";
                    return {
                        display_name: name + (sub ? (" (" + sub + ")") : "") + tag,
                        lat: String(c[1]),
                        lon: String(c[0]),
                        geojson: null,
                        source: "Photon"
                    };
                });
            })
            .catch(function () { return []; });
    }

    function searchNominatimOnly(query, withPolygon) {
        var langHeader = (activeMapLabelLang && activeMapLabelLang !== "local") ? (activeMapLabelLang + ",tr,en") : "tr,en";
        var boundsParam = "";
        if (map && map.getBounds) {
            try {
                var b = map.getBounds();
                boundsParam = "&viewbox=" + b.getWest().toFixed(4) + "," + b.getNorth().toFixed(4) + "," + b.getEast().toFixed(4) + "," + b.getSouth().toFixed(4) + "&bounded=0";
            } catch (e) {}
        }
        var url = "https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=8&q=" +
            encodeURIComponent(query) +
            boundsParam +
            (withPolygon ? "&polygon_geojson=1" : "");
        return fetch(url, { headers: { "Accept-Language": langHeader } })
            .then(function (r) { return r.json(); })
            .catch(function () { return []; });
    }

    function searchNominatim(query, withPolygon) {
        var modeEl = document.getElementById("searchEngineProviderSelect");
        var mode = modeEl ? modeEl.value : "hybrid";

        var promises = [
            searchNominatimOnly(query, withPolygon),
            searchPhotonPOI(query)
        ];
        if (maptilerApiKey && mode !== "nominatim") {
            promises.push(searchMapTilerGeocoding(query));
        }

        return Promise.all(promises).then(function (lists) {
            var nomList = lists[0] || [];
            var phList = lists[1] || [];
            var mtList = lists[2] || [];

            var combined = [];
            var seen = {};

            function addItems(arr) {
                arr.forEach(function (it) {
                    if (!it || !it.display_name) return;
                    var key = (it.display_name.split(",")[0] || "").toLowerCase().trim() + "_" + parseFloat(it.lat).toFixed(3) + "_" + parseFloat(it.lon).toFixed(3);
                    if (!seen[key]) {
                        seen[key] = true;
                        combined.push(it);
                    }
                });
            }

            if (withPolygon) {
                addItems(nomList);
                addItems(phList);
                addItems(mtList);
            } else {
                addItems(phList);
                addItems(nomList);
                addItems(mtList);
            }

            return combined;
        });
    }

    function extractPathsFromGeoJSON(geom) {
        var paths = [];
        var closed = true;
        if (!geom || !geom.type) return { paths: paths, closed: true };
        if (geom.type === "Polygon") {
            if (geom.coordinates && geom.coordinates[0]) paths.push(geom.coordinates[0]);
        } else if (geom.type === "MultiPolygon") {
            for (var i = 0; i < geom.coordinates.length; i++) {
                var poly = geom.coordinates[i];
                if (poly && poly[0] && poly[0].length >= 3) paths.push(poly[0]);
            }
        } else if (geom.type === "LineString") {
            closed = false;
            if (geom.coordinates && geom.coordinates.length >= 2) paths.push(geom.coordinates);
        } else if (geom.type === "MultiLineString") {
            closed = false;
            for (var j = 0; j < geom.coordinates.length; j++) {
                if (geom.coordinates[j] && geom.coordinates[j].length >= 2) paths.push(geom.coordinates[j]);
            }
        }
        return { paths: paths, closed: closed };
    }

    function tileXYToCenterLatLon(x, y, z) {
        var n = Math.pow(2, z);
        var lon = ((x + 0.5) / n) * 360.0 - 180.0;
        var latRad = Math.atan(Math.sinh(Math.PI * (1 - 2 * (y + 0.5) / n)));
        var lat = latRad * 180.0 / Math.PI;
        return { lat: lat, lon: lon };
    }

    function buildTileUrl(provider, z, x, y, attempt) {
        var subIdx = (Math.abs(x + y + (attempt || 0))) % provider.subdomains.length;
        var sub = provider.subdomains[subIdx] || "a";
        var url = provider.url
            .replace("{s}", sub)
            .replace("{z}", z)
            .replace("{x}", x)
            .replace("{y}", y)
            .replace("{key}", encodeURIComponent(maptilerApiKey || ""));
        if (provider.requiresKey && activeMapLabelLang && activeMapLabelLang !== "local") {
            if (url.indexOf("language=") === -1) {
                url += (url.indexOf("?") === -1 ? "?" : "&") + "language=" + encodeURIComponent(activeMapLabelLang);
            }
        }
        return url;
    }

    function fetchTileImageWithRetry(provider, z, x, y, maxAttempts) {
        maxAttempts = maxAttempts || 3;
        return new Promise(function (resolve) {
            function tryAttempt(attempt) {
                var url = buildTileUrl(provider, z, x, y, attempt);
                fetch(url, { mode: "cors", cache: "force-cache" })
                    .then(function (resp) {
                        if (!resp.ok) throw new Error("HTTP " + resp.status);
                        return resp.blob();
                    })
                    .then(function (blob) {
                        var objUrl = URL.createObjectURL(blob);
                        var img = new Image();
                        img.onload = function () {
                            URL.revokeObjectURL(objUrl);
                            resolve({ img: img, sx: 0, sy: 0, sw: img.naturalWidth || 256, sh: img.naturalHeight || 256 });
                        };
                        img.onerror = function () {
                            URL.revokeObjectURL(objUrl);
                            if (attempt + 1 < maxAttempts) {
                                tryAttempt(attempt + 1);
                            } else {
                                resolve(null);
                            }
                        };
                        img.src = objUrl;
                    })
                    .catch(function () {
                        if (attempt + 1 < maxAttempts) {
                            tryAttempt(attempt + 1);
                        } else if (z > 2) {
                            // Parent tile (z-1) quadrant fallback so there is NEVER a black hole!
                            var px = Math.floor(x / 2);
                            var py = Math.floor(y / 2);
                            var qx = (x % 2) * 128;
                            var qy = (y % 2) * 128;
                            fetchTileImageWithRetry(provider, z - 1, px, py, 1).then(function (parentRes) {
                                if (parentRes && parentRes.img) {
                                    resolve({ img: parentRes.img, sx: qx, sy: qy, sw: 128, sh: 128 });
                                } else {
                                    resolve(null);
                                }
                            });
                        } else {
                            resolve(null);
                        }
                    });
            }
            tryAttempt(0);
        });
    }

    /**
     * Stitches an entire (2*halfCols+1) x (2*halfRows+1) grid of 256x256 tiles
     * onto a single seamless, ultra-crisp 2304 x 1792 PNG Atlas!
     */
    function buildStitchedAtlasForView(view, provider, bgColorHex, halfCols, halfRows, onTileDone) {
        var cols = halfCols * 2 + 1; // e.g., 9 tiles = 2304px width
        var rows = halfRows * 2 + 1; // e.g., 7 tiles = 1792px height
        var z = Math.min(18, Math.max(3, Math.round(view.zoom)));
        var n = Math.pow(2, z);
        var cx = Math.floor((view.lon + 180.0) / 360.0 * n);
        var latRad = view.lat * Math.PI / 180.0;
        var cy = Math.floor((1.0 - Math.log(Math.tan(latRad) + 1.0 / Math.cos(latRad)) / Math.PI) / 2.0 * n);

        var centerCoord = tileXYToCenterLatLon(cx, cy, z);

        var canvas = document.createElement("canvas");
        canvas.width = cols * 256;
        canvas.height = rows * 256;
        var ctx = canvas.getContext("2d");
        ctx.fillStyle = bgColorHex || "#0b1120";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        var jobs = [];
        for (var dx = -halfCols; dx <= halfCols; dx++) {
            for (var dy = -halfRows; dy <= halfRows; dy++) {
                (function (offsetX, offsetY) {
                    var rawTy = cy + offsetY;
                    if (rawTy < 0 || rawTy >= n) {
                        if (onTileDone) onTileDone();
                        return;
                    }
                    var tx = ((cx + offsetX) % n + n) % n;
                    var ty = rawTy;
                    var destX = (offsetX + halfCols) * 256;
                    var destY = (offsetY + halfRows) * 256;

                    var p = fetchTileImageWithRetry(provider, z, tx, ty, 3).then(function (res) {
                        if (res && res.img) {
                            ctx.drawImage(res.img, res.sx, res.sy, res.sw, res.sh, destX, destY, 256, 256);
                        }
                        if (onTileDone) onTileDone();
                    });
                    jobs.push(p);
                })(dx, dy);
            }
        }

        return Promise.all(jobs).then(function () {
            // Apply soft 96px alpha feather on the outer rim of upper-zoom atlases (z > minZ)
            // so zooming out across multiple keyframe zoom levels has ZERO hard rectangular borders!
            if (view.featherEdges) {
                var fSize = 96;
                var w = canvas.width;
                var h = canvas.height;
                ctx.save();
                ctx.globalCompositeOperation = "destination-out";

                var gTop = ctx.createLinearGradient(0, 0, 0, fSize);
                gTop.addColorStop(0, "rgba(0,0,0,1)");
                gTop.addColorStop(1, "rgba(0,0,0,0)");
                ctx.fillStyle = gTop;
                ctx.fillRect(0, 0, w, fSize);

                var gBot = ctx.createLinearGradient(0, h, 0, h - fSize);
                gBot.addColorStop(0, "rgba(0,0,0,1)");
                gBot.addColorStop(1, "rgba(0,0,0,0)");
                ctx.fillStyle = gBot;
                ctx.fillRect(0, h - fSize, w, fSize);

                var gLeft = ctx.createLinearGradient(0, 0, fSize, 0);
                gLeft.addColorStop(0, "rgba(0,0,0,1)");
                gLeft.addColorStop(1, "rgba(0,0,0,0)");
                ctx.fillStyle = gLeft;
                ctx.fillRect(0, 0, fSize, h);

                var gRight = ctx.createLinearGradient(w, 0, w - fSize, 0);
                gRight.addColorStop(0, "rgba(0,0,0,1)");
                gRight.addColorStop(1, "rgba(0,0,0,0)");
                ctx.fillStyle = gRight;
                ctx.fillRect(w - fSize, 0, fSize, h);

                ctx.restore();
            }

            var dataUrl = canvas.toDataURL("image/png");
            return {
                z: z,
                x: cx,
                y: cy,
                role: view.role || "DETAIL",
                centerLat: centerCoord.lat,
                centerLon: centerCoord.lon,
                base64: dataUrl.replace(/^data:image\/png;base64,/, "")
            };
        });
    }

    function finalizeMapcompTiles(singleFrame) {
        var settings = getMapcompSettings();
        settings.singleFrame = !!singleFrame;
        var providerKey = document.getElementById("tileProviderSelect").value || "carto_dark";
        var provider = TILE_PROVIDERS[providerKey] || TILE_PROVIDERS.carto_dark;
        if (provider.requiresKey && !maptilerApiKey) {
            var drawer = document.getElementById("maptilerQuickDrawer");
            if (drawer) drawer.classList.remove("hidden");
            var inp = document.getElementById("inpMapTilerKeyQuick");
            if (inp) inp.focus();
            setStatus("🔑 '" + provider.name + "' ile Finalize yapmak için ücretsiz MapTiler API anahtarınızı girin.", true);
            return;
        }
        var gridPreset = parseInt(document.getElementById("finalizeGridSizeSelect").value, 10) || 3;
        // 9x7 (2304x1792) for Standard Full-HD+Overscan, 11x9 (2816x2304) for Wide/4K
        var halfCols = (gridPreset === 5) ? 5 : 4;
        var halfRows = (gridPreset === 5) ? 4 : 3;

        var hasNode = typeof window.require === "function";
        if (!hasNode) {
            callHost("createGeoMapComp", settings);
            return;
        }

        var progWrap = document.getElementById("finalizeProgressWrap");
        var progBar = document.getElementById("finalizeProgressBar");
        var progTxt = document.getElementById("finalizeProgressText");
        progWrap.classList.remove("hidden");
        progBar.style.width = "4%";
        progTxt.textContent = "Preparing Full-Frame High-Res Mapcomp Atlases...";

        callHost("getMapcompViewsForFinalize", settings, function (viewRes) {
            var views = (viewRes && viewRes.views && viewRes.views.length)
                ? viewRes.views
                : [
                    { lat: settings.centerLat, lon: settings.centerLon, zoom: Math.round(settings.zoom), role: "DETAIL" },
                    { lat: settings.centerLat, lon: settings.centerLon, zoom: Math.max(2, Math.round(settings.zoom) - 2), role: "HORIZON_BASE" }
                ];

            var tilesPerAtlas = (halfCols * 2 + 1) * (halfRows * 2 + 1);
            var totalTiles = views.length * tilesPerAtlas;
            var completedTiles = 0;

            function onSingleTileDone() {
                completedTiles++;
                var pct = Math.min(99, Math.round((completedTiles / totalTiles) * 100));
                progBar.style.width = pct + "%";
                progTxt.textContent = "Stitching Seamless 2K Map Atlas: " + completedTiles + " / " + totalTiles + " tiles (" + pct + "%)";
            }

            Promise.all(views.map(function (v) {
                return buildStitchedAtlasForView(v, provider, settings.bgColor, halfCols, halfRows, onSingleTileDone);
            })).then(function (atlases) {
                var fs = window.require("fs");
                var path = window.require("path");
                var os = window.require("os");

                var cacheDir = path.join(os.tmpdir(), "GeoMotion_v45_Atlases_" + providerKey);
                if (!fs.existsSync(cacheDir)) {
                    fs.mkdirSync(cacheDir, { recursive: true });
                }

                var tilePayload = [];
                atlases.forEach(function (atlas) {
                    var fname = "atlas_v45_" + atlas.role + "_Z" + atlas.z + "_" + atlas.x + "_" + atlas.y + ".png";
                    var fpath = path.join(cacheDir, fname);
                    fs.writeFileSync(fpath, Buffer.from(atlas.base64, "base64"));
                    tilePayload.push({
                        z: atlas.z,
                        x: atlas.x,
                        y: atlas.y,
                        role: atlas.role,
                        centerLat: atlas.centerLat,
                        centerLon: atlas.centerLon,
                        filePath: fpath
                    });
                });

                progBar.style.width = "100%";
                progTxt.textContent = "Importing Seamless Atlases into After Effects...";

                settings.tiles = tilePayload;
                callHost("importMapTileGrid", settings, function () {
                    setTimeout(function () {
                        progWrap.classList.add("hidden");
                    }, 800);
                });
            }).catch(function (err) {
                progWrap.classList.add("hidden");
                setStatus("Finalize Hatası: " + err.message, true);
            });
        });
    }

    // =========================================================================
    // FEATURE BROWSER & COLLECTION + OVERPASS OSM VECTOR EXTRACTOR
    // =========================================================================
    function renderFeatureCollectionList() {
        var container = document.getElementById("featureCollectionList");
        var badge = document.getElementById("featureCountBadge");
        var propSpan = document.getElementById("selectedFeatureProps");
        if (!container) return;
        container.innerHTML = "";
        badge.textContent = String(featureCollection.length);

        featureCollection.forEach(function (feat) {
            var isSel = (feat.id === selectedFeatureId);
            if (isSel && propSpan) {
                var vCount = 0;
                if (feat.polygons) {
                    feat.polygons.forEach(function (r) { vCount += r.length; });
                }
                propSpan.textContent = feat.type + " • " + (feat.polygons ? feat.polygons.length + " paths (" + vCount + " pts)" : "Preset");
            }

            var row = document.createElement("div");
            row.className = "gl-feature-item" + (isSel ? " selected" : "");

            var meta = document.createElement("div");
            meta.className = "gl-feat-meta";
            meta.innerHTML =
                '<span class="gl-feat-type-badge">' + feat.type + '</span>' +
                '<span class="gl-feat-name">' + feat.name + '</span>';

            var actions = document.createElement("div");
            actions.className = "gl-feat-quick-btns";

            var btnFit = document.createElement("button");
            btnFit.className = "gl-mini-action";
            btnFit.textContent = "Fit";
            btnFit.addEventListener("click", function (ev) {
                ev.stopPropagation();
                selectFeature(feat.id, true);
            });

            var btnDraw = document.createElement("button");
            btnDraw.className = "gl-mini-action";
            btnDraw.textContent = "Draw Shape";
            btnDraw.addEventListener("click", function (ev) {
                ev.stopPropagation();
                selectFeature(feat.id, false);
                drawFeatureInAE(feat);
            });

            var btnLbl = document.createElement("button");
            btnLbl.className = "gl-mini-action";
            btnLbl.textContent = "+Label";
            btnLbl.addEventListener("click", function (ev) {
                ev.stopPropagation();
                addLabelForFeature(feat);
            });

            actions.appendChild(btnFit);
            actions.appendChild(btnDraw);
            actions.appendChild(btnLbl);

            var btnDel = document.createElement("button");
            btnDel.className = "gl-mini-del";
            btnDel.textContent = "✕";
            btnDel.title = "Bu öğeyi listeden kaldır";
            btnDel.addEventListener("click", function (ev) {
                ev.stopPropagation();
                featureCollection = featureCollection.filter(function (f) { return f.id !== feat.id; });
                if (selectedFeatureId === feat.id) {
                    if (previewGeoJSONLayer && map) {
                        try { map.removeLayer(previewGeoJSONLayer); } catch (e) {}
                        previewGeoJSONLayer = null;
                    }
                    selectedFeatureId = featureCollection.length ? featureCollection[0].id : null;
                }
                renderFeatureCollectionList();
                setStatus("'" + feat.name + "' listeden kaldırıldı.");
            });
            actions.appendChild(btnDel);

            row.appendChild(meta);
            row.appendChild(actions);

            row.addEventListener("click", function () {
                selectFeature(feat.id, true);
            });

            container.appendChild(row);
        });
    }

    function selectFeature(id, fitOnMap) {
        selectedFeatureId = id;
        renderFeatureCollectionList();
        var feat = featureCollection.find(function (f) { return f.id === id; });
        if (!feat) return;

        var style = getActiveShapeStyle();
        if (previewGeoJSONLayer) map.removeLayer(previewGeoJSONLayer);

        if (feat.geojson) {
            previewGeoJSONLayer = L.geoJSON(feat.geojson, {
                style: {
                    color: style.strokeColor,
                    weight: Math.max(2, style.strokeWidth / 2),
                    fillColor: style.fillColor,
                    fillOpacity: (feat.closed === false) ? 0 : (style.fillOpacity / 100.0)
                }
            }).addTo(map);
            if (fitOnMap) {
                map.fitBounds(previewGeoJSONLayer.getBounds(), { padding: [20, 20] });
            }
        } else if (fitOnMap && feat.lat && feat.lon) {
            map.flyTo([feat.lat, feat.lon], feat.zoom || 8, { duration: 1.0 });
        }

        if (feat.lat && feat.lon) {
            document.getElementById("pinTitleInput").value = feat.name;
            document.getElementById("pinSubtitleInput").value = feat.lat.toFixed(4) + "° N, " + feat.lon.toFixed(4) + "° E";
        }
    }


    // =========================================================================
    // ACCURATE LAND BOUNDARY LOADER & VIEWPORT ASPECT-RATIO GUIDE BOX
    // =========================================================================
    var CLEAN_COUNTRIES_DB = null;
    function loadCleanCountriesDb(callback) {
        if (CLEAN_COUNTRIES_DB) return callback(null, CLEAN_COUNTRIES_DB);
        var xhr = new XMLHttpRequest();
        xhr.open("GET", "./data/countries_clean.json", true);
        xhr.onload = function () {
            if (xhr.status === 200 || xhr.status === 0) {
                try {
                    CLEAN_COUNTRIES_DB = JSON.parse(xhr.responseText);
                    callback(null, CLEAN_COUNTRIES_DB);
                    return;
                } catch (e) {
                    callback(e);
                    return;
                }
            }
            callback(new Error("HTTP status " + xhr.status));
        };
        xhr.onerror = function () {
            callback(new Error("Network error loading countries_clean.json"));
        };
        xhr.send();
    }

    function stripTurkishAndDiacritics(raw) {
        var s = String(raw || "");
        var trMap = {
            'İ': 'i', 'I': 'i', 'ı': 'i',
            'Ş': 's', 'ş': 's',
            'Ğ': 'g', 'ğ': 'g',
            'Ü': 'u', 'ü': 'u',
            'Ö': 'o', 'ö': 'o',
            'Ç': 'c', 'ç': 'c'
        };
        for (var k in trMap) {
            s = s.split(k).join(trMap[k]);
        }
        s = s.toLowerCase();
        if (typeof s.normalize === "function") {
            s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        }
        return s.trim();
    }

    function findCleanCountry(query, db) {
        if (!query || !db) return null;
        var rawTrim = String(query || "").trim();
        // Never hijack provinces, cities, districts, or "City (Country)" queries as a country!
        if (/\[(province|city|capital|district|state|point)\]/i.test(rawTrim) || /\([^)]+\)/.test(rawTrim.replace(/\(temiz kara s[ıi]n[ıi]r[ıi]\)/gi, "")) || rawTrim.indexOf(",") !== -1) {
            return null;
        }
        var cleanS = rawTrim.replace(/\(temiz kara s[ıi]n[ıi]r[ıi]\)/gi, "").trim();
        var norm = stripTurkishAndDiacritics(cleanS);
        var low = cleanS.toLowerCase();
        if (db[norm]) return db[norm];
        if (db[low]) return db[low];
        return null;
    }

    function getCleanCountry(query, callback) {
        loadCleanCountriesDb(function (err, db) {
            if (err || !db) {
                return callback(null);
            }
            var country = findCleanCountry(query, db);
            callback(country);
        });
    }
    window.getCleanCountry = getCleanCountry;

    function loadCleanIranBoundary(callback) {
        getCleanCountry("iran", function (c) {
            if (c) callback(null, c);
            else callback(new Error("Iran clean not found"));
        });
    }

    function updateMapcompGuideBox(w, h) {
        var box = document.getElementById("mapcompGuideBox");
        var badge = document.getElementById("guideAspectBadge");
        if (!box) return;

        w = parseInt(w, 10) || 1080;
        h = parseInt(h, 10) || 1920;

        var aspect = w / h; // e.g. 1080/1920 = 0.5625 for 9:16 vertical, or 1920/1080 = 1.777 for 16:9

        var container = document.querySelector(".gl-viewport-wrapper");
        var contW = container ? container.clientWidth : 420;
        var contH = container ? container.clientHeight : 380;

        var maxW = contW * 0.88;
        var maxH = contH * 0.86;
        var boxH, boxW;
        if (aspect < 0.9) {
            // Vertical framing (9:16 Reels / TikTok / Shorts)
            boxH = Math.min(maxH, 380);
            boxW = boxH * aspect;
            if (boxW > maxW) {
                boxW = maxW;
                boxH = boxW / aspect;
            }
            if (badge) badge.textContent = "9:16 (" + w + "\u00d7" + h + ")";
        } else if (Math.abs(aspect - 1.0) < 0.15) {
            // Square framing (1:1)
            boxH = Math.min(maxH, maxW);
            boxW = boxH;
            if (badge) badge.textContent = "1:1 (" + w + "\u00d7" + h + ")";
        } else {
            // Landscape framing (16:9 / 4K UHD)
            boxW = Math.min(maxW, 480);
            boxH = boxW / aspect;
            if (boxH > maxH) {
                boxH = maxH;
                boxW = boxH * aspect;
            }
            if (badge) badge.textContent = "16:9 (" + w + "\u00d7" + h + ")";
        }

        box.style.width = Math.round(boxW) + "px";
        box.style.height = Math.round(boxH) + "px";
    }

    var adm1Cache = {};
    var ISO2_TO_ISO3 = {
        tr: "TUR", us: "USA", de: "DEU", fr: "FRA", gb: "GBR", uk: "GBR",
        it: "ITA", es: "ESP", ru: "RUS", ir: "IRN", sy: "SYR", iq: "IRQ",
        gr: "GRC", bg: "BGR", ge: "GEO", az: "AZE", am: "ARM", cy: "CYP",
        nl: "NLD", be: "BEL", ch: "CHE", at: "AUT", pl: "POL", ua: "UKR",
        jp: "JPN", cn: "CHN", kr: "KOR", in: "IND", br: "BRA", ca: "CAN",
        au: "AUS", mx: "MEX", sa: "SAU", eg: "EGY", ae: "ARE", qa: "QAT",
        pt: "PRT", se: "SWE", no: "NOR", fi: "FIN", dk: "DNK", ro: "ROU",
        al: "ALB", dz: "DZA", ar: "ARG", bh: "BHR", bd: "BGD", by: "BLR",
        ba: "BIH", cl: "CHL", co: "COL", hr: "HRV", cu: "CUB", cz: "CZE",
        ee: "EST", et: "ETH", hu: "HUN", is: "ISL", id: "IDN", ie: "IRL",
        il: "ISR", jo: "JOR", kz: "KAZ", ke: "KEN", kw: "KWT", kg: "KGZ",
        lv: "LVA", lb: "LBN", ly: "LBY", lt: "LTU", lu: "LUX", mk: "MKD",
        my: "MYS", mt: "MLT", ma: "MAR", md: "MDA", me: "MNE", mn: "MNG",
         nz: "NZL", ng: "NGA", kp: "PRK", om: "OMN", pk: "PAK", ps: "PSE",
        pe: "PER", ph: "PHL", rs: "SRB", sg: "SGP", sk: "SVK", si: "SVN",
        za: "ZAF", lk: "LKA", sd: "SDN", tw: "TWN", tj: "TJK", tz: "TZA",
        th: "THA", tn: "TUN", tm: "TKM", uz: "UZB", ve: "VEN", vn: "VNM",
        ye: "YEM"
    };

    function normalizeGeoName(str) {
        return stripTurkishAndDiacritics(str)
            .replace(/\s+(province|ili|il|state|region|governorate|metropolitan municipality|buyuksehir)$/i, "")
            .trim();
    }

    function fetchCleanLandProvince(provinceName, countryCode2) {
        var cc2 = String(countryCode2 || "").toLowerCase();
        var iso3 = ISO2_TO_ISO3[cc2];
        if (!iso3 || !provinceName) return Promise.resolve(null);
        var targetNorm = normalizeGeoName(provinceName);
        if (!targetNorm) return Promise.resolve(null);

        function matchFeature(features) {
            if (!features || !features.length) return null;
            // Pass 1: Exact normalized name match (prevents partial district hijack)
            for (var i = 0; i < features.length; i++) {
                var f = features[i];
                var nm = normalizeGeoName((f.properties && (f.properties.shapeName || f.properties.name)) || "");
                if (nm === targetNorm) {
                    return f;
                }
            }
            // Pass 2: Safe prefix/word match when length >= 4
            if (targetNorm.length >= 4) {
                for (var j = 0; j < features.length; j++) {
                    var f2 = features[j];
                    var nm2 = normalizeGeoName((f2.properties && (f2.properties.shapeName || f2.properties.name)) || "");
                    if (nm2 && (nm2.indexOf(targetNorm) === 0 || targetNorm.indexOf(nm2) === 0)) {
                        return f2;
                    }
                }
            }
            return null;
        }

        if (adm1Cache[iso3]) {
            return Promise.resolve(matchFeature(adm1Cache[iso3]));
        }

        return fetch("https://www.geoboundaries.org/api/current/gbOpen/" + iso3 + "/ADM1/")
            .then(function (r) { return r.json(); })
            .then(function (meta) {
                var gjUrl = meta.simplifiedGeometryGeoJSON || meta.gjDownloadURL;
                if (!gjUrl) return null;
                return fetch(gjUrl).then(function (r2) { return r2.json(); });
            })
            .then(function (gj) {
                if (gj && gj.features) {
                    adm1Cache[iso3] = gj.features;
                    return matchFeature(gj.features);
                }
                return null;
            })
            .catch(function () { return null; });
    }

    function pushUniqueFeature(newFeat) {
        featureCollection = featureCollection.filter(function (f) {
            return !(f.name === newFeat.name && f.type === newFeat.type);
        });
        featureCollection.unshift(newFeat);
    }

    function downloadAndAddFeature(queryName, autoDrawInAE) {
        var includeSeaEl = document.getElementById("chkIncludeSeaBoundary");
        var includeSea = includeSeaEl ? includeSeaEl.checked : false;
        if (!includeSea) {
            getCleanCountry(queryName, function (cleanCountry) {
                if (cleanCountry && cleanCountry.paths && cleanCountry.paths.length > 0) {
                    var cleanFeat = {
                        id: "clean_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
                        name: cleanCountry.name + " (Temiz Kara Sınırı)",
                        type: "POLYGON",
                        lat: cleanCountry.lat || 0,
                        lon: cleanCountry.lon || 0,
                        zoom: 5.5,
                        geojson: null,
                        polygons: cleanCountry.paths,
                        closed: true
                    };
                    pushUniqueFeature(cleanFeat);
                    selectFeature(cleanFeat.id, true);
                    setStatus(cleanCountry.name + " temiz kara sınırı eklendi (" + cleanCountry.paths.length + " yol, 0 deniz hatası).");
                    if (autoDrawInAE) {
                        drawFeatureInAE(cleanFeat);
                    }
                    return;
                }
                performNominatimDownload(queryName, autoDrawInAE);
            });
        } else {
            performNominatimDownload(queryName, autoDrawInAE);
        }
    }

    function resolveNominatimItemToFeature(item, callback) {
        var includeSeaEl = document.getElementById("chkIncludeSeaBoundary");
        var includeSea = includeSeaEl ? includeSeaEl.checked : false;
        var rawShort = (item.name || (item.display_name || "").split(",")[0] || "Feature").trim();
        var cleanLookupName = rawShort
            .replace(/^\[[^\]]+\]\s*/, "")
            .replace(/\s*\([^)]*\)/g, "")
            .replace(/\s*\[[^\]]*\]/g, "")
            .trim() || rawShort;
        var cc2 = (item.address && item.address.country_code) ? item.address.country_code : "";
        var addrType = String(item.addresstype || item.type || "").toLowerCase();
        var rawExtracted = item.geojson ? extractPathsFromGeoJSON(item.geojson) : { paths: [], closed: true };

        function done(extracted, suffix, customGj, overrideLat, overrideLon, overrideZoom) {
            var hasPoly = extracted.paths && extracted.paths.length > 0;
            callback({
                id: "feat_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
                name: cleanLookupName + (suffix || ""),
                type: hasPoly ? (extracted.closed ? "POLYGON" : "LINE") : "POINT",
                lat: overrideLat !== undefined ? overrideLat : parseFloat(item.lat),
                lon: overrideLon !== undefined ? overrideLon : parseFloat(item.lon),
                zoom: overrideZoom || 8,
                geojson: customGj || item.geojson || null,
                polygons: extracted.paths || [],
                closed: extracted.closed
            });
        }

        if (includeSea) {
            done(rawExtracted, rawExtracted.paths.length ? " (Deniz Dahil)" : "", null);
            return;
        }

        // 1. Check clean land-only Country DB first if this item is a country
        if (addrType === "country" || !cc2) {
            getCleanCountry(cleanLookupName, function (cleanCountry) {
                if (cleanCountry && cleanCountry.paths && cleanCountry.paths.length > 0) {
                    var gjCountry = {
                        type: "MultiPolygon",
                        coordinates: cleanCountry.paths.map(function (r) { return [r]; })
                    };
                    done({ paths: cleanCountry.paths, closed: true }, " (Kara Sınırı)", gjCountry, cleanCountry.lat, cleanCountry.lon, 5.5);
                    return;
                }
                checkProvinceOrFallback();
            });
            return;
        }

        checkProvinceOrFallback();

        function checkProvinceOrFallback() {
            // 2. Check clean land-only ADM1 Province DB (geoBoundaries) so coastal provinces like İstanbul/Hatay/İzmir have ZERO sea box!
            var inferCc2 = cc2;
            if (!inferCc2 && item.display_name) {
                var dispNorm = stripTurkishAndDiacritics(item.display_name);
                var countryHints = [
                    ["turkiye", "tr"], ["turkey", "tr"], ["germany", "de"], ["deutschland", "de"],
                    ["france", "fr"], ["united states", "us"], ["united kingdom", "gb"], ["italy", "it"],
                    ["italia", "it"], ["spain", "es"], ["espana", "es"], ["greece", "gr"], ["iran", "ir"],
                    ["azerbaijan", "az"], ["azerbaycan", "az"], ["syria", "sy"], ["suriye", "sy"], ["russia", "ru"]
                ];
                for (var hi = 0; hi < countryHints.length; hi++) {
                    if (dispNorm.indexOf(countryHints[hi][0]) !== -1) {
                        inferCc2 = countryHints[hi][1];
                        break;
                    }
                }
            }
            if (inferCc2) {
                fetchCleanLandProvince(cleanLookupName, inferCc2).then(function (adm1Feat) {
                    if (adm1Feat && adm1Feat.geometry) {
                        var cleanExt = extractPathsFromGeoJSON(adm1Feat.geometry);
                        if (cleanExt.paths && cleanExt.paths.length > 0) {
                            done(cleanExt, " (Kara Sınırı)", adm1Feat);
                            return;
                        }
                    }
                    // If user clicked a Photon/MapTiler point item that had no polygon at all, try Nominatim polygon lookup
                    if (!rawExtracted.paths.length && item.source && item.source !== "Nominatim") {
                        searchNominatimOnly(cleanLookupName, true).then(function (nomList) {
                            var polyHit = null;
                            for (var ni = 0; ni < nomList.length; ni++) {
                                if (nomList[ni].geojson && (nomList[ni].geojson.type === "Polygon" || nomList[ni].geojson.type === "MultiPolygon")) {
                                    polyHit = nomList[ni];
                                    break;
                                }
                            }
                            if (polyHit) {
                                resolveNominatimItemToFeature(polyHit, callback);
                            } else {
                                done(rawExtracted, "", null);
                            }
                        });
                        return;
                    }
                    done(rawExtracted, "", null);
                });
            } else {
                done(rawExtracted, "", null);
            }
        }
    }

    function performNominatimDownload(queryName, autoDrawInAE) {
        setStatus("Downloading GeoJSON Feature '" + queryName + "'...");
        searchNominatim(queryName, true).then(function (results) {
            if (!results || !results.length) {
                setStatus("Feature bulunamadı: " + queryName, true);
                return;
            }
            // Prefer first result that actually carries a Polygon/MultiPolygon geometry (avoids city-center Point nodes)
            var best = results[0];
            for (var ri = 0; ri < results.length; ri++) {
                var gj = results[ri] && results[ri].geojson;
                if (gj && (gj.type === "Polygon" || gj.type === "MultiPolygon")) {
                    best = results[ri];
                    break;
                }
            }
            resolveNominatimItemToFeature(best, function (newFeat) {
                pushUniqueFeature(newFeat);
                selectFeature(newFeat.id, true);
                setStatus("Feature '" + newFeat.name + "' eklendi (" + newFeat.polygons.length + " vektör yolu).");
                if (autoDrawInAE) {
                    drawFeatureInAE(newFeat);
                }
            });
        }).catch(function (err) {
            setStatus("Download Feature Hatası: " + err.message, true);
        });
    }

    function fetchOverpassVectorsInView(kind) {
        var b = map.getBounds();
        var bbox = b.getSouth().toFixed(4) + "," + b.getWest().toFixed(4) + "," + b.getNorth().toFixed(4) + "," + b.getEast().toFixed(4);
        var query = "";
        var labelName = "";
        var isBuilding = (kind === "buildings");
        if (kind === "roads") {
            query = '[out:json][timeout:15];(way["highway"~"motorway|trunk|primary"](' + bbox + '););out geom 60;';
            labelName = "OSM_Highways";
        } else if (isBuilding) {
            query = '[out:json][timeout:15];(way["building"](' + bbox + '););out geom 80;';
            labelName = "OSM_3D_Buildings";
        } else {
            query = '[out:json][timeout:15];(way["waterway"~"river|canal"](' + bbox + '););out geom 60;';
            labelName = "OSM_Waterways";
        }

        setStatus("Overpass API üzerinden " + labelName + " vektörleri indiriliyor...");
        var url = "https://overpass-api.de/api/interpreter?data=" + encodeURIComponent(query);
        fetch(url)
            .then(function (r) { return r.json(); })
            .then(function (data) {
                var elements = data.elements || [];
                var paths = [];
                elements.forEach(function (el) {
                    if (el.geometry && el.geometry.length >= (isBuilding ? 3 : 2)) {
                        var ring = el.geometry.map(function (pt) { return [pt.lon, pt.lat]; });
                        paths.push(ring);
                    }
                });
                if (!paths.length) {
                    setStatus("Bu görünümde " + labelName + " bulunamadı (Binalar için Z:15+ yakınlaşın).", true);
                    return;
                }
                var c = map.getCenter();
                var geojsonObj = {
                    type: isBuilding ? "MultiPolygon" : "MultiLineString",
                    coordinates: paths
                };
                var feat = {
                    id: "osm_" + Date.now(),
                    name: labelName + " (" + paths.length + ")",
                    type: isBuilding ? "OSM 3D BUILDINGS" : "OSM LINE",
                    lat: c.lat,
                    lon: c.lng,
                    zoom: map.getZoom(),
                    geojson: geojsonObj,
                    polygons: paths,
                    closed: isBuilding,
                    forceExtrude: isBuilding ? 38 : 0
                };
                featureCollection.unshift(feat);
                selectFeature(feat.id, false);
                setStatus(paths.length + " adet " + labelName + " vektörü Feature Collection'a eklendi!");
                if (isBuilding) {
                    drawFeatureInAE(feat);
                }
            })
            .catch(function (err) {
                setStatus("Overpass API Hatası: " + err.message, true);
            });
    }

    // Ramer-Douglas-Peucker (RDP) polygon simplification for AE Shape Layer performance
    function simplifyRingRDP(points, epsilon) {
        if (!points || points.length <= 12 || !epsilon || epsilon <= 0) return points;
        function sqSegDist(p, p1, p2) {
            var x = p1[0], y = p1[1], dx = p2[0] - x, dy = p2[1] - y;
            if (dx !== 0 || dy !== 0) {
                var t = ((p[0] - x) * dx + (p[1] - y) * dy) / (dx * dx + dy * dy);
                if (t > 1) { x = p2[0]; y = p2[1]; }
                else if (t > 0) { x += dx * t; y += dy * t; }
            }
            dx = p[0] - x;
            dy = p[1] - y;
            return dx * dx + dy * dy;
        }
        var sqEps = epsilon * epsilon;
        function rdpStep(pts, first, last, simplified) {
            var maxSqDist = sqEps;
            var index = -1;
            for (var i = first + 1; i < last; i++) {
                var sqDist = sqSegDist(pts[i], pts[first], pts[last]);
                if (sqDist > maxSqDist) {
                    index = i;
                    maxSqDist = sqDist;
                }
            }
            if (maxSqDist > sqEps && index !== -1) {
                if (index - first > 1) rdpStep(pts, first, index, simplified);
                simplified.push(pts[index]);
                if (last - index > 1) rdpStep(pts, index, last, simplified);
            }
        }
        var last = points.length - 1;
        var out = [points[0]];
        rdpStep(points, 0, last, out);
        out.push(points[last]);
        return out.length >= 3 ? out : points;
    }

    function drawFeatureInAE(feat, customColorOverride) {
        if (!feat) return;
        if (!feat.polygons || feat.polygons.length === 0) {
            var qClean = (feat.query || feat.name || "").replace(/\[.*?\]/g, "").replace(/\(([^)]+)\)/g, ", $1").trim();
            downloadAndAddFeature(qClean, true);
            return;
        }
        var payload = getMapcompSettings();
        var style = getActiveShapeStyle();
        var simpEl = document.getElementById("inpSimplifyTolerance");
        var tol = simpEl ? (parseFloat(simpEl.value) || 0) : 0;
        var polys = feat.polygons;
        if (tol > 0 && polys.length > 0) {
            var effectiveTol = tol;
            // Scale "Auto" (0.015) relative to the feature's geographic span so provinces/straits
            // like İstanbul Boğazı & Adalar stay crisp (~90m) while large countries simplify smoothly!
            if (Math.abs(tol - 0.015) < 0.001) {
                var minLon = 999, maxLon = -999, minLat = 999, maxLat = -999;
                for (var pi = 0; pi < polys.length; pi++) {
                    var rg = polys[pi];
                    for (var qi = 0; qi < rg.length; qi += 3) {
                        var pt = rg[qi];
                        if (pt[0] < minLon) minLon = pt[0];
                        if (pt[0] > maxLon) maxLon = pt[0];
                        if (pt[1] < minLat) minLat = pt[1];
                        if (pt[1] > maxLat) maxLat = pt[1];
                    }
                }
                var geoSpan = Math.max(0.05, Math.max(maxLon - minLon, maxLat - minLat));
                effectiveTol = Math.min(0.015, Math.max(0.0004, geoSpan * 0.0008));
            }
            polys = polys.map(function (ring) { return simplifyRingRDP(ring, effectiveTol); });
        }
        payload.name = feat.name.replace(/\s+/g, "_");
        payload.polygons = polys;
        payload.closed = (feat.closed !== false);
        payload.fillEnabled = (feat.closed !== false);
        payload.fillColor = customColorOverride || style.fillColor;
        payload.strokeColor = style.strokeColor;
        payload.strokeWidth = style.strokeWidth;
        payload.fillOpacity = style.fillOpacity;
        payload.extrudeDepth = feat.forceExtrude || style.extrudeDepth;
        payload.animDuration = style.animDuration;
        payload.animateTrim = style.animateTrim;
        payload.dashed = style.dashed;
        callHost("drawGeoJSONBoundary", payload);
    }

    function addLabelForFeature(feat) {
        if (!feat) return;
        var payload = getMapcompSettings();
        payload.lat = feat.lat;
        payload.lon = feat.lon;
        payload.title = feat.name;
        payload.subtitle = feat.lat.toFixed(2) + "° N, " + feat.lon.toFixed(2) + "° E";
        payload.style = document.getElementById("pinStyleSelect").value || "radar";
        payload.color = document.getElementById("pinColorInput").value || "#38bdf8";
        payload.fontSize = parseFloat(document.getElementById("pinFontSizeInput").value) || 30;
        payload.autoCounterScale = document.getElementById("chkLabelCounterScale").checked;
        payload.counterRotate = document.getElementById("chkLabelCounterRotate").checked;
        callHost("addGeoPinLabel", payload);
    }

    function seedInitialFeatureCollection() {
        featureCollection = [
            { id: "seed_iran", name: "İran (Temiz Kara Sınırı)", query: "Iran", type: "COUNTRY", lat: 32.4279, lon: 53.6880, zoom: 5.6, polygons: [], closed: true },
            { id: "seed_tr", name: "Türkiye", query: "Turkey", type: "COUNTRY", lat: 39.0, lon: 35.2, zoom: 6, polygons: [], closed: true },
            { id: "seed_ist", name: "İstanbul", query: "Istanbul", type: "PROVINCE", lat: 41.0082, lon: 28.9784, zoom: 10, polygons: [], closed: true },
            { id: "seed_ank", name: "Ankara", query: "Ankara", type: "CAPITAL", lat: 39.9255, lon: 32.8663, zoom: 9, polygons: [], closed: true }
        ];
        selectedFeatureId = "seed_tr";
        renderFeatureCollectionList();
    }

    function bindScrubbableLabels() {
        var cells = document.querySelectorAll(".gl-param-cell");
        for (var i = 0; i < cells.length; i++) {
            (function (cell) {
                var lbl = cell.querySelector(".gl-param-label");
                var inp = cell.querySelector(".gl-param-input");
                if (!lbl || !inp) return;
                var startX = 0;
                var startVal = 0;
                var step = parseFloat(inp.getAttribute("step")) || 1;

                function onMove(ev) {
                    var dx = ev.clientX - startX;
                    var nextVal = startVal + dx * step * 0.4;
                    var min = inp.getAttribute("min");
                    var max = inp.getAttribute("max");
                    if (min !== null && nextVal < parseFloat(min)) nextVal = parseFloat(min);
                    if (max !== null && nextVal > parseFloat(max)) nextVal = parseFloat(max);
                    inp.value = step < 1 ? nextVal.toFixed(2) : Math.round(nextVal);
                    inp.dispatchEvent(new Event("input"));
                    inp.dispatchEvent(new Event("change"));
                }
                function onUp() {
                    window.removeEventListener("mousemove", onMove);
                    window.removeEventListener("mouseup", onUp);
                }
                lbl.addEventListener("mousedown", function (ev) {
                    startX = ev.clientX;
                    startVal = parseFloat(inp.value) || 0;
                    window.addEventListener("mousemove", onMove);
                    window.addEventListener("mouseup", onUp);
                });
            })(cells[i]);
        }
    }

    // =========================================================================
    // GEOUPDATER: AUTOMATIC & ON-DEMAND GITHUB UPDATE ENGINE
    // =========================================================================
    var CURRENT_VERSION = "3.0.5";
    var GeoUpdater = {
        currentVersion: CURRENT_VERSION,
        defaultRepo: "muhammedakifkayacan/geomotion-pro",
        latestReleaseData: null,

        getRepo: function () {
            return localStorage.getItem("geomotion_github_repo") || this.defaultRepo;
        },

        setRepo: function (repo) {
            repo = (repo || "").trim();
            if (repo) {
                localStorage.setItem("geomotion_github_repo", repo);
            }
        },

        compareVersions: function (v1, v2) {
            var p1 = (v1 || "").replace(/^v/, "").split(".").map(function (n) { return parseInt(n, 10) || 0; });
            var p2 = (v2 || "").replace(/^v/, "").split(".").map(function (n) { return parseInt(n, 10) || 0; });
            for (var i = 0; i < Math.max(p1.length, p2.length); i++) {
                var a = p1[i] || 0;
                var b = p2[i] || 0;
                if (a > b) return 1;
                if (a < b) return -1;
            }
            return 0;
        },

        checkUpdate: async function (silent) {
            var self = this;
            var repo = self.getRepo();
            var statusLbl = document.getElementById("lblUpdateStatus");
            if (!silent && statusLbl) {
                statusLbl.textContent = "⏳ GitHub kontrol ediliyor...";
                statusLbl.style.color = "#94a3b8";
            }

            try {
                // Strategy 1: Check raw version.json (instant, no rate limits)
                var rawUrl = "https://raw.githubusercontent.com/" + repo + "/main/version.json?t=" + Date.now();
                var resp = await fetch(rawUrl, { cache: "no-store" });
                if (!resp.ok) {
                    // Strategy 2: Fallback to GitHub Releases API
                    var apiUrl = "https://api.github.com/repos/" + repo + "/releases/latest";
                    var apiResp = await fetch(apiUrl);
                    if (!apiResp.ok) throw new Error("GitHub deposuna ulaşılamadı (" + (resp.status || apiResp.status) + ")");
                    var relJson = await apiResp.json();
                    self.processReleaseResult({
                        version: relJson.tag_name,
                        changelog: relJson.body,
                        htmlUrl: relJson.html_url,
                        downloads: {
                            mac: (relJson.assets.find(function(a){ return a.name.endsWith('.dmg'); }) || {}).browser_download_url,
                            win: (relJson.assets.find(function(a){ return a.name.endsWith('.exe'); }) || {}).browser_download_url
                        }
                    }, silent);
                    return;
                }

                var vJson = await resp.json();
                self.processReleaseResult(vJson, silent);

            } catch (err) {
                if (!silent && statusLbl) {
                    statusLbl.textContent = "ℹ️ " + (err.message || "Güncelleme denetlenemedi.");
                    statusLbl.style.color = "#94a3b8";
                }
            }
        },

        processReleaseResult: function (data, silent) {
            var self = this;
            var remoteVer = data.version || "0.0.0";
            self.latestReleaseData = data;
            var isNewer = self.compareVersions(remoteVer, self.currentVersion) > 0;

            var statusLbl = document.getElementById("lblUpdateStatus");
            var resultCard = document.getElementById("updateResultCard");
            var banner = document.getElementById("glUpdateBanner");

            if (isNewer) {
                if (banner) {
                    var lblNewVer = document.getElementById("lblUpdateNewVer");
                    if (lblNewVer) lblNewVer.textContent = remoteVer.replace(/^v/, "");
                    var lblDesc = document.getElementById("lblUpdateDesc");
                    if (lblDesc) lblDesc.textContent = (data.changelog ? data.changelog.split("\n")[0] : "Yeni sürüm yayınlandı!");
                    banner.classList.remove("hidden");
                }

                if (resultCard) {
                    resultCard.classList.remove("hidden");
                    var lblTitle = document.getElementById("lblFoundVerTitle");
                    if (lblTitle) lblTitle.textContent = "v" + remoteVer.replace(/^v/, "");
                    var lblChg = document.getElementById("lblFoundChangelog");
                    if (lblChg) lblChg.textContent = data.changelog || "Detaylı sürüm notu bulunamadı.";
                }

                if (statusLbl) {
                    statusLbl.textContent = "🚀 Yeni sürüm bulundu: v" + remoteVer;
                    statusLbl.style.color = "#38bdf8";
                }
            } else {
                if (!silent && statusLbl) {
                    statusLbl.textContent = "✓ En güncel sürümü kullanıyorsunuz (v" + self.currentVersion + ").";
                    statusLbl.style.color = "#10b981";
                }
                if (resultCard) resultCard.classList.add("hidden");
            }
        },

        downloadInstaller: function () {
            var self = this;
            var repo = self.getRepo();
            var isMac = (navigator.platform.toUpperCase().indexOf("MAC") >= 0);
            var url = "https://github.com/" + repo + "/releases/latest";

            if (self.latestReleaseData && self.latestReleaseData.downloads) {
                url = isMac ? (self.latestReleaseData.downloads.mac || url) : (self.latestReleaseData.downloads.win || url);
            }
            if (window.cep && window.cep.util && window.cep.util.openURLInDefaultBrowser) {
                window.cep.util.openURLInDefaultBrowser(url);
            } else {
                window.open(url, "_blank");
            }
        },

        applyHotUpdate: async function () {
            var self = this;
            var repo = self.getRepo();
            var statusLbl = document.getElementById("lblUpdateStatus");
            if (statusLbl) {
                statusLbl.textContent = "⏳ Canlı dosyalar GitHub'dan indiriliyor...";
                statusLbl.style.color = "#f59e0b";
            }

            try {
                if (typeof require === "function") {
                    var fs = require("fs");
                    var path = require("path");
                    var https = require("https");
                    var cs = new CSInterface();
                    var extPath = cs.getSystemPath(SystemPath.EXTENSION);

                    var filesToUpdate = [
                        "version.json",
                        "client/index.html",
                        "client/js/app.js",
                        "client/css/style.css",
                        "host/index.jsx"
                    ];

                    var downloadFile = function (relPath) {
                        return new Promise(function (resolve, reject) {
                            var fileUrl = "https://raw.githubusercontent.com/" + repo + "/main/com.opengeolayers.cep/" + relPath + "?t=" + Date.now();
                            var dest = path.join(extPath, relPath);
                            https.get(fileUrl, function (res) {
                                if (res.statusCode !== 200) {
                                    resolve(false);
                                    return;
                                }
                                var data = "";
                                res.on("data", function (chunk) { data += chunk; });
                                res.on("end", function () {
                                    try {
                                        fs.writeFileSync(dest, data, "utf8");
                                        resolve(true);
                                    } catch (e) {
                                        reject(e);
                                    }
                                });
                            }).on("error", reject);
                        });
                    };

                    for (var i = 0; i < filesToUpdate.length; i++) {
                        await downloadFile(filesToUpdate[i]);
                    }

                    if (statusLbl) {
                        statusLbl.textContent = "✓ Güncelleme tamamlandı! Yeniden başlatılıyor...";
                        statusLbl.style.color = "#10b981";
                    }

                    setTimeout(function () {
                        location.reload();
                    }, 1000);

                } else {
                    self.downloadInstaller();
                }
            } catch (err) {
                if (statusLbl) {
                    statusLbl.textContent = "⚠️ Canlı güncelleme hatası: " + err.message + " (Yükleyiciyi indir seçeneğini kullanabilirsiniz)";
                    statusLbl.style.color = "#ef4444";
                }
                self.downloadInstaller();
            }
        }
    };

    function bindEvents() {
        bindScrubbableLabels();

        document.getElementById("activeMapcompSelect").addEventListener("change", function () {
            var val = this.value;
            document.getElementById("compNameInput").value = val;
            refreshActiveCompDetails();
            setStatus("Active Mapcomp: " + val);
        });

        document.getElementById("btnCreateMapcomp").addEventListener("click", function () {
            openCreateMapcompModal();
        });

        // =====================================================================
        // ZOOM SLIDER, PITCH BADGE & PLACER CONTROLS (IMAGE 3)
        // =====================================================================
        var mapZoomSlider = document.getElementById("mapZoomSlider");
        var lblZoomLevel = document.getElementById("lblZoomLevel");

        if (mapZoomSlider) {
            mapZoomSlider.addEventListener("input", function () {
                var z = Math.max(2.0, parseFloat(this.value));
                if (lblZoomLevel) lblZoomLevel.textContent = "Z: " + z.toFixed(1);
                if (map) map.setZoom(z);
                var inpZ = document.getElementById("inpViewZoom");
                if (inpZ) inpZ.value = z.toFixed(1);
            });
        }

        var btnZoomIn = document.getElementById("btnZoomIn");
        if (btnZoomIn) {
            btnZoomIn.addEventListener("click", function () {
                if (map) map.zoomIn();
            });
        }

        var btnZoomOut = document.getElementById("btnZoomOut");
        if (btnZoomOut) {
            btnZoomOut.addEventListener("click", function () {
                if (map) map.zoomOut();
            });
        }

        var currentPitchAngles = [0, 35, 60];
        var currentPitchIdx = 1;
        var btnCyclePitch = document.getElementById("btnCyclePitch");
        if (btnCyclePitch) {
            btnCyclePitch.addEventListener("click", function () {
                currentPitchIdx = (currentPitchIdx + 1) % currentPitchAngles.length;
                var newPitch = currentPitchAngles[currentPitchIdx];
                document.getElementById("inpViewPitch").value = newPitch;
                var badge = document.getElementById("lblTiltBadge");
                if (badge) badge.textContent = newPitch + "\u00b0 Tilt";
                updateMapPerspectivePreview();
                if (liveLinkEnabled) {
                    var s = getMapcompSettings();
                    s.setKeyframe = false;
                    callHost("setMapcompViewKeyframe", s);
                }
            });
        }

        var btnResetBearingQuick = document.getElementById("btnResetBearingQuick");
        if (btnResetBearingQuick) {
            btnResetBearingQuick.addEventListener("click", function () {
                document.getElementById("inpViewBearing").value = 0;
                var badge = document.getElementById("lblBearingBadge");
                if (badge) badge.textContent = "0\u00b0 N";
                updateMapPerspectivePreview();
                if (liveLinkEnabled) {
                    var s = getMapcompSettings();
                    s.setKeyframe = false;
                    callHost("setMapcompViewKeyframe", s);
                }
            });
        }

        var placerModeSelect = document.getElementById("placerModeSelect");
        if (placerModeSelect) {
            placerModeSelect.addEventListener("change", function () {
                var v = this.value;
                var pinSel = document.getElementById("pinStyleSelect");
                if (v === "06_callout" && pinSel) pinSel.value = "callout";
                else if (v === "05_poi" && pinSel) pinSel.value = "location";
                else if (v === "03_locator") callHost("createLocatorInsetMap", getMapcompSettings());
                else if (v === "11_compass") callHost("createScaleBarAndCompass", getMapcompSettings());
                setStatus("Placer Modu: " + this.options[this.selectedIndex].text);
            });
        }

        var btnSwapPlacer = document.getElementById("btnSwapPlacer");
        if (btnSwapPlacer) {
            btnSwapPlacer.addEventListener("click", function () {
                var sel = document.getElementById("placerModeSelect");
                if (!sel) return;
                if (sel.value === "01_place_top") {
                    sel.value = "02_place_bottom";
                } else if (sel.value === "02_place_bottom") {
                    sel.value = "01_place_top";
                }
                setStatus("Placer Hizalaması Değiştirildi: " + sel.options[sel.selectedIndex].text);
            });
        }

        window.addEventListener("resize", function () {
            if (map) {
                try { map.invalidateSize(); } catch (e) {}
            }
            if (window.__activeCompWidth && window.__activeCompHeight) {
                updateMapcompGuideBox(window.__activeCompWidth, window.__activeCompHeight);
            } else {
                var resEl = document.getElementById("compResPreset");
                var parts = ((resEl && resEl.value) ? resEl.value : "1920x1080").split("x");
                updateMapcompGuideBox(parseInt(parts[0], 10) || 1920, parseInt(parts[1], 10) || 1080);
            }
        });

        // =====================================================================
        // CREATE MAPCOMP MODAL DIALOG (IMAGE 2 REPLICA)
        // =====================================================================
        var createModalMap = null;

        function openCreateMapcompModal() {
            var modal = document.getElementById("createMapcompModal");
            if (!modal) return;
            modal.classList.remove("hidden");

            if (!createModalMap && window.L) {
                setTimeout(function () {
                    try {
                        createModalMap = L.map("createModalMapPreview", {
                            center: [25.0, 15.0],
                            zoom: 5.5,
                            minZoom: 2.8,
                            maxZoom: 18,
                            zoomControl: false,
                            attributionControl: false
                        });
                        L.tileLayer("https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png", {
                            maxZoom: 18
                        }).addTo(createModalMap);

                        createModalMap.on("zoom", function () {
                            var sl = document.getElementById("cmPreviewZoomSlider");
                            if (sl) sl.value = createModalMap.getZoom();
                        });
                    } catch (e) {}
                }, 100);
            } else if (createModalMap) {
                setTimeout(function () {
                    createModalMap.invalidateSize();
                }, 100);
            }
        }

        function closeCreateMapcompModal() {
            var modal = document.getElementById("createMapcompModal");
            if (modal) modal.classList.add("hidden");
        }

        var btnCreateComp = document.getElementById("btnCreateMapcomp");
        if (btnCreateComp) {
            btnCreateComp.addEventListener("click", openCreateMapcompModal);
        }

        var btnCloseCreate = document.getElementById("btnCloseCreateModal");
        if (btnCloseCreate) {
            btnCloseCreate.addEventListener("click", closeCreateMapcompModal);
        }

        var cmZoomSlider = document.getElementById("cmPreviewZoomSlider");
        if (cmZoomSlider) {
            cmZoomSlider.addEventListener("input", function () {
                if (createModalMap) createModalMap.setZoom(parseFloat(this.value));
            });
        }

        var btnCmIn = document.getElementById("btnCmZoomIn");
        if (btnCmIn) {
            btnCmIn.addEventListener("click", function () {
                if (createModalMap) createModalMap.zoomIn();
            });
        }

        var btnCmOut = document.getElementById("btnCmZoomOut");
        if (btnCmOut) {
            btnCmOut.addEventListener("click", function () {
                if (createModalMap) createModalMap.zoomOut();
            });
        }

        var cmSearchInp = document.getElementById("createMapcompSearch");
        if (cmSearchInp) {
            function runCreateModalSearch() {
                var q = cmSearchInp.value.trim();
                if (!q) return;
                searchNominatim(q, false).then(function (list) {
                    if (list && list.length && createModalMap) {
                        var lat = parseFloat(list[0].lat);
                        var lon = parseFloat(list[0].lon);
                        if (!isNaN(lat) && !isNaN(lon)) {
                            createModalMap.flyTo([lat, lon], 7.5, { duration: 0.9 });
                        }
                    }
                });
            }
            cmSearchInp.addEventListener("keydown", function (ev) {
                if (ev.key === "Enter") {
                    ev.preventDefault();
                    runCreateModalSearch();
                }
            });
            cmSearchInp.addEventListener("change", runCreateModalSearch);
        }

        var cmPresetSizeSel = document.getElementById("cmSelectPresetSize");
        if (cmPresetSizeSel) {
            cmPresetSizeSel.addEventListener("change", function () {
                var customRow = document.getElementById("cmCustomSizeRow");
                if (customRow) {
                    customRow.classList.toggle("hidden", this.value !== "custom");
                }
            });
        }

        var btnSubmitCreate = document.getElementById("btnSubmitCreateMapcomp");
        if (btnSubmitCreate) {
            btnSubmitCreate.addEventListener("click", function () {
                var compName = document.getElementById("cmInputName").value || "Tutorial 1";
                var sizeVal = document.getElementById("cmSelectPresetSize").value || "1080x1920";
                var fps = parseFloat(document.getElementById("cmSelectFps").value) || 25;
                var duration = parseFloat(document.getElementById("cmSelectDuration").value) || 15;

                var w = 1080, h = 1920;
                if (sizeVal === "custom") {
                    w = Math.max(320, Math.min(8192, parseInt((document.getElementById("cmCustomWidth") && document.getElementById("cmCustomWidth").value) || "1920", 10) || 1920));
                    h = Math.max(320, Math.min(8192, parseInt((document.getElementById("cmCustomHeight") && document.getElementById("cmCustomHeight").value) || "1080", 10) || 1080));
                } else {
                    var dims = sizeVal.split("x");
                    w = parseInt(dims[0], 10) || 1080;
                    h = parseInt(dims[1], 10) || 1920;
                }

                var center = createModalMap ? createModalMap.getCenter() : (map ? map.getCenter() : { lat: 39.9255, lng: 32.8663 });
                var previewZoom = createModalMap ? createModalMap.getZoom() : (map ? map.getZoom() : 6);
                updateMapcompGuideBox(w, h);
                var box = document.getElementById("mapcompGuideBox");
                var boxH = (box && box.clientHeight > 40) ? box.clientHeight : 260;
                var aeZoom = Math.min(18.5, Math.max(2.8, previewZoom + (Math.log(Math.max(1.0, h / boxH)) / Math.LN2)));

                var payload = {
                    compName: compName,
                    width: w,
                    height: h,
                    fps: fps,
                    duration: duration,
                    centerLat: center.lat,
                    centerLon: center.lng,
                    zoom: aeZoom,
                    pitch: 35,
                    bearing: 0,
                    provider: "carto_dark",
                    motionBlur: true
                };

                callHost("createGeoMapComp", payload, function (res) {
                    closeCreateMapcompModal();
                    updateMapcompGuideBox(w, h);

                    var sel = document.getElementById("activeMapcompSelect");
                    if (sel) {
                        var opt = document.createElement("option");
                        opt.value = compName;
                        opt.textContent = compName + " (" + w + "x" + h + ")";
                        sel.appendChild(opt);
                        sel.value = compName;
                    }
                    setStatus("'" + compName + "' After Effects'te oluşturuldu (" + w + "x" + h + " @ " + fps + "fps).");
                });
            });
        }


        document.getElementById("btnToggleLiveLink").addEventListener("click", function () {
            liveLinkEnabled = !liveLinkEnabled;
            this.classList.toggle("active", liveLinkEnabled);
            setStatus(liveLinkEnabled ? "Mapcomp Live Link: Aktif (AE ↔ Panel Çift Yönlü Senkron)" : "Mapcomp Live Link: Duraklatıldı");
            if (liveLinkEnabled && typeof window.syncPreviewFromAE === "function") {
                window.syncPreviewFromAE(true);
            }
        });

        function triggerAddViewKeyframe() {
            var settings = getMapcompSettings();
            settings.setKeyframe = true;
            callHost("setMapcompViewKeyframe", settings, function () {
                if (typeof window.syncPreviewFromAE === "function") {
                    window.syncPreviewFromAE(true);
                }
            });
        }

        document.getElementById("btnSetViewKeyframe").addEventListener("click", triggerAddViewKeyframe);
        document.getElementById("btnMapToolKeyframe").addEventListener("click", triggerAddViewKeyframe);

        // =====================================================================
        // v3.0.2: MINI KEYFRAME TIMELINE SCRUBBER, QUICK RECIPES & UNDO/CLEAR
        // =====================================================================
        var tlTrack = document.getElementById("miniTimelineTrack");
        if (tlTrack) {
            var isScrubbingTL = false;
            function scrubToClientX(clientX) {
                var rect = tlTrack.getBoundingClientRect();
                if (!rect || rect.width <= 0) return;
                var ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
                var dur = window.__activeCompDuration || 15.0;
                var targetT = Number((ratio * dur).toFixed(2));
                if (typeof window.renderMiniTimeline === "function") {
                    window.renderMiniTimeline(targetT, dur, window.__activeCompKeyframes);
                }
                var cName = (document.getElementById("compNameInput") && document.getElementById("compNameInput").value) || "Mapcomp 1";
                callHost("setMapcompTime", { compName: cName, time: targetT }, function (res) {
                    if (res && res.ok && typeof window.syncPreviewFromAE === "function") {
                        window.syncPreviewFromAE(true);
                    }
                });
            }
            tlTrack.addEventListener("mousedown", function (ev) {
                if (ev.button !== 0) return;
                isScrubbingTL = true;
                scrubToClientX(ev.clientX);
            });
            window.addEventListener("mousemove", function (ev) {
                if (!isScrubbingTL) return;
                scrubToClientX(ev.clientX);
            });
            window.addEventListener("mouseup", function () {
                isScrubbingTL = false;
            });
        }

        var btnClearKfs = document.getElementById("btnClearAllKeyframes");
        if (btnClearKfs) {
            btnClearKfs.addEventListener("click", function () {
                var cName = (document.getElementById("compNameInput") && document.getElementById("compNameInput").value) || "Mapcomp 1";
                callHost("deleteMapcompKeyframe", { compName: cName, clearAll: true }, function (res) {
                    if (typeof window.syncPreviewFromAE === "function") window.syncPreviewFromAE(true);
                    if (res && res.message) setStatus(res.message);
                });
            });
        }

        var btnUndo = document.getElementById("btnQuickUndo");
        if (btnUndo) {
            btnUndo.addEventListener("click", function () {
                callHost("undoLastGeoAction", {}, function (res) {
                    if (typeof window.syncPreviewFromAE === "function") window.syncPreviewFromAE(true);
                    if (res && res.message) setStatus(res.message);
                });
            });
        }

        var btnClearScene = document.getElementById("btnClearSceneOverlays");
        if (btnClearScene) {
            btnClearScene.addEventListener("click", function () {
                if (previewGeoJSONLayer && map) {
                    try { map.removeLayer(previewGeoJSONLayer); } catch (e) {}
                    previewGeoJSONLayer = null;
                }
                if (previewRouteLayer && map) {
                    try { map.removeLayer(previewRouteLayer); } catch (e) {}
                    previewRouteLayer = null;
                }
                var cName = (document.getElementById("compNameInput") && document.getElementById("compNameInput").value) || "Mapcomp 1";
                callHost("clearMapcompOverlays", { compName: cName }, function (res) {
                    if (res && res.message) setStatus(res.message);
                });
            });
        }

        var QUICK_RECIPES = {
            vox_doc: {
                recipeLabel: "Vox Belgesel Stili",
                tileProvider: "carto_dark",
                fillColor: "#38bdf8",
                strokeColor: "#f8fafc",
                strokeWidth: 4,
                fillOpacity: 35,
                dashed: false,
                pinStyle: "callout",
                pinColor: "#38bdf8",
                routeColor: "#38bdf8",
                useColorizer: true,
                waterColor: "#0b1324",
                landColor: "#1e293b",
                highlightColor: "#7dd3fc",
                blendAmount: 35,
                enableGlow: false,
                enableShadow: true,
                enableFog: false
            },
            neon_glow: {
                recipeLabel: "Neon Gece (Glow)",
                tileProvider: "carto_dark",
                fillColor: "#06b6d4",
                strokeColor: "#22d3ee",
                strokeWidth: 5,
                fillOpacity: 22,
                dashed: false,
                pinStyle: "hud",
                pinColor: "#22d3ee",
                routeColor: "#22d3ee",
                useColorizer: true,
                waterColor: "#040711",
                landColor: "#0f172a",
                highlightColor: "#22d3ee",
                blendAmount: 25,
                enableGlow: true,
                enableShadow: false,
                enableFog: true
            },
            vintage_paper: {
                recipeLabel: "Eski Kağıt / Arşiv",
                tileProvider: "carto_light",
                fillColor: "#d97706",
                strokeColor: "#78350f",
                strokeWidth: 4,
                fillOpacity: 20,
                dashed: true,
                pinStyle: "minimal",
                pinColor: "#92400e",
                routeColor: "#b45309",
                useColorizer: true,
                waterColor: "#cbb692",
                landColor: "#dfd0b8",
                highlightColor: "#fdf6e3",
                blendAmount: 18,
                enableGlow: false,
                enableShadow: true,
                enableFog: false
            },
            breaking_news: {
                recipeLabel: "Son Dakika Haber",
                tileProvider: "esri_sat",
                fillColor: "#ef4444",
                strokeColor: "#fecdd3",
                strokeWidth: 5,
                fillOpacity: 40,
                dashed: false,
                pinStyle: "radar",
                pinColor: "#ef4444",
                routeColor: "#ef4444",
                useColorizer: true,
                waterColor: "#070b14",
                landColor: "#1c2434",
                highlightColor: "#f43f5e",
                blendAmount: 42,
                enableGlow: false,
                enableShadow: true,
                enableFog: true
            }
        };

        var recipeChips = document.querySelectorAll(".gl-recipe-chip");
        for (var rc = 0; rc < recipeChips.length; rc++) {
            recipeChips[rc].addEventListener("click", function () {
                var rKey = this.getAttribute("data-recipe");
                var r = QUICK_RECIPES[rKey];
                if (!r) return;
                for (var k = 0; k < recipeChips.length; k++) recipeChips[k].classList.remove("active");
                this.classList.add("active");

                // 1. Switch Map Preview Tile Provider
                applySelectedMapStyle(r.tileProvider);

                // 2. Sync Shape, Pin, Route & Colorizer UI Inputs
                document.getElementById("borderFillColor").value = r.fillColor;
                document.getElementById("borderStrokeColor").value = r.strokeColor;
                document.getElementById("borderStrokeWidth").value = String(r.strokeWidth);
                document.getElementById("borderFillOpacity").value = String(r.fillOpacity);
                document.getElementById("borderDashedStroke").checked = r.dashed;
                document.getElementById("pinStyleSelect").value = r.pinStyle;
                document.getElementById("pinColorInput").value = r.pinColor;
                document.getElementById("routeStrokeColor").value = r.routeColor;
                document.getElementById("themeWaterColor").value = r.waterColor;
                document.getElementById("themeLandColor").value = r.landColor;
                document.getElementById("themeHighlightColor").value = r.highlightColor;

                if (selectedFeatureId) selectFeature(selectedFeatureId, false);

                // 3. Apply Recipe in After Effects if a Mapcomp is active
                var payload = getMapcompSettings();
                for (var prop in r) {
                    if (Object.prototype.hasOwnProperty.call(r, prop)) {
                        payload[prop] = r[prop];
                    }
                }
                callHost("applyQuickVisualRecipe", payload);
            });
        }

        document.getElementById("btnFinalizeMapcomp").addEventListener("click", function () {
            finalizeMapcompTiles();
        });

        document.getElementById("btnSnapLayer").addEventListener("click", function () {
            var settings = getMapcompSettings();
            settings.lat = settings.centerLat;
            settings.lon = settings.centerLon;
            settings.label = document.getElementById("pinTitleInput").value || "Pinned";
            callHost("snapSelectedLayerToMapcomp", settings);
        });

        document.getElementById("btnDrawHelplines").addEventListener("click", function () {
            callHost("drawHelplinesGrid", getMapcompSettings());
        });

        function triggerQuickLabel() {
            var settings = getMapcompSettings();
            settings.lat = settings.centerLat;
            settings.lon = settings.centerLon;
            settings.title = document.getElementById("pinTitleInput").value || "Location";
            settings.subtitle = document.getElementById("pinSubtitleInput").value || "";
            settings.style = document.getElementById("pinStyleSelect").value || "radar";
            settings.color = document.getElementById("pinColorInput").value || "#38bdf8";
            settings.fontSize = parseFloat(document.getElementById("pinFontSizeInput").value) || 30;
            settings.autoCounterScale = document.getElementById("chkLabelCounterScale").checked;
            settings.counterRotate = document.getElementById("chkLabelCounterRotate").checked;
            callHost("addGeoPinLabel", settings);
        }

        document.getElementById("btnQuickAddLabel").addEventListener("click", triggerQuickLabel);
        document.getElementById("btnAddPinAtCenter").addEventListener("click", triggerQuickLabel);

        function syncViewInputsToMap() {
            var lat = parseFloat(document.getElementById("inpViewLat").value) || 39.9255;
            var lon = parseFloat(document.getElementById("inpViewLon").value) || 32.8663;
            var z = Math.max(2.0, Math.min(19.0, parseFloat(document.getElementById("inpViewZoom").value) || 6));
            document.getElementById("inpViewZoom").value = z.toFixed(1);
            map.setView([lat, lon], z, { animate: false });
            updateMapPerspectivePreview();
            if (liveLinkEnabled) {
                var s = getMapcompSettings();
                s.setKeyframe = false;
                callHost("setMapcompViewKeyframe", s);
            }
        }

        ["inpViewLat", "inpViewLon", "inpViewZoom"].forEach(function (id) {
            document.getElementById(id).addEventListener("change", syncViewInputsToMap);
        });

        ["inpViewPitch", "inpViewBearing"].forEach(function (id) {
            document.getElementById(id).addEventListener("input", function () {
                updateMapPerspectivePreview();
                if (liveLinkEnabled) {
                    var s = getMapcompSettings();
                    s.setKeyframe = false;
                    callHost("setMapcompViewKeyframe", s);
                }
            });
        });

        document.getElementById("btnResetNorth").addEventListener("click", function () {
            document.getElementById("inpViewPitch").value = 0;
            document.getElementById("inpViewBearing").value = 0;
            updateMapPerspectivePreview();
            if (liveLinkEnabled) {
                var s = getMapcompSettings();
                s.setKeyframe = false;
                callHost("setMapcompViewKeyframe", s);
            }
        });

        document.getElementById("tileProviderSelect").addEventListener("change", function (e) {
            switchTileProvider(e.target.value);
        });

        // MapTiler API Key UI Bindings
        var btnToggleMt = document.getElementById("btnToggleMapTilerDrawer");
        if (btnToggleMt) {
            btnToggleMt.addEventListener("click", function () {
                var drawer = document.getElementById("maptilerQuickDrawer");
                if (drawer) {
                    drawer.classList.toggle("hidden");
                    if (!drawer.classList.contains("hidden")) {
                        var inp = document.getElementById("inpMapTilerKeyQuick");
                        if (inp) inp.focus();
                    }
                }
            });
        }

        var btnCloseMt = document.getElementById("btnCloseMapTilerDrawer");
        if (btnCloseMt) {
            btnCloseMt.addEventListener("click", function () {
                var drawer = document.getElementById("maptilerQuickDrawer");
                if (drawer) drawer.classList.add("hidden");
            });
        }

        var btnSaveMtQuick = document.getElementById("btnSaveMapTilerKeyQuick");
        if (btnSaveMtQuick) {
            btnSaveMtQuick.addEventListener("click", function () {
                var k = document.getElementById("inpMapTilerKeyQuick").value;
                verifyAndSaveMapTilerKey(k);
            });
        }

        var inpMtQuick = document.getElementById("inpMapTilerKeyQuick");
        if (inpMtQuick) {
            inpMtQuick.addEventListener("keydown", function (ev) {
                if (ev.key === "Enter") verifyAndSaveMapTilerKey(inpMtQuick.value);
            });
        }

        var btnSaveMtPrefs = document.getElementById("btnSaveMapTilerKeyPrefs");
        if (btnSaveMtPrefs) {
            btnSaveMtPrefs.addEventListener("click", function () {
                var k = document.getElementById("inpMapTilerKeyPrefs").value;
                verifyAndSaveMapTilerKey(k);
            });
        }

        var inpMtPrefs = document.getElementById("inpMapTilerKeyPrefs");
        if (inpMtPrefs) {
            inpMtPrefs.addEventListener("keydown", function (ev) {
                if (ev.key === "Enter") verifyAndSaveMapTilerKey(inpMtPrefs.value);
            });
        }

        var btnClearMtPrefs = document.getElementById("btnClearMapTilerKeyPrefs");
        if (btnClearMtPrefs) {
            btnClearMtPrefs.addEventListener("click", function () {
                verifyAndSaveMapTilerKey("");
            });
        }

        var btnGetMtQuick = document.getElementById("btnGetFreeMapTilerKey");
        if (btnGetMtQuick) {
            btnGetMtQuick.addEventListener("click", openMapTilerKeyPortal);
        }

        var btnGetMtPrefs = document.getElementById("btnOpenMapTilerPortalPrefs");
        if (btnGetMtPrefs) {
            btnGetMtPrefs.addEventListener("click", openMapTilerKeyPortal);
        }

        var jumpChips = document.querySelectorAll(".gl-jump-chip");
        for (var j = 0; j < jumpChips.length; j++) {
            jumpChips[j].addEventListener("click", function () {
                var lat = parseFloat(this.getAttribute("data-lat"));
                var lon = parseFloat(this.getAttribute("data-lon"));
                var z = parseInt(this.getAttribute("data-z"), 10);
                map.flyTo([lat, lon], z, { duration: 1.1 });
            });
        }

        window.switchTab = function (targetId) {
            var allTabs = document.querySelectorAll(".gl-tab");
            var allPanes = document.querySelectorAll(".gl-tab-pane");

            for (var j = 0; j < allTabs.length; j++) {
                var tabTarget = allTabs[j].getAttribute("data-tab");
                allTabs[j].classList.toggle("active", tabTarget === targetId);
            }
            for (var p = 0; p < allPanes.length; p++) {
                allPanes[p].classList.toggle("active", allPanes[p].id === targetId);
            }

            var topCopilotBtn = document.getElementById("btnToggleCopilot");
            if (topCopilotBtn) {
                topCopilotBtn.classList.toggle("active", targetId === "tab-copilot");
            }

            if (targetId === "tab-copilot") {
                var inp = document.getElementById("copilotInput");
                if (inp) inp.focus();
            } else {
                if (map) {
                    setTimeout(function () { try { map.invalidateSize(); } catch (e) {} }, 50);
                }
            }
        };

        var tabs = document.querySelectorAll(".gl-tab");
        for (var t = 0; t < tabs.length; t++) {
            tabs[t].addEventListener("click", function () {
                var target = this.getAttribute("data-tab");
                window.switchTab(target);
            });
        }

        var btnReturnToMap = document.getElementById("btnReturnToMapTab");
        if (btnReturnToMap) {
            btnReturnToMap.addEventListener("click", function () {
                window.switchTab("tab-collection");
                setStatus("Harita Gezginine dönüldü.");
            });
        }

        var searchInput = document.getElementById("globalSearchInput");
        var dropdown = document.getElementById("searchResultsDropdown");

        function executeSearch() {
            var q = searchInput.value.trim();
            if (!q) return;
            // Direct Lat,Lon / DMS / Google Maps URL coordinate detection
            var parsedTopCoord = (typeof parseAnyCoordinateString === "function") ? parseAnyCoordinateString(q) : null;
            if (!parsedTopCoord) {
                var coordMatch = q.match(/^([-+]?\d{1,2}(?:\.\d+)?)[,\s]+([-+]?\d{1,3}(?:\.\d+)?)$/);
                if (coordMatch) {
                    var cl1 = parseFloat(coordMatch[1]), cl2 = parseFloat(coordMatch[2]);
                    if (!isNaN(cl1) && !isNaN(cl2) && Math.abs(cl1) <= 90 && Math.abs(cl2) <= 180) {
                        parsedTopCoord = { lat: cl1, lon: cl2 };
                    }
                }
            }
            if (parsedTopCoord) {
                var cLat = parsedTopCoord.lat;
                var cLon = parsedTopCoord.lon;
                if (window.__manualRouteMode && typeof window.__addManualRouteWaypoint === "function") {
                    searchInput.value = "";
                    window.__addManualRouteWaypoint(cLat, cLon, null, true);
                    setStatus("🛣️ Koordinat rotaya durak olarak eklendi: " + cLat.toFixed(5) + ", " + cLon.toFixed(5));
                    return;
                }
                if (map) map.setView([cLat, cLon], Math.max(map.getZoom(), 15));
                setStatus("Koordinata gidildi: " + cLat.toFixed(5) + ", " + cLon.toFixed(5));
                var coordFeat = {
                    id: "coord_" + Date.now(),
                    name: "İşletme / Konum (" + cLat.toFixed(4) + ", " + cLon.toFixed(4) + ")",
                    type: "POINT",
                    lat: cLat,
                    lon: cLon,
                    zoom: 15,
                    polygons: [],
                    closed: true
                };
                featureCollection.unshift(coordFeat);
                selectFeature(coordFeat.id, true);
                return;
            }
            setStatus("Searching Nominatim OSM for '" + q + "'...");
            searchNominatim(q, true).then(function (results) {
                dropdown.innerHTML = "";
                if (!results || !results.length) {
                    dropdown.classList.add("hidden");
                    setStatus("Sonuç bulunamadı: " + q, true);
                    return;
                }
                dropdown.classList.remove("hidden");
                results.forEach(function (item) {
                    var row = document.createElement("div");
                    row.className = "search-result-item";
                    var extracted = item.geojson ? extractPathsFromGeoJSON(item.geojson) : { paths: [], closed: true };
                    var hasPoly = extracted.paths.length > 0;
                    var shortTitle = (item.display_name || "").split(",")[0].replace(/^\[MapTiler\]\s*/i, "").trim();
                    row.innerHTML =
                        "<span>" + escapeHtml(item.display_name.substring(0, 48)) + "</span>" +
                        "<strong>" + (window.__manualRouteMode ? "🛣️ +Durak Ekle" : (hasPoly ? "+ Polygon Feature" : "+ Point Feature")) + "</strong>";
                    row.addEventListener("click", function () {
                        dropdown.classList.add("hidden");
                        if (window.__manualRouteMode && typeof window.__addManualRouteWaypoint === "function") {
                            var rLat = parseFloat(item.lat), rLon = parseFloat(item.lon);
                            if (!isNaN(rLat) && !isNaN(rLon)) {
                                searchInput.value = "";
                                window.__addManualRouteWaypoint(rLat, rLon, shortTitle, true);
                                setStatus("🛣️ '" + shortTitle + "' rotaya durak olarak eklendi.");
                                return;
                            }
                        }
                        setStatus("'" + shortTitle + "' sınır verisi hazırlanıyor...");
                        resolveNominatimItemToFeature(item, function (feat) {
                            pushUniqueFeature(feat);
                            selectFeature(feat.id, true);
                            setStatus("'" + feat.name + "' Feature Collection'a eklendi (" + feat.polygons.length + " yol).");
                        });
                    });
                    dropdown.appendChild(row);
                });
            }).catch(function (err) {
                setStatus("Search Error: " + err.message, true);
            });
        }

        document.getElementById("btnSearchGo").addEventListener("click", executeSearch);
        searchInput.addEventListener("keydown", function (e) {
            if (e.key === "Enter") executeSearch();
        });

        document.getElementById("btnDownloadFeatureToCollection").addEventListener("click", function () {
            var q = document.getElementById("presetCountrySelect").value || "Turkey";
            downloadAndAddFeature(q, false);
        });

        document.getElementById("btnOverpassRoads").addEventListener("click", function () {
            fetchOverpassVectorsInView("roads");
        });

        document.getElementById("btnOverpassRivers").addEventListener("click", function () {
            fetchOverpassVectorsInView("rivers");
        });

        var btnOverpassBuildings = document.getElementById("btnOverpassBuildings");
        if (btnOverpassBuildings) {
            btnOverpassBuildings.addEventListener("click", function () {
                fetchOverpassVectorsInView("buildings");
            });
        }

        var btnFinalizeOneFrame = document.getElementById("btnFinalizeOneFrame");
        if (btnFinalizeOneFrame) {
            btnFinalizeOneFrame.addEventListener("click", function () {
                setStatus("⚡ Finalize 1-Frame (Sadece aktif kare için yüksek çözünürlüklü harita işleniyor)...");
                finalizeMapcompTiles(true);
            });
        }

        var btnPickOnMap = document.getElementById("btnPickFeatureOnMap");
        if (btnPickOnMap) {
            btnPickOnMap.addEventListener("click", function () {
                if (!window.__pickFeatureOnMapMode && window.__manualRouteMode && typeof window.__setManualRouteMode === "function") {
                    window.__setManualRouteMode(false);
                }
                window.__pickFeatureOnMapMode = !window.__pickFeatureOnMapMode;
                btnPickOnMap.style.background = window.__pickFeatureOnMapMode ? "rgba(56,189,248,0.28)" : "";
                btnPickOnMap.style.borderColor = window.__pickFeatureOnMapMode ? "#38bdf8" : "";
                setStatus(window.__pickFeatureOnMapMode
                    ? "🎯 Haritadan Seçim Modu AKTİF: Herhangi bir ülke/şehir/bölge üzerine tıklayın."
                    : "🎯 Haritadan Seçim Modu kapatıldı.");
            });
        }

        function triggerCreateScaleAndCompass() {
            callHost("createScaleBarAndCompass", getMapcompSettings());
        }
        var btnAddScale = document.getElementById("btnAddScaleAndCompass");
        if (btnAddScale) btnAddScale.addEventListener("click", triggerCreateScaleAndCompass);
        var btnTabAddScale = document.getElementById("btnTabAddScaleCompass");
        if (btnTabAddScale) btnTabAddScale.addEventListener("click", triggerCreateScaleAndCompass);

        function triggerCreateLocatorInset() {
            callHost("createLocatorInsetMap", getMapcompSettings());
        }
        var btnAddLoc = document.getElementById("btnAddLocatorInset");
        if (btnAddLoc) btnAddLoc.addEventListener("click", triggerCreateLocatorInset);
        var btnTabAddLoc = document.getElementById("btnTabAddLocator");
        if (btnTabAddLoc) btnTabAddLoc.addEventListener("click", triggerCreateLocatorInset);

        document.getElementById("inpImportGeoJSONFile").addEventListener("change", function (ev) {
            var file = ev.target.files && ev.target.files[0];
            if (!file) return;
            var fname = file.name || "Imported";
            var ext = fname.split(".").pop().toLowerCase();
            var reader = new FileReader();
            reader.onload = function (e) {
                try {
                    var raw = e.target.result;
                    var c = map.getCenter();
                    if (ext === "gpx" || ext === "kml") {
                        var parser = new DOMParser();
                        var xml = parser.parseFromString(raw, "text/xml");
                        var pts = xml.querySelectorAll("trkpt, rtept, wpt");
                        var ring = [];
                        for (var i = 0; i < pts.length; i++) {
                            var latAttr = parseFloat(pts[i].getAttribute("lat"));
                            var lonAttr = parseFloat(pts[i].getAttribute("lon"));
                            if (!isNaN(latAttr) && !isNaN(lonAttr)) {
                                ring.push([lonAttr, latAttr]);
                            }
                        }
                        if (!ring.length) {
                            var coordsTags = xml.querySelectorAll("coordinates");
                            for (var j = 0; j < coordsTags.length; j++) {
                                var tuples = coordsTags[j].textContent.trim().split(/\s+/);
                                tuples.forEach(function (t) {
                                    var parts = t.split(",");
                                    if (parts.length >= 2) {
                                        var ln = parseFloat(parts[0]), lt = parseFloat(parts[1]);
                                        if (!isNaN(ln) && !isNaN(lt)) ring.push([ln, lt]);
                                    }
                                });
                            }
                        }
                        if (!ring.length) throw new Error("GPX/KML içinde geçerli koordinat bulunamadı.");
                        var gpxFeat = {
                            id: "gpx_" + Date.now(),
                            name: fname.replace(/\.(gpx|kml)$/i, ""),
                            type: "GPX TRACK",
                            lat: ring[0][1],
                            lon: ring[0][0],
                            zoom: 11,
                            polygons: [ring],
                            closed: false
                        };
                        featureCollection.unshift(gpxFeat);
                        selectFeature(gpxFeat.id, true);
                        setStatus("GPX/KML rotası yüklendi: " + gpxFeat.name + " (" + ring.length + " nokta)");
                        return;
                    }
                    if (ext === "csv" || ext === "tsv") {
                        var lines = raw.trim().split(/\r?\n/);
                        var sep = ext === "tsv" ? "\t" : ",";
                        var csvRing = [];
                        var chartLines = [];
                        lines.forEach(function (line, idx) {
                            var cols = line.split(sep).map(function (s) { return s.trim(); });
                            if (cols.length >= 3) {
                                var n = cols[0];
                                var lt = parseFloat(cols[1]);
                                var ln = parseFloat(cols[2]);
                                var val = parseFloat(cols[3] || "100");
                                var col = cols[4] || "#38bdf8";
                                if (!isNaN(lt) && !isNaN(ln)) {
                                    csvRing.push([ln, lt]);
                                    chartLines.push(n + "," + lt + "," + ln + "," + (isNaN(val) ? 100 : val) + "," + col);
                                    var ptFeat = {
                                        id: "csv_" + Date.now() + "_" + idx,
                                        name: n || ("Point_" + idx),
                                        type: "CSV POINT",
                                        lat: lt,
                                        lon: ln,
                                        value: isNaN(val) ? 100 : val,
                                        zoom: 9,
                                        polygons: [],
                                        closed: false
                                    };
                                    featureCollection.unshift(ptFeat);
                                }
                            }
                        });
                        if (chartLines.length) {
                            var chartArea = document.getElementById("dataChartTextarea");
                            if (chartArea) chartArea.value = chartLines.join("\n");
                        }
                        renderFeatureCollectionList();
                        setStatus("CSV/TSV veri tablosu yüklendi (" + csvRing.length + " coğrafi kayıt).");
                        return;
                    }
                    var parsed = JSON.parse(raw);
                    var geom = parsed.type === "FeatureCollection" && parsed.features && parsed.features[0]
                        ? parsed.features[0].geometry
                        : (parsed.type === "Feature" ? parsed.geometry : parsed);
                    var extracted = extractPathsFromGeoJSON(geom);
                    var feat = {
                        id: "file_" + Date.now(),
                        name: fname.replace(/\.(geo)?json$/i, ""),
                        type: extracted.closed ? "GEOJSON" : "LINE",
                        lat: c.lat,
                        lon: c.lng,
                        zoom: map.getZoom(),
                        geojson: parsed,
                        polygons: extracted.paths,
                        closed: extracted.closed
                    };
                    featureCollection.unshift(feat);
                    selectFeature(feat.id, true);
                    setStatus("GeoJSON dosyası yüklendi: " + feat.name);
                } catch (err) {
                    setStatus("Dosya ayrıştırma hatası: " + err.message, true);
                }
            };
            reader.readAsText(file);
        });

        var btnMerge = document.getElementById("btnMergeFeatures");
        if (btnMerge) {
            btnMerge.addEventListener("click", function () {
                var polyFeats = featureCollection.filter(function (f) { return f.polygons && f.polygons.length > 0; });
                if (polyFeats.length < 2) {
                    setStatus("Birleştirmek (Merge) için listede en az 2 indirilmiş poligon/hat bulunmalıdır.", true);
                    return;
                }
                var mergedPolys = [];
                var names = [];
                polyFeats.forEach(function (f) {
                    mergedPolys = mergedPolys.concat(f.polygons);
                    names.push(f.name.split(" ")[0]);
                });
                var mergedFeat = {
                    id: "merged_" + Date.now(),
                    name: "Merged_" + names.slice(0, 3).join("_"),
                    type: "MERGED MULTI",
                    lat: polyFeats[0].lat,
                    lon: polyFeats[0].lon,
                    zoom: polyFeats[0].zoom || 6,
                    polygons: mergedPolys,
                    closed: true
                };
                featureCollection.unshift(mergedFeat);
                selectFeature(mergedFeat.id, true);
                setStatus("🔗 " + polyFeats.length + " katman tek bir Multi-Polygon olarak birleştirildi: " + mergedFeat.name);
            });
        }

        var btnClearColl = document.getElementById("btnClearFeatureCollection");
        if (btnClearColl) {
            btnClearColl.addEventListener("click", function () {
                if (previewGeoJSONLayer && map) {
                    try { map.removeLayer(previewGeoJSONLayer); } catch (e) {}
                    previewGeoJSONLayer = null;
                }
                seedInitialFeatureCollection();
                setStatus("Feature Collection listesi temizlendi ve varsayılanlara sıfırlandı.");
            });
        }

        document.getElementById("btnDrawSelectedFeature").addEventListener("click", function () {
            var feat = featureCollection.find(function (f) { return f.id === selectedFeatureId; });
            if (feat) drawFeatureInAE(feat);
        });

        document.getElementById("btnFitSelectedFeature").addEventListener("click", function () {
            if (selectedFeatureId) selectFeature(selectedFeatureId, true);
        });

        document.getElementById("btnLabelSelectedFeature").addEventListener("click", function () {
            var feat = featureCollection.find(function (f) { return f.id === selectedFeatureId; });
            if (feat) addLabelForFeature(feat);
        });

        function bindStyleSwatches() {
            var swatches = document.querySelectorAll(".gl-style-swatch");
            for (var s = 0; s < swatches.length; s++) {
                swatches[s].onclick = function () {
                    for (var k = 0; k < swatches.length; k++) swatches[k].classList.remove("active");
                    this.classList.add("active");
                    document.getElementById("borderFillColor").value = this.getAttribute("data-fill");
                    document.getElementById("borderStrokeColor").value = this.getAttribute("data-stroke");
                    document.getElementById("borderStrokeWidth").value = this.getAttribute("data-width");
                    document.getElementById("borderFillOpacity").value = this.getAttribute("data-op");
                    document.getElementById("borderExtrudeDepth").value = this.getAttribute("data-extrude");
                    document.getElementById("borderDashedStroke").checked = (this.getAttribute("data-dash") === "1");
                    if (selectedFeatureId) selectFeature(selectedFeatureId, false);
                };
            }
        }
        bindStyleSwatches();

        document.getElementById("btnSaveCustomStyle").addEventListener("click", function () {
            var st = getActiveShapeStyle();
            var grid = document.getElementById("styleSwatchGrid");
            var div = document.createElement("div");
            div.className = "gl-style-swatch active";
            div.setAttribute("data-fill", st.fillColor);
            div.setAttribute("data-stroke", st.strokeColor);
            div.setAttribute("data-width", String(st.strokeWidth));
            div.setAttribute("data-op", String(st.fillOpacity));
            div.setAttribute("data-extrude", String(st.extrudeDepth));
            div.setAttribute("data-dash", st.dashed ? "1" : "0");
            div.innerHTML =
                '<span class="swatch-preview" style="background:' + st.fillColor + ';border:2px solid ' + st.strokeColor + ';"></span>' +
                '<span>Custom Style ' + (grid.children.length + 1) + '</span>';
            grid.appendChild(div);
            bindStyleSwatches();
            setStatus("Yeni Layer Style kaydedildi.");
        });

        // =====================================================================
        // INTERACTIVE MANUAL MULTI-WAYPOINT ROUTE & DIRECTIONS BUILDER
        // =====================================================================
        var manualWaypoints = [];
        var manualRouteCoords = [];
        var manualRouteSummary = "";
        var manualRouteReqSeq = 0;

        function computeHaversineKm(lon1, lat1, lon2, lat2) {
            var dLat = (lat2 - lat1) * Math.PI / 180;
            var dLon = (lon2 - lon1) * Math.PI / 180;
            var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                Math.sin(dLon / 2) * Math.sin(dLon / 2);
            return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        }

        function formatDriveDuration(sec) {
            if (!sec || isNaN(sec) || sec <= 0) return "";
            var totalMin = Math.max(1, Math.round(sec / 60));
            if (totalMin < 60) return "~" + totalMin + " dk";
            var hrs = Math.floor(totalMin / 60);
            var mins = totalMin % 60;
            return "~" + hrs + " sa" + (mins > 0 ? (" " + mins + " dk") : "");
        }

        function buildParabolicFlightLegs(stops) {
            var all = [];
            for (var i = 0; i < stops.length - 1; i++) {
                var pA = [stops[i].lon, stops[i].lat];
                var pB = [stops[i + 1].lon, stops[i + 1].lat];
                var spanLon = pB[0] - pA[0];
                var spanLat = pB[1] - pA[1];
                var degDist = Math.sqrt(spanLon * spanLon + spanLat * spanLat);
                var liftLat = Math.min(18.0, degDist * 0.22);
                var steps = 36;
                for (var si = (i === 0 ? 0 : 1); si <= steps; si++) {
                    var t = si / steps;
                    all.push([
                        pA[0] + spanLon * t,
                        pA[1] + spanLat * t + Math.sin(Math.PI * t) * liftLat
                    ]);
                }
            }
            return all;
        }

        function syncRouteModeUI(modeVal) {
            var sel = document.getElementById("routeModeSelect");
            if (sel && sel.value !== modeVal) sel.value = modeVal;
            var pills = document.querySelectorAll(".gl-rh-mode");
            for (var i = 0; i < pills.length; i++) {
                pills[i].classList.toggle("active", pills[i].getAttribute("data-rmode") === modeVal);
            }
        }

        function parseAnyCoordinateString(rawStr) {
            if (!rawStr) return null;
            var s = String(rawStr).trim();
            if (s.length < 5) return null;

            // 1. Google Maps / Apple Maps / OpenStreetMap URL extraction
            var mAtUrl = s.match(/@([-+]?\d{1,2}\.\d+),([-+]?\d{1,3}\.\d+)/);
            if (mAtUrl) {
                var uLat = parseFloat(mAtUrl[1]), uLon = parseFloat(mAtUrl[2]);
                if (Math.abs(uLat) <= 90 && Math.abs(uLon) <= 180) {
                    return { lat: uLat, lon: uLon, isCoord: true, name: uLat.toFixed(4) + ", " + uLon.toFixed(4) };
                }
            }
            var mQueryUrl = s.match(/[?&](?:q|ll|query|destination|origin)=([-+]?\d{1,2}\.\d+)(?:%2C|,)([-+]?\d{1,3}\.\d+)/i);
            if (mQueryUrl) {
                var qLat = parseFloat(mQueryUrl[1]), qLon = parseFloat(mQueryUrl[2]);
                if (Math.abs(qLat) <= 90 && Math.abs(qLon) <= 180) {
                    return { lat: qLat, lon: qLon, isCoord: true, name: qLat.toFixed(4) + ", " + qLon.toFixed(4) };
                }
            }
            var mOsmUrl = s.match(/#map=\d+\/([-+]?\d{1,2}\.\d+)\/([-+]?\d{1,3}\.\d+)/i);
            if (mOsmUrl) {
                var oLat = parseFloat(mOsmUrl[1]), oLon = parseFloat(mOsmUrl[2]);
                if (Math.abs(oLat) <= 90 && Math.abs(oLon) <= 180) {
                    return { lat: oLat, lon: oLon, isCoord: true, name: oLat.toFixed(4) + ", " + oLon.toFixed(4) };
                }
            }

            // 2. DMS Degrees/Minutes/Seconds (supports N/S/E/W and Turkish K/G/D/B!)
            var dmsRe = /(\d{1,3})\s*[°d]\s*(\d{1,2})?\s*['′m]?\s*(\d{1,2}(?:\.\d+)?)?\s*["″s]?\s*([NSEWKGDB])/gi;
            var dmsParts = [];
            var dm;
            while ((dm = dmsRe.exec(s)) !== null) {
                var deg = parseFloat(dm[1]) || 0;
                var min = parseFloat(dm[2]) || 0;
                var sec = parseFloat(dm[3]) || 0;
                var hemi = dm[4].toUpperCase();
                var dec = deg + (min / 60.0) + (sec / 3600.0);
                if (hemi === "S" || hemi === "G" || hemi === "W" || hemi === "B") dec = -dec;
                var isLonHemi = (hemi === "E" || hemi === "W" || hemi === "D" || hemi === "B");
                dmsParts.push({ val: dec, isLon: isLonHemi });
            }
            if (dmsParts.length === 2) {
                var latDms = dmsParts[0].isLon ? dmsParts[1].val : dmsParts[0].val;
                var lonDms = dmsParts[0].isLon ? dmsParts[0].val : dmsParts[1].val;
                if (Math.abs(latDms) <= 90 && Math.abs(lonDms) <= 180) {
                    return { lat: latDms, lon: lonDms, isCoord: true, name: latDms.toFixed(4) + ", " + lonDms.toFixed(4) };
                }
            }

            // 3. Decimal Lat,Lon ("41.0082, 28.9784" / "41.0082; 28.9784" / "Lat: 41.0082 Lon: 28.9784")
            var cleanedDec = s.replace(/\b(?:lat(?:itude)?|enlem|lon(?:gitude)?|lng|boylam)\s*[:=]?\s*/gi, " ").trim();
            var decMatch = cleanedDec.match(/^([-+]?\d{1,2}(?:\.\d+)?)\s*[,;\s]\s*([-+]?\d{1,3}(?:\.\d+)?)$/);
            if (decMatch) {
                var dLat = parseFloat(decMatch[1]);
                var dLon = parseFloat(decMatch[2]);
                if (!isNaN(dLat) && !isNaN(dLon) && Math.abs(dLat) <= 90 && Math.abs(dLon) <= 180) {
                    return { lat: dLat, lon: dLon, isCoord: true, name: dLat.toFixed(4) + ", " + dLon.toFixed(4) };
                }
            }
            return null;
        }

        function renderWaypointChipsInto(containerEl, emptyHtml) {
            if (!containerEl) return;
            var n = manualWaypoints.length;
            if (n === 0) {
                if (emptyHtml) {
                    containerEl.innerHTML = emptyHtml;
                    containerEl.classList.remove("hidden");
                } else {
                    containerEl.innerHTML = "";
                    containerEl.classList.add("hidden");
                }
                return;
            }
            containerEl.classList.remove("hidden");
            containerEl.innerHTML = "";
            manualWaypoints.forEach(function (wp, idx) {
                if (idx > 0) {
                    var arr = document.createElement("span");
                    arr.className = "gl-wp-arrow";
                    arr.textContent = "→";
                    containerEl.appendChild(arr);
                }
                var chip = document.createElement("div");
                chip.className = "gl-wp-chip" + (idx === 0 ? " is-start" : (idx === n - 1 && n > 1 ? " is-end" : ""));
                chip.title = wp.lat.toFixed(4) + ", " + wp.lon.toFixed(4) + " (Haritada gitmek için tıkla)";
                var numSpan = document.createElement("span");
                numSpan.className = "gl-wp-chip-num";
                numSpan.textContent = String(idx + 1);
                var lblSpan = document.createElement("span");
                lblSpan.textContent = wp.label || ("Durak " + (idx + 1));
                var delBtn = document.createElement("button");
                delBtn.type = "button";
                delBtn.className = "gl-wp-chip-del";
                delBtn.title = "Bu durağı kaldır";
                delBtn.textContent = "✕";
                delBtn.addEventListener("click", function (ev) {
                    ev.stopPropagation();
                    removeManualWaypointAt(idx);
                });
                chip.addEventListener("click", function () {
                    if (map) map.flyTo([wp.lat, wp.lon], Math.max(map.getZoom(), 9), { duration: 0.7 });
                });
                chip.appendChild(numSpan);
                chip.appendChild(lblSpan);
                chip.appendChild(delBtn);
                containerEl.appendChild(chip);
            });
        }

        function updateManualRouteHudAndChips() {
            var n = manualWaypoints.length;
            var hudStatus = document.getElementById("lblManualRouteSummary");
            var btnUndo = document.getElementById("btnRouteUndoPoint");
            var btnRev = document.getElementById("btnRouteReverse");
            var btnClr = document.getElementById("btnRouteClearPoints");
            var btnDraw = document.getElementById("btnRouteDrawToAE");

            if (btnUndo) btnUndo.disabled = (n === 0);
            if (btnRev) btnRev.disabled = (n < 2);
            if (btnClr) btnClr.disabled = (n === 0);
            if (btnDraw) btnDraw.disabled = (n < 2);

            if (hudStatus) {
                if (n === 0) {
                    hudStatus.textContent = "Haritaya tıkla veya üstten konum/koordinat ekle";
                } else if (n === 1) {
                    hudStatus.textContent = "1. " + manualWaypoints[0].label + " eklendi — 2. durağı seçin veya tıklayın";
                } else {
                    hudStatus.textContent = manualRouteSummary || (n + " durak hazır");
                }
            }

            // Sync Start / End quick inputs when 2+ manual stops exist
            if (n >= 1) {
                var inpA = document.getElementById("routeStartInput");
                if (inpA && manualWaypoints[0].label) inpA.value = manualWaypoints[0].label;
            }
            if (n >= 2) {
                var inpB = document.getElementById("routeEndInput");
                if (inpB && manualWaypoints[n - 1].label) inpB.value = manualWaypoints[n - 1].label;
            }

            // Render interactive chips inside BOTH HUD strip and #tab-routes!
            renderWaypointChipsInto(document.getElementById("hudWaypointsStrip"), "");
            renderWaypointChipsInto(
                document.getElementById("manualWaypointsList"),
                '<span class="gl-wp-empty-hint">💡 İster kutudan <strong>şehir / ilçe / mekan seçin</strong> veya <strong>koordinat (41.01, 28.97)</strong> yapıştırın, ister haritada noktalara tıklayıp sürükleyin.</span>'
            );
        }

        function rebuildManualWaypointMarkers() {
            if (!map) return;
            var total = manualWaypoints.length;
            manualWaypoints.forEach(function (wp, idx) {
                if (wp.marker) {
                    try { map.removeLayer(wp.marker); } catch (e) {}
                    wp.marker = null;
                }
                var cls = idx === 0 ? "wp-start" : (idx === total - 1 && total > 1 ? "wp-end" : "wp-mid");
                var icon = L.divIcon({
                    className: "gl-wp-div-icon",
                    html: '<div class="gl-wp-badge ' + cls + '" title="' +
                        escapeHtml((idx + 1) + ". " + (wp.label || "Durak") + " — Sürükleyerek taşı • Sağ tıkla sil") + '">' +
                        (idx + 1) + '</div>',
                    iconSize: [22, 22],
                    iconAnchor: [11, 11]
                });
                var mk = L.marker([wp.lat, wp.lon], { icon: icon, draggable: true, zIndexOffset: 900 + idx }).addTo(map);
                mk.on("click", function (ev) {
                    if (ev && ev.originalEvent) L.DomEvent.stopPropagation(ev.originalEvent);
                });
                mk.on("contextmenu", function (ev) {
                    if (ev && ev.originalEvent) {
                        ev.originalEvent.preventDefault();
                        L.DomEvent.stopPropagation(ev.originalEvent);
                    }
                    removeManualWaypointAt(idx);
                });
                mk.on("dragend", function () {
                    var pos = mk.getLatLng();
                    wp.lat = pos.lat;
                    wp.lon = pos.lng;
                    wp.label = "Durak " + (idx + 1) + " (" + wp.lat.toFixed(2) + "," + wp.lon.toFixed(2) + ")";
                    updateManualRouteHudAndChips();
                    reverseNameManualWaypoint(wp);
                    recalcManualRouteGeometry(false);
                });
                wp.marker = mk;
            });
        }

        function reverseNameManualWaypoint(wp) {
            var phUrl = "https://photon.komoot.io/reverse?lat=" + wp.lat.toFixed(5) + "&lon=" + wp.lon.toFixed(5) + "&lang=default";
            fetch(phUrl)
                .then(function (r) { return r.ok ? r.json() : null; })
                .then(function (data) {
                    var feat = data && data.features && data.features[0];
                    var p = feat && feat.properties;
                    if (p) {
                        var shortName = p.city || p.town || p.district || p.county || p.name || p.state || p.country;
                        if (p.street && (p.district || p.city)) {
                            shortName = p.street + " (" + (p.district || p.city) + ")";
                        } else if (p.name && p.city && p.name !== p.city && shortName === p.city) {
                            shortName = p.name + " (" + p.city + ")";
                        }
                        if (shortName) {
                            wp.label = String(shortName).substring(0, 32);
                            updateManualRouteHudAndChips();
                            rebuildManualWaypointMarkers();
                            return;
                        }
                    }
                    // Fallback to Nominatim reverse
                    return fetch("https://nominatim.openstreetmap.org/reverse?format=json&zoom=12&lat=" + wp.lat.toFixed(5) + "&lon=" + wp.lon.toFixed(5), {
                        headers: { "Accept-Language": currentLang || "tr,en" }
                    }).then(function (rn) { return rn.ok ? rn.json() : null; }).then(function (nd) {
                        if (nd && nd.address) {
                            var a = nd.address;
                            var nm = a.road || a.suburb || a.town || a.city_district || a.city || a.province || a.state || a.country;
                            if (nm) {
                                wp.label = String(nm).substring(0, 32);
                                updateManualRouteHudAndChips();
                                rebuildManualWaypointMarkers();
                            }
                        }
                    });
                })
                .catch(function () {});
        }

        function renderPreviewPolyline(coords, fitMap) {
            if (!map) return;
            if (previewRouteLayer) {
                try { map.removeLayer(previewRouteLayer); } catch (e) {}
                previewRouteLayer = null;
            }
            if (!coords || coords.length < 2) return;
            var strokeColor = (document.getElementById("routeStrokeColor") && document.getElementById("routeStrokeColor").value) || "#f43f5e";
            var dashed = !!(document.getElementById("routeDashedCheck") && document.getElementById("routeDashedCheck").checked);
            var latLngs = coords.map(function (c) { return [c[1], c[0]]; });
            previewRouteLayer = L.polyline(latLngs, {
                color: strokeColor,
                weight: 4.5,
                opacity: 0.94,
                dashArray: dashed ? "9, 7" : null
            }).addTo(map);
            if (fitMap) {
                map.fitBounds(previewRouteLayer.getBounds(), { padding: [32, 32] });
            }
        }

        function recalcManualRouteGeometry(fitMap) {
            var n = manualWaypoints.length;
            var infoEl = document.getElementById("routeDistanceInfo");
            if (n < 2) {
                manualRouteCoords = [];
                manualRouteSummary = "";
                if (previewRouteLayer && map) {
                    try { map.removeLayer(previewRouteLayer); } catch (e) {}
                    previewRouteLayer = null;
                }
                if (infoEl) infoEl.classList.add("hidden");
                updateManualRouteHudAndChips();
                return Promise.resolve([]);
            }

            var mode = (document.getElementById("routeModeSelect") && document.getElementById("routeModeSelect").value) || "driving";
            var reqId = ++manualRouteReqSeq;

            if (mode === "driving") {
                var hudStatus = document.getElementById("lblManualRouteSummary");
                if (hudStatus) hudStatus.textContent = "⏳ OSRM yol tarifi hesaplanıyor (" + n + " durak)...";
                var coordQuery = manualWaypoints.map(function (w) {
                    return w.lon.toFixed(5) + "," + w.lat.toFixed(5);
                }).join(";");
                var osrmUrl = "https://router.project-osrm.org/route/v1/driving/" + coordQuery + "?overview=full&geometries=geojson";
                return fetch(osrmUrl)
                    .then(function (r) { return r.json(); })
                    .then(function (data) {
                        if (reqId !== manualRouteReqSeq) return manualRouteCoords;
                        if (data && data.routes && data.routes.length && data.routes[0].geometry && data.routes[0].geometry.coordinates.length >= 2) {
                            var rt = data.routes[0];
                            manualRouteCoords = rt.geometry.coordinates;
                            var kmStr = (rt.distance / 1000).toFixed(1) + " km";
                            var durStr = formatDriveDuration(rt.duration);
                            manualRouteSummary = "🚗 " + n + " durak • " + kmStr + (durStr ? (" • " + durStr) : "");
                            if (infoEl) {
                                infoEl.textContent = manualRouteSummary + " • " + manualRouteCoords.length + " yol noktası (OSRM)";
                                infoEl.classList.remove("hidden");
                            }
                            renderPreviewPolyline(manualRouteCoords, fitMap);
                            updateManualRouteHudAndChips();
                            setStatus("Yol tarifi hazır: " + manualRouteSummary + " — '🎬 AE'ye Çiz' ile sahneye aktarabilirsiniz.");
                            return manualRouteCoords;
                        }
                        // Fallback if ocean/unroutable between stops
                        manualRouteCoords = manualWaypoints.map(function (w) { return [w.lon, w.lat]; });
                        manualRouteSummary = "📏 " + n + " durak (Karayolu bulunamadı — düz hat)";
                        if (infoEl) {
                            infoEl.textContent = manualRouteSummary;
                            infoEl.classList.remove("hidden");
                        }
                        renderPreviewPolyline(manualRouteCoords, fitMap);
                        updateManualRouteHudAndChips();
                        return manualRouteCoords;
                    })
                    .catch(function () {
                        manualRouteCoords = manualWaypoints.map(function (w) { return [w.lon, w.lat]; });
                        manualRouteSummary = "📏 " + n + " durak (Çevrimdışı düz hat)";
                        renderPreviewPolyline(manualRouteCoords, fitMap);
                        updateManualRouteHudAndChips();
                        return manualRouteCoords;
                    });
            }

            // Flight or Direct multi-leg calculation
            var totalKm = 0;
            for (var k = 0; k < n - 1; k++) {
                totalKm += computeHaversineKm(manualWaypoints[k].lon, manualWaypoints[k].lat, manualWaypoints[k + 1].lon, manualWaypoints[k + 1].lat);
            }
            if (mode === "flight") {
                manualRouteCoords = buildParabolicFlightLegs(manualWaypoints);
                manualRouteSummary = "✈️ " + n + " durak • " + totalKm.toFixed(1) + " km uçuş yayı";
            } else {
                manualRouteCoords = manualWaypoints.map(function (w) { return [w.lon, w.lat]; });
                manualRouteSummary = "✏️ " + n + " nokta • " + totalKm.toFixed(1) + " km serbest hat";
            }
            if (infoEl) {
                infoEl.textContent = manualRouteSummary + " • " + manualRouteCoords.length + " nokta";
                infoEl.classList.remove("hidden");
            }
            renderPreviewPolyline(manualRouteCoords, fitMap);
            updateManualRouteHudAndChips();
            setStatus("Rota hazır: " + manualRouteSummary);
            return Promise.resolve(manualRouteCoords);
        }

        function addManualRouteWaypoint(lat, lon, customLabel, flyThere) {
            var idx = manualWaypoints.length + 1;
            var wp = {
                id: "wp_" + Date.now() + "_" + idx,
                lat: lat,
                lon: lon,
                label: customLabel || ("Durak " + idx),
                marker: null
            };
            manualWaypoints.push(wp);
            rebuildManualWaypointMarkers();
            updateManualRouteHudAndChips();
            if (!customLabel) {
                reverseNameManualWaypoint(wp);
            }
            if (flyThere && map && manualWaypoints.length === 1) {
                map.flyTo([lat, lon], Math.max(map.getZoom(), 7), { duration: 0.8 });
            }
            recalcManualRouteGeometry(!!flyThere && manualWaypoints.length >= 2);
        }
        window.__addManualRouteWaypoint = addManualRouteWaypoint;

        function removeManualWaypointAt(index) {
            if (index < 0 || index >= manualWaypoints.length) return;
            var removed = manualWaypoints.splice(index, 1)[0];
            if (removed && removed.marker && map) {
                try { map.removeLayer(removed.marker); } catch (e) {}
            }
            rebuildManualWaypointMarkers();
            recalcManualRouteGeometry(false);
        }

        function clearAllManualWaypoints() {
            manualWaypoints.forEach(function (w) {
                if (w.marker && map) {
                    try { map.removeLayer(w.marker); } catch (e) {}
                }
            });
            manualWaypoints = [];
            manualRouteCoords = [];
            manualRouteSummary = "";
            if (previewRouteLayer && map) {
                try { map.removeLayer(previewRouteLayer); } catch (e) {}
                previewRouteLayer = null;
            }
            var infoEl = document.getElementById("routeDistanceInfo");
            if (infoEl) infoEl.classList.add("hidden");
            updateManualRouteHudAndChips();
        }

        function setManualRouteMode(enabled) {
            window.__manualRouteMode = !!enabled;
            if (window.__manualRouteMode && window.__pickFeatureOnMapMode) {
                window.__pickFeatureOnMapMode = false;
                var pickBtn = document.getElementById("btnPickFeatureOnMap");
                if (pickBtn) {
                    pickBtn.style.background = "";
                    pickBtn.style.borderColor = "";
                }
            }
            var mapEl = document.getElementById("leafletMap");
            if (mapEl) mapEl.classList.toggle("route-draw-cursor", window.__manualRouteMode);
            var hud = document.getElementById("manualRouteHud");
            if (hud) hud.classList.toggle("hidden", !window.__manualRouteMode && manualWaypoints.length === 0);
            var btnOnMap = document.getElementById("btnToggleRouteDrawMode");
            if (btnOnMap) btnOnMap.classList.toggle("route-mode-active", window.__manualRouteMode);
            var btnInTab = document.getElementById("btnTabStartManualRoute");
            if (btnInTab) {
                btnInTab.classList.toggle("active", window.__manualRouteMode);
                btnInTab.textContent = window.__manualRouteMode
                    ? "🟢 Çizim Modu AÇIK — Konum/Koordinat Girin veya Haritaya Tıklayın"
                    : "🛣️ Haritada Tıkla veya Konum/Koordinat Seçerek Rota Çiz";
            }
            syncRouteModeUI((document.getElementById("routeModeSelect") && document.getElementById("routeModeSelect").value) || "driving");
            updateManualRouteHudAndChips();
            if (window.__manualRouteMode) {
                setTimeout(function () {
                    var hudInp = document.getElementById("inpHudRouteStop");
                    if (hudInp) hudInp.focus();
                }, 60);
            }
            setStatus(window.__manualRouteMode
                ? "🛣️ Rota Modu AKTİF: Kutudan şehir/ilçe/koordinat seçin veya doğrudan haritaya tıklayın."
                : "🛣️ Rota çizim modundan çıkıldı.");
        }
        window.__setManualRouteMode = setManualRouteMode;

        function dispatchRouteToAE(coords, stopsList, routeLabel) {
            if (!coords || coords.length < 2) {
                setStatus("Rota çizmek için en az 2 nokta gereklidir.", true);
                return;
            }
            var mode = (document.getElementById("routeModeSelect") && document.getElementById("routeModeSelect").value) || "driving";
            var strokeColor = (document.getElementById("routeStrokeColor") && document.getElementById("routeStrokeColor").value) || "#f43f5e";
            var duration = parseFloat(document.getElementById("routeDurationInput") && document.getElementById("routeDurationInput").value) || 4.0;
            var dashed = !!(document.getElementById("routeDashedCheck") && document.getElementById("routeDashedCheck").checked);
            var addHead = !!(document.getElementById("routeHeadMarkerCheck") && document.getElementById("routeHeadMarkerCheck").checked);
            var camFollow = !!(document.getElementById("routeCameraFollowCheck") && document.getElementById("routeCameraFollowCheck").checked);
            var addPins = !!(document.getElementById("routeEndpointPinsCheck") && document.getElementById("routeEndpointPinsCheck").checked);
            var headSel = document.getElementById("routeHeadStyleSelect");

            var cleanCoords = (coords.length > 900 && typeof simplifyRingRDP === "function")
                ? simplifyRingRDP(coords, 0.00035)
                : coords;

            var payload = getMapcompSettings();
            payload.routeName = routeLabel || "Manual_Route";
            payload.coordinates = cleanCoords;
            payload.maxVertices = 1200;
            payload.routeMode = mode;
            payload.strokeColor = strokeColor;
            payload.duration = duration;
            payload.dashed = dashed;
            payload.addHeadMarker = addHead;
            payload.headStyle = headSel ? headSel.value : "arrow";
            payload.cameraFollowRoute = camFollow;
            payload.advancePlayheadToEnd = true;

            setStatus("🎬 Rota After Effects sahnesine çiziliyor (" + coords.length + " nokta)...");
            callHost("drawAnimatedRoute", payload, function () {
                if (addPins && stopsList && stopsList.length >= 2) {
                    var pinsToPlace = stopsList.length <= 6
                        ? stopsList
                        : [stopsList[0], stopsList[stopsList.length - 1]];
                    pinsToPlace.forEach(function (st, idx) {
                        var pCol = idx === 0 ? "#10b981" : (idx === pinsToPlace.length - 1 ? strokeColor : "#38bdf8");
                        callHost("addGeoPinLabel", {
                            compName: payload.compName,
                            title: st.label || st.name || ("Durak " + (idx + 1)),
                            subtitle: "",
                            style: (idx === 0 || idx === pinsToPlace.length - 1) ? "radar" : "minimal",
                            color: pCol,
                            fontSize: 28,
                            lat: st.lat,
                            lon: st.lon,
                            autoCounterScale: true,
                            counterRotate: true
                        });
                    });
                }
                setStatus("✅ '" + payload.routeName + "' rotası After Effects'e çizildi!");
            });

            // Also add route to Feature Collection for re-styling / inspection
            pushUniqueFeature({
                id: "route_" + Date.now(),
                name: "Rota: " + (routeLabel || "Manuel Rota"),
                type: "ROUTE",
                lat: coords[0][1],
                lon: coords[0][0],
                zoom: map ? map.getZoom() : 7,
                polygons: [coords],
                closed: false
            });
        }

        function runRouteConnect(sendToAE) {
            // If user built a manual multi-stop route (2+ stops), prioritize it seamlessly!
            if (manualWaypoints.length >= 2) {
                recalcManualRouteGeometry(!sendToAE).then(function (coords) {
                    if (sendToAE && coords && coords.length >= 2) {
                        var rLabel = manualWaypoints.map(function (w) {
                            return (w.label || "Stop").split("(")[0].trim();
                        }).slice(0, 4).join("_to_");
                        dispatchRouteToAE(coords, manualWaypoints, rLabel);
                    }
                });
                return;
            }

            var startInpEl = document.getElementById("routeStartInput");
            var endInpEl = document.getElementById("routeEndInput");
            var startQ = (startInpEl && startInpEl.value.trim()) || "İstanbul";
            var endQ = (endInpEl && endInpEl.value.trim()) || "Ankara";
            var mode = document.getElementById("routeModeSelect").value;

            setStatus("Rota hesaplanıyor: " + startQ + " -> " + endQ + "...");
            function resolveInputOrPicked(inpEl, qText) {
                var picked = inpEl && inpEl.__pickedGeo;
                if (picked && picked.queryVal === qText) {
                    return Promise.resolve({ name: picked.name, lat: picked.lat, lon: picked.lon });
                }
                var asCoord = parseAnyCoordinateString(qText);
                if (asCoord) {
                    return Promise.resolve({ name: asCoord.name, lat: asCoord.lat, lon: asCoord.lon });
                }
                if (typeof resolveAnyPlaceDynamic === "function") {
                    return resolveAnyPlaceDynamic(qText);
                }
                return searchNominatim(qText, false).then(function (arr) {
                    return arr && arr[0] ? { name: qText, lat: parseFloat(arr[0].lat), lon: parseFloat(arr[0].lon) } : null;
                });
            }

            Promise.all([resolveInputOrPicked(startInpEl, startQ), resolveInputOrPicked(endInpEl, endQ)])
                .then(function (pair) {
                    if (!pair[0] || !pair[1]) throw new Error("Konum bulunamadı: " + startQ + " / " + endQ);
                    var stA = { lat: pair[0].lat, lon: pair[0].lon, label: pair[0].name || startQ };
                    var stB = { lat: pair[1].lat, lon: pair[1].lon, label: pair[1].name || endQ };
                    var pA = [stA.lon, stA.lat];
                    var pB = [stB.lon, stB.lat];

                    if (mode === "driving") {
                        var osrmUrl = "https://router.project-osrm.org/route/v1/driving/" +
                            pA[0] + "," + pA[1] + ";" + pB[0] + "," + pB[1] + "?overview=full&geometries=geojson";
                        return fetch(osrmUrl).then(function (r) { return r.json(); }).then(function (data) {
                            var coordsOut = [pA, pB];
                            if (data.routes && data.routes.length) {
                                var rt = data.routes[0];
                                var b = document.getElementById("routeDistanceInfo");
                                var durTxt = formatDriveDuration(rt.duration);
                                if (b) {
                                    b.textContent = "🚗 OSRM Otoyol: " + (rt.distance / 1000).toFixed(1) + " km" +
                                        (durTxt ? (" • " + durTxt) : "") + " • " + rt.geometry.coordinates.length + " nokta";
                                    b.classList.remove("hidden");
                                }
                                coordsOut = rt.geometry.coordinates;
                            }
                            return { coords: coordsOut, stops: [stA, stB] };
                        });
                    }
                    var kmDist = computeHaversineKm(pA[0], pA[1], pB[0], pB[1]);
                    var infoEl = document.getElementById("routeDistanceInfo");
                    if (infoEl) {
                        infoEl.textContent = (mode === "flight" ? "✈️ Uçuş Rotası: " : "📏 Kuş Uçuşu: ") + kmDist.toFixed(1) + " km";
                        infoEl.classList.remove("hidden");
                    }
                    if (mode === "flight") {
                        return { coords: buildParabolicFlightLegs([stA, stB]), stops: [stA, stB] };
                    }
                    return { coords: [pA, pB], stops: [stA, stB] };
                })
                .then(function (resObj) {
                    renderPreviewPolyline(resObj.coords, true);
                    if (sendToAE) {
                        dispatchRouteToAE(resObj.coords, resObj.stops, startQ + "_to_" + endQ);
                    } else {
                        setStatus("Rota önizlemesi hazır: " + startQ + " → " + endQ);
                    }
                })
                .catch(function (err) {
                    setStatus("Route Error: " + err.message, true);
                });
        }

        // Bind On-Map Route HUD & Tab Multi-Stop Controls
        var btnToggleRouteOnMap = document.getElementById("btnToggleRouteDrawMode");
        if (btnToggleRouteOnMap) {
            btnToggleRouteOnMap.addEventListener("click", function () {
                setManualRouteMode(!window.__manualRouteMode);
            });
        }
        var btnTabManualRoute = document.getElementById("btnTabStartManualRoute");
        if (btnTabManualRoute) {
            btnTabManualRoute.addEventListener("click", function () {
                setManualRouteMode(!window.__manualRouteMode);
            });
        }
        var btnCloseRh = document.getElementById("btnCloseRouteHud");
        if (btnCloseRh) {
            btnCloseRh.addEventListener("click", function () {
                setManualRouteMode(false);
                var hud = document.getElementById("manualRouteHud");
                if (hud && manualWaypoints.length === 0) hud.classList.add("hidden");
            });
        }
        var rhModeBtns = document.querySelectorAll(".gl-rh-mode");
        for (var rmi = 0; rmi < rhModeBtns.length; rmi++) {
            rhModeBtns[rmi].addEventListener("click", function () {
                var m = this.getAttribute("data-rmode") || "driving";
                syncRouteModeUI(m);
                if (manualWaypoints.length >= 2) recalcManualRouteGeometry(false);
            });
        }
        var routeModeSelEl = document.getElementById("routeModeSelect");
        if (routeModeSelEl) {
            routeModeSelEl.addEventListener("change", function () {
                syncRouteModeUI(this.value);
                if (manualWaypoints.length >= 2) recalcManualRouteGeometry(false);
            });
        }
        var routeStrokeEl = document.getElementById("routeStrokeColor");
        if (routeStrokeEl) {
            routeStrokeEl.addEventListener("input", function () {
                if (manualRouteCoords.length >= 2) renderPreviewPolyline(manualRouteCoords, false);
            });
        }
        var routeDashEl = document.getElementById("routeDashedCheck");
        if (routeDashEl) {
            routeDashEl.addEventListener("change", function () {
                if (manualRouteCoords.length >= 2) renderPreviewPolyline(manualRouteCoords, false);
            });
        }
        var btnRhUndo = document.getElementById("btnRouteUndoPoint");
        if (btnRhUndo) {
            btnRhUndo.addEventListener("click", function () {
                if (manualWaypoints.length > 0) removeManualWaypointAt(manualWaypoints.length - 1);
            });
        }
        var btnRhRev = document.getElementById("btnRouteReverse");
        if (btnRhRev) {
            btnRhRev.addEventListener("click", function () {
                if (manualWaypoints.length >= 2) {
                    manualWaypoints.reverse();
                    rebuildManualWaypointMarkers();
                    recalcManualRouteGeometry(false);
                }
            });
        }
        var btnSwapAB = document.getElementById("btnSwapRouteAB");
        if (btnSwapAB) {
            btnSwapAB.addEventListener("click", function () {
                if (manualWaypoints.length >= 2) {
                    manualWaypoints.reverse();
                    rebuildManualWaypointMarkers();
                    recalcManualRouteGeometry(false);
                } else {
                    var aEl = document.getElementById("routeStartInput");
                    var bEl = document.getElementById("routeEndInput");
                    if (aEl && bEl) {
                        var tmp = aEl.value;
                        aEl.value = bEl.value;
                        bEl.value = tmp;
                        runRouteConnect(false);
                    }
                }
            });
        }
        var btnRhClear = document.getElementById("btnRouteClearPoints");
        if (btnRhClear) {
            btnRhClear.addEventListener("click", function () {
                clearAllManualWaypoints();
                setStatus("Tüm rota durakları temizlendi.");
            });
        }
        var btnRhDraw = document.getElementById("btnRouteDrawToAE");
        if (btnRhDraw) {
            btnRhDraw.addEventListener("click", function () {
                runRouteConnect(true);
            });
        }

        // Prevent clicks/scrolls inside floating Route HUD from triggering map clicks underneath!
        var hudRootEl = document.getElementById("manualRouteHud");
        if (hudRootEl && typeof L !== "undefined" && L.DomEvent) {
            try {
                if (L.DomEvent.disableClickPropagation) L.DomEvent.disableClickPropagation(hudRootEl);
                if (L.DomEvent.disableScrollPropagation) L.DomEvent.disableScrollPropagation(hudRootEl);
            } catch (eDomStop) {}
        }

        function searchRouteStopCandidates(rawQ) {
            var q = (rawQ || "").trim();
            if (!q) return Promise.resolve([]);
            var out = [];
            var seenKeys = {};

            function pushCand(item) {
                if (!item || isNaN(item.lat) || isNaN(item.lon)) return;
                var k = item.lat.toFixed(3) + "_" + item.lon.toFixed(3) + "_" + stripTurkishAndDiacritics(item.name || "");
                if (seenKeys[k]) return;
                seenKeys[k] = true;
                out.push(item);
            }

            // 1. Direct coordinate / DMS / Google Maps URL check
            var coordHit = parseAnyCoordinateString(q);
            if (coordHit) {
                pushCand({
                    name: coordHit.name,
                    subtitle: "Enlem/Boylam Koordinatı (" + coordHit.lat.toFixed(5) + ", " + coordHit.lon.toFixed(5) + ")",
                    badge: "Koordinat",
                    isCoord: true,
                    lat: coordHit.lat,
                    lon: coordHit.lon
                });
                return Promise.resolve(out);
            }

            // 2. Instant offline 81 Turkish Provinces + World Cities prefix/substring match
            var qNorm = stripTurkishAndDiacritics(q);
            if (qNorm.length >= 2 && typeof COPILOT_KNOWLEDGE !== "undefined" && COPILOT_KNOWLEDGE.places) {
                for (var pk in COPILOT_KNOWLEDGE.places) {
                    var pkNorm = stripTurkishAndDiacritics(pk);
                    var plObj = COPILOT_KNOWLEDGE.places[pk];
                    if (pkNorm.indexOf(qNorm) === 0 || stripTurkishAndDiacritics(plObj.name).indexOf(qNorm) === 0) {
                        pushCand({
                            name: plObj.name,
                            subtitle: plObj.lat.toFixed(3) + "°N, " + plObj.lon.toFixed(3) + "°E",
                            badge: "Şehir / Bölge",
                            isCoord: false,
                            lat: plObj.lat,
                            lon: plObj.lon
                        });
                        if (out.length >= 3) break;
                    }
                }
            }

            // 3. Live MapTiler + Unbiased Nominatim (importance-ranked!) + Photon search for districts, streets, airports & POIs!
            var nomGlobalUrl = "https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=6&q=" + encodeURIComponent(q);
            var reqs = [
                searchPhotonPOI(q).catch(function () { return []; }),
                fetch(nomGlobalUrl, { headers: { "Accept-Language": (currentLang || "tr") + ",en" } })
                    .then(function (r) { return r.ok ? r.json() : []; })
                    .catch(function () { return []; })
            ];
            if (maptilerApiKey) {
                reqs.push(searchMapTilerGeocoding(q).catch(function () { return []; }));
            }

            return Promise.all(reqs).then(function (resLists) {
                var phArr = resLists[0] || [];
                var nomArr = resLists[1] || [];
                var mtArr = resLists[2] || [];

                function ingestItem(it, defaultBadge) {
                    if (!it || !it.display_name) return;
                    var rawDisp = String(it.display_name).replace(/^\[MapTiler\]\s*/i, "");
                    var tagMatch = rawDisp.match(/\[([^\]]+)\]\s*$/);
                    var rawTag = tagMatch ? tagMatch[1].toLowerCase() : (it.addresstype || it.type || "");
                    rawDisp = rawDisp.replace(/\s*\[[^\]]+\]\s*$/, "");
                    var parts = rawDisp.split(",");
                    var title = (parts[0] || q).split("(")[0].trim();
                    var sub = rawDisp.substring(title.length).replace(/^[,\s()]+|[)\s]+$/g, "");
                    var badge = defaultBadge || "Konum";
                    if (/country|ülke/i.test(rawTag)) badge = "Ülke";
                    else if (/state|province|region/i.test(rawTag)) badge = "İl / Eyalet";
                    else if (/city|town|district|county|municipality|borough/i.test(rawTag)) badge = "İlçe / Şehir";
                    else if (/suburb|neighbourhood|quarter|village/i.test(rawTag)) badge = "Mahalle / Semt";
                    else if (/aerodrome|airport/i.test(rawTag)) badge = "Havalimanı";
                    else if (/road|street|highway|motorway/i.test(rawTag)) badge = "Cadde / Yol";
                    pushCand({
                        name: title,
                        subtitle: sub || (parseFloat(it.lat).toFixed(4) + ", " + parseFloat(it.lon).toFixed(4)),
                        badge: badge,
                        isCoord: false,
                        lat: parseFloat(it.lat),
                        lon: parseFloat(it.lon)
                    });
                }

                mtArr.forEach(function (x) { ingestItem(x, "MapTiler"); });
                nomArr.forEach(function (x) { ingestItem(x, "OSM"); });
                phArr.forEach(function (x) { ingestItem(x, "Mekan"); });

                return out.slice(0, 7);
            });
        }

        function resolveSingleStopFreeText(qText) {
            var coordHit = parseAnyCoordinateString(qText);
            if (coordHit) {
                return Promise.resolve({ lat: coordHit.lat, lon: coordHit.lon, name: null, isCoord: true });
            }
            return searchRouteStopCandidates(qText).then(function (list) {
                if (list && list.length > 0) {
                    return { lat: list[0].lat, lon: list[0].lon, name: list[0].name, isCoord: !!list[0].isCoord };
                }
                if (typeof resolveAnyPlaceDynamic === "function") {
                    return resolveAnyPlaceDynamic(qText);
                }
                return null;
            });
        }

        async function submitManualStopFromInput(inpEl, dropdownEl) {
            if (!inpEl) return;
            var rawVal = inpEl.value.trim();
            if (!rawVal) return;
            if (dropdownEl) dropdownEl.classList.add("hidden");
            var hud = document.getElementById("manualRouteHud");
            if (hud) hud.classList.remove("hidden");

            // Support multi-stop chain entry e.g. "Ankara -> Bolu -> Kadıköy" or "39.92, 32.85 -> 41.01, 28.97"
            var segments = rawVal.indexOf("->") !== -1 || rawVal.indexOf("→") !== -1
                ? rawVal.split(/\s*(?:->|→)\s*/).filter(Boolean)
                : [rawVal];

            setStatus("Durak konumu çözümleniyor: " + rawVal + "...");
            var addedAny = false;
            for (var si = 0; si < segments.length; si++) {
                var pl = await resolveSingleStopFreeText(segments[si]);
                if (pl && !isNaN(pl.lat) && !isNaN(pl.lon)) {
                    // Pass null label for raw coordinates so reverseNameManualWaypoint fills street/district automatically!
                    addManualRouteWaypoint(pl.lat, pl.lon, pl.isCoord ? null : (pl.name || segments[si]), si === segments.length - 1);
                    addedAny = true;
                }
            }
            if (addedAny) {
                inpEl.value = "";
            } else {
                setStatus("Konum veya koordinat bulunamadı: " + rawVal, true);
            }
        }

        function bindRouteStopAutocomplete(inpId, dropId, modeType) {
            var inp = document.getElementById(inpId);
            var drop = document.getElementById(dropId);
            if (!inp || !drop) return;
            var debounceTimer = null;
            var currentItems = [];
            var activeIdx = -1;

            function hideDrop() {
                drop.classList.add("hidden");
                activeIdx = -1;
            }

            function selectCandidate(cand) {
                hideDrop();
                if (modeType === "add_waypoint") {
                    inp.value = "";
                    var hud = document.getElementById("manualRouteHud");
                    if (hud) hud.classList.remove("hidden");
                    addManualRouteWaypoint(cand.lat, cand.lon, cand.isCoord ? null : cand.name, true);
                } else {
                    inp.value = cand.name;
                    inp.__pickedGeo = { queryVal: cand.name, name: cand.name, lat: cand.lat, lon: cand.lon };
                    runRouteConnect(false);
                }
            }

            function renderCandidates(items) {
                currentItems = items || [];
                activeIdx = -1;
                drop.innerHTML = "";
                if (!currentItems.length) {
                    hideDrop();
                    return;
                }
                currentItems.forEach(function (cand, idx) {
                    var row = document.createElement("div");
                    row.className = "gl-route-ac-item";
                    row.innerHTML =
                        '<div class="gl-route-ac-main">' +
                            '<span class="gl-route-ac-title">' + escapeHtml(cand.name) + '</span>' +
                            '<span class="gl-route-ac-sub">' + escapeHtml(cand.subtitle || "") + '</span>' +
                        '</div>' +
                        '<span class="gl-route-ac-badge' + (cand.isCoord ? ' is-coord' : '') + '">' + escapeHtml(cand.badge || "Seç") + '</span>';
                    row.addEventListener("mousedown", function (ev) {
                        ev.preventDefault();
                        ev.stopPropagation();
                        selectCandidate(cand);
                    });
                    row.addEventListener("mouseenter", function () {
                        activeIdx = idx;
                    });
                    drop.appendChild(row);
                });
                drop.classList.remove("hidden");
            }

            inp.addEventListener("input", function () {
                var val = inp.value.trim();
                if (debounceTimer) clearTimeout(debounceTimer);
                if (val.length < 2) {
                    hideDrop();
                    return;
                }
                debounceTimer = setTimeout(function () {
                    searchRouteStopCandidates(val).then(function (items) {
                        if (document.activeElement === inp && inp.value.trim() === val) {
                            renderCandidates(items);
                        }
                    });
                }, 200);
            });

            inp.addEventListener("keydown", function (ev) {
                var rows = drop.querySelectorAll(".gl-route-ac-item");
                if (!drop.classList.contains("hidden") && rows.length > 0) {
                    if (ev.key === "ArrowDown") {
                        ev.preventDefault();
                        activeIdx = (activeIdx + 1) % rows.length;
                        for (var r1 = 0; r1 < rows.length; r1++) rows[r1].classList.toggle("active", r1 === activeIdx);
                        return;
                    }
                    if (ev.key === "ArrowUp") {
                        ev.preventDefault();
                        activeIdx = (activeIdx <= 0) ? (rows.length - 1) : (activeIdx - 1);
                        for (var r2 = 0; r2 < rows.length; r2++) rows[r2].classList.toggle("active", r2 === activeIdx);
                        return;
                    }
                    if (ev.key === "Enter" && activeIdx >= 0 && currentItems[activeIdx]) {
                        ev.preventDefault();
                        selectCandidate(currentItems[activeIdx]);
                        return;
                    }
                }
                if (ev.key === "Enter") {
                    ev.preventDefault();
                    hideDrop();
                    if (modeType === "add_waypoint") {
                        submitManualStopFromInput(inp, drop);
                    } else {
                        runRouteConnect(false);
                    }
                } else if (ev.key === "Escape") {
                    ev.stopPropagation();
                    hideDrop();
                }
            });

            inp.addEventListener("blur", function () {
                setTimeout(hideDrop, 160);
            });
        }

        // Bind autocomplete + coordinate picker to HUD input, Tab Stop input, and Origin/Destination inputs!
        bindRouteStopAutocomplete("inpHudRouteStop", "hudRouteAutocomplete", "add_waypoint");
        bindRouteStopAutocomplete("inpAddManualStopText", "tabRouteAutocomplete", "add_waypoint");
        bindRouteStopAutocomplete("routeStartInput", "routeStartAutocomplete", "endpoint");
        bindRouteStopAutocomplete("routeEndInput", "routeEndAutocomplete", "endpoint");

        var btnHudAddStop = document.getElementById("btnHudAddRouteStop");
        if (btnHudAddStop) {
            btnHudAddStop.addEventListener("click", function () {
                submitManualStopFromInput(document.getElementById("inpHudRouteStop"), document.getElementById("hudRouteAutocomplete"));
            });
        }
        var btnAddStopTxt = document.getElementById("btnAddManualStopText");
        if (btnAddStopTxt) {
            btnAddStopTxt.addEventListener("click", function () {
                submitManualStopFromInput(document.getElementById("inpAddManualStopText"), document.getElementById("tabRouteAutocomplete"));
            });
        }
        document.addEventListener("keydown", function (ev) {
            if (ev.key === "Escape" && window.__manualRouteMode) {
                setManualRouteMode(false);
            }
        });

        // Choropleth Mapcomp & Time-Series Stagger Bindings
        function interpolateHex(c1, c2, t) {
            var h1 = (c1 || "#0284c7").replace("#", "");
            var h2 = (c2 || "#ef4444").replace("#", "");
            var r1 = parseInt(h1.substring(0, 2), 16) || 0, g1 = parseInt(h1.substring(2, 4), 16) || 0, b1 = parseInt(h1.substring(4, 6), 16) || 0;
            var r2 = parseInt(h2.substring(0, 2), 16) || 255, g2 = parseInt(h2.substring(2, 4), 16) || 68, b2 = parseInt(h2.substring(4, 6), 16) || 68;
            var r = Math.round(r1 + (r2 - r1) * t);
            var g = Math.round(g1 + (g2 - g1) * t);
            var b = Math.round(b1 + (b2 - b1) * t);
            return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
        }

        var btnChoropleth = document.getElementById("btnDrawChoropleth");
        if (btnChoropleth) {
            btnChoropleth.addEventListener("click", function () {
                var polyFeats = featureCollection.filter(function (f) { return f.polygons && f.polygons.length > 0; });
                if (!polyFeats.length) {
                    setStatus("Choropleth haritası için önce birkaç ülke/il poligonu indirin.", true);
                    return;
                }
                var cLow = document.getElementById("choroColorLow").value || "#0284c7";
                var cHigh = document.getElementById("choroColorHigh").value || "#ef4444";
                polyFeats.forEach(function (f, idx) {
                    var t = polyFeats.length > 1 ? (idx / (polyFeats.length - 1)) : 0.5;
                    var gradColor = interpolateHex(cLow, cHigh, t);
                    drawFeatureInAE(f, gradColor);
                });
                setStatus("🌡️ Choropleth harita renklendirmesi (" + polyFeats.length + " bölge) AE'ye aktarıldı!");
            });
        }

        var btnStagger = document.getElementById("btnStaggerTimeSeries");
        if (btnStagger) {
            btnStagger.addEventListener("click", function () {
                var settings = getMapcompSettings();
                settings.stepSec = parseFloat(document.getElementById("inpTimeSeriesStep").value) || 0.4;
                callHost("staggerMapFeatureLayers", settings);
            });
        }

        // Map Imagery Colorizer, Watermask & 3D Atmosphere/DOF Bindings
        var btnColorizer = document.getElementById("btnApplyMapColorizer");
        if (btnColorizer) {
            btnColorizer.addEventListener("click", function () {
                var settings = getMapcompSettings();
                settings.waterColor = document.getElementById("themeWaterColor").value || "#081426";
                settings.landColor = document.getElementById("themeLandColor").value || "#1e293b";
                settings.highlightColor = document.getElementById("themeHighlightColor").value || "#38bdf8";
                callHost("applyMapColorizerTheme", settings);
            });
        }

        var btnWatermask = document.getElementById("btnAddWatermask");
        if (btnWatermask) {
            btnWatermask.addEventListener("click", function () {
                callHost("createWatermaskLayer", getMapcompSettings());
            });
        }

        var btnAtmosDOF = document.getElementById("btnApplyAtmosphereDOF");
        if (btnAtmosDOF) {
            btnAtmosDOF.addEventListener("click", function () {
                callHost("applyMapAtmosphereAndDOF", getMapcompSettings());
            });
        }

        // 2-Point Georeference Image / Layer Binding
        var btnGeoref = document.getElementById("btnGeoreferenceLayer");
        if (btnGeoref) {
            btnGeoref.addEventListener("click", function () {
                var p1Str = (document.getElementById("inpGeoPoint1").value || "41.05, 28.95").split(",");
                var p2Str = (document.getElementById("inpGeoPoint2").value || "40.98, 29.08").split(",");
                var settings = getMapcompSettings();
                settings.lat1 = parseFloat(p1Str[0]) || 41.05;
                settings.lon1 = parseFloat(p1Str[1]) || 28.95;
                settings.lat2 = parseFloat(p2Str[0]) || 40.98;
                settings.lon2 = parseFloat(p2Str[1]) || 29.08;
                callHost("georeferenceSelectedLayer", settings);
            });
        }

        document.getElementById("btnCalcRoutePreview").addEventListener("click", function () {
            runRouteConnect(false);
        });
        document.getElementById("btnSendRouteToAE").addEventListener("click", function () {
            runRouteConnect(true);
        });

        document.getElementById("btnAnimateCameraFlyTo").addEventListener("click", function () {
            var fromQ = document.getElementById("camFromInput").value.trim() || "İstanbul";
            var toQ = document.getElementById("camToInput").value.trim() || "Antalya";
            Promise.all([searchNominatim(fromQ, false), searchNominatim(toQ, false)])
                .then(function (pair) {
                    if (!pair[0].length || !pair[1].length) throw new Error("Konum bulunamadı.");
                    var payload = getMapcompSettings();
                    payload.fromLat = parseFloat(pair[0][0].lat);
                    payload.fromLon = parseFloat(pair[0][0].lon);
                    payload.toLat = parseFloat(pair[1][0].lat);
                    payload.toLon = parseFloat(pair[1][0].lon);
                    payload.duration = parseFloat(document.getElementById("camDurationInput").value) || 4.0;
                    callHost("animateCameraFlyTo", payload);
                })
                .catch(function (err) {
                    setStatus("Fly-To Error: " + err.message, true);
                });
        });

        document.getElementById("btnGenerate3DTerrain").addEventListener("click", function () {
            var bounds = map.getBounds();
            var gridCount = parseInt(document.getElementById("terrainGridDensity").value, 10) || 7;
            var exaggeration = parseFloat(document.getElementById("terrainExaggeration").value) || 2.5;
            var lats = [], lons = [];
            var s = bounds.getSouth(), n = bounds.getNorth(), w = bounds.getWest(), e = bounds.getEast();
            for (var r = 0; r < gridCount; r++) {
                for (var c = 0; c < gridCount; c++) {
                    lats.push((s + (r / (gridCount - 1)) * (n - s)).toFixed(4));
                    lons.push((w + (c / (gridCount - 1)) * (e - w)).toFixed(4));
                }
            }
            setStatus("Fetching Open-Meteo DEM Elevation (" + lats.length + " samples)...");
            fetch("https://api.open-meteo.com/v1/elevation?latitude=" + lats.join(",") + "&longitude=" + lons.join(","))
                .then(function (res) { return res.json(); })
                .then(function (data) {
                    var elevs = data.elevation || [];
                    var samples = [];
                    for (var i = 0; i < lats.length; i++) {
                        samples.push({ lat: parseFloat(lats[i]), lon: parseFloat(lons[i]), elevation: elevs[i] || 200 });
                    }
                    var payload = getMapcompSettings();
                    payload.samples = samples;
                    payload.exaggeration = exaggeration;
                    callHost("create3DTerrainMesh", payload);
                });
        });

        document.getElementById("btnCreateDataChart").addEventListener("click", function () {
            var lines = document.getElementById("dataChartTextarea").value.trim().split("\n");
            var items = [];
            lines.forEach(function (ln) {
                var p = ln.split(",");
                if (p.length >= 4) {
                    items.push({ name: p[0].trim(), lat: parseFloat(p[1]), lon: parseFloat(p[2]), value: parseFloat(p[3]), color: (p[4] || "#38bdf8").trim() });
                }
            });
            var payload = getMapcompSettings();
            payload.items = items;
            callHost("createGeoDataChart", payload);
        });

        // 3D Terrain Mode (Full-Panel Interactive WebGL DEM + AE Hillshade/Displacement Rig)
        var terrariumProvider = {
            name: "AWS Terrarium DEM",
            url: "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png",
            subdomains: ["a"]
        };

        var terrain3DState = {
            active: false,
            rafId: 0,
            yaw: 0.35,
            pitch: 0.72,
            dist: 2.35,
            exag: 2.5,
            sunAzimuth: 315,
            lastPackage: null
        };

        function buildTerrariumTerrainPackage(lat, lon, rawZoom, provider, halfCols, halfRows, featherHillshade) {
            halfCols = (halfCols !== undefined) ? halfCols : 1;
            halfRows = (halfRows !== undefined) ? halfRows : 1;
            var cols = halfCols * 2 + 1;
            var rows = halfRows * 2 + 1;
            var pxW = cols * 256;
            var pxH = rows * 256;

            var z = Math.min(13, Math.max(4, Math.round(rawZoom)));
            var n = Math.pow(2, z);
            var cx = Math.floor((lon + 180.0) / 360.0 * n);
            var latRad = lat * Math.PI / 180.0;
            var cy = Math.floor((1.0 - Math.log(Math.tan(latRad) + 1.0 / Math.cos(latRad)) / Math.PI) / 2.0 * n);
            var centerCoord = tileXYToCenterLatLon(cx, cy, z);

            var demCanvas = document.createElement("canvas");
            demCanvas.width = pxW;
            demCanvas.height = pxH;
            var demCtx = demCanvas.getContext("2d");

            var texCanvas = document.createElement("canvas");
            texCanvas.width = pxW;
            texCanvas.height = pxH;
            var texCtx = texCanvas.getContext("2d");
            texCtx.fillStyle = "#0b1120";
            texCtx.fillRect(0, 0, pxW, pxH);

            var jobs = [];
            for (var dx = -halfCols; dx <= halfCols; dx++) {
                for (var dy = -halfRows; dy <= halfRows; dy++) {
                    (function (ox, oy) {
                        var ty = cy + oy;
                        if (ty < 0 || ty >= n) return;
                        var tx = ((cx + ox) % n + n) % n;
                        var destX = (ox + halfCols) * 256;
                        var destY = (oy + halfRows) * 256;

                        jobs.push(fetchTileImageWithRetry(terrariumProvider, z, tx, ty, 2).then(function (res) {
                            if (res && res.img) {
                                demCtx.drawImage(res.img, res.sx, res.sy, res.sw, res.sh, destX, destY, 256, 256);
                            }
                        }));
                        jobs.push(fetchTileImageWithRetry(provider, z, tx, ty, 2).then(function (res) {
                            if (res && res.img) {
                                texCtx.drawImage(res.img, res.sx, res.sy, res.sw, res.sh, destX, destY, 256, 256);
                            }
                        }));
                    })(dx, dy);
                }
            }

            return Promise.all(jobs).then(function () {
                var demData = demCtx.getImageData(0, 0, pxW, pxH).data;
                var gridW = halfCols > 1 ? 192 : 96;
                var gridH = halfRows > 1 ? 144 : 96;
                var elevs = new Float32Array(gridW * gridH);
                var minE = 99999;
                var maxE = -99999;

                for (var r = 0; r < gridH; r++) {
                    var py = Math.min(pxH - 1, Math.floor((r / (gridH - 1)) * (pxH - 1)));
                    for (var c = 0; c < gridW; c++) {
                        var px = Math.min(pxW - 1, Math.floor((c / (gridW - 1)) * (pxW - 1)));
                        var idx = (py * pxW + px) * 4;
                        var R = demData[idx];
                        var G = demData[idx + 1];
                        var B = demData[idx + 2];
                        var elev = (R * 256.0 + G + B / 256.0) - 32768.0;
                        if (elev < -500 || elev > 9000) elev = 0;
                        elevs[r * gridW + c] = elev;
                        if (elev < minE) minE = elev;
                        if (elev > maxE) maxE = elev;
                    }
                }
                if (maxE <= minE + 10) maxE = minE + 500;

                // Build exact pxW x pxH Grayscale Heightmap & 3D Sun-Lit Hillshade canvases for AE
                var hmSmall = document.createElement("canvas");
                hmSmall.width = gridW;
                hmSmall.height = gridH;
                var hmSCtx = hmSmall.getContext("2d");
                var hmImg = hmSCtx.createImageData(gridW, gridH);

                var hsSmall = document.createElement("canvas");
                hsSmall.width = gridW;
                hsSmall.height = gridH;
                var hsSCtx = hsSmall.getContext("2d");
                var hsImg = hsSCtx.createImageData(gridW, gridH);

                var span = maxE - minE;
                var sunRad = (terrain3DState.sunAzimuth || 315) * Math.PI / 180.0;
                var sunX = Math.sin(sunRad) * 0.82;
                var sunY = -Math.cos(sunRad) * 0.82;
                var sunZ = 0.57;

                for (var rr = 0; rr < gridH; rr++) {
                    for (var cc = 0; cc < gridW; cc++) {
                        var i = rr * gridW + cc;
                        var v = elevs[i];
                        var norm = Math.max(0, Math.min(255, Math.round(((v - minE) / span) * 255)));
                        hmImg.data[i * 4] = norm;
                        hmImg.data[i * 4 + 1] = norm;
                        hmImg.data[i * 4 + 2] = norm;
                        hmImg.data[i * 4 + 3] = 255;

                        var cL = elevs[rr * gridW + Math.max(0, cc - 1)];
                        var cR = elevs[rr * gridW + Math.min(gridW - 1, cc + 1)];
                        var cU = elevs[Math.max(0, rr - 1) * gridW + cc];
                        var cD = elevs[Math.min(gridH - 1, rr + 1) * gridW + cc];
                        var dzx = ((cR - cL) / span) * 16.0;
                        var dzy = ((cD - cU) / span) * 16.0;
                        var nx = -dzx, ny = -dzy, nz = 1.0;
                        var len = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1.0;
                        // Neutral mid-gray (128) for flat terrain so Soft Light never washes out plains/sea
                        var dot = ((nx / len) * sunX + (ny / len) * sunY + (nz / len) * sunZ);
                        var flatDot = sunZ; // 0.57 when flat
                        var shade = Math.max(20, Math.min(245, Math.round(128 + (dot - flatDot) * 260)));
                        hsImg.data[i * 4] = shade;
                        hsImg.data[i * 4 + 1] = shade;
                        hsImg.data[i * 4 + 2] = shade;
                        hsImg.data[i * 4 + 3] = 255;
                    }
                }
                hmSCtx.putImageData(hmImg, 0, 0);
                hsSCtx.putImageData(hsImg, 0, 0);

                var hmHi = document.createElement("canvas");
                hmHi.width = pxW;
                hmHi.height = pxH;
                var hmHCtx = hmHi.getContext("2d");
                hmHCtx.imageSmoothingEnabled = true;
                hmHCtx.imageSmoothingQuality = "high";
                hmHCtx.drawImage(hmSmall, 0, 0, pxW, pxH);

                var hsHi = document.createElement("canvas");
                hsHi.width = pxW;
                hsHi.height = pxH;
                var hsHCtx = hsHi.getContext("2d");
                hsHCtx.imageSmoothingEnabled = true;
                hsHCtx.imageSmoothingQuality = "high";
                hsHCtx.drawImage(hsSmall, 0, 0, pxW, pxH);

                if (featherHillshade) {
                    // Feather outer 140px toward neutral mid-gray (128,128,128) so Soft Light has ZERO hard edges when zooming out!
                    var fSz = 140;
                    var gT = hsHCtx.createLinearGradient(0, 0, 0, fSz);
                    gT.addColorStop(0, "rgba(128,128,128,1)");
                    gT.addColorStop(1, "rgba(128,128,128,0)");
                    hsHCtx.fillStyle = gT;
                    hsHCtx.fillRect(0, 0, pxW, fSz);

                    var gB = hsHCtx.createLinearGradient(0, pxH, 0, pxH - fSz);
                    gB.addColorStop(0, "rgba(128,128,128,1)");
                    gB.addColorStop(1, "rgba(128,128,128,0)");
                    hsHCtx.fillStyle = gB;
                    hsHCtx.fillRect(0, pxH - fSz, pxW, fSz);

                    var gL = hsHCtx.createLinearGradient(0, 0, fSz, 0);
                    gL.addColorStop(0, "rgba(128,128,128,1)");
                    gL.addColorStop(1, "rgba(128,128,128,0)");
                    hsHCtx.fillStyle = gL;
                    hsHCtx.fillRect(0, 0, fSz, pxH);

                    var gR = hsHCtx.createLinearGradient(pxW, 0, pxW - fSz, 0);
                    gR.addColorStop(0, "rgba(128,128,128,1)");
                    gR.addColorStop(1, "rgba(128,128,128,0)");
                    hsHCtx.fillStyle = gR;
                    hsHCtx.fillRect(pxW - fSz, 0, fSz, pxH);
                }

                return {
                    z: z,
                    centerLat: centerCoord.lat,
                    centerLon: centerCoord.lon,
                    gridN: gridW,
                    elevs: elevs,
                    minE: minE,
                    maxE: maxE,
                    texCanvas: texCanvas,
                    hmCanvas: hmHi,
                    hsCanvas: hsHi
                };
            });
        }

        function startWebGLTerrainLoop(pkg) {
            var canvas = document.getElementById("terrain3DCanvas");
            if (!canvas) return;
            var gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
            if (!gl) {
                var st = document.getElementById("terrain3DStatus");
                if (st) st.textContent = "WebGL desteklenmiyor; AE'ye 3D Aktar'ı kullanın.";
                return;
            }

            if (terrain3DState.rafId) {
                cancelAnimationFrame(terrain3DState.rafId);
                terrain3DState.rafId = 0;
            }

            var vsSrc = [
                "attribute vec3 aPos;",
                "attribute vec2 aUv;",
                "attribute vec3 aNorm;",
                "uniform mat4 uMvp;",
                "uniform float uExag;",
                "varying vec2 vUv;",
                "varying vec3 vNorm;",
                "void main() {",
                "  vec3 p = vec3(aPos.x, aPos.y * uExag, aPos.z);",
                "  gl_Position = uMvp * vec4(p, 1.0);",
                "  vUv = aUv;",
                "  vNorm = normalize(vec3(aNorm.x * uExag, aNorm.y, aNorm.z * uExag));",
                "}"
            ].join("\n");

            var fsSrc = [
                "precision mediump float;",
                "uniform sampler2D uTex;",
                "uniform vec3 uSunDir;",
                "varying vec2 vUv;",
                "varying vec3 vNorm;",
                "void main() {",
                "  vec4 col = texture2D(uTex, vUv);",
                "  vec3 sun = normalize(uSunDir);",
                "  float diff = clamp(dot(normalize(vNorm), sun), 0.0, 1.0);",
                "  float light = 0.52 + diff * 0.65;",
                "  gl_FragColor = vec4(col.rgb * light, 1.0);",
                "}"
            ].join("\n");

            function compileShader(type, src) {
                var sh = gl.createShader(type);
                gl.shaderSource(sh, src);
                gl.compileShader(sh);
                return sh;
            }

            var prog = gl.createProgram();
            gl.attachShader(prog, compileShader(gl.VERTEX_SHADER, vsSrc));
            gl.attachShader(prog, compileShader(gl.FRAGMENT_SHADER, fsSrc));
            gl.linkProgram(prog);
            gl.useProgram(prog);

            var N = pkg.gridN;
            var span = Math.max(100, pkg.maxE - pkg.minE);
            var positions = new Float32Array(N * N * 3);
            var uvs = new Float32Array(N * N * 2);
            var normals = new Float32Array(N * N * 3);
            var indices = [];

            for (var r = 0; r < N; r++) {
                for (var c = 0; c < N; c++) {
                    var i = r * N + c;
                    var u = c / (N - 1);
                    var v = r / (N - 1);
                    var h = ((pkg.elevs[i] - pkg.minE) / span) * 0.18;
                    positions[i * 3] = (u - 0.5) * 2.4;
                    positions[i * 3 + 1] = h;
                    positions[i * 3 + 2] = (v - 0.5) * 2.4;

                    uvs[i * 2] = u;
                    uvs[i * 2 + 1] = v;

                    var hL = ((pkg.elevs[r * N + Math.max(0, c - 1)] - pkg.minE) / span) * 0.18;
                    var hR = ((pkg.elevs[r * N + Math.min(N - 1, c + 1)] - pkg.minE) / span) * 0.18;
                    var hU = ((pkg.elevs[Math.max(0, r - 1) * N + c] - pkg.minE) / span) * 0.18;
                    var hD = ((pkg.elevs[Math.min(N - 1, r + 1) * N + c] - pkg.minE) / span) * 0.18;
                    var step = 2.4 / (N - 1);
                    normals[i * 3] = (hL - hR) / (2 * step);
                    normals[i * 3 + 1] = 1.0;
                    normals[i * 3 + 2] = (hU - hD) / (2 * step);
                }
            }

            for (var rr = 0; rr < N - 1; rr++) {
                for (var cc = 0; cc < N - 1; cc++) {
                    var a = rr * N + cc;
                    var b = a + 1;
                    var d = (rr + 1) * N + cc;
                    var e = d + 1;
                    indices.push(a, d, b, b, d, e);
                }
            }

            function bindAttr(name, data, size) {
                var buf = gl.createBuffer();
                gl.bindBuffer(gl.ARRAY_BUFFER, buf);
                gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
                var loc = gl.getAttribLocation(prog, name);
                gl.enableVertexAttribArray(loc);
                gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
            }

            bindAttr("aPos", positions, 3);
            bindAttr("aUv", uvs, 2);
            bindAttr("aNorm", normals, 3);

            var ibo = gl.createBuffer();
            gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
            gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);

            var tex = gl.createTexture();
            gl.bindTexture(gl.TEXTURE_2D, tex);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pkg.texCanvas);

            var uMvp = gl.getUniformLocation(prog, "uMvp");
            var uExag = gl.getUniformLocation(prog, "uExag");
            var uSunDir = gl.getUniformLocation(prog, "uSunDir");

            function mat4Perspective(fov, aspect, near, far) {
                var f = 1.0 / Math.tan(fov / 2);
                var nf = 1 / (near - far);
                return [
                    f / aspect, 0, 0, 0,
                    0, f, 0, 0,
                    0, 0, (far + near) * nf, -1,
                    0, 0, (2 * far * near) * nf, 0
                ];
            }

            function mat4Mul(a, b) {
                var out = new Float32Array(16);
                for (var col = 0; col < 4; col++) {
                    for (var row = 0; row < 4; row++) {
                        out[col * 4 + row] =
                            a[0 * 4 + row] * b[col * 4 + 0] +
                            a[1 * 4 + row] * b[col * 4 + 1] +
                            a[2 * 4 + row] * b[col * 4 + 2] +
                            a[3 * 4 + row] * b[col * 4 + 3];
                    }
                }
                return out;
            }

            function renderFrame() {
                if (!terrain3DState.active) return;
                var dpr = window.devicePixelRatio || 1;
                var w = Math.max(100, Math.round(canvas.clientWidth * dpr));
                var h = Math.max(100, Math.round(canvas.clientHeight * dpr));
                if (canvas.width !== w || canvas.height !== h) {
                    canvas.width = w;
                    canvas.height = h;
                }
                gl.viewport(0, 0, w, h);
                gl.enable(gl.DEPTH_TEST);
                gl.clearColor(0.025, 0.04, 0.08, 1.0);
                gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

                var proj = mat4Perspective(45 * Math.PI / 180, w / h, 0.05, 50.0);
                var cy = Math.cos(terrain3DState.yaw), sy = Math.sin(terrain3DState.yaw);
                var cp = Math.cos(terrain3DState.pitch), sp = Math.sin(terrain3DState.pitch);
                var rotY = [cy, 0, -sy, 0, 0, 1, 0, 0, sy, 0, cy, 0, 0, 0, 0, 1];
                var rotX = [1, 0, 0, 0, 0, cp, sp, 0, 0, -sp, cp, 0, 0, 0, 0, 1];
                var trans = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, -0.08, -terrain3DState.dist, 1];
                var mvp = mat4Mul(proj, mat4Mul(trans, mat4Mul(rotX, rotY)));

                gl.uniformMatrix4fv(uMvp, false, mvp);
                gl.uniform1f(uExag, terrain3DState.exag);
                var sRad = (terrain3DState.sunAzimuth || 315) * Math.PI / 180.0;
                if (uSunDir) gl.uniform3f(uSunDir, Math.sin(sRad), 0.75, -Math.cos(sRad));
                gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);

                terrain3DState.rafId = requestAnimationFrame(renderFrame);
            }

            terrain3DState.rafId = requestAnimationFrame(renderFrame);
        }

        function openInteractive3DMode() {
            var overlay = document.getElementById("terrain3DModalOverlay");
            var stLbl = document.getElementById("terrain3DStatus");
            if (!overlay) return;
            overlay.classList.remove("hidden");
            terrain3DState.active = true;
            if (stLbl) stLbl.textContent = "SRTM 3D Yükleniyor...";

            var c = map.getCenter();
            var z = map.getZoom();
            var provKey = document.getElementById("tileProviderSelect").value || "esri_sat";
            var prov = TILE_PROVIDERS[provKey] || TILE_PROVIDERS.esri_sat;

            buildTerrariumTerrainPackage(c.lat, c.lng, z, prov)
                .then(function (pkg) {
                    terrain3DState.lastPackage = pkg;
                    if (stLbl) {
                        stLbl.textContent = "Z" + pkg.z + " • " + Math.round(pkg.minE) + "m – " + Math.round(pkg.maxE) + "m";
                    }
                    startWebGLTerrainLoop(pkg);
                })
                .catch(function (err) {
                    if (stLbl) stLbl.textContent = "Hata: " + err.message;
                });
        }

        function closeInteractive3DMode() {
            var overlay = document.getElementById("terrain3DModalOverlay");
            terrain3DState.active = false;
            if (terrain3DState.rafId) {
                cancelAnimationFrame(terrain3DState.rafId);
                terrain3DState.rafId = 0;
            }
            if (overlay) overlay.classList.add("hidden");
        }

        var canvas3D = document.getElementById("terrain3DCanvas");
        if (canvas3D) {
            var drag3D = false, last3DX = 0, last3DY = 0;
            canvas3D.addEventListener("mousedown", function (ev) {
                drag3D = true;
                last3DX = ev.clientX;
                last3DY = ev.clientY;
            });
            window.addEventListener("mousemove", function (ev) {
                if (!drag3D || !terrain3DState.active) return;
                terrain3DState.yaw += (ev.clientX - last3DX) * 0.008;
                terrain3DState.pitch = Math.max(0.18, Math.min(1.45, terrain3DState.pitch + (ev.clientY - last3DY) * 0.008));
                last3DX = ev.clientX;
                last3DY = ev.clientY;
            });
            window.addEventListener("mouseup", function () { drag3D = false; });
            canvas3D.addEventListener("wheel", function (ev) {
                ev.preventDefault();
                terrain3DState.dist = Math.max(1.0, Math.min(5.0, terrain3DState.dist + ev.deltaY * 0.002));
            }, { passive: false });
        }

        var btnEnter3DTop = document.getElementById("btnToggle3DMode");
        if (btnEnter3DTop) btnEnter3DTop.addEventListener("click", openInteractive3DMode);
        var btnEnter3DTab = document.getElementById("btnTabEnter3DMode");
        if (btnEnter3DTab) btnEnter3DTab.addEventListener("click", openInteractive3DMode);
        var btnExit3D = document.getElementById("btnExit3DMode");
        if (btnExit3D) btnExit3D.addEventListener("click", closeInteractive3DMode);

        var inpExag3D = document.getElementById("inp3DExagSlider");
        if (inpExag3D) {
            inpExag3D.addEventListener("input", function () {
                var val = parseFloat(this.value) || 2.5;
                terrain3DState.exag = val;
                var lbl = document.getElementById("lbl3DExagVal");
                if (lbl) lbl.textContent = val.toFixed(1) + "x";
            });
        }

        var inpSun3D = document.getElementById("inp3DSunSlider");
        if (inpSun3D) {
            inpSun3D.addEventListener("input", function () {
                var deg = parseFloat(this.value) || 315;
                terrain3DState.sunAzimuth = deg;
                var lbl = document.getElementById("lbl3DSunVal");
                if (lbl) lbl.textContent = Math.round(deg) + "°";
            });
        }

        var btn3DKey = document.getElementById("btn3DAddKeyframe");
        if (btn3DKey) {
            btn3DKey.addEventListener("click", function () {
                // Convert WebGL 3D orbit angles into AE Mapcomp Pitch (0..60) & Bearing (-180..180)
                var aePitch = Math.max(0, Math.min(60, Math.round(90 - (terrain3DState.pitch * 180 / Math.PI))));
                var aeBearing = Math.round((terrain3DState.yaw * 180 / Math.PI) % 360);
                if (aeBearing > 180) aeBearing -= 360;
                if (aeBearing < -180) aeBearing += 360;
                var zoomDelta = Math.log(2.35 / Math.max(0.8, terrain3DState.dist)) / Math.LN2;

                document.getElementById("inpViewPitch").value = aePitch;
                document.getElementById("inpViewBearing").value = aeBearing;
                var badge = document.getElementById("lblTiltBadge");
                if (badge) badge.textContent = aePitch + "\u00b0 Tilt";
                updateMapPerspectivePreview();

                var payload = getMapcompSettings();
                payload.zoom = Math.min(18.5, Math.max(2.8, payload.zoom + zoomDelta));
                payload.setKeyframe = true;
                callHost("setMapcompViewKeyframe", payload, function () {
                    var stLbl = document.getElementById("terrain3DStatus");
                    if (stLbl) stLbl.textContent = "◆ 3D Keyframe eklendi (Pitch " + aePitch + "°, Bearing " + aeBearing + "°)";
                });
            });
        }

        function exportTerrainPackageToAE(pkg, exagVal, horizonPkg) {
            if (typeof window.require !== "function") {
                setStatus("3D DEM oluşturuldu (Min: " + Math.round(pkg.minE) + "m, Max: " + Math.round(pkg.maxE) + "m).");
                return;
            }
            var fs = window.require("fs");
            var path = window.require("path");
            var os = window.require("os");
            var dir = path.join(os.tmpdir(), "GeoMotion_Heightmaps");
            if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
            var ts = Date.now();
            var hmPath = path.join(dir, "Heightmap_DEM_" + ts + ".png");
            var hsPath = path.join(dir, "Hillshade_3D_" + ts + ".png");
            fs.writeFileSync(hmPath, Buffer.from(pkg.hmCanvas.toDataURL("image/png").replace(/^data:image\/png;base64,/, ""), "base64"));
            fs.writeFileSync(hsPath, Buffer.from(pkg.hsCanvas.toDataURL("image/png").replace(/^data:image\/png;base64,/, ""), "base64"));

            var animChk = document.getElementById("chk3DAnimateRelief");
            var payload = getMapcompSettings();
            payload.filePath = hmPath;
            payload.hillshadePath = hsPath;
            payload.tileZoom = pkg.z;
            payload.centerLat = pkg.centerLat;
            payload.centerLon = pkg.centerLon;
            if (horizonPkg) {
                var hsHorPath = path.join(dir, "Hillshade_Horizon_" + ts + ".png");
                fs.writeFileSync(hsHorPath, Buffer.from(horizonPkg.hsCanvas.toDataURL("image/png").replace(/^data:image\/png;base64,/, ""), "base64"));
                payload.horizonHillshadePath = hsHorPath;
                payload.horizonZoom = horizonPkg.z;
                payload.horizonLat = horizonPkg.centerLat;
                payload.horizonLon = horizonPkg.centerLon;
            }
            payload.exaggeration = exagVal || 2.5;
            payload.animateRelief = animChk ? animChk.checked : true;
            callHost("importHeightmapAnd3DRig", payload);
        }

        function buildAndExportMultiZoom3D(exagVal, onDone) {
            var c = map.getCenter();
            var settings = getMapcompSettings();
            var baseZ = Math.min(13, Math.max(4, Math.round(settings.zoom || map.getZoom())));
            var horizonZ = Math.max(4, baseZ - 3);
            var provKey = document.getElementById("tileProviderSelect").value || "esri_sat";
            var prov = TILE_PROVIDERS[provKey] || TILE_PROVIDERS.esri_sat;

            var jobs = [buildTerrariumTerrainPackage(c.lat, c.lng, baseZ, prov, 4, 3, horizonZ < baseZ)];
            if (horizonZ < baseZ) {
                jobs.push(buildTerrariumTerrainPackage(c.lat, c.lng, horizonZ, prov, 4, 3, true));
            }
            return Promise.all(jobs).then(function (pkgs) {
                exportTerrainPackageToAE(pkgs[0], exagVal, pkgs[1] || null);
                if (typeof onDone === "function") onDone();
            });
        }

        var btnSend3DAE = document.getElementById("btnSend3DToAE");
        if (btnSend3DAE) {
            btnSend3DAE.addEventListener("click", function () {
                var stLbl = document.getElementById("terrain3DStatus");
                if (stLbl) stLbl.textContent = "Çoklu-Zoom 3D Rölyef AE'ye hazırlanıyor...";
                buildAndExportMultiZoom3D(terrain3DState.exag, closeInteractive3DMode);
            });
        }

        // 3D Landscape Heightmap & Hillshade Rig (Tab 5 button)
        var btnHeightmapRig = document.getElementById("btnExportHeightmapRig");
        if (btnHeightmapRig) {
            btnHeightmapRig.addEventListener("click", function () {
                var exag = parseFloat(document.getElementById("terrainExaggeration").value) || 2.5;
                setStatus("🗻 Çoklu-Zoom SRTM DEM üzerinden tüm bölge & ufuk için 3D Hillshade + Heightmap oluşturuluyor...");
                buildAndExportMultiZoom3D(exag).catch(function (err) {
                    setStatus("Heightmap DEM hatası: " + err.message, true);
                });
            });
        }

        // Custom TMS/XYZ Server Profiles & Cache Manager Bindings
        var btnAddCustomSrv = document.getElementById("btnAddCustomTileServer");
        if (btnAddCustomSrv) {
            btnAddCustomSrv.addEventListener("click", function () {
                var srvName = (document.getElementById("inpCustomTileName").value || "Custom TMS").trim();
                var srvUrl = (document.getElementById("inpCustomTileUrl").value || "").trim();
                if (!srvUrl || srvUrl.indexOf("{z}") === -1) {
                    setStatus("Lütfen {z}/{x}/{y} içeren geçerli bir TMS/XYZ URL şablonu girin.", true);
                    return;
                }
                var customKey = "custom_" + Date.now();
                TILE_PROVIDERS[customKey] = {
                    name: srvName,
                    url: srvUrl,
                    subdomains: "abc"
                };
                var sel = document.getElementById("tileProviderSelect");
                if (sel) {
                    var opt = document.createElement("option");
                    opt.value = customKey;
                    opt.textContent = srvName + " (Custom TMS)";
                    sel.appendChild(opt);
                    sel.value = customKey;
                }
                switchTileProvider(customKey);
                setStatus("🌐 Özel Harita Sunucusu eklendi ve etkinleştirildi: " + srvName);
            });
        }

        var btnExportSrv = document.getElementById("btnExportServerProfiles");
        if (btnExportSrv) {
            btnExportSrv.addEventListener("click", function () {
                if (typeof window.require === "function") {
                    var fs = window.require("fs");
                    var path = window.require("path");
                    var os = window.require("os");
                    var outPath = path.join(os.homedir(), "Desktop", "GeoMotion_TileServers_Backup.json");
                    fs.writeFileSync(outPath, JSON.stringify(TILE_PROVIDERS, null, 2), "utf8");
                    setStatus("💾 Sunucu profilleri Masaüstüne dışa aktarıldı: GeoMotion_TileServers_Backup.json");
                } else {
                    setStatus("Sunucu profilleri panoya hazırlandı.");
                }
            });
        }

        var btnClearCache = document.getElementById("btnClearTileCache");
        if (btnClearCache) {
            btnClearCache.addEventListener("click", function () {
                if (typeof window.require === "function") {
                    try {
                        var fs = window.require("fs");
                        var path = window.require("path");
                        var os = window.require("os");
                        var tmp = os.tmpdir();
                        var entries = fs.readdirSync(tmp);
                        var removed = 0;
                        entries.forEach(function (name) {
                            if (name.indexOf("GeoMotion_") === 0 || name.indexOf("OpenGeoLayers_") === 0) {
                                var full = path.join(tmp, name);
                                fs.rmSync(full, { recursive: true, force: true });
                                removed++;
                            }
                        });
                        setStatus("🧹 Harita Önbelleği temizlendi (" + removed + " geçici atlas klasörü silindi).");
                    } catch (e) {
                        setStatus("Önbellek temizleme: " + e.message, true);
                    }
                } else {
                    setStatus("🧹 Tarayıcı harita önbelleği sıfırlandı.");
                }
            });
        }

        // Language Switcher Button
        var btnLang = document.getElementById("btnToggleLanguage");
        if (btnLang) {
            btnLang.addEventListener("click", function () {
                setLanguage(currentLang === "tr" ? "en" : "tr");
            });
        }

        // Visual Map Style Modal Bindings
        var btnOpenModal = document.getElementById("btnOpenMapStyleModal");
        if (btnOpenModal) {
            btnOpenModal.addEventListener("click", openMapStyleModal);
        }

        var btnCloseModal = document.getElementById("btnCloseMapStyleModal");
        if (btnCloseModal) {
            btnCloseModal.addEventListener("click", closeMapStyleModal);
        }

        var mapModalBackdrop = document.getElementById("mapStyleModal");
        if (mapModalBackdrop) {
            mapModalBackdrop.addEventListener("click", function (ev) {
                if (ev.target === mapModalBackdrop) closeMapStyleModal();
            });
        }

        var filterBtns = document.querySelectorAll(".gl-gal-filter");
        for (var fb = 0; fb < filterBtns.length; fb++) {
            filterBtns[fb].addEventListener("click", function () {
                for (var j = 0; j < filterBtns.length; j++) filterBtns[j].classList.remove("active");
                this.classList.add("active");
                renderMapStyleGallery(this.getAttribute("data-filter"));
            });
        }

        var btnConfirmStyle = document.getElementById("btnConfirmMapStyle");
        if (btnConfirmStyle) {
            btnConfirmStyle.addEventListener("click", function () {
                applySelectedMapStyle(selectedModalStyleId);
                closeMapStyleModal();
            });
        }

        var btnModalMt = document.getElementById("btnModalOpenMapTiler");
        if (btnModalMt) {
            btnModalMt.addEventListener("click", function () {
                closeMapStyleModal();
                var drawer = document.getElementById("maptilerQuickDrawer");
                if (drawer) {
                    drawer.classList.remove("hidden");
                    var inp = document.getElementById("inpMapTilerKeyQuick");
                    if (inp) inp.focus();
                }
            });
        }

        // --- UI SCALE TOGGLE & PREFERENCE EVENTS ---
        var btnScale = document.getElementById("btnToggleUiScale");
        if (btnScale) {
            btnScale.addEventListener("click", function () {
                cycleUiScale();
            });
        }

        var selUiScale = document.getElementById("prefsUiScaleSelect");
        if (selUiScale) {
            selUiScale.addEventListener("change", function () {
                setUiScale(this.value);
            });
        }

        // --- MAP LABELS LANGUAGE EVENTS ---
        var selMapLang = document.getElementById("mapLabelLangSelect");
        if (selMapLang) {
            selMapLang.addEventListener("change", function () {
                setMapLabelLang(this.value);
            });
        }

        var selPrefsMapLang = document.getElementById("prefsMapLabelLangSelect");
        if (selPrefsMapLang) {
            selPrefsMapLang.addEventListener("change", function () {
                setMapLabelLang(this.value);
            });
        }

        // --- MOTION BLUR EVENTS ---
        var chkMb = document.getElementById("chkMotionBlur");
        if (chkMb) {
            chkMb.addEventListener("change", function () {
                applyMotionBlurToAE(this.checked);
            });
        }

        var selMb = document.getElementById("compMotionBlurSelect");
        if (selMb) {
            selMb.addEventListener("change", function () {
                applyMotionBlurToAE(this.value === "true");
            });
        }

        var btnApplyMbNow = document.getElementById("btnApplyMotionBlurNow");
        if (btnApplyMbNow) {
            btnApplyMbNow.addEventListener("click", function () {
                var chk = document.getElementById("chkMotionBlur");
                applyMotionBlurToAE(chk ? chk.checked : true);
            });
        }

        // --- COMPOSITION SETTINGS & DUPLICATE MANAGER MODAL EVENTS ---
        var btnOpenCompModal = document.getElementById("btnOpenCompSettings");
        if (btnOpenCompModal) {
            btnOpenCompModal.addEventListener("click", openCompSettingsModal);
        }

        var btnCloseCompModal = document.getElementById("btnCloseCompSettingsModal");
        if (btnCloseCompModal) {
            btnCloseCompModal.addEventListener("click", closeCompSettingsModal);
        }

        var compModalBackdrop = document.getElementById("compSettingsModal");
        if (compModalBackdrop) {
            compModalBackdrop.addEventListener("click", function (ev) {
                if (ev.target === compModalBackdrop) closeCompSettingsModal();
            });
        }

        // Modal Tab Switchers
        var cmTabBtns = document.querySelectorAll(".gl-comp-tab-btn");
        for (var ctb = 0; ctb < cmTabBtns.length; ctb++) {
            cmTabBtns[ctb].addEventListener("click", function () {
                for (var j = 0; j < cmTabBtns.length; j++) cmTabBtns[j].classList.remove("active");
                this.classList.add("active");
                var target = this.getAttribute("data-cm-tab");
                var panes = document.querySelectorAll(".gl-cm-pane");
                for (var p = 0; p < panes.length; p++) {
                    panes[p].classList.toggle("active", panes[p].id === target);
                }
            });
        }

        // Tab 1: Resize Preset Cards
        var resizeCards = document.querySelectorAll(".gl-cm-preset-card");
        for (var rc = 0; rc < resizeCards.length; rc++) {
            resizeCards[rc].addEventListener("click", function () {
                for (var j = 0; j < resizeCards.length; j++) resizeCards[j].classList.remove("active");
                this.classList.add("active");
                var w = this.getAttribute("data-w");
                var h = this.getAttribute("data-h");
                document.getElementById("cmResizeWidth").value = w;
                document.getElementById("cmResizeHeight").value = h;
            });
        }

        // Tab 1: Execute Resize
        var btnExecResize = document.getElementById("btnExecuteResizeComp");
        if (btnExecResize) {
            btnExecResize.addEventListener("click", function () {
                var curName = document.getElementById("compNameInput").value || "Mapcomp 1";
                var w = parseInt(document.getElementById("cmResizeWidth").value, 10) || 1920;
                var h = parseInt(document.getElementById("cmResizeHeight").value, 10) || 1080;
                var fps = parseFloat(document.getElementById("cmResizeFps").value) || 30;
                var dur = parseFloat(document.getElementById("cmResizeDuration").value) || 15;
                var recenter = document.getElementById("chkCmRecenterRig").checked;

                callHost("resizeMapcomp", {
                    compName: curName,
                    width: w,
                    height: h,
                    fps: fps,
                    duration: dur,
                    recenterRig: recenter
                }, function (res) {
                    if (res && res.ok) {
                        setStatus(res.message);
                        var badge = document.getElementById("lblModalActiveCompBadge");
                        if (badge) badge.textContent = curName + " • " + w + "×" + h + " (" + fps + " FPS, " + dur.toFixed(1) + "s)";
                        document.getElementById("compFpsInput").value = fps;
                        document.getElementById("compDurationInput").value = dur;
                        closeCompSettingsModal();
                    } else {
                        setStatus((res && res.error) ? res.error : "Kompozisyon yeniden boyutlandırılamadı.", true);
                    }
                });
            });
        }

        // Tab 2: Duplicate Preset Cards
        var dupCards = document.querySelectorAll(".gl-cm-dup-preset-card");
        for (var dc = 0; dc < dupCards.length; dc++) {
            dupCards[dc].addEventListener("click", function () {
                for (var j = 0; j < dupCards.length; j++) dupCards[j].classList.remove("active");
                this.classList.add("active");
                var w = this.getAttribute("data-w");
                var h = this.getAttribute("data-h");
                var tag = this.getAttribute("data-tag");
                document.getElementById("cmDupWidth").value = w;
                document.getElementById("cmDupHeight").value = h;
                var baseName = document.getElementById("compNameInput").value || "Mapcomp 1";
                document.getElementById("cmDupTargetName").value = baseName + " (" + tag + ")";
            });
        }

        // Tab 2: Execute Duplicate
        var btnExecDup = document.getElementById("btnExecuteDuplicateComp");
        if (btnExecDup) {
            btnExecDup.addEventListener("click", function () {
                var curName = document.getElementById("compNameInput").value || "Mapcomp 1";
                var targetName = document.getElementById("cmDupTargetName").value || (curName + " (Copy)");
                var w = parseInt(document.getElementById("cmDupWidth").value, 10) || 1080;
                var h = parseInt(document.getElementById("cmDupHeight").value, 10) || 1920;
                var cleanAtlas = document.getElementById("chkCmCleanAtlas").checked;
                var openAfterDup = document.getElementById("chkCmOpenAfterDup") ? document.getElementById("chkCmOpenAfterDup").checked : true;

                callHost("duplicateMapcomp", {
                    compName: curName,
                    targetName: targetName,
                    width: w,
                    height: h,
                    cleanAtlas: cleanAtlas,
                    openAfterDup: openAfterDup
                }, function (res) {
                    if (res && res.ok) {
                        setStatus(res.message);
                        // Add to comp selector
                        var sel = document.getElementById("activeMapcompSelect");
                        if (sel) {
                            var opt = document.createElement("option");
                            opt.value = res.compName;
                            opt.textContent = res.compName;
                            sel.appendChild(opt);
                            if (openAfterDup) sel.value = res.compName;
                        }
                        if (openAfterDup) {
                            document.getElementById("compNameInput").value = res.compName;
                            window.__activeCompWidth = w;
                            window.__activeCompHeight = h;
                            updateMapcompGuideBox(w, h);
                            if (typeof window.syncPreviewFromAE === "function") {
                                window.syncPreviewFromAE(true);
                            }
                        }
                        closeCompSettingsModal();
                    } else {
                        setStatus((res && res.error) ? res.error : "Kompozisyon çoğaltılamadı.", true);
                    }
                });
            });
        }

        // Tab 3: Cinematic Ease
        var btnEase = document.getElementById("btnApplyCinematicEase");
        if (btnEase) {
            btnEase.addEventListener("click", function () {
                var curName = document.getElementById("compNameInput").value || "Mapcomp 1";
                callHost("applyCinematicEaseToMapcomp", { compName: curName, influence: 75 }, function (res) {
                    if (res && res.message) setStatus(res.message);
                });
            });
        }

        // Tab 3: Reverse Anim
        var btnReverse = document.getElementById("btnApplyReverseAnim");
        if (btnReverse) {
            btnReverse.addEventListener("click", function () {
                var curName = document.getElementById("compNameInput").value || "Mapcomp 1";
                callHost("reverseMapcompKeyframes", { compName: curName }, function (res) {
                    if (res && res.message) setStatus(res.message);
                });
            });
        }

        // Tab 3: Time Stretch chips & button
        var stretchChips = document.querySelectorAll(".gl-stretch-chip");
        for (var sc = 0; sc < stretchChips.length; sc++) {
            stretchChips[sc].addEventListener("click", function () {
                for (var j = 0; j < stretchChips.length; j++) stretchChips[j].classList.remove("active");
                this.classList.add("active");
                activeStretchFactor = parseFloat(this.getAttribute("data-factor")) || 2.0;
            });
        }

        var btnStretch = document.getElementById("btnApplyTimeStretch");
        if (btnStretch) {
            btnStretch.addEventListener("click", function () {
                var curName = document.getElementById("compNameInput").value || "Mapcomp 1";
                callHost("timeStretchMapcompKeyframes", { compName: curName, factor: activeStretchFactor }, function (res) {
                    if (res && res.message) {
                        setStatus(res.message);
                        if (res.newDuration) {
                            document.getElementById("compDurationInput").value = res.newDuration;
                        }
                    }
                });
            });
        }

        // Tab 3: Draft Mode
        var btnDraft = document.getElementById("btnToggleDraftMode");
        if (btnDraft) {
            btnDraft.addEventListener("click", function () {
                var curName = document.getElementById("compNameInput").value || "Mapcomp 1";
                isDraftModeActive = !isDraftModeActive;
                callHost("toggleMapcompDraftMode", { compName: curName, draftMode: isDraftModeActive }, function (res) {
                    if (res && res.message) setStatus(res.message);
                    btnDraft.classList.toggle("active", isDraftModeActive);
                });
            });
        }

        // Tab 3: Layer Lock
        var btnLock = document.getElementById("btnToggleLayerLock");
        if (btnLock) {
            btnLock.addEventListener("click", function () {
                var curName = document.getElementById("compNameInput").value || "Mapcomp 1";
                isLayersLocked = !isLayersLocked;
                callHost("toggleMapcompLayerLock", { compName: curName, lock: isLayersLocked }, function (res) {
                    if (res && res.message) setStatus(res.message);
                    btnLock.classList.toggle("active", isLayersLocked);
                });
            });
        }

        // =====================================================================
        // TAB 4: ABOUT & AUTO-UPDATER BINDINGS
        // =====================================================================
        var inpRepo = document.getElementById("inpGithubRepo");
        if (inpRepo) inpRepo.value = GeoUpdater.getRepo();

        var btnSaveRepo = document.getElementById("btnSaveGithubRepo");
        if (btnSaveRepo) {
            btnSaveRepo.addEventListener("click", function () {
                var val = (document.getElementById("inpGithubRepo").value || "").trim();
                if (val) {
                    GeoUpdater.setRepo(val);
                    setStatus("GitHub deposu kaydedildi: " + val);
                }
            });
        }

        var btnCheckManual = document.getElementById("btnCheckUpdateManual");
        if (btnCheckManual) {
            btnCheckManual.addEventListener("click", function () {
                GeoUpdater.checkUpdate(false);
            });
        }

        var btnInstallNow = document.getElementById("btnInstallUpdateNow");
        if (btnInstallNow) {
            btnInstallNow.addEventListener("click", function () {
                GeoUpdater.applyHotUpdate();
            });
        }

        var btnDownloadPkg = document.getElementById("btnDownloadInstallerPkg");
        if (btnDownloadPkg) {
            btnDownloadPkg.addEventListener("click", function () {
                GeoUpdater.downloadInstaller();
            });
        }

        // Top Update Notification Banner
        var btnOpenUpModal = document.getElementById("btnOpenUpdateModal");
        if (btnOpenUpModal) {
            btnOpenUpModal.addEventListener("click", function () {
                openCompSettingsModal();
                var aboutBtn = document.getElementById("cm_tab_about_btn");
                if (aboutBtn) aboutBtn.click();
            });
        }

        var btnDismissUp = document.getElementById("btnDismissUpdate");
        if (btnDismissUp) {
            btnDismissUp.addEventListener("click", function () {
                var b = document.getElementById("glUpdateBanner");
                if (b) b.classList.add("hidden");
            });
        }
    }

    // =========================================================================
    // 8. GEOCOPILOT AI CHATBOT & NATURAL LANGUAGE INTENT ENGINE
    // =========================================================================
    var COPILOT_KNOWLEDGE = {
        places: {
            "turkey": { name: "Türkiye", lat: 39.0, lon: 35.2, zoom: 6.0, preset: "Turkey" },
            "türkiye": { name: "Türkiye", lat: 39.0, lon: 35.2, zoom: 6.0, preset: "Turkey" },
            "ankara": { name: "Ankara", lat: 39.9255, lon: 32.8663, zoom: 11.0, preset: "Ankara" },
            "istanbul": { name: "İstanbul", lat: 41.0082, lon: 28.9784, zoom: 10.5, preset: "Istanbul" },
            "i̇stanbul": { name: "İstanbul", lat: 41.0082, lon: 28.9784, zoom: 10.5, preset: "Istanbul" },
            "izmir": { name: "İzmir", lat: 38.4237, lon: 27.1428, zoom: 11.0, preset: "Izmir" },
            "i̇zmir": { name: "İzmir", lat: 38.4237, lon: 27.1428, zoom: 11.0, preset: "Izmir" },
            "antalya": { name: "Antalya", lat: 36.8969, lon: 30.7133, zoom: 11.0, preset: null },
            "bursa": { name: "Bursa", lat: 40.1885, lon: 29.0610, zoom: 11.0, preset: null },
            "iran": { name: "İran", lat: 32.4279, lon: 53.6880, zoom: 5.6, preset: null },
            "i̇ran": { name: "İran", lat: 32.4279, lon: 53.6880, zoom: 5.6, preset: null },
            "hürmüz": { name: "Hürmüz Boğazı", lat: 26.5667, lon: 56.2500, zoom: 8.2, preset: null },
            "hurmuz": { name: "Hürmüz Boğazı", lat: 26.5667, lon: 56.2500, zoom: 8.2, preset: null },
            "hormuz": { name: "Hürmüz Boğazı", lat: 26.5667, lon: 56.2500, zoom: 8.2, preset: null },
            "hürmüz boğazı": { name: "Hürmüz Boğazı", lat: 26.5667, lon: 56.2500, zoom: 8.2, preset: null },
            "basra": { name: "Basra Körfezi", lat: 26.9000, lon: 51.8000, zoom: 6.2, preset: null },
            "basra körfezi": { name: "Basra Körfezi", lat: 26.9000, lon: 51.8000, zoom: 6.2, preset: null },
            "persian gulf": { name: "Basra Körfezi", lat: 26.9000, lon: 51.8000, zoom: 6.2, preset: null },
            "katar": { name: "Katar (Doha)", lat: 25.2861, lon: 51.5297, zoom: 9.5, preset: null },
            "qatar": { name: "Katar (Doha)", lat: 25.2861, lon: 51.5297, zoom: 9.5, preset: null },
            "doha": { name: "Katar (Doha)", lat: 25.2861, lon: 51.5297, zoom: 9.5, preset: null },
            "bahreyn": { name: "Bahreyn (ABD 5. Filo)", lat: 26.2285, lon: 50.5860, zoom: 10.0, preset: null },
            "bahrain": { name: "Bahreyn (ABD 5. Filo)", lat: 26.2285, lon: 50.5860, zoom: 10.0, preset: null },
            "orta doğu": { name: "Orta Doğu", lat: 27.5000, lon: 51.5000, zoom: 4.8, preset: null },
            "ortadoğu": { name: "Orta Doğu", lat: 27.5000, lon: 51.5000, zoom: 4.8, preset: null },
            "middle east": { name: "Orta Doğu", lat: 27.5000, lon: 51.5000, zoom: 4.8, preset: null },
            "azerbaijan": { name: "Azerbaycan", lat: 40.1431, lon: 47.5769, zoom: 7.0, preset: "Azerbaijan" },
            "azerbaycan": { name: "Azerbaycan", lat: 40.1431, lon: 47.5769, zoom: 7.0, preset: "Azerbaijan" },
            "germany": { name: "Almanya", lat: 51.1657, lon: 10.4515, zoom: 6.0, preset: "Germany" },
            "almanya": { name: "Almanya", lat: 51.1657, lon: 10.4515, zoom: 6.0, preset: "Germany" },
            "france": { name: "Fransa", lat: 46.2276, lon: 2.2137, zoom: 6.0, preset: "France" },
            "fransa": { name: "Fransa", lat: 46.2276, lon: 2.2137, zoom: 6.0, preset: "France" },
            "uk": { name: "İngiltere", lat: 55.3781, lon: -3.4360, zoom: 6.0, preset: "United Kingdom" },
            "ingiltere": { name: "İngiltere", lat: 55.3781, lon: -3.4360, zoom: 6.0, preset: "United Kingdom" },
            "usa": { name: "Amerika", lat: 37.0902, lon: -95.7129, zoom: 4.5, preset: "United States" },
            "amerika": { name: "Amerika", lat: 37.0902, lon: -95.7129, zoom: 4.5, preset: "United States" },
            "abd": { name: "ABD", lat: 37.0902, lon: -95.7129, zoom: 4.5, preset: "United States" },
            "japan": { name: "Japonya", lat: 36.2048, lon: 138.2529, zoom: 6.0, preset: "Japan" },
            "japonya": { name: "Japonya", lat: 36.2048, lon: 138.2529, zoom: 6.0, preset: "Japan" },
            "londra": { name: "Londra", lat: 51.5074, lon: -0.1278, zoom: 9.5, preset: null },
            "london": { name: "Londra", lat: 51.5074, lon: -0.1278, zoom: 9.5, preset: null },
            "paris": { name: "Paris", lat: 48.8566, lon: 2.3522, zoom: 9.5, preset: null },
            "berlin": { name: "Berlin", lat: 52.5200, lon: 13.4050, zoom: 9.5, preset: null },
            "atina": { name: "Atina", lat: 37.9838, lon: 23.7275, zoom: 9.5, preset: null },
            "şam": { name: "Şam", lat: 33.5138, lon: 36.2765, zoom: 9.5, preset: null },
            "halep": { name: "Halep", lat: 36.2021, lon: 37.1343, zoom: 9.5, preset: null },
            "bağdat": { name: "Bağdat", lat: 33.3152, lon: 44.3661, zoom: 9.5, preset: null },
            "tahran": { name: "Tahran", lat: 35.6892, lon: 51.3890, zoom: 9.5, preset: null },
            "bakü": { name: "Bakü", lat: 40.4093, lon: 49.8671, zoom: 9.5, preset: null },
            "kahire": { name: "Kahire", lat: 30.0444, lon: 31.2357, zoom: 9.5, preset: null },
            "moskova": { name: "Moskova", lat: 55.7558, lon: 37.6173, zoom: 9.0, preset: null },
            "kiev": { name: "Kiev", lat: 50.4501, lon: 30.5234, zoom: 9.0, preset: null },
            "roma": { name: "Roma", lat: 41.9028, lon: 12.4964, zoom: 9.5, preset: null },
            "madrid": { name: "Madrid", lat: 40.4168, lon: -3.7038, zoom: 9.5, preset: null },
            "viyana": { name: "Viyana", lat: 48.2082, lon: 16.3738, zoom: 9.5, preset: null },
            "münih": { name: "Münih", lat: 48.1351, lon: 11.5820, zoom: 9.5, preset: null },
            "brüksel": { name: "Brüksel", lat: 50.8503, lon: 4.3517, zoom: 9.5, preset: null },
            "amsterdam": { name: "Amsterdam", lat: 52.3676, lon: 4.9041, zoom: 9.5, preset: null },
            "new york": { name: "New York", lat: 40.7128, lon: -74.0060, zoom: 9.5, preset: null },
            "washington": { name: "Washington", lat: 38.9072, lon: -77.0369, zoom: 9.5, preset: null },
            "pekin": { name: "Pekin", lat: 39.9042, lon: 116.4074, zoom: 9.0, preset: null },
            "tokyo": { name: "Tokyo", lat: 35.6762, lon: 139.6503, zoom: 9.5, preset: null },
            "seul": { name: "Seul", lat: 37.5665, lon: 126.9780, zoom: 9.5, preset: null },
            "lefkoşa": { name: "Lefkoşa", lat: 35.1856, lon: 33.3823, zoom: 10.0, preset: null },
            "kıbrıs": { name: "Kıbrıs", lat: 35.1264, lon: 33.4299, zoom: 8.0, preset: null }
        }
    };

    var lastTargetLocation = COPILOT_KNOWLEDGE.places["türkiye"];

    function openCopilotDrawer() {
        var drawer = document.getElementById("geoCopilotDrawer");
        if (drawer) drawer.classList.remove("hidden");
        var btn = document.getElementById("btnToggleCopilot");
        if (btn) btn.classList.add("active");
        var inp = document.getElementById("copilotInput");
        if (inp) inp.focus();
    }

    function closeCopilotDrawer() {
        var drawer = document.getElementById("geoCopilotDrawer");
        if (drawer) drawer.classList.add("hidden");
        var btn = document.getElementById("btnToggleCopilot");
        if (btn) btn.classList.remove("active");
    }

    function addCopilotMessage(sender, htmlContent) {
        var stream = document.getElementById("copilotChatStream");
        if (!stream) return null;
        var row = document.createElement("div");
        row.className = "gl-chat-msg gl-chat-" + (sender === "user" ? "user" : "bot");
        if (sender === "bot") {
            row.innerHTML = '<div class="gl-chat-avatar">✦</div><div class="gl-chat-bubble">' + htmlContent + '</div>';
        } else {
            row.innerHTML = '<div class="gl-chat-bubble">' + htmlContent + '</div>';
        }
        stream.appendChild(row);
        stream.scrollTop = stream.scrollHeight;
        return row;
    }

    function bindCopilotEvents() {
        var btnToggle = document.getElementById("btnToggleCopilot");
        if (btnToggle) {
            btnToggle.addEventListener("click", function () {
                var curActive = document.querySelector(".gl-tab.active");
                var curId = curActive ? curActive.getAttribute("data-tab") : "";
                if (curId === "tab-copilot") {
                    window.switchTab("tab-collection");
                } else {
                    window.switchTab("tab-copilot");
                }
            });
        }

        var btnClose = document.getElementById("btnCloseCopilotDrawer");
        if (btnClose) {
            btnClose.addEventListener("click", closeCopilotDrawer);
        }

        window.addEventListener("keydown", function (e) {
            if (e.key === "Escape") {
                var drawer = document.getElementById("geoCopilotDrawer");
                if (drawer && !drawer.classList.contains("hidden")) {
                    closeCopilotDrawer();
                }
            }
        });

        var btnExpand = document.getElementById("btnExpandCopilotDrawer");
        if (btnExpand) {
            btnExpand.addEventListener("click", function () {
                var drawer = document.getElementById("geoCopilotDrawer");
                if (drawer) {
                    var isFull = drawer.classList.toggle("fullscreen");
                    var lbl = document.getElementById("lblExpandCopilot");
                    if (lbl) lbl.textContent = isFull ? "Küçült" : "Tam Ekran";
                }
            });
        }

        var btnClear = document.getElementById("btnClearCopilotChat");
        if (btnClear) {
            btnClear.addEventListener("click", function () {
                var stream = document.getElementById("copilotChatStream");
                if (stream) {
                    stream.innerHTML = '<div class="gl-chat-msg gl-chat-bot">' +
                        '<div class="gl-chat-avatar">✦</div>' +
                        '<div class="gl-chat-bubble">' +
                        '<p><strong>Sohbet temizlendi.</strong> Yeni bir komut veya sahne akışı verebilirsiniz.</p>' +
                        '</div></div>';
                }
            });
        }

        // Quick Suggestion Chips
        var chips = document.querySelectorAll(".gl-copilot-chip");
        for (var c = 0; c < chips.length; c++) {
            chips[c].addEventListener("click", function () {
                var promptText = this.getAttribute("data-prompt");
                var inp = document.getElementById("copilotInput");
                if (inp) {
                    inp.value = promptText;
                    executeCopilotInput();
                }
            });
        }

        var btnSend = document.getElementById("btnCopilotSend");
        if (btnSend) {
            btnSend.addEventListener("click", executeCopilotInput);
        }

        var inpBox = document.getElementById("copilotInput");
        if (inpBox) {
            inpBox.addEventListener("keydown", function (ev) {
                if (ev.key === "Enter" && !ev.shiftKey) {
                    ev.preventDefault();
                    executeCopilotInput();
                }
            });
        }

        // Optional Gemini / OpenAI API Key Drawer Bindings
        var savedAiKey = "";
        try { savedAiKey = localStorage.getItem("geomotion_copilot_ai_key") || ""; } catch (e) {}
        function syncCopilotAiBadge() {
            var btnAi = document.getElementById("btnToggleCopilotAiKey");
            var inpAi = document.getElementById("inpCopilotAiKey");
            if (inpAi && savedAiKey && !inpAi.value) inpAi.value = savedAiKey;
            if (btnAi) {
                var isGem = savedAiKey.indexOf("AIza") === 0;
                var isOai = savedAiKey.indexOf("sk-") === 0;
                btnAi.textContent = isGem ? "🧠 AI: Gemini Aktif" : (isOai ? "🧠 AI: OpenAI Aktif" : "🧠 AI: Akıllı NLP");
                btnAi.classList.toggle("has-ai-key", !!savedAiKey);
            }
        }
        syncCopilotAiBadge();

        var btnToggleAiKey = document.getElementById("btnToggleCopilotAiKey");
        if (btnToggleAiKey) {
            btnToggleAiKey.addEventListener("click", function () {
                var drw = document.getElementById("copilotAiKeyDrawer");
                if (drw) drw.classList.toggle("hidden");
            });
        }

        var btnSaveAiKey = document.getElementById("btnSaveCopilotAiKey");
        if (btnSaveAiKey) {
            btnSaveAiKey.addEventListener("click", function () {
                var inpAi = document.getElementById("inpCopilotAiKey");
                savedAiKey = inpAi ? inpAi.value.trim() : "";
                try { localStorage.setItem("geomotion_copilot_ai_key", savedAiKey); } catch (e) {}
                syncCopilotAiBadge();
                var drw = document.getElementById("copilotAiKeyDrawer");
                if (drw) drw.classList.add("hidden");
                setStatus(savedAiKey ? "🧠 GeoCopilot Yapay Zeka API anahtarı kaydedildi!" : "GeoCopilot yerleşik ücretsiz NLP moduna alındı.");
            });
        }

        var btnGetGemini = document.getElementById("btnGetFreeGeminiKey");
        if (btnGetGemini) {
            btnGetGemini.addEventListener("click", function () {
                var url = "https://aistudio.google.com/app/apikey";
                if (window.cep && window.cep.util && window.cep.util.openURLInDefaultBrowser) {
                    window.cep.util.openURLInDefaultBrowser(url);
                } else {
                    window.open(url, "_blank");
                }
            });
        }
    }

    function executeCopilotInput() {
        var inp = document.getElementById("copilotInput");
        if (!inp) return;
        var rawText = (inp.value || "").trim();
        if (!rawText) return;
        inp.value = "";

        // Add user message to chat
        addCopilotMessage("user", "<p>" + escapeHtml(rawText).replace(/\n/g, "<br/>") + "</p>");

        // Execute AI Intent Parser
        executeCopilotIntent(rawText);
    }

    function escapeHtml(str) {
        return (str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    var copilotGeoCache = {};

    // Complete 81 Provinces of Türkiye + Common Aliases (0ms deterministic offline lookup + typo-tolerant fuzzy matching!)
    var TR_81_PROVINCES_RAW = [
        ["Adana", 37.0000, 35.3213], ["Adıyaman", 37.7648, 38.2786], ["Afyonkarahisar", 38.7507, 30.5567], ["Afyon", 38.7507, 30.5567],
        ["Ağrı", 39.7191, 43.0503], ["Aksaray", 38.3687, 34.0370], ["Amasya", 40.6499, 35.8353], ["Ankara", 39.9255, 32.8663],
        ["Antalya", 36.8969, 30.7133], ["Ardahan", 41.1105, 42.7022], ["Artvin", 41.1828, 41.8183], ["Aydın", 37.8560, 27.8416],
        ["Balıkesir", 39.6484, 27.8826], ["Bartın", 41.6344, 32.3375], ["Batman", 37.8812, 41.1351], ["Bayburt", 40.2552, 40.2249],
        ["Bilecik", 40.1451, 29.9799], ["Bingöl", 38.8854, 40.4966], ["Bitlis", 38.4006, 42.1095], ["Bolu", 40.7350, 31.6082],
        ["Burdur", 37.7203, 30.2908], ["Bursa", 40.1885, 29.0610], ["Çanakkale", 40.1553, 26.4142], ["Çankırı", 40.6013, 33.6134],
        ["Çorum", 40.5506, 34.9556], ["Denizli", 37.7765, 29.0864], ["Diyarbakır", 37.9144, 40.2306], ["Düzce", 40.8438, 31.1565],
        ["Edirne", 41.6771, 26.5557], ["Elazığ", 38.6810, 39.2264], ["Erzincan", 39.7500, 39.5000], ["Erzurum", 39.9043, 41.2679],
        ["Eskişehir", 39.7767, 30.5206], ["Gaziantep", 37.0662, 37.3833], ["Antep", 37.0662, 37.3833], ["Giresun", 40.9128, 38.3895],
        ["Gümüşhane", 40.4603, 39.4814], ["Hakkari", 37.5833, 43.7333], ["Hatay", 36.2028, 36.1606], ["Antakya", 36.2028, 36.1606],
        ["Iğdır", 39.9237, 44.0450], ["Isparta", 37.7648, 30.5566], ["İstanbul", 41.0082, 28.9784], ["İzmir", 38.4237, 27.1428],
        ["Kahramanmaraş", 37.5858, 36.9371], ["Maraş", 37.5858, 36.9371], ["Karabük", 41.2061, 32.6204], ["Karaman", 37.1759, 33.2287],
        ["Kars", 40.6013, 43.0975], ["Kastamonu", 41.3887, 33.7827], ["Kayseri", 38.7312, 35.4787], ["Kırıkkale", 39.8468, 33.5153],
        ["Kırklareli", 41.7333, 27.2167], ["Kırşehir", 39.1425, 34.1709], ["Kilis", 36.7184, 37.1212], ["Kocaeli", 40.7654, 29.9408],
        ["İzmit", 40.7654, 29.9408], ["Konya", 37.8746, 32.4932], ["Kütahya", 39.4167, 29.9833], ["Malatya", 38.3552, 38.3095],
        ["Manisa", 38.6191, 27.4289], ["Mardin", 37.3212, 40.7245], ["Mersin", 36.8121, 34.6415], ["İçel", 36.8121, 34.6415],
        ["Muğla", 37.2153, 28.3636], ["Muş", 38.9462, 41.7539], ["Nevşehir", 38.6244, 34.7144], ["Niğde", 37.9667, 34.6833],
        ["Ordu", 40.9839, 37.8764], ["Osmaniye", 37.0742, 36.2478], ["Rize", 41.0201, 40.5234], ["Sakarya", 40.7569, 30.3783],
        ["Adapazarı", 40.7569, 30.3783], ["Samsun", 41.2867, 36.3300], ["Siirt", 37.9333, 41.9500], ["Sinop", 42.0231, 35.1531],
        ["Sivas", 39.7477, 37.0179], ["Şanlıurfa", 37.1591, 38.7969], ["Urfa", 37.1591, 38.7969], ["Şırnak", 37.5164, 42.4611],
        ["Tekirdağ", 40.9833, 27.5167], ["Tokat", 40.3167, 36.5500], ["Trabzon", 41.0027, 39.7168], ["Tunceli", 39.1079, 39.5401],
        ["Uşak", 38.6823, 29.4082], ["Van", 38.4891, 43.4089], ["Yalova", 40.6500, 29.2667], ["Yozgat", 39.8181, 34.8147],
        ["Zonguldak", 41.4564, 31.7987]
    ];
    for (var tpi = 0; tpi < TR_81_PROVINCES_RAW.length; tpi++) {
        var tpRow = TR_81_PROVINCES_RAW[tpi];
        var tpKey = stripTurkishAndDiacritics(tpRow[0]);
        if (!COPILOT_KNOWLEDGE.places[tpKey]) {
            COPILOT_KNOWLEDGE.places[tpKey] = { name: tpRow[0], lat: tpRow[1], lon: tpRow[2], zoom: 9.5, preset: null };
        }
    }

    function damerauLevenshtein(a, b) {
        var la = a.length, lb = b.length;
        if (!la) return lb;
        if (!lb) return la;
        var dp = [];
        for (var i = 0; i <= la; i++) {
            dp[i] = [i];
        }
        for (var j = 0; j <= lb; j++) {
            dp[0][j] = j;
        }
        for (var r = 1; r <= la; r++) {
            for (var c = 1; c <= lb; c++) {
                var cost = (a.charAt(r - 1) === b.charAt(c - 1)) ? 0 : 1;
                dp[r][c] = Math.min(
                    dp[r - 1][c] + 1,
                    dp[r][c - 1] + 1,
                    dp[r - 1][c - 1] + cost
                );
                if (r > 1 && c > 1 && a.charAt(r - 1) === b.charAt(c - 2) && a.charAt(r - 2) === b.charAt(c - 1)) {
                    dp[r][c] = Math.min(dp[r][c], dp[r - 2][c - 2] + cost);
                }
            }
        }
        return dp[la][lb];
    }

    function fuzzyFindKnownPlace(rawWord) {
        if (!rawWord) return null;
        var norm = stripTurkishAndDiacritics(rawWord);
        if (norm.length < 2) return null;

        // 1. Exact normalized match
        for (var k in COPILOT_KNOWLEDGE.places) {
            if (stripTurkishAndDiacritics(k) === norm) {
                return COPILOT_KNOWLEDGE.places[k];
            }
        }
        if (CLEAN_COUNTRIES_DB) {
            var exactC = findCleanCountry(rawWord, CLEAN_COUNTRIES_DB);
            if (exactC) return { name: exactC.name, lat: exactC.lat || 0, lon: exactC.lon || 0, zoom: 5.8 };
        }

        // 2. Typo-tolerant match for 5+ character city/country names (e.g. "anakara" -> Ankara, "istanbu" -> İstanbul)
        if (norm.length >= 5) {
            var maxDist = norm.length >= 7 ? 2 : 1;
            var bestPlace = null;
            var bestDist = maxDist + 1;
            for (var fk in COPILOT_KNOWLEDGE.places) {
                var fkNorm = stripTurkishAndDiacritics(fk);
                if (fkNorm.length < 5 || Math.abs(fkNorm.length - norm.length) > maxDist) continue;
                // Require matching first letter so unrelated cities don't cross-match
                if (fkNorm.charAt(0) !== norm.charAt(0)) continue;
                var d = damerauLevenshtein(norm, fkNorm);
                if (d < bestDist) {
                    bestDist = d;
                    bestPlace = COPILOT_KNOWLEDGE.places[fk];
                }
            }
            if (bestPlace) return bestPlace;
        }
        return null;
    }

    function normalizeCopilotPromptText(rawPrompt) {
        var s = String(rawPrompt || "");
        // Fix common spacebar-shift typo before "otoyol" / "oto yol" (e.g. "istanbu loto yolunu" -> "istanbul otoyolunu")
        s = s.replace(/([A-Za-zÇĞİÖŞÜçğıöşü]{3,})\s+l(oto\s*yol\w*)/gi, "$1l $2");
        // Merge split compound road keywords: "oto yolunu" -> "otoyolunu", "kara yolu" -> "karayolu", "hava yolu" -> "havayolu"
        s = s.replace(/\boto\s+yol(\w*)/gi, "otoyol$1");
        s = s.replace(/\bkara\s+yol(\w*)/gi, "karayol$1");
        s = s.replace(/\bhava\s+yol(\w*)/gi, "havayol$1");
        return s;
    }

    var COPILOT_TRAILING_STOP_NOISE_RE = /\b(?:otoyol\w*|karayol\w*|havayol\w*|yol(?:u|unu|unda|undan|a|lar\w*)?\b|uçuş\w*|ucus\w*|uçak\w*|hava\b|düz\b|kavis\w*|çizgi\w*|cizgi\w*|rota\w*|güzergah\w*|guzergah\w*|koridor\w*|bağla\w*|bagla\w*|hat(?:tı\w*|ti\w*)?\b|temsil\b|eden\b|göster\w*|goster\w*|shape\b|layer\w*|katman\w*|vektör\w*|vektor\w*|animasyon\w*|hazırla\w*|oluştur\w*|çiz\w*|ciz\w*|yap\w*|ekle\w*|kırmızı|mavi|sarı|yeşil|mor|turuncu|beyaz|kesikli|noktalı|kamera\w*|takip|etsin|aras\w*).*$/i;

    function cleanTurkishPlaceToken(raw) {
        if (!raw) return "";
        var s = normalizeCopilotPromptText(raw)
            .replace(/^[\s,.;:!?'"()\[\]\-–—>→]+|[\s,.;:!?'"()\[\]\-–—>→]+$/g, "")
            .replace(COPILOT_TRAILING_STOP_NOISE_RE, "")
            .trim();
        // Strip apostrophe Turkish case suffixes: Ankara'dan -> Ankara, İstanbul'a -> İstanbul, İzmir'in -> İzmir
        s = s.replace(/['’`](?:dan|den|tan|ten|ndan|nden|ya|ye|na|ne|da|de|ta|te|nda|nde|nın|nin|nun|nün|ın|in|un|ün|a|e|ı|i|u|ü|y[ıiuü])\b/gi, "");
        // Strip trailing geo-helper nouns (with any Turkish case suffix)
        s = s.replace(/\s+(?:aras\w*|üzerinden|boyunca|istikamet\w*|yönün\w*|doğru|şehri\w*|ili\w*|ülkesi\w*|bölgesi\w*|sınır\w*|haritas\w*|merkezi\w*)$/gi, "").trim();
        return s;
    }

    function stripUnapostrophedTurkishCase(word) {
        // e.g. "ankaradan" -> "ankara", "istanbula" -> "istanbul", "gaziantepten" -> "gaziantep"
        var m = word.match(/^(.{3,}?)(dan|den|tan|ten|ndan|nden|ya|ye|da|de|ta|te)$/i);
        if (m) return m[1];
        var m2 = word.match(/^(.{4,}?)(a|e)$/i);
        if (m2) return m2[1];
        return word;
    }

    async function resolveAnyPlaceDynamic(rawCandidate) {
        var cleaned = cleanTurkishPlaceToken(rawCandidate);
        if (!cleaned || cleaned.length < 2) return null;
        var normKey = stripTurkishAndDiacritics(cleaned);
        if (copilotGeoCache[normKey]) return copilotGeoCache[normKey];

        // 1. Check built-in 81 Turkish Provinces + World Cities + Clean Countries (with typo-tolerant fuzzy matching!)
        var candidates = [cleaned, stripUnapostrophedTurkishCase(cleaned)];
        for (var ci = 0; ci < candidates.length; ci++) {
            var known = fuzzyFindKnownPlace(candidates[ci]);
            if (known) {
                copilotGeoCache[normKey] = known;
                return known;
            }
        }

        // 2. Live Global Place Geocoding (Connected MapTiler API + Nominatim + Photon, strictly ranking Cities/Regions over Shops/Buildings!)
        for (var qIdx = 0; qIdx < candidates.length; qIdx++) {
            var qStr = candidates[qIdx];
            try {
                var phUrl = "https://photon.komoot.io/api/?q=" + encodeURIComponent(qStr) + "&limit=8";
                var nomUrl = "https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=5&q=" + encodeURIComponent(qStr);
                var reqs = [
                    fetch(phUrl).then(function (r) { return r.ok ? r.json() : { features: [] }; }).catch(function () { return { features: [] }; }),
                    fetch(nomUrl, { headers: { "Accept-Language": (currentLang || "tr") + ",en" } }).then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; })
                ];
                if (maptilerApiKey) {
                    var mtUrl = "https://api.maptiler.com/geocoding/" + encodeURIComponent(qStr) +
                        ".json?key=" + encodeURIComponent(maptilerApiKey) +
                        "&types=country,region,subregion,county,municipality,locality,place&fuzzyMatch=true&limit=5&language=tr,en";
                    reqs.push(fetch(mtUrl).then(function (r) { return r.ok ? r.json() : { features: [] }; }).catch(function () { return { features: [] }; }));
                }

                var resultsAll = await Promise.all(reqs);
                var scored = [];
                var qNorm = stripTurkishAndDiacritics(qStr);

                // A) Score Connected MapTiler Geocoder (typo-tolerant & administrative-filtered!)
                var mtFeats = (resultsAll[2] && resultsAll[2].features) || [];
                for (var mi = 0; mi < mtFeats.length; mi++) {
                    var mf = mtFeats[mi];
                    var mc = mf.center || (mf.geometry && mf.geometry.coordinates) || [];
                    if (mc.length < 2) continue;
                    var pTypes = (mf.place_type || []).join(",");
                    var mSc = 82;
                    if (pTypes.indexOf("country") !== -1) mSc = 102;
                    else if (pTypes.indexOf("region") !== -1 || pTypes.indexOf("subregion") !== -1) mSc = 95;
                    else if (pTypes.indexOf("municipality") !== -1 || pTypes.indexOf("county") !== -1) mSc = 93;
                    var mTitle = String(mf.text || mf.place_name || qStr).split(",")[0].split("(")[0].trim();
                    if (stripTurkishAndDiacritics(mTitle) === qNorm) mSc += 15;
                    scored.push({
                        score: mSc,
                        name: mTitle,
                        lat: parseFloat(mc[1]),
                        lon: parseFloat(mc[0]),
                        zoom: (pTypes.indexOf("country") !== -1) ? 5.8 : (pTypes.indexOf("region") !== -1 ? 8.5 : 9.8)
                    });
                }

                // B) Score Nominatim results
                var nomArr = resultsAll[1] || [];
                for (var ni = 0; ni < nomArr.length; ni++) {
                    var nIt = nomArr[ni];
                    var at = String(nIt.addresstype || nIt.type || "").toLowerCase();
                    var nCls = String(nIt.class || "").toLowerCase();
                    var sc = 45;
                    if (at === "country") sc = 100;
                    else if (at === "state" || at === "province" || at === "region") sc = 92;
                    else if (at === "city" || at === "town" || at === "municipality") sc = 90;
                    else if (at === "district" || at === "suburb" || at === "village" || at === "county") sc = 78;
                    else if (nCls === "boundary" || nCls === "place") sc = 75;
                    else if (nCls === "amenity" || nCls === "shop" || nCls === "building" || nCls === "office" || nCls === "highway") sc = 5;
                    var nTitle = (nIt.name || (nIt.display_name || "").split(",")[0] || qStr).split("(")[0].trim();
                    if (stripTurkishAndDiacritics(nTitle) === qNorm) sc += 15;
                    scored.push({
                        score: sc,
                        name: nTitle,
                        lat: parseFloat(nIt.lat),
                        lon: parseFloat(nIt.lon),
                        zoom: (at === "country") ? 5.8 : ((at === "province" || at === "state") ? 8.5 : 9.8)
                    });
                }

                // C) Score Photon results (strictly penalizing commercial buildings/shops like "Otoyol Yönetim Merkezi" or "Loto Bayi"!)
                var phFeats = (resultsAll[0] && resultsAll[0].features) || [];
                for (var pi = 0; pi < phFeats.length; pi++) {
                    var pf = phFeats[pi];
                    var pp = pf.properties || {};
                    var coords = (pf.geometry && pf.geometry.coordinates) || [];
                    if (coords.length < 2) continue;
                    var osmK = String(pp.osm_key || "").toLowerCase();
                    var osmV = String(pp.osm_value || pp.type || "").toLowerCase();
                    var pSc = 35;
                    if (osmV === "country") pSc = 98;
                    else if (osmV === "state" || osmV === "province" || osmV === "region") pSc = 88;
                    else if (osmV === "city" || osmV === "town" || osmV === "municipality") pSc = 86;
                    else if (osmV === "district" || osmV === "county" || osmV === "suburb" || osmV === "village") pSc = 72;
                    else if (osmK === "place" || osmK === "boundary") pSc = 70;
                    else if (osmK === "building" || osmK === "shop" || osmK === "amenity" || osmK === "office" || osmK === "highway" || osmV === "commercial" || osmV === "yes") pSc = 5;
                    var pName = String(pp.name || qStr).split("(")[0].trim();
                    if (stripTurkishAndDiacritics(pName) === qNorm) pSc += 15;
                    scored.push({
                        score: pSc,
                        name: pName,
                        lat: parseFloat(coords[1]),
                        lon: parseFloat(coords[0]),
                        zoom: (osmV === "country") ? 5.8 : ((osmV === "state" || osmV === "province") ? 8.5 : 9.8)
                    });
                }

                scored = scored.filter(function (x) { return !isNaN(x.lat) && !isNaN(x.lon); });
                scored.sort(function (a, b) { return b.score - a.score; });

                if (scored.length > 0 && scored[0].score >= 30) {
                    copilotGeoCache[normKey] = scored[0];
                    return scored[0];
                }
            } catch (eGeo) {}
        }
        return null;
    }

    function detectColorFromText(txtLower, fallbackHex) {
        var colorMap = [
            ["kırmızı", "#ef4444"], ["red", "#ef4444"], ["al ", "#ef4444"],
            ["mavi", "#38bdf8"], ["turkuaz", "#22d3ee"], ["siyan", "#06b6d4"], ["cyan", "#06b6d4"], ["blue", "#3b82f6"],
            ["sarı", "#fbbf24"], ["altın", "#f59e0b"], ["yellow", "#fbbf24"], ["gold", "#f59e0b"],
            ["yeşil", "#10b981"], ["green", "#10b981"],
            ["mor", "#a855f7"], ["purple", "#a855f7"],
            ["turuncu", "#f97316"], ["orange", "#f97316"],
            ["pembe", "#ec4899"], ["pink", "#ec4899"],
            ["beyaz", "#f8fafc"], ["white", "#f8fafc"]
        ];
        for (var i = 0; i < colorMap.length; i++) {
            if (txtLower.indexOf(colorMap[i][0]) !== -1) return colorMap[i][1];
        }
        return fallbackHex;
    }

    function extractRouteEndpointsFromClause(clause) {
        var clean = normalizeCopilotPromptText(clause)
            .replace(/^(?:\d+\s*[-–—]\s*\d+\.?\s*(?:saniye|sn|sec|s)?\s*:?\s*|sahne\s*\d+\s*:?\s*)/i, "")
            .trim();

        // Pattern 1: Multi-arrow e.g. "Ankara -> Bolu -> İstanbul"
        var arrowParts = clean.split(/\s*(?:->|→|=>)\s*/);
        if (arrowParts.length >= 2) {
            var aStops = arrowParts.map(function (p) { return cleanTurkishPlaceToken(p); }).filter(Boolean);
            if (aStops.length >= 2) return aStops;
        }

        // Pattern 2: Multi-hyphen or slash e.g. "Ankara - İstanbul otoyolunu çiz", "Ankara - Bolu - İstanbul"
        var dashParts = clean.split(/\s*[-–—\/]\s*/);
        if (dashParts.length >= 2) {
            var dStops = dashParts.map(function (p, idx) {
                if (idx === 0) {
                    // Take trailing 1-2 place words right before the first dash
                    var preWords = p.trim().split(/\s+/);
                    return cleanTurkishPlaceToken(preWords.slice(-2).join(" "));
                }
                return cleanTurkishPlaceToken(p);
            }).filter(function (tok) { return tok && !/^\d+$/.test(tok) && tok.length >= 2; });
            if (dStops.length >= 2) return dStops;
        }

        // Pattern 3: "X'dan Y'ye / Xdan Yye" (with optional "Z üzerinden" middle stop!)
        var mVia = clean.match(/\b([A-Za-zÇĞİÖŞÜçğıöşü]{3,22})\s+üzerinden\b/i);
        var mFromToTR = clean.match(/([A-Za-zÇĞİÖŞÜçğıöşü\s]{2,28}?)(?:['’`](?:dan|den|tan|ten|ndan|nden)|(?:dan|den|tan|ten))\s+([A-Za-zÇĞİÖŞÜçğıöşü\s]{2,28}?)(?:['’`](?:ya|ye|na|ne|a|e)|(?:ya|ye|a|e))\b/i);
        if (mFromToTR) {
            var a1 = cleanTurkishPlaceToken(mFromToTR[1]);
            var b1 = cleanTurkishPlaceToken(mFromToTR[2].replace(/\b\S+\s+üzerinden\b/i, ""));
            if (a1 && b1) {
                return mVia ? [a1, cleanTurkishPlaceToken(mVia[1]), b1] : [a1, b1];
            }
        }

        // Pattern 4: "from X to Y"
        var mFromToEN = clean.match(/\bfrom\s+([A-Za-zÇĞİÖŞÜçğıöşü\s]{2,28}?)\s+to\s+([A-Za-zÇĞİÖŞÜçğıöşü\s]{2,28}?)(?:\s+(?:highway|road|flight|route|line|animation|with|and)|$)/i);
        if (mFromToEN) {
            return [cleanTurkishPlaceToken(mFromToEN[1]), cleanTurkishPlaceToken(mFromToEN[2])];
        }

        // Pattern 5: "X ile Y ..." or "X ve Y arası/otoyolu/yolu..."
        var mConj = clean.match(/([A-Za-zÇĞİÖŞÜçğıöşü]{2,22}(?:\s+[A-Za-zÇĞİÖŞÜçğıöşü]{2,22})?)\s+\b(?:ile|ve)\b\s+([A-Za-zÇĞİÖŞÜçğıöşü]{2,22}(?:\s+[A-Za-zÇĞİÖŞÜçğıöşü]{2,22})?)/i);
        if (mConj) {
            var cA = cleanTurkishPlaceToken(mConj[1]);
            var cB = cleanTurkishPlaceToken(mConj[2]);
            if (cA && cB && !/^\d+$/.test(cA) && !/^\d+$/.test(cB)) return [cA, cB];
        }

        // Pattern 6: Space-separated cities without hyphen (e.g. "ankara istanbul otoyolunu çiz", "anakara istanbu yolu")
        var words = clean.replace(/[,.;:!?()]/g, " ").split(/\s+/).filter(Boolean);
        var foundKnown = [];
        var seenNames = {};
        for (var wi = 0; wi < words.length; wi++) {
            var wClean = cleanTurkishPlaceToken(words[wi]);
            if (!wClean || wClean.length < 3) continue;
            var hit = fuzzyFindKnownPlace(wClean) || fuzzyFindKnownPlace(stripUnapostrophedTurkishCase(wClean));
            if (hit && !seenNames[hit.name]) {
                seenNames[hit.name] = true;
                foundKnown.push(hit.name);
            }
        }
        if (foundKnown.length >= 2) {
            return foundKnown;
        }
        return null;
    }

    async function compilePromptToGeoPlanLLM(prompt, apiKey) {
        var sysSchema = [
            "You are GeoCopilot, an After Effects Geographic Animation Compiler.",
            "Convert the user's Turkish/English request into a JSON object: {\"actions\": [ ... ]}.",
            "Allowed action objects:",
            "1) {\"action\":\"comp_setup\",\"width\":1920,\"height\":1080,\"duration\":12}",
            "2) {\"action\":\"style_recipe\",\"recipe\":\"vox_doc\"|\"neon_glow\"|\"vintage_paper\"|\"breaking_news\"|\"satellite\"|\"dark\"}",
            "3) {\"action\":\"route\",\"stops\":[\"Ankara\",\"İstanbul\"],\"mode\":\"driving\"|\"flight\"|\"straight\",\"color\":\"#38bdf8\",\"dashed\":false,\"duration\":4.0,\"addPins\":true,\"cameraFollow\":false,\"time\":0}",
            "4) {\"action\":\"boundary\",\"place\":\"İstanbul\",\"color\":\"#38bdf8\",\"strokeColor\":\"#f8fafc\",\"fillOpacity\":35,\"duration\":2.5}",
            "5) {\"action\":\"pin\",\"place\":\"Ankara\",\"title\":\"Ankara\",\"subtitle\":\"\",\"style\":\"location\"|\"radar\"|\"callout\"|\"capital\"|\"hud\",\"color\":\"#38bdf8\"}",
            "6) {\"action\":\"camera_keyframe\",\"place\":\"Türkiye\",\"zoom\":6.0,\"pitch\":35,\"bearing\":0,\"time\":0.0}",
            "7) {\"action\":\"hud\",\"kind\":\"locator\"|\"scale_compass\"|\"atmosphere_dof\"|\"watermask\"}",
            "8) {\"action\":\"finalize\",\"singleFrame\":false}",
            "9) {\"action\":\"ease\"}",
            "Rules: Output ONLY valid JSON. For highway/road/otoyol use mode:'driving'. For flight/uçuş/plane use mode:'flight'."
        ].join("\n");

        if (apiKey.indexOf("AIza") === 0) {
            var gemUrl = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + encodeURIComponent(apiKey);
            var gemResp = await fetch(gemUrl, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: sysSchema + "\n\nUser request:\n" + prompt }] }],
                    generationConfig: { responseMimeType: "application/json", temperature: 0.15 }
                })
            });
            if (!gemResp.ok) throw new Error("Gemini HTTP " + gemResp.status);
            var gemJson = await gemResp.json();
            var rawTxt = gemJson.candidates && gemJson.candidates[0] && gemJson.candidates[0].content && gemJson.candidates[0].content.parts[0].text;
            var parsed = JSON.parse(rawTxt);
            return parsed.actions || [];
        } else {
            var oaiResp = await fetch("https://api.openai.com/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + apiKey
                },
                body: JSON.stringify({
                    model: "gpt-4o-mini",
                    response_format: { type: "json_object" },
                    temperature: 0.15,
                    messages: [
                        { role: "system", content: sysSchema },
                        { role: "user", content: prompt }
                    ]
                })
            });
            if (!oaiResp.ok) throw new Error("OpenAI HTTP " + oaiResp.status);
            var oaiJson = await oaiResp.json();
            var parsedOai = JSON.parse(oaiJson.choices[0].message.content);
            return parsedOai.actions || [];
        }
    }

    function compilePromptToGeoPlanLocal(rawPrompt) {
        var prompt = normalizeCopilotPromptText(rawPrompt);
        var actions = [];
        var lower = prompt.toLowerCase();

        // 1. Comp Format / Resolution
        var targetW = null, targetH = null;
        if (/(?:9:16|reels|dikey|tiktok|shorts)/i.test(lower)) { targetW = 1080; targetH = 1920; }
        else if (/(?:4k|3840|ultra hd)/i.test(lower)) { targetW = 3840; targetH = 2160; }
        else if (/(?:16:9|yatay|full hd)/i.test(lower)) { targetW = 1920; targetH = 1080; }
        else if (/(?:1:1|kare)/i.test(lower)) { targetW = 1080; targetH = 1080; }
        if (targetW) {
            actions.push({ action: "comp_setup", width: targetW, height: targetH });
        }

        // 2. Global Visual Recipes & Map Styles
        if (/\bvox\b/i.test(lower)) actions.push({ action: "style_recipe", recipe: "vox_doc" });
        else if (/(?:neon|glow|parlayan)/i.test(lower)) actions.push({ action: "style_recipe", recipe: "neon_glow" });
        else if (/(?:eski kağıt|arşiv|tarihi|sepya|vintage)/i.test(lower)) actions.push({ action: "style_recipe", recipe: "vintage_paper" });
        else if (/(?:son dakika|haber stili)/i.test(lower)) actions.push({ action: "style_recipe", recipe: "breaking_news" });
        else if (/(?:uydu|satellite|fotogerçekçi)/i.test(lower)) actions.push({ action: "style_recipe", recipe: "satellite" });
        else if (/(?:koyu harita|karanlık harita|dark map)/i.test(lower)) actions.push({ action: "style_recipe", recipe: "dark" });

        // 3. Split into timed scenes or sequential clauses
        // First split on explicit scene timestamps like "0-2s", "2-6s", "Sahne 1:" if multiple exist
        var sceneSplit = prompt.split(/(?=(?:\b\d+\s*[-–—]\s*\d+\.?\s*(?:saniye|sn|sec|s)\b|\bsahne\s*\d+\s*:))/i).map(function (s) { return s.trim(); }).filter(Boolean);
        var rawClauses = [];
        if (sceneSplit.length > 1) {
            rawClauses = sceneSplit;
        } else {
            // Careful: do NOT split on "ve" when "X ve Y arası" is used!
            var protectedPrompt = prompt.replace(/([A-Za-zÇĞİÖŞÜçğıöşü]+)\s+ile\s+([A-Za-zÇĞİÖŞÜçğıöşü]+)\s+aras/gi, "$1-$2 aras");
            rawClauses = protectedPrompt.split(/(?:[.;\n]+|,\s*(?=(?:sonra|ardından|iki|her iki|kamera|ve\s+(?:sınır|pin|etiket|yaklaş|uzaklaş)))|\bsonra\b|\bardından\b|\bdaha sonra\b|\bthen\b)/i)
                .map(function (s) { return s.trim(); })
                .filter(function (s) { return s.length > 2; });
        }
        if (!rawClauses.length) rawClauses = [prompt];

        var runningTime = 0.0;

        for (var i = 0; i < rawClauses.length; i++) {
            var cl = rawClauses[i];
            var clLow = cl.toLowerCase();

            // Parse optional scene time window e.g. "2-6s" or "3. saniyede"
            var rangeMatch = clLow.match(/\b(\d+(?:\.\d+)?)\s*[-–—]\s*(\d+(?:\.\d+)?)\s*(?:saniye|sn|sec|s)?\b/i);
            var singleTimeMatch = !rangeMatch ? clLow.match(/\b(\d+(?:\.\d+)?)\.?\s*(?:saniyede|saniye|sn|sec|s\b)/i) : null;
            var clauseDur = null;
            if (rangeMatch) {
                runningTime = parseFloat(rangeMatch[1]);
                clauseDur = Math.max(1.0, parseFloat(rangeMatch[2]) - runningTime);
            } else if (singleTimeMatch && /(?:saniyede|başla|anında|^t\s*=)/i.test(clLow)) {
                runningTime = parseFloat(singleTimeMatch[1]);
            } else if (singleTimeMatch && /(?:saniyelik|süreli|boyunca|içinde)/i.test(clLow)) {
                clauseDur = parseFloat(singleTimeMatch[1]);
            }

            // A) CHECK FOR ROUTE / LINE / HIGHWAY / FLIGHT / ROAD SHAPE LAYER FIRST!
            var hasHyphenCityPair = !rangeMatch && /([A-Za-zÇĞİÖŞÜçğıöşü]{3,})\s*[-–—]\s*([A-Za-zÇĞİÖŞÜçğıöşü]{3,})/.test(cl);
            var hasRouteKeyword = hasHyphenCityPair ||
                /(?:otoyol|karayol|havayol|\byol(?:u|unu|unda|dan|lar\w*)?\b|güzergah|guzergah|koridor|rota|uçuş|ucus|çizgi|cizgi|hat(?:tı\w*|ti\w*)?\b|arası|arasında|bağla|highway|motorway|route|flight|from\s+.+\s+to\s+)/i.test(clLow) ||
                /(?:['’`](?:dan|den|tan|ten)\s+.+['’`](?:ya|ye|na|ne|a|e))/i.test(clLow) ||
                /(?:->|→)/.test(cl);
            var endpoints = hasRouteKeyword ? extractRouteEndpointsFromClause(cl) : null;

            if (endpoints && endpoints.length >= 2) {
                var rMode = "driving";
                if (/(?:uçuş|ucus|uçak|hava|yay|kavis|flight|air|plane|arc)/i.test(clLow)) rMode = "flight";
                else if (/(?:düz çizgi|kuş uçuşu|doğrusal|straight)/i.test(clLow)) rMode = "straight";
                else if (/(?:otoyol|karayol|araç|araba|\byol|sürüş|highway|motorway|driving|road)/i.test(clLow)) rMode = "driving";
                else rMode = "auto";

                var defRouteColor = (rMode === "flight") ? "#f43f5e" : "#38bdf8";
                var rColor = detectColorFromText(clLow, defRouteColor);
                var isDashed = /(?:kesikli|noktalı|tireli|dashed)/i.test(clLow);
                var camFollow = /(?:takip|uçarak|ilerle|follow)/i.test(clLow);
                var hasAnimWord = camFollow || !!rangeMatch || /(?:animasyon|hareketli|ok\b|oklu|uçuş|ucus|flight|saniye|\bsn\b)/i.test(clLow);
                var isExplicitStaticShape = !hasAnimWord && /(?:shape\s*layer|vektör|vektor|katman\w*|temsil\s*eden|(?:otoyol|karayol|\byol)\w*\s+(?:çiz|ciz|ekle|oluştur))/i.test(clLow);
                var animateTrim = !isExplicitStaticShape;
                var wantPins = isExplicitStaticShape
                    ? /(?:pin\b|etiket|işaret)/i.test(clLow)
                    : !/(?:pinsiz|etiketsiz)/i.test(clLow);
                var rDur = clauseDur || 4.0;

                actions.push({
                    action: "route",
                    stops: endpoints,
                    mode: rMode,
                    color: rColor,
                    dashed: isDashed,
                    duration: rDur,
                    animateTrim: animateTrim,
                    addPins: wantPins,
                    cameraFollow: camFollow,
                    time: runningTime
                });
                if (animateTrim) runningTime += rDur;

                // Check if same clause ALSO asks for boundaries
                if (/(?:sınır|poligon|boundary)/i.test(clLow)) {
                    endpoints.forEach(function (ep) {
                        actions.push({ action: "boundary", place: ep, color: rColor, duration: 2.0 });
                    });
                }
                continue;
            }

            // A2) SINGLE NAMED HIGHWAY / BRIDGE / TUNNEL (e.g. "Kuzey Marmara Otoyolunu çiz", "Osmangazi Köprüsünü çiz")
            if (/(?:otoyol\w*|köprü\w*|kopru\w*|tünel\w*|tunel\w*|bulvar\w*|cadde\w*)/i.test(clLow) && /(?:çiz|ciz|göster|ekle|oluştur)/i.test(clLow)) {
                var roadQuery = cl
                    .replace(/\b(?:temsil|eden|gösteren|shape|layer|katmanı|katmanını|katman|vektör|çiz|ciz|ekle|oluştur|hazırla|haritada|sahneye|üzerine|kırmızı|mavi|sarı|yeşil|mor|turuncu|beyaz)\b/gi, " ")
                    .replace(/['’`](?:nu|nü|nı|ni|u|ü|ı|i|yu|yü|yı|yi)\b/gi, "")
                    .replace(/\b(otoyol|köprü|tünel)(?:unu|ünü|sünü|sunu|nü|nu|u|ü)\b/gi, "$1u")
                    .replace(/\s+/g, " ")
                    .trim();
                if (roadQuery.length >= 4) {
                    actions.push({
                        action: "named_road",
                        query: roadQuery,
                        color: detectColorFromText(clLow, "#38bdf8"),
                        animateTrim: /(?:animasyon|hareketli)/i.test(clLow)
                    });
                    continue;
                }
            }

            // B) CHECK HUD / HELPER ACTIONS
            if (/(?:köşe harita|locator|mini harita)/i.test(clLow)) {
                actions.push({ action: "hud", kind: "locator" });
            }
            if (/(?:ölçek çubuğu|pusula|kuzey oku|scale bar|compass)/i.test(clLow)) {
                actions.push({ action: "hud", kind: "scale_compass" });
            }
            if (/(?:sis|alan derinliği|dof|ufuk)/i.test(clLow)) {
                actions.push({ action: "hud", kind: "atmosphere_dof" });
            }
            if (/(?:su maskesi|dalga|watermask)/i.test(clLow)) {
                actions.push({ action: "hud", kind: "watermask" });
            }

            // C) EXTRACT PLACE CANDIDATE FOR CAMERA / BOUNDARY / PIN
            var placeToken = null;
            // Try explicit patterns like "İstanbul'a yaklaş", "Türkiye sınırını çiz", "Ankara'ya pin koy"
            var mTarget = cl.match(/([A-Za-zÇĞİÖŞÜçğıöşü]{2,22}(?:\s+[A-Za-zÇĞİÖŞÜçğıöşü]{2,22})?)\s*(?:['’`](?:ya|ye|na|ne|a|e|nın|nin|nun|nün|ın|in|un|ün|da|de|ta|te)\b|\s+(?:sınır|poligon|üzerine|merkezine|şehrine|iline|ülkesine|genel|kadraj|yaklaş|uç|git|odaklan|pin|etiket))/i);
            if (mTarget) {
                placeToken = cleanTurkishPlaceToken(mTarget[1]);
            }
            if (!placeToken) {
                // Check dictionary match inside clause
                for (var pk in COPILOT_KNOWLEDGE.places) {
                    if (stripTurkishAndDiacritics(clLow).indexOf(stripTurkishAndDiacritics(pk)) !== -1) {
                        placeToken = COPILOT_KNOWLEDGE.places[pk].name;
                        break;
                    }
                }
            }
            var hasExplicitGeoVerb = /(?:uzaydan|dünyadan|yaklaş|uzaklaş|uç\b|git\b|odaklan|sınır|poligon|çiz|vurgula|boya|pin\b|etiket|işaret|kamera|keyframe|kadraj|göster)/i.test(clLow);
            if (!placeToken && hasExplicitGeoVerb) {
                // Fallback: strip action verbs when an explicit geo verb exists
                var strippedPlace = cl
                    .replace(/^\d+\s*[-–—]\s*\d+\.?\s*(?:saniye|sn|sec|s)?\s*:?\s*/i, "")
                    .replace(/\b(?:uzaydan|dünyadan|yaklaş|uzaklaş|uç|git|odaklan|sınırını|sınırlarını|sınırı|sınır|poligon|çiz|vurgula|boya|pin|etiket|işaret|koy|ekle|oluştur|hazırla|yap|göster|klasik|radar|kutu|kırmızı|mavi|sarı|yeşil|mor|beyaz|kamera|hareketi|keyframe|yumuşat|ease|f9|sinematik|geniş|kadraj|açılış|final)\b/gi, " ")
                    .replace(/\s+/g, " ")
                    .trim();
                strippedPlace = cleanTurkishPlaceToken(strippedPlace);
                if (strippedPlace && strippedPlace.length >= 3 && strippedPlace.length <= 30) {
                    placeToken = strippedPlace;
                }
            }

            var wantBoundary = /(?:sınır|poligon|vurgula|boya|kapla|boundary|highlight)/i.test(clLow);
            var wantPin = /(?:etiket|pin|işaret|nokta|callout|marker|label)/i.test(clLow);
            var isFromSpace = /(?:uzay|uzaydan|dünya|küre|space|orbit|globe)/i.test(clLow);
            var isZoomIn = isFromSpace || /(?:yaklaş|zoom in|büyüt|yaklaştır|odaklan|uç|git|başla)/i.test(clLow);
            var isZoomOut = /(?:uzaklaş|zoom out|geniş kadraj|genel görünüm)/i.test(clLow);
            var wantCam = isFromSpace || isZoomIn || isZoomOut || /(?:kamera|keyframe|kadraj)/i.test(clLow) || (!!placeToken && !wantBoundary && !wantPin);

            if (wantCam && placeToken) {
                if (isFromSpace && runningTime === 0) {
                    actions.push({ action: "camera_keyframe", place: placeToken, zoom: 3.2, pitch: 20, bearing: 0, time: 0.0 });
                    actions.push({ action: "camera_keyframe", place: placeToken, zoom: null, pitch: 35, bearing: 0, time: clauseDur || 3.5 });
                    runningTime += (clauseDur || 3.5);
                } else {
                    actions.push({
                        action: "camera_keyframe",
                        place: placeToken,
                        zoom: isZoomOut ? 5.2 : null,
                        pitch: isZoomOut ? 22 : 35,
                        bearing: 0,
                        time: runningTime,
                        dualZoomIn: (isZoomIn && runningTime === 0 && rawClauses.length === 1 && !wantBoundary)
                    });
                    runningTime += (clauseDur || 2.8);
                }
            }

            if (wantBoundary && placeToken) {
                var bCol = detectColorFromText(clLow, "#38bdf8");
                actions.push({
                    action: "boundary",
                    place: placeToken,
                    color: bCol,
                    strokeColor: "#f8fafc",
                    fillOpacity: 32,
                    duration: Math.min(3.0, clauseDur || 2.2)
                });
            }

            if (wantPin && placeToken) {
                var pStyle = "radar";
                if (/(?:klasik|damla|classic|location)/i.test(clLow)) pStyle = "location";
                else if (/(?:kutu|callout|vox)/i.test(clLow)) pStyle = "callout";
                else if (/(?:yıldız|başkent|star|capital)/i.test(clLow)) pStyle = "capital";
                else if (/(?:hud|hedef)/i.test(clLow)) pStyle = "hud";
                var pCol = detectColorFromText(clLow, pStyle === "location" ? "#ef4444" : "#38bdf8");
                actions.push({
                    action: "pin",
                    place: placeToken,
                    title: placeToken,
                    style: pStyle,
                    color: pCol
                });
            }

            if (/(?:yumuşat|ease|\bf9\b)/i.test(clLow)) {
                actions.push({ action: "ease" });
            }
            if (/(?:finalize|haritayı işle|yüksek çözünürlük)/i.test(clLow)) {
                actions.push({ action: "finalize", singleFrame: /1-kare|tek kare/i.test(clLow) });
            }
        }

        return actions;
    }

    function appendCopilotQuickActionBar(botBubbleRow) {
        if (!botBubbleRow) return;
        var bubble = botBubbleRow.querySelector(".gl-chat-bubble");
        if (!bubble) return;
        var bar = document.createElement("div");
        bar.className = "gl-chat-quick-actions";

        var btns = [
            { label: "⚡ 1-Kare Harita İşle", fn: function () { finalizeMapcompTiles(true); } },
            { label: "🎬 Tümünü İşle (Finalize)", fn: function () { finalizeMapcompTiles(false); } },
            { label: "✨ Keyframe Yumuşat (F9)", fn: function () {
                var cn = document.getElementById("compNameInput").value || "Mapcomp 1";
                callHost("applyCinematicEaseToMapcomp", { compName: cn, influence: 75 });
            }},
            { label: "↶ Geri Al", fn: function () { callHost("undoLastGeoAction", {}); } }
        ];
        btns.forEach(function (b) {
            var btn = document.createElement("button");
            btn.className = "gl-chat-qa-btn";
            btn.textContent = b.label;
            btn.addEventListener("click", b.fn);
            bar.appendChild(btn);
        });
        bubble.appendChild(bar);
        var stream = document.getElementById("copilotChatStream");
        if (stream) stream.scrollTop = stream.scrollHeight;
    }

    window.executeCopilotIntent = function (p) { return executeCopilotIntent(p); };
    async function executeCopilotIntent(prompt) {
        var lower = prompt.toLowerCase();
        var curName = document.getElementById("compNameInput").value || "Mapcomp 1";

        var botBubbleRow = addCopilotMessage("bot",
            '<p><strong>GeoCopilot Sahne Derleyicisi Çalışıyor...</strong></p>' +
            '<ul class="gl-chat-steps"></ul>'
        );
        var stepsList = botBubbleRow ? botBubbleRow.querySelector(".gl-chat-steps") : null;

        function addStepLog(icon, text, statusClass) {
            if (!stepsList) return null;
            var li = document.createElement("li");
            li.className = "gl-chat-step " + (statusClass || "pending");
            li.innerHTML = '<span class="step-icon">' + icon + '</span> ' + text;
            stepsList.appendChild(li);
            var stream = document.getElementById("copilotChatStream");
            if (stream) stream.scrollTop = stream.scrollHeight;
            return li;
        }

        // Preserve dedicated Strait of Hormuz rich demo ONLY when Hormuz is explicitly requested
        var isHormuzNewsBrief = (lower.indexOf("hürmüz") !== -1 || lower.indexOf("hormuz") !== -1) && (lower.indexOf("iran") !== -1 || lower.indexOf("basra") !== -1);
        if (isHormuzNewsBrief) {
            var copilotZOff = getPreviewToCompZoomOffset();
            addStepLog("✦", "<strong>Haber Senaryosu Çözümlendi:</strong> Hürmüz Boğazı & Jeopolitik Sahne Akışı İcra Ediliyor...", "success");

            map.flyTo([27.5, 51.5], 4.8, { duration: 1.0 });
            await new Promise(function (r) {
                callHost("setMapcompViewKeyframe", {
                    compName: curName, setKeyframe: true, centerLat: 27.5, centerLon: 51.5, lat: 27.5, lon: 51.5,
                    zoom: Math.min(18.5, 4.8 + copilotZOff), pitch: 25, bearing: 0, time: 0.0
                }, r);
            });
            addStepLog("✓", "<strong>0–2. sn:</strong> Orta Doğu açılış kamera keyframe'i eklendi (0.0s)", "success");

            await new Promise(function (r) {
                callHost("setMapcompViewKeyframe", {
                    compName: curName, setKeyframe: true, centerLat: 28.5, centerLon: 53.0, lat: 28.5, lon: 53.0,
                    zoom: Math.min(18.5, 5.6 + copilotZOff), pitch: 30, bearing: 5, time: 2.2
                }, r);
            });
            await new Promise(function (resolveIran) {
                loadCleanIranBoundary(function (errClean, cleanData) {
                    if (!errClean && cleanData && cleanData.paths) {
                        var iranFeat = {
                            id: "iran_clean_" + Date.now(), name: "İran (Kara Sınırı)", type: "POLYGON",
                            lat: cleanData.lat || 32.4279, lon: cleanData.lon || 53.6880, zoom: 5.6, polygons: cleanData.paths, closed: true
                        };
                        pushUniqueFeature(iranFeat);
                        document.getElementById("borderStrokeColor").value = "#f43f5e";
                        document.getElementById("borderFillColor").value = "#f43f5e";
                        drawFeatureInAE(iranFeat);
                    }
                    resolveIran();
                });
            });
            await new Promise(function (r) {
                callHost("addGeoPinLabel", {
                    compName: curName, title: "ABD 5. Filo (Bahreyn)", subtitle: "Basra Körfezi",
                    style: "radar", color: "#38bdf8", fontSize: 28, lat: 26.2285, lon: 50.5860, autoCounterScale: true, counterRotate: true
                }, r);
            });
            addStepLog("✓", "<strong>2–4. sn:</strong> İran sınırları çizildi & ABD 5. Filo pini eklendi (2.2s)", "success");

            await new Promise(function (r) {
                callHost("setMapcompViewKeyframe", {
                    compName: curName, setKeyframe: true, centerLat: 26.5667, centerLon: 56.2500, lat: 26.5667, lon: 56.2500,
                    zoom: Math.min(18.5, 7.8 + copilotZOff), pitch: 40, bearing: -10, time: 4.8
                }, r);
            });
            await new Promise(function (r) {
                callHost("addGeoPinLabel", {
                    compName: curName, title: "Hürmüz Boğazı", subtitle: "Stratejik Petrol Koridoru",
                    style: "callout", color: "#ef4444", fontSize: 30, lat: 26.5667, lon: 56.2500, autoCounterScale: true, counterRotate: true
                }, r);
            });
            await new Promise(function (r) {
                callHost("drawAnimatedRoute", {
                    compName: curName, routeName: "Hürmüz_Petrol_Rotası",
                    coordinates: [[50.5, 27.2], [52.5, 26.8], [54.8, 26.3], [56.25, 26.5667], [57.4, 25.4], [59.0, 24.5]],
                    strokeColor: "#f59e0b", duration: 3.5, dashed: true, addHeadMarker: true, cameraFollowRoute: false
                }, r);
            });
            addStepLog("✓", "<strong>4–7. sn:</strong> Hürmüz Boğazı pini ve hareketli petrol rotası çizildi (4.8s)", "success");

            await new Promise(function (r) {
                callHost("setMapcompViewKeyframe", {
                    compName: curName, setKeyframe: true, centerLat: 27.0, centerLon: 53.5, lat: 27.0, lon: 53.5,
                    zoom: Math.min(18.5, 5.4 + copilotZOff), pitch: 35, bearing: 0, time: 8.5
                }, r);
            });
            await new Promise(function (r) { callHost("applyCinematicEaseToMapcomp", { compName: curName, influence: 75 }, r); });
            addStepLog("✓", "<strong>7–10. sn:</strong> Geniş final kadrajı (8.5s) ve Sinematik F9 Ease uygulandı!", "success");
            appendCopilotQuickActionBar(botBubbleRow);
            return;
        }

        // =====================================================================
        // STAGE 1: COMPILE PROMPT INTO STRUCTURED GEOPLAN ACTIONS (LLM OR NLP)
        // =====================================================================
        var savedAiKey = "";
        try { savedAiKey = localStorage.getItem("geomotion_copilot_ai_key") || ""; } catch (e) {}
        var plan = [];

        if (savedAiKey) {
            var stepAi = addStepLog("🧠", "Yapay Zeka (LLM) sahne planını derliyor...");
            try {
                plan = await compilePromptToGeoPlanLLM(prompt, savedAiKey);
                if (stepAi) {
                    stepAi.className = "gl-chat-step success";
                    stepAi.innerHTML = '<span class="step-icon">✓</span> Yapay Zeka ' + plan.length + ' adımlı sahne planı oluşturdu.';
                }
            } catch (aiErr) {
                if (stepAi) {
                    stepAi.className = "gl-chat-step pending";
                    stepAi.innerHTML = '<span class="step-icon">ℹ️</span> AI servisi yanıt vermedi (' + escapeHtml(aiErr.message) + '), yerleşik NLP motoruna geçildi.';
                }
                plan = compilePromptToGeoPlanLocal(prompt);
            }
        } else {
            plan = compilePromptToGeoPlanLocal(prompt);
        }

        if (!plan || !plan.length) {
            addStepLog("⚠️", 'Komuttan çalıştırılabilir bir coğrafi işlem çıkarılamadı. Örnek: <em>"Ankara - İstanbul arası otoyol çizgi animasyonu hazırla"</em> veya <em>"İzmir\'e uç ve sınırını çiz"</em>.', "failed");
            setStatus("GeoCopilot: Komut anlaşılamadı — lütfen şehir/ülke ve işlem belirtin.", true);
            return;
        }

        // =====================================================================
        // STAGE 2: EXECUTE GEOPLAN ACTIONS IN AFTER EFFECTS & LEAFLET PREVIEW
        // =====================================================================
        var executedCount = 0;

        for (var ai = 0; ai < plan.length; ai++) {
            var act = plan[ai];
            if (!act || !act.action) continue;

            // 1. COMP SETUP
            if (act.action === "comp_setup") {
                var w = parseInt(act.width, 10) || 1920;
                var h = parseInt(act.height, 10) || 1080;
                var dur = parseFloat(act.duration) || parseFloat(document.getElementById("cmResizeDuration").value) || 15.0;
                var stComp = addStepLog("⏳", "Kompozisyon " + w + "×" + h + " formatına ayarlanıyor...");
                await new Promise(function (res) {
                    callHost("resizeMapcomp", { compName: curName, width: w, height: h, fps: 30, duration: dur, recenterRig: true }, function (r) {
                        if (r && r.ok) {
                            executedCount++;
                            refreshActiveCompDetails();
                            stComp.className = "gl-chat-step success";
                            stComp.innerHTML = '<span class="step-icon">✓</span> Kompozisyon ' + w + '×' + h + ' (' + dur + 's) olarak ayarlandı.';
                        }
                        res();
                    });
                });
            }

            // 2. VISUAL STYLE RECIPE / IMAGERY
            else if (act.action === "style_recipe") {
                var recName = act.recipe;
                if (recName === "satellite" || recName === "dark") {
                    var provId = (recName === "satellite") ? "esri_sat" : "carto_dark";
                    applySelectedMapStyle(provId);
                    executedCount++;
                    addStepLog("✓", "Harita altlığı <strong>" + (recName === "satellite" ? "Uydu" : "Karanlık") + "</strong> moduna geçirildi.", "success");
                } else {
                    var chipEl = document.querySelector('.gl-recipe-chip[data-recipe="' + recName + '"]');
                    if (chipEl) {
                        chipEl.click();
                        executedCount++;
                        addStepLog("✓", "Görsel şablon uygulandı: <strong>" + recName + "</strong>", "success");
                    }
                }
            }

            // 3. ROUTE / HIGHWAY / FLIGHT SHAPE LAYER & ANIMATION (OSRM + ARC + STRAIGHT)
            else if (act.action === "route") {
                var rawStops = act.stops || [act.from, act.to].filter(Boolean);
                var stRoute = addStepLog("⏳", "Otoyol / güzergah verisi çekiliyor...");
                var resolvedStops = [];
                for (var si = 0; si < rawStops.length; si++) {
                    var pl = await resolveAnyPlaceDynamic(rawStops[si]);
                    if (pl) {
                        resolvedStops.push(pl);
                        lastTargetLocation = pl;
                    }
                }

                if (resolvedStops.length < 2) {
                    if (stRoute) {
                        stRoute.className = "gl-chat-step failed";
                        stRoute.innerHTML = '<span class="step-icon">✕</span> Güzergah için en az 2 geçerli şehir/konum bulunamadı (' + escapeHtml(rawStops.join(" - ")) + ').';
                    }
                    continue;
                }

                var cleanNamesJoined = resolvedStops.map(function (s) { return s.name; }).join(" → ");
                if (stRoute) {
                    stRoute.innerHTML = '<span class="step-icon">⏳</span> <strong>' + escapeHtml(cleanNamesJoined) + '</strong> gerçek yol geometrisi alınıyor...';
                }

                // Determine auto mode by Haversine distance if needed
                var pFirst = resolvedStops[0];
                var pLast = resolvedStops[resolvedStops.length - 1];
                var dLa = (pLast.lat - pFirst.lat) * Math.PI / 180;
                var dLo = (pLast.lon - pFirst.lon) * Math.PI / 180;
                var hA = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(pFirst.lat * Math.PI / 180) * Math.cos(pLast.lat * Math.PI / 180) * Math.sin(dLo / 2) * Math.sin(dLo / 2);
                var approxKm = 6371 * 2 * Math.atan2(Math.sqrt(hA), Math.sqrt(1 - hA));

                var effMode = act.mode || "driving";
                if (effMode === "auto") {
                    effMode = (approxKm > 2200) ? "flight" : "driving";
                }

                var routeCoords = [];
                var distanceBadgeTxt = approxKm.toFixed(0) + " km";

                if (effMode === "driving") {
                    try {
                        var osrmWaypoints = resolvedStops.map(function (s) { return s.lon + "," + s.lat; }).join(";");
                        var osrmUrl = "https://router.project-osrm.org/route/v1/driving/" + osrmWaypoints + "?overview=full&geometries=geojson";
                        var osrmResp = await fetch(osrmUrl);
                        var osrmJson = await osrmResp.json();
                        if (osrmJson && osrmJson.routes && osrmJson.routes.length) {
                            routeCoords = osrmJson.routes[0].geometry.coordinates;
                            distanceBadgeTxt = (osrmJson.routes[0].distance / 1000).toFixed(1) + " km OSRM Otoyol";
                        }
                    } catch (eOsrm) {}
                }

                if (!routeCoords.length) {
                    if (effMode === "flight" || effMode === "driving") {
                        var stepsArc = 36;
                        var sLon = pLast.lon - pFirst.lon;
                        var sLat = pLast.lat - pFirst.lat;
                        var degD = Math.sqrt(sLon * sLon + sLat * sLat);
                        var lift = (effMode === "flight") ? Math.min(18.0, degD * 0.22) : 0;
                        for (var k = 0; k <= stepsArc; k++) {
                            var tFrac = k / stepsArc;
                            routeCoords.push([
                                pFirst.lon + sLon * tFrac,
                                pFirst.lat + sLat * tFrac + Math.sin(Math.PI * tFrac) * lift
                            ]);
                        }
                        if (effMode === "flight") distanceBadgeTxt = approxKm.toFixed(0) + " km Uçuş";
                    } else {
                        routeCoords = resolvedStops.map(function (s) { return [s.lon, s.lat]; });
                    }
                }

                // Curvature-preserving Douglas-Peucker simplification (~35m tolerance) so AE Shape Layer keeps every real highway bend!
                var aeRouteCoords = (routeCoords.length > 900 && typeof simplifyRingRDP === "function")
                    ? simplifyRingRDP(routeCoords, 0.00035)
                    : routeCoords;

                // Draw route on Leaflet preview; only re-fit Leaflet bounds if the route isn't already visible in the viewport!
                var rColor = act.color || "#38bdf8";
                if (previewRouteLayer && map) map.removeLayer(previewRouteLayer);
                var latLngs = routeCoords.map(function (c) { return [c[1], c[0]]; });
                previewRouteLayer = L.polyline(latLngs, { color: rColor, weight: 4 }).addTo(map);
                var routeBounds = previewRouteLayer.getBounds();
                if (map && (!map.getBounds().intersects(routeBounds) || plan.length > 1)) {
                    map.fitBounds(routeBounds, { padding: [36, 36], animate: false });
                }

                // Sync route tab UI inputs too so user can tweak if desired
                document.getElementById("routeStartInput").value = pFirst.name;
                document.getElementById("routeEndInput").value = pLast.name;
                document.getElementById("routeModeSelect").value = (effMode === "driving" || effMode === "flight") ? effMode : "direct";
                document.getElementById("routeStrokeColor").value = rColor;

                var corridorCenter = routeBounds.getCenter();
                var zOffRoute = getPreviewToCompZoomOffset();
                var shouldAnimTrim = (act.animateTrim !== false);

                // In multi-scene storyboards where explicit scene time was requested, keyframe camera onto corridor
                if (!act.cameraFollow && plan.length > 1 && act.time !== undefined) {
                    var estZ = map ? map.getBoundsZoom(routeBounds, false, L.point(48, 48)) : 6.5;
                    await new Promise(function (resCam) {
                        callHost("setMapcompViewKeyframe", {
                            compName: curName,
                            setKeyframe: true,
                            centerLat: corridorCenter.lat,
                            centerLon: corridorCenter.lng,
                            lat: corridorCenter.lat,
                            lon: corridorCenter.lng,
                            zoom: Math.min(18.5, Math.max(2.8, estZ + zOffRoute)),
                            pitch: 32,
                            bearing: 0,
                            time: act.time || 0
                        }, resCam);
                    });
                }

                // Draw Route Shape Layer directly onto MAP_WORLD_ANCHOR Null in After Effects!
                var routeTitle = resolvedStops.map(function (s) { return s.name; }).join("_");
                var rDur = parseFloat(act.duration) || 4.0;
                await new Promise(function (resDraw) {
                    var rPayload = getMapcompSettings();
                    rPayload.compName = curName;
                    rPayload.routeName = routeTitle;
                    rPayload.coordinates = aeRouteCoords;
                    rPayload.maxVertices = 1200;
                    rPayload.routeMode = effMode;
                    rPayload.strokeColor = rColor;
                    rPayload.strokeWidth = 6;
                    rPayload.duration = rDur;
                    rPayload.dashed = !!act.dashed;
                    rPayload.animateTrim = shouldAnimTrim;
                    rPayload.addHeadMarker = shouldAnimTrim;
                    rPayload.headStyle = "arrow";
                    rPayload.cameraFollowRoute = !!act.cameraFollow;
                    rPayload.corridorLat = corridorCenter.lat;
                    rPayload.corridorLon = corridorCenter.lng;
                    rPayload.corridorZoom = (map ? map.getBoundsZoom(routeBounds, false, L.point(48, 48)) : 6.5) + zOffRoute;
                    rPayload.advancePlayheadToEnd = (shouldAnimTrim && plan.length === 1);
                    callHost("drawAnimatedRoute", rPayload, resDraw);
                });

                // Add start & end city pins ONLY when requested / animated route mode
                if (act.addPins === true) {
                    for (var epIdx = 0; epIdx < resolvedStops.length; epIdx++) {
                        if (epIdx !== 0 && epIdx !== resolvedStops.length - 1) continue;
                        var stp = resolvedStops[epIdx];
                        await new Promise(function (resPin) {
                            callHost("addGeoPinLabel", {
                                compName: curName,
                                title: stp.name,
                                subtitle: "",
                                style: "radar",
                                color: rColor,
                                fontSize: 28,
                                lat: stp.lat,
                                lon: stp.lon,
                                autoCounterScale: true,
                                counterRotate: true
                            }, resPin);
                        });
                    }
                }

                pushUniqueFeature({
                    id: "copilot_route_" + Date.now(),
                    name: "Otoyol: " + cleanNamesJoined,
                    type: "ROUTE",
                    lat: corridorCenter.lat,
                    lon: corridorCenter.lng,
                    zoom: 7,
                    polygons: [aeRouteCoords],
                    closed: false
                });

                executedCount++;
                if (stRoute) {
                    stRoute.className = "gl-chat-step success";
                    stRoute.innerHTML = shouldAnimTrim
                        ? ('<span class="step-icon">✓</span> <strong>' + escapeHtml(cleanNamesJoined) + '</strong> hareketli rota çizildi (' + distanceBadgeTxt + ', ' + aeRouteCoords.length + ' nokta, ' + rDur.toFixed(1) + 's Trim + Ok Takibi)')
                        : ('<span class="step-icon">✓</span> <strong>' + escapeHtml(cleanNamesJoined) + '</strong> gerçek yol Shape Layer\'ı <code>MAP_WORLD_ANCHOR</code> üzerine çizildi (' + distanceBadgeTxt + ', ' + aeRouteCoords.length + ' nokta)');
                }
            }

            // 3B. NAMED OSM ROAD / BRIDGE / TUNNEL SHAPE LAYER
            else if (act.action === "named_road") {
                var stRd = addStepLog("⏳", "<strong>" + escapeHtml(act.query) + "</strong> OpenStreetMap vektör hattı indiriliyor...");
                try {
                    var rdNomUrl = "https://nominatim.openstreetmap.org/search?format=json&polygon_geojson=1&limit=6&q=" + encodeURIComponent(act.query);
                    var rdRes = await fetch(rdNomUrl, { headers: { "Accept": "application/json", "Accept-Language": "tr,en" } });
                    var rdItems = await rdRes.json();
                    var allLines = [];
                    var rdLabel = act.query;
                    for (var ri = 0; ri < (rdItems || []).length; ri++) {
                        if (rdItems[ri].geojson) {
                            var ex = extractPathsFromGeoJSON(rdItems[ri].geojson);
                            if (ex.paths && ex.paths.length && !ex.closed) {
                                allLines = allLines.concat(ex.paths);
                                rdLabel = (rdItems[ri].name || rdItems[ri].display_name.split(",")[0] || act.query).trim();
                            }
                        }
                    }
                    if (allLines.length > 0) {
                        var rdFeat = {
                            id: "osm_road_" + Date.now(),
                            name: rdLabel,
                            type: "HIGHWAY",
                            lat: parseFloat(rdItems[0].lat) || 41.0,
                            lon: parseFloat(rdItems[0].lon) || 29.0,
                            zoom: 10,
                            polygons: allLines,
                            closed: false
                        };
                        pushUniqueFeature(rdFeat);
                        document.getElementById("borderStrokeColor").value = act.color || "#38bdf8";
                        document.getElementById("borderAnimateTrim").checked = !!act.animateTrim;
                        drawFeatureInAE(rdFeat, act.color || "#38bdf8");
                        executedCount++;
                        if (stRd) {
                            stRd.className = "gl-chat-step success";
                            stRd.innerHTML = '<span class="step-icon">✓</span> <strong>' + escapeHtml(rdLabel) + '</strong> (' + allLines.length + ' parça) Shape Layer olarak çizildi!';
                        }
                    } else if (stRd) {
                        stRd.className = "gl-chat-step failed";
                        stRd.innerHTML = '<span class="step-icon">✕</span> "' + escapeHtml(act.query) + '" için vektör yol hattı bulunamadı.';
                    }
                } catch (eRd) {
                    if (stRd) {
                        stRd.className = "gl-chat-step failed";
                        stRd.innerHTML = '<span class="step-icon">✕</span> Yol verisi hatası: ' + escapeHtml(eRd.message);
                    }
                }
            }

            // 4. CAMERA KEYFRAME / FLY-TO
            else if (act.action === "camera_keyframe") {
                var camPl = await resolveAnyPlaceDynamic(act.place);
                if (!camPl) {
                    addStepLog("✕", "Konum bulunamadı: " + escapeHtml(act.place), "failed");
                    continue;
                }
                lastTargetLocation = camPl;
                var zOffCam = getPreviewToCompZoomOffset();
                var targetZ = act.zoom || camPl.zoom || 7.5;
                var tSec = parseFloat(act.time) || 0.0;

                if (act.dualZoomIn) {
                    var wideZ = Math.max(3.2, targetZ - 2.8);
                    await new Promise(function (r1) {
                        callHost("setMapcompViewKeyframe", {
                            compName: curName, setKeyframe: true, clearOldKeyframes: true,
                            centerLat: camPl.lat, centerLon: camPl.lon, lat: camPl.lat, lon: camPl.lon,
                            zoom: Math.min(18.5, wideZ + zOffCam), pitch: 18, bearing: 0, time: 0.0
                        }, r1);
                    });
                    map.flyTo([camPl.lat, camPl.lon], targetZ, { duration: 1.1 });
                    await new Promise(function (r2) {
                        callHost("setMapcompViewKeyframe", {
                            compName: curName, setKeyframe: true,
                            centerLat: camPl.lat, centerLon: camPl.lon, lat: camPl.lat, lon: camPl.lon,
                            zoom: Math.min(18.5, targetZ + zOffCam), pitch: act.pitch || 35, bearing: act.bearing || 0, time: 3.0
                        }, r2);
                    });
                    executedCount++;
                    addStepLog("✓", "<strong>" + escapeHtml(camPl.name) + "</strong> sinematik yaklaşma eklendi (0.0s → 3.0s, Z: " + targetZ.toFixed(1) + ")", "success");
                } else {
                    map.flyTo([camPl.lat, camPl.lon], targetZ, { duration: 1.0 });
                    await new Promise(function (r3) {
                        callHost("setMapcompViewKeyframe", {
                            compName: curName, setKeyframe: true,
                            centerLat: camPl.lat, centerLon: camPl.lon, lat: camPl.lat, lon: camPl.lon,
                            zoom: Math.min(18.5, targetZ + zOffCam), pitch: act.pitch || 32, bearing: act.bearing || 0, time: tSec
                        }, r3);
                    });
                    executedCount++;
                    addStepLog("✓", "<strong>" + escapeHtml(camPl.name) + "</strong> kamera keyframe'i eklendi (◆ " + tSec.toFixed(1) + "s, Z: " + targetZ.toFixed(1) + ")", "success");
                }
            }

            // 5. BOUNDARY POLYGON (CLEAN LAND COASTLINE)
            else if (act.action === "boundary") {
                var bName = act.place || (lastTargetLocation && lastTargetLocation.name);
                if (!bName) continue;
                var stBnd = addStepLog("⏳", "<strong>" + escapeHtml(bName) + "</strong> kara sınırı hazırlanıyor...");

                if (act.color) document.getElementById("borderFillColor").value = act.color;
                if (act.strokeColor) document.getElementById("borderStrokeColor").value = act.strokeColor;
                if (act.fillOpacity !== undefined) document.getElementById("borderFillOpacity").value = String(act.fillOpacity);
                if (act.duration) document.getElementById("borderAnimDuration").value = String(act.duration);

                var drewCountry = await new Promise(function (resClean) {
                    getCleanCountry(bName, function (cData) {
                        if (cData && cData.paths && cData.paths.length > 0) {
                            var cFeat = {
                                id: "copilot_clean_" + Date.now(),
                                name: cData.name + " (Kara Sınırı)",
                                type: "POLYGON",
                                lat: cData.lat || 0, lon: cData.lon || 0, zoom: 5.8,
                                polygons: cData.paths, closed: true
                            };
                            pushUniqueFeature(cFeat);
                            drawFeatureInAE(cFeat, act.color);
                            resClean(cFeat);
                        } else {
                            resClean(null);
                        }
                    });
                });

                if (drewCountry) {
                    executedCount++;
                    stBnd.className = "gl-chat-step success";
                    stBnd.innerHTML = '<span class="step-icon">✓</span> <strong>' + escapeHtml(drewCountry.name) + '</strong> Shape Layer olarak çizildi!';
                } else {
                    try {
                        var nomUrl = "https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&polygon_geojson=1&limit=4&q=" + encodeURIComponent(bName);
                        var nomRes = await fetch(nomUrl, { headers: { "Accept": "application/json", "Accept-Language": "tr,en" } });
                        var nomData = await nomRes.json();
                        if (nomData && nomData.length) {
                            var bestNom = nomData[0];
                            for (var nbi = 0; nbi < nomData.length; nbi++) {
                                if (nomData[nbi].geojson && (nomData[nbi].geojson.type === "Polygon" || nomData[nbi].geojson.type === "MultiPolygon")) {
                                    bestNom = nomData[nbi];
                                    break;
                                }
                            }
                            await new Promise(function (resFeat) {
                                resolveNominatimItemToFeature(bestNom, function (newFeat) {
                                    if (newFeat && newFeat.polygons && newFeat.polygons.length > 0) {
                                        pushUniqueFeature(newFeat);
                                        selectFeature(newFeat.id, false);
                                        drawFeatureInAE(newFeat, act.color);
                                        executedCount++;
                                        stBnd.className = "gl-chat-step success";
                                        stBnd.innerHTML = '<span class="step-icon">✓</span> <strong>' + escapeHtml(newFeat.name) + '</strong> (' + newFeat.polygons.length + ' kara halkası) Shape Layer olarak çizildi!';
                                    } else {
                                        stBnd.className = "gl-chat-step failed";
                                        stBnd.innerHTML = '<span class="step-icon">✕</span> ' + escapeHtml(bName) + ' için poligon sınırı bulunamadı.';
                                    }
                                    resFeat();
                                });
                            });
                        }
                    } catch (eBnd) {
                        stBnd.className = "gl-chat-step failed";
                        stBnd.innerHTML = '<span class="step-icon">✕</span> Sınır indirme hatası: ' + escapeHtml(eBnd.message);
                    }
                }
            }

            // 6. PIN / LABEL TEMPLATE
            else if (act.action === "pin") {
                var pTarget = await resolveAnyPlaceDynamic(act.place || (lastTargetLocation && lastTargetLocation.name));
                if (!pTarget) continue;
                lastTargetLocation = pTarget;
                await new Promise(function (resP) {
                    callHost("addGeoPinLabel", {
                        compName: curName,
                        title: act.title || pTarget.name,
                        subtitle: act.subtitle !== undefined ? act.subtitle : (pTarget.lat.toFixed(2) + "° N, " + pTarget.lon.toFixed(2) + "° E"),
                        style: act.style || "radar",
                        color: act.color || "#38bdf8",
                        fontSize: 30,
                        lat: pTarget.lat,
                        lon: pTarget.lon,
                        autoCounterScale: true,
                        counterRotate: true
                    }, resP);
                });
                executedCount++;
                addStepLog("✓", "<strong>" + escapeHtml(act.title || pTarget.name) + "</strong> pin etiketi eklendi (" + (act.style || "radar") + ")", "success");
            }

            // 7. HUD HELPERS
            else if (act.action === "hud") {
                var sHud = getMapcompSettings();
                if (act.kind === "locator") callHost("createLocatorInsetMap", sHud);
                else if (act.kind === "scale_compass") callHost("createScaleBarAndCompass", sHud);
                else if (act.kind === "atmosphere_dof") callHost("applyMapAtmosphereAndDOF", sHud);
                else if (act.kind === "watermask") callHost("createWatermaskLayer", sHud);
                executedCount++;
                addStepLog("✓", "Harita yardımcı katmanı eklendi: <strong>" + escapeHtml(act.kind) + "</strong>", "success");
            }

            // 8. EASE & FINALIZE
            else if (act.action === "ease") {
                await new Promise(function (rE) { callHost("applyCinematicEaseToMapcomp", { compName: curName, influence: 75 }, rE); });
                executedCount++;
                addStepLog("✓", "Tüm kamera keyframe geçişleri F9 Sinematik Ease ile yumuşatıldı.", "success");
            }
            else if (act.action === "finalize") {
                finalizeMapcompTiles(!!act.singleFrame);
                executedCount++;
                addStepLog("✓", "Yüksek çözünürlüklü harita karoları işleniyor (Finalize)...", "success");
            }
        }

        if (typeof window.syncPreviewFromAE === "function") {
            window.syncPreviewFromAE(true);
        }

        if (executedCount > 0) {
            addStepLog("✦", "<strong>" + executedCount + " işlem After Effects sahnesine uygulandı!</strong> Aşağıdan harita karolarını tek tıkla işleyebilirsiniz:", "success");
            appendCopilotQuickActionBar(botBubbleRow);
            setStatus("GeoCopilot: " + executedCount + " adım After Effects sahnesine işlendi!");
        } else {
            addStepLog("⚠️", "İşlem tamamlanamadı — lütfen şehir/ülke adını kontrol edin.", "failed");
        }
    }

    // =========================================================================
    // 9. LOCAL MCP HTTP/RPC BRIDGE SERVER (127.0.0.1:47321)
    // =========================================================================
    var mcpBridgePort = 47321;
    var mcpBridgeServer = null;

    function callHostAsync(fnName, payloadObj) {
        return new Promise(function (resolve) {
            callHost(fnName, payloadObj || {}, function (res) {
                resolve(res || { ok: true });
            });
        });
    }

    async function resolveMcpPlaceOrCoord(placeStr, latVal, lonVal) {
        if (latVal !== undefined && lonVal !== undefined && !isNaN(parseFloat(latVal)) && !isNaN(parseFloat(lonVal))) {
            return {
                name: placeStr || (parseFloat(latVal).toFixed(4) + ", " + parseFloat(lonVal).toFixed(4)),
                lat: parseFloat(latVal),
                lon: parseFloat(lonVal),
                zoom: 8.5
            };
        }
        if (!placeStr) return null;
        var s = String(placeStr).trim();
        var mCoord = s.match(/^([-+]?\d{1,2}(?:\.\d+)?)[,\s]+([-+]?\d{1,3}(?:\.\d+)?)$/);
        if (mCoord) {
            return { name: s, lat: parseFloat(mCoord[1]), lon: parseFloat(mCoord[2]), zoom: 11.0 };
        }
        return await resolveAnyPlaceDynamic(s);
    }

    async function handleMcpRpcAction(action, params) {
        params = params || {};
        var curName = params.compName || (document.getElementById("compNameInput") && document.getElementById("compNameInput").value) || "Mapcomp 1";

        if (action === "get_status" || action === "ping") {
            var hostInfo = await callHostAsync("getHostStatus", {});
            var center = map && map.getCenter ? map.getCenter() : { lat: 39.9255, lng: 32.8663 };
            return {
                ok: true,
                bridgePort: mcpBridgePort,
                pluginVersion: CURRENT_VERSION,
                ae: hostInfo,
                mapView: {
                    lat: center.lat,
                    lon: center.lng,
                    zoom: map && map.getZoom ? map.getZoom() : 6.0,
                    pitch: parseFloat((document.getElementById("inpViewPitch") && document.getElementById("inpViewPitch").value) || "35"),
                    bearing: parseFloat((document.getElementById("inpViewBearing") && document.getElementById("inpViewBearing").value) || "0"),
                    style: selectedModalStyleId || "esri_sat",
                    hasMapTilerKey: !!(maptilerApiKey && maptilerApiKey.length > 4)
                }
            };
        }

        if (action === "create_mapcomp") {
            if (params.style) applySelectedMapStyle(params.style);
            var resolved = await resolveMcpPlaceOrCoord(params.place, params.lat, params.lon);
            var settings = getMapcompSettings();
            if (params.compName) settings.compName = params.compName;
            if (params.width) settings.width = parseInt(params.width, 10);
            if (params.height) settings.height = parseInt(params.height, 10);
            if (params.fps) settings.fps = parseFloat(params.fps);
            if (params.duration) settings.duration = parseFloat(params.duration);
            if (resolved) {
                settings.centerLat = resolved.lat;
                settings.centerLon = resolved.lon;
                settings.lat = resolved.lat;
                settings.lon = resolved.lon;
                if (!params.zoom && resolved.zoom) settings.zoom = resolved.zoom;
            }
            if (params.zoom) settings.zoom = parseFloat(params.zoom);
            if (params.pitch !== undefined) settings.pitch = parseFloat(params.pitch);
            if (params.bearing !== undefined) settings.bearing = parseFloat(params.bearing);

            if (map) {
                map.setView([settings.centerLat, settings.centerLon], Math.max(2.5, settings.zoom - getPreviewToCompZoomOffset()));
            }
            var resCreate = await callHostAsync("createMapcomp", settings);
            refreshActiveCompDetails();
            return resCreate;
        }

        if (action === "set_camera") {
            var camTarget = await resolveMcpPlaceOrCoord(params.place, params.lat, params.lon);
            var settingsCam = getMapcompSettings();
            settingsCam.compName = curName;
            settingsCam.setKeyframe = (params.setKeyframe !== false);
            settingsCam.clearOldKeyframes = !!params.clearOldKeyframes;
            if (camTarget) {
                settingsCam.centerLat = camTarget.lat;
                settingsCam.centerLon = camTarget.lon;
                settingsCam.lat = camTarget.lat;
                settingsCam.lon = camTarget.lon;
                if (params.zoom === undefined && camTarget.zoom) {
                    settingsCam.zoom = Math.min(18.5, camTarget.zoom + getPreviewToCompZoomOffset());
                }
            }
            if (params.zoom !== undefined) settingsCam.zoom = parseFloat(params.zoom);
            if (params.pitch !== undefined) settingsCam.pitch = parseFloat(params.pitch);
            if (params.bearing !== undefined) settingsCam.bearing = parseFloat(params.bearing);
            if (params.time !== undefined) settingsCam.time = parseFloat(params.time);

            if (map && camTarget) {
                map.flyTo([camTarget.lat, camTarget.lon], Math.max(2.5, settingsCam.zoom - getPreviewToCompZoomOffset()), { duration: 0.9 });
            }
            return await callHostAsync("setMapcompViewKeyframe", settingsCam);
        }

        if (action === "draw_route") {
            var rawStops = (Array.isArray(params.stops) && params.stops.length >= 2)
                ? params.stops
                : [params.from, params.to].filter(Boolean);
            if (rawStops.length < 2) {
                return { ok: false, error: "En az 2 durak (stops veya from/to) belirtilmelidir." };
            }
            var resolvedStops = [];
            for (var si = 0; si < rawStops.length; si++) {
                var st = await resolveMcpPlaceOrCoord(rawStops[si]);
                if (st) resolvedStops.push(st);
            }
            if (resolvedStops.length < 2) {
                return { ok: false, error: "Durak konumları çözümlenemedi: " + rawStops.join(", ") };
            }

            var mode = params.mode || "driving";
            var coords = [];
            var distSummary = "";
            if (mode === "driving") {
                try {
                    var wpStr = resolvedStops.map(function (s) { return s.lon + "," + s.lat; }).join(";");
                    var osrmResp = await fetch("https://router.project-osrm.org/route/v1/driving/" + wpStr + "?overview=full&geometries=geojson");
                    var osrmJson = await osrmResp.json();
                    if (osrmJson && osrmJson.routes && osrmJson.routes.length) {
                        coords = osrmJson.routes[0].geometry.coordinates;
                        distSummary = (osrmJson.routes[0].distance / 1000).toFixed(1) + " km OSRM";
                    }
                } catch (eOsrm) {}
            }
            if (!coords.length) {
                if (mode === "flight") {
                    for (var li = 0; li < resolvedStops.length - 1; li++) {
                        var a = resolvedStops[li], b = resolvedStops[li + 1];
                        var sLon = b.lon - a.lon, sLat = b.lat - a.lat;
                        var lift = Math.min(18.0, Math.sqrt(sLon * sLon + sLat * sLat) * 0.22);
                        for (var k = (li === 0 ? 0 : 1); k <= 36; k++) {
                            var t = k / 36;
                            coords.push([a.lon + sLon * t, a.lat + sLat * t + Math.sin(Math.PI * t) * lift]);
                        }
                    }
                } else {
                    coords = resolvedStops.map(function (s) { return [s.lon, s.lat]; });
                }
            }

            var aeCoords = (coords.length > 900 && typeof simplifyRingRDP === "function")
                ? simplifyRingRDP(coords, 0.00035)
                : coords;
            var rColor = params.color || "#f43f5e";
            if (previewRouteLayer && map) map.removeLayer(previewRouteLayer);
            if (map) {
                previewRouteLayer = L.polyline(aeCoords.map(function (c) { return [c[1], c[0]]; }), { color: rColor, weight: 4 }).addTo(map);
                map.fitBounds(previewRouteLayer.getBounds(), { padding: [36, 36], animate: false });
            }

            var rPayload = getMapcompSettings();
            rPayload.compName = curName;
            rPayload.routeName = resolvedStops.map(function (s) { return s.name; }).join("_");
            rPayload.coordinates = aeCoords;
            rPayload.maxVertices = 1200;
            rPayload.routeMode = mode;
            rPayload.strokeColor = rColor;
            rPayload.strokeWidth = parseFloat(params.strokeWidth) || 6;
            rPayload.duration = parseFloat(params.duration) || 4.0;
            rPayload.dashed = !!params.dashed;
            rPayload.animateTrim = (params.animateTrim !== false);
            rPayload.addHeadMarker = (params.animateTrim !== false) && (params.addHeadMarker !== false);
            rPayload.headStyle = params.headStyle || "arrow";
            rPayload.cameraFollowRoute = !!params.cameraFollow;
            if (map) {
                var rBounds = previewRouteLayer.getBounds();
                var rCenter = rBounds.getCenter();
                rPayload.corridorLat = rCenter.lat;
                rPayload.corridorLon = rCenter.lng;
                rPayload.corridorZoom = map.getBoundsZoom(rBounds, false, L.point(48, 48)) + getPreviewToCompZoomOffset();
            }

            var drawRes = await callHostAsync("drawAnimatedRoute", rPayload);
            if (params.addPins !== false) {
                var endIndices = [0, resolvedStops.length - 1];
                for (var ei = 0; ei < endIndices.length; ei++) {
                    var ep = resolvedStops[endIndices[ei]];
                    await callHostAsync("addGeoPinLabel", {
                        compName: curName,
                        title: ep.name,
                        subtitle: "",
                        style: "radar",
                        color: rColor,
                        fontSize: 28,
                        lat: ep.lat,
                        lon: ep.lon,
                        autoCounterScale: true,
                        counterRotate: true
                    });
                }
            }
            return {
                ok: drawRes.ok !== false,
                routeName: rPayload.routeName,
                distance: distSummary || undefined,
                vertices: aeCoords.length,
                message: drawRes.message || ("Rota çizildi: " + rPayload.routeName)
            };
        }

        if (action === "draw_boundary") {
            var bPlace = params.place;
            if (!bPlace) return { ok: false, error: "place parametresi gereklidir." };
            if (params.fillColor) document.getElementById("borderFillColor").value = params.fillColor;
            if (params.strokeColor) document.getElementById("borderStrokeColor").value = params.strokeColor;
            if (params.strokeWidth !== undefined) document.getElementById("borderStrokeWidth").value = String(params.strokeWidth);
            if (params.fillOpacity !== undefined) document.getElementById("borderFillOpacity").value = String(params.fillOpacity);
            if (params.animDuration !== undefined) document.getElementById("borderAnimDuration").value = String(params.animDuration);
            document.getElementById("borderAnimateTrim").checked = (params.animateTrim !== false);
            document.getElementById("borderDashedStroke").checked = !!params.dashed;
            var seaChk = document.getElementById("chkIncludeSea");
            if (seaChk) seaChk.checked = !!params.includeSea;

            var feat = await new Promise(function (resolveFeat) {
                getCleanCountry(bPlace, function (cData) {
                    if (cData && cData.paths && cData.paths.length) {
                        resolveFeat({
                            id: "mcp_clean_" + Date.now(),
                            name: cData.name + " (Kara Sınırı)",
                            type: "POLYGON",
                            lat: cData.lat || 0, lon: cData.lon || 0, zoom: 5.8,
                            polygons: cData.paths, closed: true
                        });
                        return;
                    }
                    var nomUrl = "https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&polygon_geojson=1&limit=4&q=" + encodeURIComponent(bPlace);
                    fetch(nomUrl, { headers: { "Accept": "application/json", "Accept-Language": "tr,en" } })
                        .then(function (r) { return r.json(); })
                        .then(function (arr) {
                            if (!arr || !arr.length) { resolveFeat(null); return; }
                            var best = arr[0];
                            for (var i = 0; i < arr.length; i++) {
                                if (arr[i].geojson && (arr[i].geojson.type === "Polygon" || arr[i].geojson.type === "MultiPolygon")) {
                                    best = arr[i];
                                    break;
                                }
                            }
                            resolveNominatimItemToFeature(best, function (f) { resolveFeat(f); });
                        })
                        .catch(function () { resolveFeat(null); });
                });
            });

            if (!feat || !feat.polygons || !feat.polygons.length) {
                return { ok: false, error: "'" + bPlace + "' için poligon sınırı bulunamadı." };
            }
            pushUniqueFeature(feat);
            selectFeature(feat.id, false);
            drawFeatureInAE(feat, params.fillColor);
            return {
                ok: true,
                name: feat.name,
                rings: feat.polygons.length,
                message: feat.name + " (" + feat.polygons.length + " halka) Shape Layer olarak çizildi."
            };
        }

        if (action === "add_pin") {
            var pinLoc = await resolveMcpPlaceOrCoord(params.place, params.lat, params.lon);
            if (!pinLoc) return { ok: false, error: "Pin konumu bulunamadı." };
            return await callHostAsync("addGeoPinLabel", {
                compName: curName,
                title: params.title || pinLoc.name,
                subtitle: params.subtitle !== undefined ? params.subtitle : "",
                style: params.style || "radar",
                color: params.color || "#38bdf8",
                fontSize: parseInt(params.fontSize, 10) || 30,
                lat: pinLoc.lat,
                lon: pinLoc.lon,
                autoCounterScale: true,
                counterRotate: true
            });
        }

        if (action === "finalize_map") {
            if (params.mapStyle) applySelectedMapStyle(params.mapStyle);
            finalizeMapcompTiles(!!params.singleFrame);
            return {
                ok: true,
                singleFrame: !!params.singleFrame,
                message: (params.singleFrame ? "1-Kare " : "Tam ") + "harita karoları işleniyor (Finalize başlatıldı)."
            };
        }

        if (action === "apply_style_recipe") {
            var chipEl = document.querySelector('.gl-recipe-chip[data-recipe="' + (params.recipe || "vox_doc") + '"]');
            if (!chipEl) return { ok: false, error: "Bilinmeyen şablon: " + params.recipe };
            chipEl.click();
            return { ok: true, recipe: params.recipe, message: "Görsel şablon uygulandı: " + params.recipe };
        }

        if (action === "resize_mapcomp") {
            var w = parseInt(params.width, 10) || 1920;
            var h = parseInt(params.height, 10) || 1080;
            var dur = parseFloat(params.duration) || parseFloat((document.getElementById("cmResizeDuration") && document.getElementById("cmResizeDuration").value) || "15");
            var resResize = await callHostAsync("resizeMapcomp", {
                compName: curName, width: w, height: h, fps: 30, duration: dur, recenterRig: (params.recenterRig !== false)
            });
            refreshActiveCompDetails();
            return resResize;
        }

        if (action === "run_copilot") {
            if (!params.prompt) return { ok: false, error: "prompt parametresi gereklidir." };
            await executeCopilotIntent(params.prompt);
            return { ok: true, message: "GeoCopilot komutu çalıştırıldı: " + params.prompt };
        }

        if (action === "undo") {
            return await callHostAsync("undoLastGeoAction", {});
        }

        return { ok: false, error: "Bilinmeyen MCP aksiyonu: " + action };
    }

    function startMcpBridgeServer() {
        if (typeof window.require !== "function") return;
        var http, fs, path, os;
        try {
            http = window.require("http");
            fs = window.require("fs");
            path = window.require("path");
            os = window.require("os");
        } catch (eReq) {
            return;
        }

        var port = parseInt(localStorage.getItem("geomotion_mcp_port") || "47321", 10) || 47321;
        mcpBridgePort = port;
        var statusEl = document.getElementById("lblMcpBridgeStatus");

        try {
            mcpBridgeServer = http.createServer(function (req, res) {
                res.setHeader("Content-Type", "application/json; charset=utf-8");
                if (req.method === "GET" && req.url === "/health") {
                    res.end(JSON.stringify({ ok: true, name: "GeoMotion Pro Bridge", version: CURRENT_VERSION, port: port }));
                    return;
                }
                if (req.method === "POST" && req.url === "/rpc") {
                    var body = "";
                    req.on("data", function (chunk) { body += chunk; });
                    req.on("end", function () {
                        var payload = {};
                        try { payload = JSON.parse(body || "{}"); } catch (eJson) {
                            res.statusCode = 400;
                            res.end(JSON.stringify({ ok: false, error: "Invalid JSON body" }));
                            return;
                        }
                        handleMcpRpcAction(payload.action, payload.params || {})
                            .then(function (out) {
                                res.end(JSON.stringify(out || { ok: true }));
                            })
                            .catch(function (err) {
                                res.statusCode = 500;
                                res.end(JSON.stringify({ ok: false, error: err && err.message ? err.message : String(err) }));
                            });
                    });
                    return;
                }
                res.statusCode = 404;
                res.end(JSON.stringify({ ok: false, error: "Not found" }));
            });

            mcpBridgeServer.on("error", function (err) {
                if (statusEl) {
                    statusEl.textContent = "⚠️ Port " + port + " meşgul (" + (err.code || err.message) + ")";
                    statusEl.style.color = "#fbbf24";
                }
            });

            mcpBridgeServer.listen(port, "127.0.0.1", function () {
                try {
                    var discFile = path.join(os.homedir(), ".geomotion_mcp_bridge.json");
                    fs.writeFileSync(discFile, JSON.stringify({
                        port: port,
                        pid: process.pid,
                        version: CURRENT_VERSION,
                        startedAt: new Date().toISOString()
                    }, null, 2), "utf8");
                } catch (eDisc) {}
                if (statusEl) {
                    statusEl.textContent = "🟢 MCP Köprüsü Aktif (127.0.0.1:" + port + ")";
                    statusEl.style.color = "#34d399";
                }
            });

            window.addEventListener("beforeunload", function () {
                try { if (mcpBridgeServer) mcpBridgeServer.close(); } catch (e) {}
            });
        } catch (eSrv) {}
    }

    function bindMcpConfigCopyButton() {
        var btn = document.getElementById("btnCopyMcpConfig");
        if (!btn) return;
        btn.addEventListener("click", function () {
            var mcpEntryPath = "/Library/Application Support/Adobe/CEP/extensions/com.geomotion.cep/mcp-server/index.js";
            if (typeof window.require === "function") {
                try {
                    var pathMod = window.require("path");
                    var osMod = window.require("os");
                    var fsMod = window.require("fs");
                    var userPath = pathMod.join(osMod.homedir(), "Library/Application Support/Adobe/CEP/extensions/com.geomotion.cep/mcp-server/index.js");
                    if (fsMod.existsSync(userPath)) {
                        mcpEntryPath = userPath;
                    } else if (typeof __dirname === "string") {
                        var relPath = pathMod.resolve(__dirname, "..", "mcp-server", "index.js");
                        if (fsMod.existsSync(relPath)) mcpEntryPath = relPath;
                    }
                } catch (eP) {}
            }
            var snippet = JSON.stringify({
                mcpServers: {
                    "geomotion-pro": {
                        command: "node",
                        args: [mcpEntryPath]
                    }
                }
            }, null, 2);
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(snippet).then(function () {
                    setStatus("📋 GeoMotion Pro MCP config panoya kopyalandı!");
                });
            } else {
                var ta = document.createElement("textarea");
                ta.value = snippet;
                document.body.appendChild(ta);
                ta.select();
                document.execCommand("copy");
                document.body.removeChild(ta);
                setStatus("📋 GeoMotion Pro MCP config panoya kopyalandı!");
            }
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        var verStr = "v" + (GeoUpdater.currentVersion || "3.0.1");
        var verAbout = document.getElementById("lblInstalledVer");
        if (verAbout) verAbout.textContent = verStr;
        var verFoot = document.getElementById("lblFooterVer");
        if (verFoot) verFoot.textContent = verStr;

        ensureHostScriptLoaded(function () {
            refreshActiveCompDetails();
        });
        loadSavedLanguage();
        loadSavedUiScale();
        loadSavedMapLabelLang();
        loadSavedMapTilerKey();
        initMap();
        seedInitialFeatureCollection();
        bindEvents();
        bindCopilotEvents();
        bindMcpConfigCopyButton();
        startMcpBridgeServer();
        renderMapStyleGallery("all");
        updateActiveMapStylePillLabel();

        // Drag-and-Drop GeoJSON / GPX / KML / CSV directly onto the Map Viewport!
        var vpWrap = document.querySelector(".gl-viewport-wrapper");
        if (vpWrap) {
            vpWrap.addEventListener("dragover", function (ev) {
                ev.preventDefault();
                vpWrap.style.outline = "2px dashed #38bdf8";
            });
            vpWrap.addEventListener("dragleave", function () {
                vpWrap.style.outline = "";
            });
            vpWrap.addEventListener("drop", function (ev) {
                ev.preventDefault();
                vpWrap.style.outline = "";
                var files = ev.dataTransfer && ev.dataTransfer.files;
                var fileInp = document.getElementById("inpImportGeoJSONFile");
                if (files && files.length && fileInp) {
                    try {
                        var dt = new DataTransfer();
                        dt.items.add(files[0]);
                        fileInp.files = dt.files;
                        fileInp.dispatchEvent(new Event("change"));
                    } catch (eDrop) {}
                }
            });
        }

        // Check for updates quietly in background after 3 seconds
        setTimeout(function () {
            GeoUpdater.checkUpdate(true);
        }, 3000);
    });
})();
