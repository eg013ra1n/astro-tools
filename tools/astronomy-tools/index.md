---
name: "astronomy.tools"
summary: "Field of view and sampling calculators."
category: plan
group: framing
platforms: [web]
pricing: free
status: active
links:
  website: https://astronomy.tools
videos:
  - title: "What camera and pixel size for your telescope"
    url: https://www.youtube.com/watch?v=tzhpTDfJvo8
    by: "Cuiv, The Lazy Geek"
    minutes: 28
    year: 2023
  - title: "Field of view in Stellarium and in astronomy.tools"
    url: https://www.youtube.com/watch?v=e38tiKWkWTc
    by: "Galaxy Art Media"
    minutes: 5
    year: 2024
alternatives: [telescopius]
features:
  - name: "Field of View"
    about: "Shows a target as your telescope and camera see it"
    url: https://astronomy.tools/calculators/field_of_view/
  - name: "CCD Suitability"
    about: "Tells whether camera pixels fit the telescope"
    url: https://astronomy.tools/calculators/ccd_suitability
  - name: "Guidescope Suitability"
    about: "Compares the resolution of the guide and main camera"
    url: https://astronomy.tools/calculators/guidescope_suitability
  - name: "CCD Filter Size"
    about: "Works out the filter size your sensor needs"
    url: https://astronomy.tools/calculators/ccd_filter_size
  - name: "Telescope Capabilities"
    about: "Resolution, magnification and faintest stars"
    url: https://astronomy.tools/calculators/telescope_capabilities
  - name: "Dust / Reflection Calculator"
    about: "Tells which surface a dust ring comes from"
    url: https://astronomy.tools/calculators/dust_reflection_calculator
verified: 2026-12-29
---

A set of web calculators for telescope and camera combinations: field of view, sampling, filter size, guide scope suitability and more. Handy before you buy a camera or a focal reducer. It is free, runs in the browser and needs no account.

## See how a target fits your camera

1. Open the [field of view calculator](https://astronomy.tools/calculators/field_of_view/) and choose Imaging Mode. Visual Mode is for eyepieces, and Binocular Mode for binoculars.
2. Choose an object, for example from the Messier list, or search for one.
3. Choose your telescope and camera from the lists, or type the numbers yourself. Add a Barlow lens or a reducer if you use one.
4. Click Add to View. The frame of your camera appears over a picture of the target.
5. Add a second camera or telescope to compare them.
6. Share FOV gives you a link, and Save Image a picture.

## Check whether the pixels fit

The [CCD suitability calculator](https://astronomy.tools/calculators/ccd_suitability) works out how much sky one pixel sees, and compares it with the seeing, the blur from the air at your place. It calls 0.67 to 2 arc seconds per pixel a good range.

- **Above that:** each star falls on too few pixels and looks square. This is called under-sampling. A Barlow lens or a longer telescope helps.
- **Below that:** you lose field and some sensitivity, but the stars look fine. Binning helps.

The site itself warns not to choose a camera by this number alone. Sensor size, sensitivity and noise count too.

## Common problems

### My telescope or camera is not in the list

Type its focal length or pixel size by hand, or click Add New Equipment To Database. For eyepieces and binoculars, leave the magnification and the aperture out of the name, because the site adds them.

### The picture of the object does not appear

For an object outside the ready lists, the site loads a photo from a sky survey. That can take a few minutes.
