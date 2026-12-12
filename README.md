# Quilt Studio

Open `index.html` in a browser to try the studio locally.

To publish on GitHub Pages, extract the site files to the root of the `main` branch. Under **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, and save. Keep personal photos and projects out of the public repository.

Choose a photo, drag it into the window, or try the sample. Use two fingers to zoom and move, and tap the zoom percentage to fit the quilt back on screen. In Safari on iPhone or iPad, choose Share, then Add to Home Screen. Open it once while connected so the static files can be cached.

## What you can do

- Try 27 Japanese-inspired, freehand and geometric stitch patterns. Adjust the repeat, angle, thread color, weight and contrast, and change the motif itself.
- Under Areas, tap fabric with the wand, trace around it with Lasso or refine the tinted area with Brush. Use the Stitch on menu to give the selected pieces and background their own settings. Choose None for bare fabric.
- Save a flat PNG or an editable JSON project. To resume, choose Open a saved project. Save before closing the page. A project includes a copy of the photo.
- JPEG, PNG and WebP use the browser’s native image decoder. HEIC and HEIF require a compatible browser such as recent Safari. Working copies are limited to 2,400 pixels on the longest side.

## How it works

The app is static HTML, CSS and JavaScript. It has no photo upload endpoint, accounts, tracking scripts or third-party dependencies. The host receives ordinary requests for the page and its assets. Photo data, project contents and masks are processed locally. The service worker caches only the interface and icons. Change the cache version in sw.js when publishing changes.

The stitch paths are visual simulations. They do not produce machine instructions. The designs draw on traditional Japanese textile patterns, family crest forms and contemporary quilting techniques.

## Further reading

- [Angie Woolman’s longarm portfolio](https://www.angiewoolman.com/)
- [Angela Walters on quilting negative space](https://quiltingismytherapy.com/negative-spaces-free-motion-challenge-quilting-along/)
- [Leah Day’s free-motion quilting gallery](https://leahday.com/pages/quilting-design-gallery)
- [Jacquie Gering on curved lines](https://freshquilting.com/wp-content/uploads/2017/01/101-3_Quilting-Curved-Lines_Final.pdf)
