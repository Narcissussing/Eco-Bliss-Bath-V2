const produitsApi = `${Cypress.expose('apiUrl')}/products`;

describe('Produits API cas passants', () => {
    it('récupère tous les produits', () => {
        cy.request('GET', produitsApi).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.be.an('array');
            expect(response.body.length).to.be.greaterThan(0);
        });
    })
    it('récupère un produit par son ID', () => {
        cy.request('GET', `${produitsApi}/6`).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.be.an('object');
            expect(response.body.id).to.eq(6);
            expect(response.body).to.have.property('name');
            expect(response.body).to.have.property('price');
            expect(response.body).to.have.property('availableStock');
        });
    });
})

describe('Produits API cas d\'échec', () => {
    it('récupère un produit avec un ID inexistant', () => {
        cy.request({
            method: "GET",
            url: produitsApi + "/9999",
            failOnStatusCode: false
        }).its("status").should("eq", 404);
    })
})
