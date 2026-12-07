const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:50966",
    expose: {
      apiUrl: "http://localhost:8081",
    },
  },
});
