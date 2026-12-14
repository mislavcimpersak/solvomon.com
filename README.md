# ![solvomon.com](/img/color_logo_with_background.png)

Source code for Solvomon llc. (Solvomon d.o.o.) homepage.

------

- Based on [Start Bootstrap - Agency](https://startbootstrap.com/template-overviews/agency/) template.
- Header image from by [Scott Rock on Unsplash](https://unsplash.com/@scottrockphoto?utm_medium=referral&amp;utm_campaign=photographer-credit&amp;utm_content=solvomon).
- Contact image from by [Fabian Kozdon on Unsplash](https://unsplash.com/photos/5ZeooCGNw3s?utm_source=unsplash&utm_medium=referral&utm_content=solvomon).

## Development

To begin hacking on this project first clone the repo:

```
git clone https://github.com/MislavCimpersak/solvomon.com.git
```

install required packages:

```
npm install
```

and run live reloading dev server:

```
npm start
```

### npm scripts

- `npm run build` builds everything (this is what Netlify runs). The built CSS and JS and `vendor/` are not committed, so run it after cloning.
- `npm start` builds, then serves the site on http://localhost:3000, rebuilds CSS and JS when SCSS or JS changes, and live reloads the browser
- `npm run css` compiles SCSS files into `css/agency.css` and `css/agency.min.css`
- `npm run js` minifies the theme's JS files
- `npm run vendor` copies Bootstrap and Font Awesome from node_modules to the vendor directory
