describe('Connexion API', () => {
    it('se connecte avec des identifiants valides', () => {
        cy.fixture('users').then((users) => {
            cy.request('POST', `${Cypress.expose('apiUrl')}/login`, {
                username: users.validUser.email,
                password: users.validUser.password,
            }).then((res) => {
                // Vérifier que la réponse contient un token
                expect(res.status).to.eq(200);
                expect(res.body).to.have.property('token');
                expect(res.body.token).to.be.a('string').and.not.be.empty;
            });
        });
    })

    it('échoue à se connecter avec des identifiants invalides', () => {
        cy.fixture('users').then((users) => {
            cy.request({
                method: 'POST',
                url: `${Cypress.expose('apiUrl')}/login`,
                body: {
                    username: users.invalidUser.email,
                    password: users.invalidUser.password,
                },
                failOnStatusCode: false,
            }).then((res) => {
                expect(res.status).to.eq(401);
                expect(res.body).to.have.property('message');
            });
        });
    })
})