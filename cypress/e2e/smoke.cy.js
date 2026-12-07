

describe('Smoketest', () => {
    beforeEach(() => {
        cy.visit('/');
    });
    it('vérifie la présence des éléments de l\'accueil', () => {
        // Vérifie la présence des liens de navigation
        cy.get('[data-cy="nav-link-home"]').should('be.visible');
        cy.get('[data-cy="nav-link-products"]').should('be.visible');
        cy.get('[data-cy="nav-link-reviews"]').should('be.visible');
        cy.get('[data-cy="nav-link-login"]').should('be.visible');
        cy.get('[data-cy="nav-link-register"]').should('be.visible');
    })

    it('verifie la présence des éléments de la page de connexion', () => {
        cy.get('[data-cy="nav-link-login"]').click();

        // Vérifie la présence des champs et boutons de connexion
        cy.get('[data-cy="login-form"]').should('be.visible');
        cy.get('[data-cy="login-input-username"]').should('be.visible');
        cy.get('[data-cy="login-input-password"]').should('be.visible');
        cy.get('[data-cy="login-submit"]').should('be.visible');
    })

    it('verifie la présence des éléments de la page d\'inscription', () => {
        cy.get('[data-cy="nav-link-register"]').click();

        // Vérifie la présence des champs et boutons d'inscription
        cy.get('[data-cy="register-form"]').should('be.visible');
        cy.get('[data-cy="register-input-lastname"]').should('be.visible');
        cy.get('[data-cy="register-input-firstname"]').should('be.visible');
        cy.get('[data-cy="register-input-email"]').should('be.visible');
        cy.get('[data-cy="register-input-password"]').should('be.visible');
        cy.get('[data-cy="register-input-password-confirm"]').should('be.visible');
        cy.get('[data-cy="register-submit"]').should('be.visible');
    })

    it('verifie la présence des éléments de la page de produit', () => {
        cy.visit('/#/products/5');
        // Vérifie la présence des éléments de la page de produit
        cy.get('[data-cy="detail-product-price"]').should('be.visible');
        cy.get('[data-cy="detail-product-add"]').should('be.visible');
        cy.get('[data-cy="detail-product-stock"]').should('be.visible');

    })

    it('vérifie le bouton d\'ajout au panier une fois connecté', () => {
        // Se connecter avec un utilisateur de test
        cy.get('[data-cy="nav-link-login"]').click();
        cy.fixture('users').then((users) => {
            cy.get('[data-cy="login-input-username"]').type(users.validUser.email);
        });
        cy.fixture('users').then((users) => {
            cy.get('[data-cy="login-input-password"]').type(users.validUser.password);
        });
        cy.get('[data-cy="login-submit"]').click();
        cy.get('[data-cy="nav-link-cart"]', { timeout: 20000 }).should('be.visible');

        // Vérifie la présence du bouton d'ajout au panier sur la page de produit
        cy.visit('/#/products/5');
        cy.get('[data-cy="detail-product-add"]').should('be.visible');
    })

})