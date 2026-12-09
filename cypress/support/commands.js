Cypress.Commands.add('getBySel', (selector, ...args) => {
    return cy.get(`[data-cy="${selector}"]`, ...args)
})

// Commande personnalisée pour se connecter - Frontend
Cypress.Commands.add('connexion', () => {
    cy.fixture('users').then((users) => {
        cy.visit('/');
        cy.getBySel('nav-link-login').click();
        cy.getBySel('login-input-username').type(users.validUser.email);
        cy.getBySel('login-input-password').type(users.validUser.password);
        cy.getBySel('login-submit').click();
        cy.getBySel('nav-link-cart', { timeout: 20000 }).should('be.visible');
    });
});

// Commande personnalisée pour se connecter - Backend
Cypress.Commands.add('connexionAPI', () => {
    cy.fixture('users').then((users) => {
        cy.request({
            method: 'POST',
            url: `${Cypress.expose('apiUrl')}/login`,
            body: {
                username: users.validUser.email,
                password: users.validUser.password,
            },
        }).then((res) => {
            window.localStorage.setItem('user', res.body.token);
            return res.body.token;
        });
    });
});

// Commande personnalisée pour vider le panier - Backend
Cypress.Commands.add('viderPanier', () => {
    // Se connecter pour obtenir le token
    cy.connexionAPI().then((token) => {
        cy.request({
            url: `${Cypress.expose('apiUrl')}/orders`,
            headers: { Authorization: `Bearer ${token}` },
            failOnStatusCode: false,
        }).then((res) => {
            if (res.status === 404) {
                return;
            }
        // Supprimer chaque ligne de commande
            res.body.orderLines.forEach((ligne) => {
                cy.request({
                    method: 'DELETE',
                    url: `${Cypress.expose('apiUrl')}/orders/${ligne.id}/delete`,
                    headers: { Authorization: `Bearer ${token}` },
                });
            });
        });
    });
});