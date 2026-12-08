const commandesApi = `${Cypress.expose('apiUrl')}/orders`;

describe('Commandes API sans authentification', () => {
    it('refuse de récupérer les commandes', () => {
        cy.request({
            method: "GET",
            url: commandesApi,
            failOnStatusCode: false
        }).its("status").should("eq", 401);
    })

})

describe('Commandes API avec authentification', () => {
    let token;
    let products;

    before(() => {
        cy.fixture('products').then((data) => {
            products = data;
        });
    });

    beforeEach(() => {
        cy.connexionAPI().then((resToken) => {
            token = resToken;
        });
        cy.viderPanier();
    });

    it('récupère les commandes du panier', () => {
        cy.request({
            method: "GET",
            url: commandesApi,
            headers: { Authorization: `Bearer ${token}` },
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.orderLines).to.be.an('array').and.be.empty;
        });
    });

    it('ajoute un produit au panier', () => {
        cy.request({
            method: "PUT",
            url: `${commandesApi}/add`,
            headers: { Authorization: `Bearer ${token}` },
            body: {
                product: products.enStock.id,
                quantity: 2
            },
            failOnStatusCode: false,
        }).its("status").should("eq", 200);

        // Vérifier que le produit a été ajouté au panier
        cy.request({
            method: "GET",
            url: commandesApi,
            headers: { Authorization: `Bearer ${token}` },
        }).then((response) => {
            expect(response.body.orderLines).to.have.length(1);
            expect(response.body.orderLines[0].product.id).to.eq(products.enStock.id);
            expect(response.body.orderLines[0].quantity).to.eq(2);
        });

    });

    it('supprime un produit du panier', () => {
        let ligneId;

        cy.request({
            method: "PUT",
            url: `${commandesApi}/add`,
            headers: { Authorization: `Bearer ${token}` },
            body: {
                product: products.enStock.id,
                quantity: 1
            },
            failOnStatusCode: false,
        }).its("status").should("eq", 200);

        // Récupérer l'id de la ligne de commande
        cy.request({
            method: "GET",
            url: commandesApi,
            headers: { Authorization: `Bearer ${token}` },
        }).then((response) => {
            ligneId = response.body.orderLines[0].id;
        });

        // Supprimer le produit du panier
        cy.then(() => {
            cy.request({
                method: "DELETE",
                url: `${commandesApi}/${ligneId}/delete`,
                headers: { Authorization: `Bearer ${token}` },
            }).its("status").should("eq", 200);
        });

        // Vérifier que le produit a été supprimé du panier
        cy.request({
            method: "GET",
            url: commandesApi,
            headers: { Authorization: `Bearer ${token}` },
        }).then((response) => {
            expect(response.body.orderLines).to.be.an('array').and.be.empty;
        });
    });

    it('ne peut pas ajouter un produit hors stock au panier', () => {
        cy.request({
            method: "PUT",
            url: `${commandesApi}/add`,
            headers: { Authorization: `Bearer ${token}` },
            body: {
                product: products.horsStock.id,
                quantity: 1
            },
            failOnStatusCode: false,
        }).then((response) => {
            expect(response.status).to.eq(400);
            expect(response.body).to.have.property('error');
        });
    });

})