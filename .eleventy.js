// imports for the various eleventy plugins (navigation & image)
const eleventyNavigationPlugin = require('@11ty/eleventy-navigation');
const { DateTime } = require('luxon');
const Image = require('@11ty/eleventy-img');
const path = require('path');
const fs = require('fs');

// allows the use of {% image... %} to create responsive, optimised images
// CHANGE DEFAULT MEDIA QUERIES AND WIDTHS
async function imageShortcode(src, alt, className, loading, sizes = '(max-width: 600px) 400px, 850px') {
  // don't pass an alt? chuck it out. passing an empty string is okay though
  if (alt === undefined) {
    throw new Error(`Missing \`alt\` on responsiveimage from: ${src}`);
  }

  // create the metadata for an optimised image
  let metadata = await Image(`${src}`, {
    widths: [200, 400, 850, 1920, 2500],
    formats: ['webp', 'jpeg'],
    urlPath: '/images/',
    outputDir: './public/images',
    filenameFormat: function (id, src, width, format, options) {
      const extension = path.extname(src);
      const name = path.basename(src, extension);
      return `${name}-${width}w.${format}`;
    },
  });

  // get the smallest and biggest image for picture/image attributes
  let lowsrc = metadata.jpeg[0];
  let highsrc = metadata.jpeg[metadata.jpeg.length - 1];

  // when {% image ... %} is used, this is what's returned
  return `<picture class="${className}">
    ${Object.values(metadata)
      .map((imageFormat) => {
        return `  <source type="${imageFormat[0].sourceType}" srcset="${imageFormat
          .map((entry) => entry.srcset)
          .join(', ')}" sizes="${sizes}">`;
      })
      .join('\n')}
      <img
        src="${lowsrc.url}"
        width="${highsrc.width}"
        height="${highsrc.height}"
        alt="${alt}"
        loading="${loading}"
        decoding="async">
    </picture>`;
}

module.exports = function (eleventyConfig) {
  // adds the navigation plugin for easy navs
  eleventyConfig.addPlugin(eleventyNavigationPlugin);

  // allows css, assets, robots.txt and CMS config files to be passed into /public
  eleventyConfig.addPassthroughCopy('./src/css/**/*.css');
  eleventyConfig.addPassthroughCopy('./src/assets');
  eleventyConfig.addPassthroughCopy('./src/admin');
  eleventyConfig.addPassthroughCopy('./src/_redirects');
  eleventyConfig.addPassthroughCopy({ './src/robots.txt': '/robots.txt' });
  eleventyConfig.addPassthroughCopy({ './src/images/minipcdell_.jpg': 'images/minipcdell_.jpg' });
  eleventyConfig.addPassthroughCopy({ './src/images/deskminipc.jpg': 'images/deskminipc.jpg' });

  // open on npm start and watch CSS files for changes - doesn't trigger 11ty rebuild
  eleventyConfig.setBrowserSyncConfig({
    open: true,
    files: './public/css/**/*.css',
    middleware: [
      function (req, res, next) {
        if (req.method !== 'GET') {
          next();
          return;
        }

        const requestPath = decodeURIComponent(req.url.split('?')[0]);
        if (path.extname(requestPath)) {
          next();
          return;
        }

        const publicPath = path.join('public', requestPath);
        const hasRoute = fs.existsSync(publicPath) ||
          fs.existsSync(path.join(publicPath, 'index.html'));

        if (hasRoute) {
          next();
          return;
        }

        const notFoundPath = path.resolve('public', '404.html');
        if (!fs.existsSync(notFoundPath)) {
          next();
          return;
        }

        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        fs.createReadStream(notFoundPath).pipe(res);
      },
    ],
  });

  // allows the {% image %} shortcode to be used for optimised iamges (in webp if possible)
  eleventyConfig.addNunjucksAsyncShortcode('image', imageShortcode);

  // normally, 11ty will render dates on blog posts in full JSDate format (Fri Dec 02 18:00:00 GMT-0600). That's ugly
  // this filter allows dates to be converted into a normal, locale format. view the docs to learn more (https://moment.github.io/luxon/api-docs/index.html#datetime)
  eleventyConfig.addFilter('dump', (value) => JSON.stringify(value));

  eleventyConfig.addFilter('postDate', (dateObj) => {
    return DateTime.fromJSDate(dateObj).toLocaleString(DateTime.DATE_MED);
  });

  eleventyConfig.addFilter('isoDate', (dateObj) => {
    if (!dateObj) return '';
    const formatted = DateTime.fromJSDate(new Date(dateObj)).toISODate();
    return formatted || '';
  });

  eleventyConfig.addFilter('isoDateTime', (dateObj) => {
    if (!dateObj) return '';
    const formatted = DateTime.fromJSDate(new Date(dateObj)).toUTC().toISO();
    return formatted || '';
  });

  eleventyConfig.on('eleventy.after', () => {
    const obsoleteLanguageScript = path.join('public', 'assets', 'js', 'language.js');
    if (fs.existsSync(obsoleteLanguageScript)) {
      fs.unlinkSync(obsoleteLanguageScript);
    }
  });

  return {
    dir: {
      input: 'src',
      includes: '_includes',
      layouts: "_layouts",
      output: 'public',
    },
    // allows .html files to contain nunjucks templating language
    htmlTemplateEngine: 'njk',
  };
};
