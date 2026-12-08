const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:4200",
    expose: {
      apiUrl: "http://localhost:8081",
    },
  },
});
