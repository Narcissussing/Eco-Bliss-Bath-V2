describe('Connexion avec identifiants invalides', () => {
    let users;
    let messages;
    beforeEach(() => {
        cy.visit('/');
        cy.getBySel('nav-link-login').click();
        cy.fixture('users').then((data) => {
            users = data;
        });
        cy.fixture('messages').then((data) => {
            messages = data;
        });
    });

    it('échoue à se connecter avec des identifiants invalides', () => {
        cy.getBySel('login-input-username').type(users.invalidUser.email);
        cy.getBySel('login-input-password').type(users.invalidUser.password);
        cy.getBySel('login-submit').click();
        cy.getBySel('login-errors').should('be.visible').and('contain', messages.identifiantsIncorrects);
    })

    it('échoue à se connecter avec un mot de passe incorrect', () => {
        cy.getBySel('login-input-username').type(users.wrongPassword.email);
        cy.getBySel('login-input-password').type(users.wrongPassword.password);
        cy.getBySel('login-submit').click();
        cy.getBySel('login-errors').should('be.visible').and('contain', messages.identifiantsIncorrects);
    })
    it('échoue à se connecter avec un email incorrect', () => {
        cy.getBySel('login-input-username').type(users.invalidEmail.email);
        cy.getBySel('login-input-password').type(users.invalidEmail.password);
        cy.getBySel('login-submit').click();
        cy.getBySel('login-errors').should('be.visible').and('contain', messages.champsIncomplets);
    })
    it('échoue à se connecter avec un email vide', () => {
        cy.getBySel('login-input-password').type(users.validUser.password);
        cy.getBySel('login-submit').click();
        cy.getBySel('login-errors').should('be.visible').and('contain', messages.champsIncomplets);
    })
    it('échoue à se connecter avec un mot de passe vide', () => {
        cy.getBySel('login-input-username').type(users.validUser.email);
        cy.getBySel('login-submit').click();
        cy.getBySel('login-errors').should('be.visible').and('contain', messages.champsIncomplets);
    })
    it('échoue à se connecter avec un email et un mot de passe vides', () => {
        cy.getBySel('login-submit').click();
        cy.getBySel('login-errors').should('be.visible').and('contain', messages.champsIncomplets);
    })
})

describe('Connexion avec identifiants valides', () => {
    let users;
    beforeEach(() => {
        cy.visit('/');
        cy.getBySel('nav-link-login').click();
        cy.fixture('users').then((data) => {
            users = data;
        });
    });

    it('se connecte et affiche le bouton Mon panier', () => {
        cy.getBySel('login-input-username').type(users.validUser.email);
        cy.getBySel('login-input-password').type(users.validUser.password);
        cy.getBySel('login-submit').click();
        cy.getBySel('nav-link-cart', { timeout: 20000 }).should('be.visible');
        cy.getBySel('nav-link-logout').should('be.visible');
        cy.getBySel('nav-link-login').should('not.exist');
    })
})
describe('Déconnexion', () => {
    beforeEach(() => {
        cy.connexion();
    });

    it('se déconnecte et affiche le bouton Connexion', () => {
        cy.getBySel('nav-link-logout').click();
        cy.getBySel('nav-link-cart').should('not.exist');
        cy.getBySel('nav-link-logout').should('not.exist');
        cy.getBySel('nav-link-login').should('be.visible');
    })
})
