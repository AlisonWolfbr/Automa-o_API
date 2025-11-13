const { defineConfig } = require("cypress");

module.exports = defineConfig({
  reporter: "mochawesome",
  reporterOptions: {
    reportDir: "reports",
    overwrite: false,
    html: false,
    json: true
  },
  e2e: {
    baseUrl: "http://lojaebac.ebaconline.art.br/api",
    video: false
  }
});