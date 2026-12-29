---
name: "PixInsight"
summary: "Processing platform made for astronomical images."
category: process
group: suites
also: [stack]
platforms: [windows, macos, linux]
pricing: paid
price_note: "300 euros, plus VAT in the EU. 45-day trial"
status: active
tags: [deep-sky, mosaics]
links:
  website: https://pixinsight.com
  docs: https://pixinsight.com/resources/
  forum: https://pixinsight.com/forum/
videos:
  - title: "Introduction to PixInsight, official series"
    url: https://www.youtube.com/playlist?list=PL0Nr1Pazdc5-itJshDQVx98a3Snq46Tik
    by: "PixInsight"
    year: 2022
  - title: "Fundamental concepts: the linear image"
    url: https://www.youtube.com/watch?v=EEm4NNm8lxY
    by: "PixInsight"
    minutes: 8
    year: 2025
  - title: "Easy beginner's workflow"
    url: https://www.youtube.com/watch?v=_MpfyJnGTPQ
    by: "Peter Zelinka"
    minutes: 43
    year: 2025
alternatives: [siril, startools]
works_with: [blurxterminator, starnet]
features:
  - name: "Weighted Batch Preprocessing"
    about: "Calibrates, aligns and stacks a whole session in one run"
  - name: "SubframeSelector"
    about: "Measures every frame, so you can drop the weak ones"
  - name: "StarAlignment"
    about: "Lines up frames and mosaic panels by their stars"
  - name: "ImageIntegration"
    about: "Combines aligned frames and rejects satellites and hot pixels"
  - name: "DynamicBackgroundExtraction"
    about: "Removes gradients with samples you place yourself"
  - name: "MultiscaleGradientCorrection"
    about: "Corrects gradients with data from the MARS sky survey"
  - name: "SpectrophotometricColorCalibration"
    about: "Calibrates color with star spectra from Gaia"
    url: https://pixinsight.com/doc/docs/SPCC/SPCC.html
  - name: "HistogramTransformation"
    about: "Stretches the linear picture into a visible one"
  - name: "MLDenoise"
    about: "Removes noise with a neural network"
    url: https://pixinsight.net/dev/index.php?articles/mldenoise-v58-1.37/
  - name: "MLStarExtraction"
    about: "Removes the stars with a neural network"
    url: https://pixinsight.net/dev/index.php?articles/mlstarextraction-v517.39/
  - name: "PixelMath"
    about: "Combines images with formulas"
modules:
  - name: "Frames and stacking"
    about: "Picks, evens out and combines your frames"
    modules:
      - name: "AutoIntegrate"
        about: "Makes a finished picture from your light files in one run"
        kind: add-on
        url: https://ruuth.xyz/AutoIntegrateInfo.html
      - name: "NormalizeScaleGradient"
        about: "Evens out brightness and gradients between frames, paid"
        kind: add-on
        url: https://astroprocessing.com/nsg.html
      - name: "Subframe Quality Review"
        about: "Ranks the frames from WBPP and wins back good ones"
        kind: add-on
        url: https://norman123al.github.io/TGScripts/#subframe-quality-review
      - name: "SubframeStudio"
        about: "Sorts frames by eye and by numbers in one window, paid"
        kind: add-on
        url: https://www.deepskycolors.com/pixinsight/subframestudio/
      - name: "GradientStrength"
        about: "Shows which frames have the weakest gradients"
        kind: add-on
        url: https://gerriterdt.github.io/ExtensionToolset-release/
      - name: "Dark Frame Analyzer"
        about: "Finds bad dark frames before you stack"
        kind: add-on
        url: https://pixinsight-scripts.caelo.works/en/scripts/dark-frame-analyzer
      - name: "Linear Master Blend"
        about: "Joins two stacks of one target, weighted by quality"
        kind: add-on
        url: https://norman123al.github.io/TGScripts/#linear-master-blend
  - name: "Mosaics and framing"
    about: "Joins panels and crops without losing the coordinates"
    modules:
      - name: "PhotometricMosaic"
        about: "Joins mosaic panels without visible seams"
        kind: add-on
        url: https://astroprocessing.com/
      - name: "Mosaic Toolbox"
        about: "Assembles all filters of a mosaic on one grid in one run"
        kind: add-on
        url: https://pixinsight-scripts.caelo.works/en/scripts/pix-mosaic-toolbox
      - name: "Focal Length Blend"
        about: "Blends pictures taken with different focal lengths"
        kind: add-on
        url: https://github.com/crinconlab/pixinsight-scripts
      - name: "DynamicAstroCrop"
        about: "Crops, rotates and resizes a solved image, still solved"
        kind: add-on
        url: https://www.deepskycolors.com/pixinsight/dynamicastrocrop/
      - name: "CopyAstrometricSolution"
        about: "Copies the plate solution from one image to another"
        kind: add-on
        url: https://cosmicphotons.com/scripts/
  - name: "Background and color"
    about: "Removes gradients and corrects colors"
    modules:
      - name: "Auto Dynamic Background Extraction"
        about: "Places the background samples for you"
        kind: add-on
        url: https://www.setiastro.com/pjsr-scripts
      - name: "Find Background Preview"
        about: "Finds an empty patch of sky for color calibration"
        kind: add-on
        url: https://www.setiastro.com/pjsr-scripts
      - name: "PhotometricGlowSubtraction"
        about: "Removes the wide glow around bright stars, paid"
        kind: add-on
        url: https://www.deepskycolors.com/pixinsight/photometricglowsubtraction/
      - name: "AdditiveColorCalibration"
        about: "Neutralizes the background, also in crowded fields"
        kind: add-on
        url: https://gerriterdt.github.io/ExtensionToolset-release/
      - name: "IntrinsicColorCalibration"
        about: "Calibrates color without star catalogs"
        kind: add-on
        url: https://gerriterdt.github.io/ExtensionToolset-release/
      - name: "SelectiveColorCorrection"
        about: "Changes one color at a time, as in Photoshop"
        kind: add-on
        url: https://www.ideviceapps.de/selectivecolorcorrection.html
      - name: "CatalogStarColor"
        about: "Gives stars their real color from measured spectra, paid"
        kind: add-on
        url: https://www.deepskycolors.com/pixinsight/catalogstarcolor/
      - name: "SyntheticLuminance"
        about: "Makes a clean luminance image from R, G and B"
        kind: add-on
        url: https://cosmicphotons.com/scripts/
  - name: "Sharpening and noise"
    about: "Brings out detail and removes noise"
    modules:
      - name: "BlurXTerminator"
        about: "Sharpens stars and detail with a neural network, paid"
        kind: add-on
        tool: blurxterminator
      - name: "NoiseXTerminator"
        about: "Removes noise with a neural network, paid"
        kind: add-on
        url: https://www.rc-astro.com/software/nxt/
      - name: "DeepSNR"
        about: "Removes noise, made by the author of StarNet"
        kind: add-on
        url: https://starnetastro.com/pi-modules/deepsnr/
      - name: "DeepSharp"
        about: "Seven ways to sharpen in one window, paid"
        kind: add-on
        url: https://www.deepskycolors.com/pixinsight/deepsharp/
      - name: "TG PSF Comparison"
        about: "Compares deconvolution settings on a preview"
        kind: add-on
        url: https://norman123al.github.io/TGScripts/#tg-psf-comparison
      - name: "LocalSupportMask"
        about: "Makes the mask that prevents rings in deconvolution"
        kind: add-on
        url: https://norman123al.github.io/TGScripts/#localsupportmask
  - name: "Stretching and contrast"
    about: "Makes faint detail visible and tames bright cores"
    modules:
      - name: "GeneralizedHyperbolicStretch"
        about: "A stretch with fine control over each part, known as GHS"
        kind: add-on
        url: https://ghsastro.co.uk/
      - name: "Statistical Stretch"
        about: "Works out the stretch from the image itself"
        kind: add-on
        url: https://www.setiastro.com/pjsr-scripts
      - name: "VeraLux HyperMetric Stretch"
        about: "Stretches without washing out color"
        kind: add-on
        url: https://github.com/lucasssvaz/VeraLuxPixInsight
      - name: "LRGB Stretch Balance"
        about: "Matches the stretch of L and RGB, then combines them"
        kind: add-on
        url: https://norman123al.github.io/TGScripts/#lrgb-stretch-balance
      - name: "CreateHDRImage"
        about: "Shows more detail in galaxy cores and bright nebulae"
        kind: add-on
        url: https://www.ideviceapps.de/create-hdr-inage.html
      - name: "TG Dust Contrast"
        about: "Brings out dark dust in stretched images"
        kind: add-on
        url: https://norman123al.github.io/TGScripts/#tg-dust-contrast
      - name: "SolarToolbox"
        about: "Colors, sharpens and stretches pictures of the Sun"
        kind: add-on
        url: https://cosmicphotons.com/scripts/
  - name: "Stars"
    about: "Takes the stars out, makes them smaller, puts them back"
    modules:
      - name: "StarNet"
        about: "Removes the stars from a picture"
        kind: add-on
        url: https://starnetastro.com/pi-modules/starnet/
        tool: starnet
      - name: "StarXTerminator"
        about: "Removes the stars with a neural network, paid"
        kind: add-on
        url: https://www.rc-astro.com/software/sxt/
      - name: "DeepStarRemoval"
        about: "Removes the stars with a neural network, free"
        kind: add-on
        url: https://www.deepskycolors.com/pixinsight/deepstarremoval/
      - name: "StarReduction"
        about: "Makes the stars smaller, with a live preview"
        kind: add-on
        url: https://cosmicphotons.com/scripts/
      - name: "ScreenStars"
        about: "Takes stars out and puts them back with good color"
        kind: add-on
        url: https://cosmicphotons.com/scripts/
      - name: "Star Stretch"
        about: "Stretches a picture of only stars and boosts their color"
        kind: add-on
        url: https://www.setiastro.com/pjsr-scripts
      - name: "Stellar Color Match"
        about: "Puts stars back and matches their brightness and color"
        kind: add-on
        url: https://norman123al.github.io/TGScripts/#stellar-color-match
      - name: "Halo-B-Gon"
        about: "Reduces halos around bright stars"
        kind: add-on
        url: https://www.setiastro.com/pjsr-scripts
      - name: "Star Spike Protection Mask"
        about: "Protects or removes diffraction spikes"
        kind: add-on
        url: https://norman123al.github.io/TGScripts/#star-spike-protection-mask
  - name: "Narrowband"
    about: "Splits, balances and colors H-alpha, OIII and SII"
    modules:
      - name: "DBXtract"
        about: "Splits dual-band color frames into H-alpha, OIII and SII"
        kind: add-on
        url: https://dbxtract.astrocitas.com/
      - name: "NarrowbandNormalization"
        about: "Balances the three channels of a narrowband image"
        kind: add-on
        url: https://cosmicphotons.com/scripts/
      - name: "NBColourMapper"
        about: "Gives each filter a color of your choice, live"
        kind: add-on
        url: https://cosmicphotons.com/scripts/
      - name: "Foraxx Palette Studio"
        about: "Foraxx and classic palettes with a live preview"
        kind: add-on
        url: https://pixinsight-scripts.caelo.works/en/scripts/foraxx-palette-studio
      - name: "AutoPalette Studio"
        about: "Palettes for dual-band and narrowband images"
        kind: add-on
        url: https://dbxtract.astrocitas.com/AutoPaletteStudio.html
      - name: "Perfect Palette Picker"
        about: "Shows twelve palettes side by side"
        kind: add-on
        url: https://www.setiastro.com/pjsr-scripts
      - name: "PhotometricContinuumSubtraction"
        about: "Leaves only the nebula in a narrowband image"
        kind: add-on
        url: https://www.nightphotons.com/software/photometric-continuum-subtraction/
      - name: "EmissionLineIntegrationTG"
        about: "Adds narrowband signal to the RGB channels"
        kind: add-on
        url: https://norman123al.github.io/TGScripts/#emissionlineintegrationtg
      - name: "RGB Ha Blend"
        about: "Blends H-alpha from dual-band data into an RGB image"
        kind: add-on
        url: https://github.com/crinconlab/pixinsight-scripts
      - name: "NB to RGB Star Combination"
        about: "Makes natural star colors from narrowband frames"
        kind: add-on
        url: https://www.setiastro.com/pjsr-scripts
  - name: "Masks, layers and repair"
    about: "Works on one part of the image at a time"
    modules:
      - name: "ColourMask"
        about: "Makes a mask from a range of colors, live"
        kind: add-on
        url: https://cosmicphotons.com/scripts/
      - name: "Freehand Adaptive Mask Editor"
        about: "Draws masks by hand right on the image"
        kind: add-on
        url: https://www.setiastro.com/pjsr-scripts
      - name: "PolyMask"
        about: "Draws polygon masks with soft edges"
        kind: add-on
        url: https://github.com/crinconlab/pixinsight-scripts
      - name: "MaskEditor"
        about: "Makes masks by drawing and clicking"
        kind: add-on
        url: https://www.ideviceapps.de/pixinsight-toolbox.html
      - name: "ImageBlend"
        about: "Blends two images and paints the mask between them"
        kind: add-on
        url: https://cosmicphotons.com/scripts/
      - name: "LayerBlender"
        about: "Layers as in Photoshop or GIMP, paid"
        kind: add-on
        url: https://www.deepskycolors.com/pixinsight/layerblender/
      - name: "DynamicPaintbrush"
        about: "Paints, blurs and smudges with a brush, paid"
        kind: add-on
        url: https://www.deepskycolors.com/pixinsight/dynamicpaintbrush/
      - name: "Blemish Blaster"
        about: "Heals dust spots and other marks"
        kind: add-on
        url: https://www.setiastro.com/pjsr-scripts
      - name: "SpotHealing"
        about: "Paints over trails, dust and hot pixels, paid"
        kind: add-on
        url: https://www.deepskycolors.com/pixinsight/spothealing/
  - name: "Labels and discoveries"
    about: "Shows what is in your picture"
    modules:
      - name: "DrawAnnotation"
        about: "Adds arrows and text to a picture"
        kind: add-on
        url: https://cosmicphotons.com/scripts/
      - name: "What's In My Image"
        about: "Names the objects in your picture with SIMBAD"
        kind: add-on
        url: https://www.setiastro.com/pjsr-scripts
      - name: "Sky Annotation Studio"
        about: "Labels galaxies and adds close-ups of them"
        kind: add-on
        url: https://github.com/Anima1337/SkyAnnotationStudio
      - name: "Sky Intruders"
        about: "Names satellites in your frames and finds quasars, beta"
        kind: add-on
        url: https://pixinsight-scripts.caelo.works/en/scripts/sky-intruders
      - name: "HertzsprungRussell"
        about: "Draws the H-R diagram of a star cluster you imaged"
        kind: add-on
        url: https://cosmicphotons.com/scripts/
      - name: "FieldDepth3D"
        about: "Flies through your image in 3D, by real distances"
        kind: add-on
        url: https://github.com/Ninocabra/CabraSpace
      - name: "SurveyOverlay"
        about: "Fetches a sky survey that matches your image exactly"
        kind: add-on
        url: https://www.deepskycolors.com/pixinsight/surveyoverlay/
      - name: "BTM"
        about: "Measures sky brightness and transparency from one frame"
        kind: add-on
        url: https://gerriterdt.github.io/ExtensionToolset-release/
      - name: "Skyframe Export"
        about: "Saves clean and labeled JPEGs for AstroBin"
        kind: add-on
        url: https://norman123al.github.io/TGScripts/#skyframe-export
  - name: "Planning and helpers"
    about: "Target lists, file headers and small shortcuts"
    modules:
      - name: "Astro Bucket List"
        about: "Keeps target lists and plans the night's exposures"
        kind: add-on
        url: https://norman123al.github.io/TGScripts/#astro-bucket-list
      - name: "Workflow Manager"
        about: "Leads a stacked image through the steps you choose"
        kind: add-on
        url: https://github.com/CCDASTRO/PixInsight-Workflow-Manager
      - name: "PixelMathUI"
        about: "Gives your PixelMath formulas sliders and a preview"
        kind: add-on
        url: https://cosmicphotons.com/scripts/
      - name: "BatchFITSKeywordEdit"
        about: "Changes FITS keywords in many files at once"
        kind: add-on
        url: https://cosmicphotons.com/scripts/
      - name: "TG Field Mosaic"
        about: "Compares star shapes across the whole field"
        kind: add-on
        url: https://norman123al.github.io/TGScripts/#tg-field-mosaic
      - name: "Session Cinema"
        about: "Makes a video of your stack building up"
        kind: add-on
        url: https://pixinsight-scripts.caelo.works/en/scripts/session-cinema
      - name: "Masters of PixInsight scripts"
        about: "Older scripts such as GAME, ported to version 1.9.4"
        kind: add-on
        url: https://mopscripts.github.io/mop-v8-scripts/
verified: 2026-12-29
---

PixInsight covers the whole path from raw frames to the finished picture with hundreds of tools and scripts. It takes time to learn. Many specialised tools, such as BlurXTerminator, are made as PixInsight modules.

## Try and buy

The [trial](https://pixinsight.com/trial/) is free and has all features. It runs for 45 days on one computer and needs the internet at every start. The developers approve each request, so give your real name and address. They do not accept Microsoft mail such as Outlook or Hotmail.

A [license](https://pixinsight.com/buy/) costs 300 euros, plus VAT in the EU. It covers Linux, macOS and Windows on every computer you own, and updates are included. There are no refunds, so use the trial first.

## Install

The [system requirements](https://pixinsight.com/sysreq/) for version 1.9.4 are strict:

- **Windows** 11
- **macOS** 15 or 26
- **Linux**, 64-bit, with glibc 2.35 or newer
- On Windows and Linux, a processor with AVX2 and FMA3
- 32 GB of memory for real work with current cameras

On Windows, run the installer over the old version. On macOS, first move the old PixInsight folder from Applications to the Trash. On Linux, unpack the archive into a new, empty folder and run `./installer` as root. If you unpack it over an old version, the files mix.

At the first start PixInsight asks for the activation codes from your e-mail.

## Start here

1. Open RESOURCES > Learning and read the Quick-Start Guide. It explains the windows and processes one easy example, and the sample images are free to download.
2. Watch the official introduction, a series of short parts. It is under Videos on this page.
3. Stack your own frames with WeightedBatchPreprocessing, which does calibration, alignment and stacking in one run.
4. Try each tool on a preview, a marked part of the image, before you apply it to the whole picture.

## Add plug-ins

Most plug-ins install and update from inside PixInsight:

1. Open RESOURCES > Updates > Manage Repositories and press Add.
2. Enter the repository address exactly as the author's page gives it.
3. Run RESOURCES > Updates > Check for Updates and apply what it finds.
4. Restart PixInsight.

The plug-ins on this page support version 1.9.6. Those that cost money are marked as paid. PixInsight now has its own neural networks as well: try MLDenoise and MLStarExtraction before you buy a plug-in for noise or stars.

## Common problems

### The trial does not start

It checks the license online each time. Allow PixInsight in your firewall and antivirus software.

### A tool is missing after an update

Antivirus software may have blocked its module. Open PROCESS > Modules > Install Modules, press Search, then Install.

### A plug-in is missing after an update

Look at the author's page: some repositories have moved. RC Astro now uses `https://www.rc-astro.com/PixInsight`, and Seti Astro uses `https://updates.setiastro.com/`. Remove the old address and add the new one.

### GraXpert is no longer offered

Since 12 December 2026 the [rules for certified developers](https://pixinsight.com/security/cpd-rules/) forbid signed plug-ins to send an image to another program and load the result. The GraXpert plug-ins and the Cosmic Clarity script were withdrawn. You can still save the image, open it in [GraXpert](/graxpert/) and load the result yourself.

### "Error opening file for writing" during installation on Windows

Restart the computer before you run the installer again. The developers also advise to scan it for malware.

### PixInsight asks for activation again

This happens on a new computer, after a new system, or when the license file is lost. Request new codes in the activation window. For a computer without internet, copy the file `PixInsightLicense` from one that is already activated.

The [official FAQ](https://pixinsight.com/faq/) covers licenses and installation in detail.
