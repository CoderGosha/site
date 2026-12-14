// Печатная страница нужна только как источник PDF: её собирает tools/generate-resume-pdf.mjs
// с BUILD_RESUME_PRINT=1, в обычной сборке сайта её нет.
module.exports = {
  permalink: process.env.BUILD_RESUME_PRINT ? "/resume/print/index.html" : false,
};
