# OpenCart Theme Development Gulp, ES6, SCSS

OpenCart theme development environment setup with Gulp 5, npm, JavaScript ES6 compiling, SCSS, images, and fonts.

Detail documentation:
[OpenCart 3 theme development environment set up Gulp SCSS JS](https://webocreation.com/blog/opencart-theme-development-gulp-package-json-npm-setup/)

1. Download or clone this repo
2. Go to catalog/view/theme and paste this folder and rename the folder opencart-theme-developement-gulp-setup to your theme name
3. In the terminal, go to `catalog/view/theme/YOURTHEME/dev`
4. Run `npm install`
5. Set your local OpenCart URL in `gulpfile.js` or use `BROWSERSYNC_PROXY=http://opencart.loc npm run watch`
6. Run `npm run build` for a one-time build or `npm run watch` to build and watch for changes
7. Use `npm run build -- --production` for production JavaScript output
