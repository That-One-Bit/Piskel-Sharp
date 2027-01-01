(() => {
  const ns = $.namespace('pskl');

  ns.Locales = {
    en_US: "English (US)",
    es_MX: "Español (MX)"
  };

  (window.piskel_locales = window.piskel_locales || {}).en_US = {
    // Drawing tools
    circleDrawingTool: () => "Circle Tool",
    colorPickerDrawingTool: () => "Color Picker",
    colorSwapDrawingTool: () => "Paint All Pixels of the Same Color",
    colorSwapDrawingToolDescriptorApplyToAllLayers: () => "Apply to All Layers",
    colorSwapDrawingToolDescriptorApplyToAllFrames: () => "Apply to All Frames",
    ditheringDrawingTool: () => "Dithering Tool",
    ditheringDrawingToolDescriptorUse25: () => "Use 25% Dithering",
    ditheringDrawingToolDescriptorUse75: () => "Use 75% Dithering",
    eraserDrawingTool: () => "Eraser Tool",
    filledCircleDrawingTool: () => "Filled Circle Tool",
    filledRectangleDrawingTool: () => "Filled Rectangle Tool",
    lightenDrawingTool: () => "Lighten",
    lightenDrawingToolDescriptorDarken: () => "Darken",
    lightenDrawingToolDescriptorApplyOncePerPixel: () => "Apply Only Once per Pixel",
    moveDrawingTool: () => "Move Tool",
    moveDrawingToolDescriptorApplyToAllLayers: () => "Apply to All Layers",
    moveDrawingToolDescriptorApplyToAllFrames: () => "Apply to All Frames",
    moveDrawingToolDescriptorWrapCanvas: () => "Wrap Canvas Borders",
    paintBucketDrawingTool: () => "Paint Bucket Tool",
    rectangleDrawingTool: () => "Rectangle Tool",
    shapeToolDrawingDescriptorKeep1To1Ratio: () => "Keep 1 to 1 Ratio",
    shapeToolDrawingDescriptorFillShape: () => "Fill Created Shape",
    simplePenDrawingTool: () => "Pen Tool",
    strokeDrawingTool: () => "Stroke Tool",
    strokeDrawingToolDescriptorDrawStraightLine: () => "Hold Shift to draw straight lines",
    verticalMirrorPenDrawingTool: () => "Vertical Mirror Pen",
    verticalMirrorPenDrawingToolDescriptorHorizAxis: () => "Use Horizontal Axis",
    verticalMirrorPenDrawingToolDescriptorHorizAndVertAxis: () => "Use Horizontal and Vertical Axis",
    outlinerDrawingTool: () => "Outliner Tool",
    outlinerDrawingToolDescriptorFillCorners: () => "Fill Corners",
    shiftIndexDrawingTool: () => "Shift Palette Color Index Tool",
    shiftIndexDescriptorUsage: () => "Changes the color of pixels which are in the current palette. \n For each pixel it touches, the next or previous color within the palette will be used. \n Use the primary and secondary colors in the palette to set \n cell shade range boundaries. For example if your palette has: \n - light red, dark red, light blue, dark blue - \n you would want to set the primary color to light red and secondary to dark red. \n This will prevent the brush from cycling red to blue",
    shiftIndexDescriptorShiftBack: () => "Shift Index Backwards",
    pencilDrawingTool: () => "Pencil Tool",
    pencilDrawingToolDescriptorDescription: () => "Classic Macintosh style Pencil. \n Draws in the opposite color of the pixel the stroke begins on. \n If the stroke begins on transparent, or the secondary color, it draws in the primary color. \n If the stroke begins on the primary color, it draws in the secondary color. \n This minimizes the need to switch between selected colors. \n To draw in a single color you won't need to change colors or tools at all.",

    // Transform tools
    centerTransformTool: () => "Align Image to the Center",
    centerTransformToolDescriptorApplyToAllLayers: () => "Apply to All Layers",
    centerTransformToolDescriptorApplyToAllFrames: () => "Apply to All Frames",
    cloneTransformTool: () => "Clone Current Layer to All Frames",
    cropTransformTool: () => "Crop the Sprite",
    cropTransformToolDescriptorCropToFit: () => "Crop to fit the content or the selection.",
    cropTransformToolDescriptorAppliesToAllFramesLayers: () => "Applies to all frames and layers!",
    flipTransformToolVertAxis: () => "Flip Vertically",
    flipTransformToolDescriptorHorizAxis: () => "Flip Horizontally",
    flipTransformToolDescriptorApplyToAllLayers: () => "Apply to All Layers",
    flipTransformToolDescriptorApplyToAllFrames: () => "Apply to All Frames",
    rotateTransformTool: () => "Counter-Clockwise Rotation",
    rotateTransformToolDescriptorClockwiseRotation: () => "Clockwise Rotation",
    rotateTransformToolDescriptorApplyToAllLayers: () => "Apply to All Layers",
    rotateTransformToolDescriptorApplyToAllFrames: () => "Apply to All Frames",

    // Selection tools
    baseSelectDrawingSelectionToolDescriptorDragTheSelection: () => "Drag the selection to move it. You may switch to other layers and frames.",
    baseSelectDrawingSelectionToolDescriptorDuplicateTheSelectedArea: () => "Duplicate the Selected Area",
    baseSelectDrawingSelectionToolDescriptorMoveTheContent: () => "Hold to Move the Content",
    baseSelectDrawingSelectionToolDescriptorDragTheSelectionMaySwitchToOtherFrames: () => "Drag the selection to move it. You may switch to other frames.",
    lassoSelectDrawingSelectionTool: () => "Lasso Selection",
    rectangleSelectDrawingSelectionTool: () => "Rectangle Selection",
    shapeSelectDrawingSelectionTool: () => "Shape Selection",

    // Preview and frames list
    onionSkinTogglePreviewTool: () => "Toggle Onion Skin",
    duplicateThisFrameFramesListTool: () => "Duplicate This Frame",
    deleteThisFrameFramesListTool: () => "Delete This Frame",
    addNewFrameFramesListTool: () => "Add New Frame",

    // Application
    loadingPiskelMessage: () => "Loading Piskel Sharp...",
    penSizeChangeTitle: () => "Pen Size",
    penSizeChangeAvailableSizes: () => "1, 2, 3, or 4 pixels",

    // Settings drawers
    preferencesSetting: () => "PREFERENCES",
    resizeSetting: () => "RESIZE",
    resizeSettingDescriptorResizeTheDrawingArea: () => "Resize the Drawing Area",
    saveSetting: () => "SAVE",
    saveSettingDescriptorSaveToGallerySaveLocallyExportAsFile: () => "Save to your gallery, save locally, export as a file",
    exportSetting: () => "EXPORT",
    exportSettingDescriptorExportAsImageSpriteSheetOrGif: () => "Export as Image, as Spritesheet, or as Animated GIF",
    importSetting: () => "IMPORT",
    importSettingDescriptorImportAsExistingImageGifOrPiskelFile: () => "Import an existing image, an animated GIF, or a .piskel file",
    changelogSetting: () => "CHANGELOG",
    changelogSettingDescriptorDescription: () => "View the changelog for every version of Piskel and Piskel Sharp, including future update plans.",

    // Export
    exportSettingSectionTitle: () => "Export",
    exportSettingSectionScaleTheAnimation: () => "Scale the Animation for Export",
    exportSettingSectionScale: () => "Scale",
    exportSettingSectionResolution: () => "Resolution",
    exportSettingSectionOthersTab: () => "Others",

    // Export: ZIP
    zipExportSettingSectionDesc: () => "ZIP archive containing one PNG for each frame. File names will start with the prefix below.",
    zipExportSettingSectionPrefix: () => "Prefix",
    zipExportSettingSectionPNGFilePrefix: () => "PNG File Prefix ...",
    zipExportSettingSectionSplitByLayers: () => "Split by Layers",
    zipExportSettingSectionIndexByLayerNames: () => "Index by Layer Names",
    zipExportSettingSectionDownloadZip: () => "Download ZIP",

    // Export: PNG
    pngExportSettingSectionDesc: () => "Export your animation as a PNG spritesheet containing all frames.",
    pngExportSettingSectionLayoutOptions: () => "Spritesheet Layout Options:",
    pngExportSettingSectionColumns: () => "Columns",
    pngExportSettingSectionRows: () => "Rows",
    pngExportSettingSectionFileExport: () => "Spritesheet File Export:",
    pngExportSettingSectionDownload: () => "Download",
    pngExportSettingSectionDataUriExport: () => "Spritesheet Data URI Export:",
    pngExportSettingSectionDataUriOpen: () => "Open",
    pngExportSettingSectionDataUriDesc: () => "Open the spritesheet as a data URI",
    pngExportSettingSectionPixiExport: () => "PixiJS Movie Export:",
    pngExportSettingSectionPixiInlineSpritesheet: () => "Inline Spritesheet as Data URI",
    pngExportSettingSectionPixiDesc: () => "Spritesheet with JSON metadata",
    pngExportSettingSectionSelectedFrameExport: () => "Selected Frame Export:",
    pngExportSettingSectionSelectedFrameDesc: () => "Single frame as a PNG file",

    // Export: GIF
    gifExportSettingSectionDesc: () => "Convert your sprite to an animated GIF.",
    gifExportSettingSectionWarningMessage: () => "Too many colors: can not preserve original colors or transparency.",
    gifExportSettingSectionLoopRepeatedly: () => "Loop Repeatedly",
    gifExportSettingSectionDownload: () => "Download",
    gifExportSettingSectionDownloadDesc: () => "Download as an animated GIF.",
    gifExportSettingSectionUpload: () => "Upload",
    gifExportSettingSectionUploadDesc: () => "Upload as an animated GIF to a public URL.",
    gifExportSettingSectionUncheckToPlay: () => "Uncheck to play the animation only one time.",
    gifExportSettingSectionBuildingAnimatedGif: () => "Building Animated GIF ...",
    gifExportSettingSectionYourImageAvailableAt: (d) => `Your image is now available at ${d.url || ""}`,
    gifExportSettingSectionErrorOccurred: (d) => (d.error ? `An error occurred: ${d.error}` : "An error occurred."),

    // Export: Others
    miscExportSettingSectionDesc: () => "Less usual export formats. Feedback and improvements welcome.",
    miscExportSettingSectionExportAsSvg: () => "Export as SVG: ",
    miscExportSettingSectionSvgExportInformation: () => "Scalable vector graphic. Animated if multiple frames.",
    miscExportSettingSectionLoopAnimation: () => "Loop Animation",
    miscExportSettingSectionDownloadSvg: () => "Download SVG",
    miscExportSettingSectionExportAsBmp: () => "Export as BMP: ",
    miscExportSettingSectionBmpExportInformation: () => "All frames as 32-bit bitmaps with transparency.",
    miscExportSettingSectionDownloadZip: () => "Download ZIP",
    miscExportSettingSectionExportAsCFile: () => "Export as C File: ",
    miscExportSettingSectionCFileExportInformation: () => "C file with frame rendered as array.",
    miscExportSettingSectionDownloadCFile: () => "Download as C File",

    // Resize
    resizeSettingSectionTitle: () => "Resize",
    resizeSettingSectionSubmitButton: () => "Resize",
    resizeSettingSectionWidth: () => "Width",
    resizeSettingSectionHeight: () => "Height",
    resizeSettingSectionMaintainAspectRatio: () => "Maintain Aspect Ratio",
    resizeSettingSectionResizeCanvasContent: () => "Resize Canvas Content",
    resizeSettingSectionAnchor: () => "Anchor",
    resizeSettingSectionDefaultTitle: () => "Default Size",
    resizeSettingSectionDefaultSubmitButton: () => "Set Default",
    resizeSettingSectionDefaultWidth: () => "Width",
    resizeSettingSectionDefaultHeight: () => "Height",

    // Color palette
    colorPalettePrimary: () => "Primary - Left Mouse Button",
    colorPaletteSecondary: () => "Secondary - Right Mouse Button",
    colorPaletteSwapColors: () => "Swap Colors (X)",

    // Preferences drawer
    preferencesSettingSectionTitle: () => "SETTINGS",
    preferencesSettingSectionEditorTab: () => "Editor",
    // TODO: Reorganize preferences drawer with Grid/Tiling tab and rename misc to editor
    preferencesSettingSectionGridTab: () => "Grid",
    preferencesSettingSectionTilingTab: () => "Tiling",
    // NOTE: "Piskel Sharp" stays untranslated as it is a branded name
    preferencesSettingSectionViewReleaseNotes: () => "View Release Notes",
    preferencesSettingSectionViewReleaseBlog: () => "View Release Blog",
    preferencesSettingSectionBasedOnPfp: () => "Based on PFP: ",

    miscPreferencesSettingSectionBackgroundLabel: () => "Background",
    miscPreferencesSettingSectionLayerOpacityLabel: () => "Layer Opacity",
    miscPreferencesSettingSectionMaximumFPSLabel: () => "Maximum FPS",
    miscPreferencesSettingSectionColorFormatSelectorLabel: () => "Color Format",
    miscPreferencesSettingSectionLanguageSelectorLabel: () => "Language",
    miscPreferencesSettingSectionThemeSelectorLabel: () => "Theme",
    miscPreferencesSettingSectionIgnoreWarningsLabel: () => "Ignore Warnings",
    // TODO:!IMPORTANT Add data i18n titles and keys for each canvas background

    gridPreferencesSettingSectionGridOptionsTitle: () => "GRID OPTIONS",
    gridPreferencesSettingSectionEnableGridLabel: () => "Enable Grid",
    gridPreferencesSettingSectionGridThicknessLabel: () => "Grid Thickness",
    gridPreferencesSettingSectionGridSpacingLabel: () => "Grid Spacing",
    gridPreferencesSettingSectionGridColorLabel: () => "Grid Color",

    tilePreferencesSettingSectionTileOptionsTitle: () => "TILE OPTIONS",
    tilePreferencesSettingSectionEnableTileModeLabel: () => "Enable Tile Mode",
    tilePreferencesSettingSectionMaskOpacityLabel: () => "Mask Opacity",

    // Save drawer
    saveSettingSectionSpriteInformationTitle: () => "SPRITE INFORMATION",
    saveSettingSectionTitleLabel: () => "Title :",
    saveSettingSectionDescriptionLabel: () => "Description :",
    saveSettingSectionPublicLabel: () => "Public :",

    saveSettingSectionSaveAsOfflineFileTitle: () => "SAVE AS OFFLINE FILE",
    saveSettingSectionSaveAsPiskel: () => "Save as .piskel",
    saveSettingSectionSaveAsPiskelDescription: () => "Your sprite will be downloaded as a .piskel file.",

    saveSettingSectionDesktopSaveAsFileTitle: () => "SAVE AS FILE",
    saveSettingSectionDesktopSaveLabel: () => "Save",
    saveSettingSectionDesktopSaveAsLabel: () => "Save as ...",
    saveSettingSectionDesktopSaveAsFileDescription: () => "Your sprite will be saved as a .piskel file.",

    saveSettingSectionSaveOfflineInBrowserTitle: () => "SAVE OFFLINE IN BROWSER",
    saveSettingSectionSaveInBrowserLabel: () => "Save in Browser",
    saveSettingSectionSaveInBrowserDescription: () => "Your piskel will be saved locally and will only be accessible from this browser.",

    // Gallery; service is unnavailable but may be revived after MBC migration
    saveSettingSectionSaveOnlineTitle: () => "SAVE ONLINE",
    saveSettingSectionSaveToGalleryLabel: () => "Save to Your Gallery",
    saveSettingSectionSaveOnlineDescription: () => "Your piskel will be stored online in your gallery.",
    saveSettingSectionGalleryWarning: () => "Saving to the gallery might fail due to the sprite size."
  };

  (window.piskel_locales = window.piskel_locales || {}).es_MX = {
    // Drawing tools
    circleDrawingTool: () => "Herramienta de Círculo",
    colorPickerDrawingTool: () => "Selector de Color",
    colorSwapDrawingTool: () => "Pintar Todos los Píxeles del Mismo Color",
    colorSwapDrawingToolDescriptorApplyToAllLayers: () => "Aplicar a Todas las Capas",
    colorSwapDrawingToolDescriptorApplyToAllFrames: () => "Aplicar a Todos los Fotogramas",
    ditheringDrawingTool: () => "Herramienta de Tramado",
    ditheringDrawingToolDescriptorUse25: () => "Usar un 25% de Tramado",
    ditheringDrawingToolDescriptorUse75: () => "Usar un 75% de Tramado",
    eraserDrawingTool: () => "Herramienta de Borrado",
    filledCircleDrawingTool: () => "Herramienta de Círculo Relleno",
    filledRectangleDrawingTool: () => "Herramienta de Rectángulo Relleno",
    lightenDrawingTool: () => "Aclarar",
    lightenDrawingToolDescriptorDarken: () => "Oscurecer",
    lightenDrawingToolDescriptorApplyOncePerPixel: () => "Aplicar Solo Una Vez por Píxel",
    moveDrawingTool: () => "Herramienta de Desplazamiento",
    moveDrawingToolDescriptorApplyToAllLayers: () => "Aplicar a Todas las Capas",
    moveDrawingToolDescriptorApplyToAllFrames: () => "Aplicar a Todos los Fotogramas",
    moveDrawingToolDescriptorWrapCanvas: () => "Envolver los Bordes del Lienzo",
    paintBucketDrawingTool: () => "Herramienta de Relleno",
    rectangleDrawingTool: () => "Herramienta de Rectángulo",
    shapeToolDrawingDescriptorKeep1To1Ratio: () => "Mantener la Proporción 1 a 1",
    shapeToolDrawingDescriptorFillShape: () => "Rellenar la Figura Creada",
    simplePenDrawingTool: () => "Herramienta de Pluma",
    strokeDrawingTool: () => "Herramienta de Trazo",
    strokeDrawingToolDescriptorDrawStraightLine: () => "Mantener presionada la tecla Shift para dibujar líneas rectas",
    verticalMirrorPenDrawingTool: () => "Pluma con Reflejo Vertical",
    verticalMirrorPenDrawingToolDescriptorHorizAxis: () => "Usar el Eje Horizontal",
    verticalMirrorPenDrawingToolDescriptorHorizAndVertAxis: () => "Usar los Ejes Horizontal y Vertical",
    outlinerDrawingTool: () => "Herramienta de Contorno",
    outlinerDrawingToolDescriptorFillCorners: () => "Rellenar Esquinas",
    shiftIndexDrawingTool: () => "Herramienta para Cambiar el Índice de Color de la Paleta",
    shiftIndexDescriptorUsage: () => "Cambia el color de los píxeles que se encuentran en la paleta actual. \n Por cada píxel que toque, se utilizará el color siguiente o anterior dentro de la paleta. \n Utiliza los colores primario y secundario de la paleta para establecer \n los límites del rango de tonos de las celdas. Por ejemplo, si tu paleta tiene: \n - rojo claro, rojo oscuro, azul claro, azul oscuro - \n te interesaría establecer el color primario como rojo claro y el secundario como rojo oscuro. \n Esto evitará que el pincel alterne entre el rojo y el azul",
    shiftIndexDescriptorShiftBack: () => "Desplazar el Índice Hacia Atrás",
    pencilDrawingTool: () => "Herramienta de Lápiz",
    pencilDrawingToolDescriptorDescription: () => "Lápiz al estilo clásico de Macintosh. \n Dibuja en el color opuesto al del píxel en el que comienza el trazo. \n Si el trazo comienza en un área transparente o en el color secundario, dibuja en el color primario. \n Si el trazo comienza en el color primario, dibuja en el color secundario. \n Esto minimiza la necesidad de cambiar entre los colores seleccionados. \n Para dibujar en un solo color, no tendrás que cambiar de color ni de herramienta en absoluto.",

    // Transform tools
    centerTransformTool: () => "Alinear la Imagen al Centro",
    centerTransformToolDescriptorApplyToAllLayers: () => "Aplicar a Todas las Capas",
    centerTransformToolDescriptorApplyToAllFrames: () => "Aplicar a Todos los Fotogramas",
    cloneTransformTool: () => "Clonar la Capa Actual en Todos los Fotogramas",
    cropTransformTool: () => "Recortar el Sprite",
    cropTransformToolDescriptorCropToFit: () => "Recortar para ajustar al contenido o a la selección.",
    cropTransformToolDescriptorAppliesToAllFramesLayers: () => "¡Se aplica a todos los fotogramas y capas!",
    flipTransformToolVertAxis: () => "Voltear Verticalmente",
    flipTransformToolDescriptorHorizAxis: () => "Voltear Horizontalmente",
    flipTransformToolDescriptorApplyToAllLayers: () => "Aplicar a Todas las Capas",
    flipTransformToolDescriptorApplyToAllFrames: () => "Aplicar a Todos los Fotogramas",
    rotateTransformTool: () => "Rotación en Sentido Antihorario",
    rotateTransformToolDescriptorClockwiseRotation: () => "Rotación en Sentido Horario",
    rotateTransformToolDescriptorApplyToAllLayers: () => "Aplicar a Todas las Capas",
    rotateTransformToolDescriptorApplyToAllFrames: () => "Aplicar a Todos los Fotogramas",

    // Selection tools
    baseSelectDrawingSelectionToolDescriptorDragTheSelection: () => "Arrastra la selección para moverla. Puedes cambiar a otras capas y fotogramas.",
    baseSelectDrawingSelectionToolDescriptorDuplicateTheSelectedArea: () => "Duplicar el Área Seleccionada",
    baseSelectDrawingSelectionToolDescriptorMoveTheContent: () => "Mantener Presionado para Mover el Contenido",
    baseSelectDrawingSelectionToolDescriptorDragTheSelectionMaySwitchToOtherFrames: () => "Arrastra la selección para moverla. Puedes cambiar a otros fotogramas.",
    lassoSelectDrawingSelectionTool: () => "Selección con Lazo",
    rectangleSelectDrawingSelectionTool: () => "Selección Rectangular",
    shapeSelectDrawingSelectionTool: () => "Selección de Forma",

    // Preview and frames list
    onionSkinTogglePreviewTool: () => "Activar/Desactivar Papel Cebolla",
    duplicateThisFrameFramesListTool: () => "Duplicar Este Fotograma",
    deleteThisFrameFramesListTool: () => "Eliminar Este Fotograma",
    addNewFrameFramesListTool: () => "Agregar Nuevo Fotograma",

    // Application
    loadingPiskelMessage: () => "Cargando Piskel Sharp...",
    penSizeChangeTitle: () => "Tamaño de la Pluma",
    penSizeChangeAvailableSizes: () => "1, 2, 3 o 4 píxeles",

    // Settings drawers
    preferencesSetting: () => "PREFERENCIAS",
    resizeSetting: () => "CAMBIAR TAMAÑO",
    resizeSettingDescriptorResizeTheDrawingArea: () => "Cambiar el Tamaño del Área de Dibujo",
    saveSetting: () => "GUARDAR",
    saveSettingDescriptorSaveToGallerySaveLocallyExportAsFile: () => "Guardar en tu galería, guardar localmente, exportar como archivo",
    exportSetting: () => "EXPORTAR",
    exportSettingDescriptorExportAsImageSpriteSheetOrGif: () => "Exportar como imagen, como hoja de sprites o como GIF animado",
    importSetting: () => "IMPORTAR",
    importSettingDescriptorImportAsExistingImageGifOrPiskelFile: () => "Importar una imagen existente, un GIF animado o un archivo .piskel",
    changelogSetting: () => "REGISTRO DE CAMBIOS",
    changelogSettingDescriptorDescription: () => "Consulta el registro de cambios de todas las versiones de Piskel y Piskel Sharp, incluyendo planes de actualización futura.",

    // Export
    exportSettingSectionTitle: () => "Exportar",
    exportSettingSectionScaleTheAnimation: () => "Escalar la Animación para la Exportación",
    exportSettingSectionScale: () => "Escala",
    exportSettingSectionResolution: () => "Resolución",
    exportSettingSectionOthersTab: () => "Otros",

    // Export: ZIP
    zipExportSettingSectionDesc: () => "Archivo ZIP que contiene un PNG por cada fotograma. Los nombres de los archivos comenzarán con el prefijo que se indica a continuación.",
    zipExportSettingSectionPrefix: () => "Prefijo",
    zipExportSettingSectionPNGFilePrefix: () => "Prefijo del Archivo PNG...",
    zipExportSettingSectionSplitByLayers: () => "Dividir por Capas",
    zipExportSettingSectionIndexByLayerNames: () => "Indexar por Nombres de Capa",
    zipExportSettingSectionDownloadZip: () => "Descargar ZIP",

    // Export: PNG
    pngExportSettingSectionDesc: () => "Exporta tu animación como una hoja de sprites PNG que contiene todos los fotogramas.",
    pngExportSettingSectionLayoutOptions: () => "Opciones de Diseño de la Hoja de Sprites:",
    pngExportSettingSectionColumns: () => "Columnas",
    pngExportSettingSectionRows: () => "Filas",
    pngExportSettingSectionFileExport: () => "Exportación de la Hoja de Sprites como Archivo:",
    pngExportSettingSectionDownload: () => "Descargar",
    pngExportSettingSectionDataUriExport: () => "Exportación de la Hoja de Sprites como URI de Datos:",
    pngExportSettingSectionDataUriOpen: () => "Abrir",
    pngExportSettingSectionDataUriDesc: () => "Abrir la hoja de sprites como una URI de datos",
    pngExportSettingSectionPixiExport: () => "Exportación de Película PixiJS:",
    pngExportSettingSectionPixiInlineSpritesheet: () => "Incrustar la Hoja de Sprites como URI de Datos",
    pngExportSettingSectionPixiDesc: () => "Hoja de sprites con metadatos JSON",
    pngExportSettingSectionSelectedFrameExport: () => "Exportación del Fotograma Seleccionado:",
    pngExportSettingSectionSelectedFrameDesc: () => "Un solo fotograma como archivo PNG",

    // Export: GIF
    gifExportSettingSectionDesc: () => "Convierte tu sprite en un GIF animado.",
    gifExportSettingSectionWarningMessage: () => "Demasiados colores: no se pueden conservar los colores originales ni la transparencia.",
    gifExportSettingSectionLoopRepeatedly: () => "Repetir en Bucle",
    gifExportSettingSectionDownload: () => "Descargar",
    gifExportSettingSectionDownloadDesc: () => "Descargar como GIF animado.",
    gifExportSettingSectionUpload: () => "Subir",
    gifExportSettingSectionUploadDesc: () => "Subir como GIF animado a una URL pública.",
    gifExportSettingSectionUncheckToPlay: () => "Desmarca esta casilla para reproducir la animación solo una vez.",
    gifExportSettingSectionBuildingAnimatedGif: () => "Creando GIF Animado...",
    gifExportSettingSectionYourImageAvailableAt: (d) => `Tu imagen ya está disponible en ${d.url || ""}`,
    gifExportSettingSectionErrorOccurred: (d) => (d.error ? `Ocurrió un error: ${d.error}` : "Ocurrió un error."),

    // Export: Others
    miscExportSettingSectionDesc: () => "Formatos de exportación menos habituales. Se agradecen los comentarios y las sugerencias de mejora.",
    miscExportSettingSectionExportAsSvg: () => "Exportar como SVG: ",
    miscExportSettingSectionSvgExportInformation: () => "Gráfico vectorial escalable. Animado si hay varios fotogramas.",
    miscExportSettingSectionLoopAnimation: () => "Repetir Animación",
    miscExportSettingSectionDownloadSvg: () => "Descargar SVG",
    miscExportSettingSectionExportAsBmp: () => "Exportar como BMP: ",
    miscExportSettingSectionBmpExportInformation: () => "Todos los fotogramas como mapas de bits de 32 bits con transparencia.",
    miscExportSettingSectionDownloadZip: () => "Descargar ZIP",
    miscExportSettingSectionExportAsCFile: () => "Exportar como Archivo C: ",
    miscExportSettingSectionCFileExportInformation: () => "Archivo C con el fotograma renderizado como arreglo.",
    miscExportSettingSectionDownloadCFile: () => "Descargar como Archivo C",

    // Resize
    resizeSettingSectionTitle: () => "Cambiar Tamaño",
    resizeSettingSectionSubmitButton: () => "Cambiar Tamaño",
    resizeSettingSectionWidth: () => "Ancho",
    resizeSettingSectionHeight: () => "Altura",
    resizeSettingSectionMaintainAspectRatio: () => "Mantener la Relación de Aspecto",
    resizeSettingSectionResizeCanvasContent: () => "Cambiar el Tamaño del Contenido del Lienzo",
    resizeSettingSectionAnchor: () => "Ancla",
    resizeSettingSectionDefaultTitle: () => "Tamaño Predeterminado",
    resizeSettingSectionDefaultSubmitButton: () => "Establecer como Predeterminado",
    resizeSettingSectionDefaultWidth: () => "Ancho",
    resizeSettingSectionDefaultHeight: () => "Altura",

    // Color palette
    colorPalettePrimary: () => "Primario - Botón Izquierdo del Mouse",
    colorPaletteSecondary: () => "Secundario - Botón Derecho del Mouse",
    colorPaletteSwapColors: () => "Intercambiar Colores (X)",

    // Preferences drawer
    preferencesSettingSectionTitle: () => "CONFIGURACIÓN",
    preferencesSettingSectionEditorTab: () => "Editor",
    preferencesSettingSectionGridTab: () => "Cuadrícula",
    preferencesSettingSectionTilingTab: () => "Mosaico",
    preferencesSettingSectionViewReleaseNotes: () => "Ver Notas de la Versión",
    preferencesSettingSectionViewReleaseBlog: () => "Ver Blog de la Versión",
    preferencesSettingSectionBasedOnPfp: () => "Basado en PFP: ",

    miscPreferencesSettingSectionBackgroundLabel: () => "Fondo",
    miscPreferencesSettingSectionLayerOpacityLabel: () => "Opacidad de la Capa",
    miscPreferencesSettingSectionMaximumFPSLabel: () => "FPS Máximos",
    miscPreferencesSettingSectionColorFormatSelectorLabel: () => "Formato de Color",
    miscPreferencesSettingSectionLanguageSelectorLabel: () => "Idioma",
    miscPreferencesSettingSectionThemeSelectorLabel: () => "Tema",
    miscPreferencesSettingSectionIgnoreWarningsLabel: () => "Ignorar Advertencias",

    gridPreferencesSettingSectionGridOptionsTitle: () => "OPCIONES DE CUADRÍCULA",
    gridPreferencesSettingSectionEnableGridLabel: () => "Activar Cuadrícula",
    gridPreferencesSettingSectionGridThicknessLabel: () => "Grosor de la Cuadrícula",
    gridPreferencesSettingSectionGridSpacingLabel: () => "Espaciado de la Cuadrícula",
    gridPreferencesSettingSectionGridColorLabel: () => "Color de la Cuadrícula",

    tilePreferencesSettingSectionTileOptionsTitle: () => "OPCIONES DE MOSAICO",
    tilePreferencesSettingSectionEnableTileModeLabel: () => "Activar Modo Mosaico",
    tilePreferencesSettingSectionMaskOpacityLabel: () => "Opacidad de la Máscara",

    // Save drawer
    saveSettingSectionSpriteInformationTitle: () => "INFORMACIÓN DEL SPRITE",
    saveSettingSectionTitleLabel: () => "Título:",
    saveSettingSectionDescriptionLabel: () => "Descripción:",
    saveSettingSectionPublicLabel: () => "Público:",

    saveSettingSectionSaveAsOfflineFileTitle: () => "GUARDAR COMO ARCHIVO SIN CONEXIÓN",
    saveSettingSectionSaveAsPiskel: () => "Guardar como .piskel",
    saveSettingSectionSaveAsPiskelDescription: () => "Tu sprite se descargará como un archivo .piskel.",

    saveSettingSectionDesktopSaveAsFileTitle: () => "GUARDAR COMO ARCHIVO",
    saveSettingSectionDesktopSaveLabel: () => "Guardar",
    saveSettingSectionDesktopSaveAsLabel: () => "Guardar como ...",
    saveSettingSectionDesktopSaveAsFileDescription: () => "Tu sprite se guardará como un archivo .piskel.",

    saveSettingSectionSaveOfflineInBrowserTitle: () => "GUARDAR SIN CONEXIÓN EN EL NAVEGADOR",
    saveSettingSectionSaveInBrowserLabel: () => "Guardar en el Navegador",
    saveSettingSectionSaveInBrowserDescription: () => "Tu sprite se guardará localmente y solo será accesible desde este navegador.",

    // Gallery (service unavailable for now; SaveController only offers it when logged in)
    saveSettingSectionSaveOnlineTitle: () => "GUARDAR EN LÍNEA",
    saveSettingSectionSaveToGalleryLabel: () => "Guardar en tu Galería",
    saveSettingSectionSaveOnlineDescription: () => "Tu sprite se almacenará en línea en tu galería.",
    saveSettingSectionGalleryWarning: () => "Es posible que el guardado en la galería falle debido al tamaño del sprite."
  };
})();