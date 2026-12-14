// Сборка сайта: исходники в src/, результат в dist/.
// Страницы — шаблоны Nunjucks, у каждого один шаблон на оба языка (пагинация по site.languages).
// Тексты — src/_data/i18n/ru.json и en.json, общие данные (контакты, приложения) — src/_data/site.json.
module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({
    "src/css": "css",
    "src/js": "js",
    "src/img": "img",
    "src/favicon.ico": "favicon.ico",
    "src/robots.txt": "robots.txt",
    "src/resume/*.pdf": "resume",
  });

  // JSON для <script type="application/ld+json">: экранируем «<», чтобы строка не закрыла тег.
  eleventyConfig.addFilter("jsonLd", (value) => JSON.stringify(value).replace(/</g, "\\u003c"));

  eleventyConfig.setServerOptions({
    port: 8080,
    showVersion: false,
  });

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "dist",
    },
    templateFormats: ["njk"],
    htmlTemplateEngine: "njk",
  };
};
