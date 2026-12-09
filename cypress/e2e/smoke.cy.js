

describe('Smoketest', () => {
    beforeEach(() => {
        cy.visit('/');
    });
    it('vérifie la présence des éléments de l\'accueil', () => {
        // Vérifie la présence des liens de navigation
        cy.getBySel('nav-link-home').should('be.visible');
        cy.getBySel('nav-link-products').should('be.visible');
        cy.getBySel('nav-link-reviews').should('be.visible');
        cy.getBySel('nav-link-login').should('be.visible');
        cy.getBySel('nav-link-register').should('be.visible');
    })

    it('verifie la présence des éléments de la page de connexion', () => {
        cy.getBySel('nav-link-login').click();

        // Vérifie la présence des champs et boutons de connexion
        cy.getBySel('login-form').should('be.visible');
        cy.getBySel('login-input-username').should('be.visible');
        cy.getBySel('login-input-password').should('be.visible');
        cy.getBySel('login-submit').should('be.visible');
    })

    it('verifie la présence des éléments de la page d\'inscription', () => {
        cy.getBySel('nav-link-register').click();

        // Vérifie la présence des champs et boutons d'inscription
        cy.getBySel('register-form').should('be.visible');
        cy.getBySel('register-input-lastname').should('be.visible');
        cy.getBySel('register-input-firstname').should('be.visible');
        cy.getBySel('register-input-email').should('be.visible');
        cy.getBySel('register-input-password').should('be.visible');
        cy.getBySel('register-input-password-confirm').should('be.visible');
        cy.getBySel('register-submit').should('be.visible');
    })

    it('verifie la présence des éléments de la page de produit', () => {
        cy.visit('/#/products/5');
        // Vérifie la présence des éléments de la page de produit
        cy.getBySel('detail-product-price').should('be.visible');
        cy.getBySel('detail-product-add').should('be.visible');
        cy.getBySel('detail-product-stock').should('be.visible');

    })

    it('vérifie le bouton d\'ajout au panier une fois connecté', () => {
        cy.connexion();
        cy.getBySel('nav-link-products').click();
        cy.getBySel('product-link').first().click();
        // Vérifie la présence du bouton d'ajout au panier sur la page de produit
        cy.getBySel('detail-product-add').should('be.visible');
    })
})