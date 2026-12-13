const { src, dest, watch, series, parallel } = require('gulp');
const gulpSass = require('gulp-sass')(require('sass'));
const autoprefixer = require('gulp-autoprefixer').default;
const cleanCSS = require('gulp-clean-css');
const { gulpEsbuild: esbuild } = require('gulp-esbuild');
const plumber = require('gulp-plumber');
const rename = require('gulp-rename');
const browserSync = require('browser-sync').create();

const proxyURL = process.env.BROWSERSYNC_PROXY || 'opencart.loc';
const isProduction = process.argv.includes('--production');

const paths = {
  styleSrc: './scss/*.scss',
  styleWatch: './scss/**/*.scss',
  styleDest: './../stylesheet/',
  jsSrc: './js/',
  jsEntry: 'custom.js',
  jsWatch: './js/**/*.js',
  jsDest: './../js/',
  imageSrc: './image/**/*',
  imageWatch: './image/**/*.*',
  imageDest: './../image/',
  fontsSrc: './fonts/**/*',
  fontsWatch: './fonts/**/*.*',
  fontsDest: './../fonts/',
  twigWatch: '../template/**/*.twig'
};

function browserSyncServer(done) {
  browserSync.init({ proxy: proxyURL });
  done();
}

function reload(done) {
  browserSync.reload();
  done();
}

function css() {
  return src(paths.styleSrc)
    .pipe(plumber({ errorHandler: error => console.error(error.message) }))
    .pipe(gulpSass({ style: 'compressed' }).on('error', gulpSass.logError))
    .pipe(autoprefixer())
    .pipe(cleanCSS({ compatibility: '*' }))
    .pipe(rename({ basename: 'stylesheet' }))
    .pipe(dest(paths.styleDest))
    .pipe(browserSync.stream());
}

function js() {
  return src(paths.jsSrc + paths.jsEntry)
    .pipe(plumber({ errorHandler: error => console.error(error.message) }))
    .pipe(esbuild({
      entryPoints: [paths.jsSrc + paths.jsEntry],
      outfile: 'custom.min.js',
      bundle: true,
      sourcemap: true,
      minify: isProduction,
      drop: isProduction ? ['console'] : [],
      target: ['es2018']
    }))
    .pipe(dest(paths.jsDest))
    .pipe(browserSync.stream());
}

function image() {
  return src(paths.imageSrc)
    .pipe(plumber())
    .pipe(dest(paths.imageDest));
}

function fonts() {
  return src(paths.fontsSrc)
    .pipe(plumber())
    .pipe(dest(paths.fontsDest));
}

function watchFiles() {
  watch(paths.styleWatch, series(css, reload));
  watch(paths.jsWatch, series(js, reload));
  watch(paths.imageWatch, series(image, reload));
  watch(paths.fontsWatch, series(fonts, reload));
  watch(paths.twigWatch, reload);
}

exports.css = css;
exports.js = js;
exports.image = image;
exports.fonts = fonts;
exports.build = parallel(css, js, image, fonts);
exports.watch = parallel(browserSyncServer, watchFiles);
exports.default = exports.build;
