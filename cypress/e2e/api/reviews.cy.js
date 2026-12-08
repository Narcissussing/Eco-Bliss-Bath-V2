const avisApi = `${Cypress.expose('apiUrl')}/reviews`;

describe('Reviews API', () => {
    let token;
    beforeEach(() => {
        cy.connexionAPI().then((resToken) => {
            token = resToken;
        });
    });

    it('récupère tous les avis', () => {
        cy.request({
            method: 'GET',
            url: avisApi,
        }).then((response) => {
            // Vérifier que la réponse est correcte
            expect(response.status).to.eq(200);
            expect(response.body).to.be.an('array');
            expect(response.body.length).to.be.greaterThan(0);
        });
    })

    it('publie un avis', () => {
        cy.request({
            method: 'POST',
            url: avisApi,
            headers: { Authorization: `Bearer ${token}` },
            body: {
                title: "Super produit !",
                comment: "Excellent produit ! - Test",
                rating: 5,
                
            },
        }).then((response) => {
            // Vérifier que l'avis a été publié avec succès
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property('id');
            expect(response.body.title).to.eq("Super produit !");
            expect(response.body.rating).to.eq(5);
            expect(response.body.comment).to.eq("Excellent produit ! - Test");
        });
    });

    it('refuse un avis avec une note supérieure à 5', () => {
        cy.request({
            method: 'POST',
            url: avisApi,
            headers: { Authorization: `Bearer ${token}` },
            failOnStatusCode: false,
            body: {
                title: "Produit décevant",
                comment: "Produit décevant ! - Test",
                rating: 6,
            },
        }).then((response) => {
            // Vérifier que l'avis a été refusé
            expect(response.status).to.eq(400);
        });
    });
})