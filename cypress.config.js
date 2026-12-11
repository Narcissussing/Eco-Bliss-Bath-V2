const { defineConfig } = require("cypress");

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',
  e2e: {
    baseUrl: "http://localhost:4200",
    // Bouton pour lancer tous les specs depuis l'interface Cypress
    experimentalRunAllSpecs: true,
    expose: {
      apiUrl: "http://localhost:8081",
    },
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);    },
  },
});
