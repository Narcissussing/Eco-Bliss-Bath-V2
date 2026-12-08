describe('Faille XSS dans l\'espace avis', () => {
    beforeEach(() => {
        cy.connexion();
        cy.visit('/');
        cy.getBySel('nav-link-reviews').click();
        cy.getBySel('review-form').should('be.visible');
    });

    it('affiche le commentaire en texte sans interpréter le HTML injecté', () => {
        // Titre unique pour retrouver l'avis publié
        const titre = `Test XSS commentaire ${Date.now()}`;

        cy.getBySel('review-input-rating-images').find('img').eq(4).click();
        cy.getBySel('review-input-title').type(titre);
        cy.getBySel('review-input-comment').type('<img src="x" onerror="alert(\'XSS\')">');
        cy.getBySel('review-submit').click();

        cy.contains('[data-cy="review-detail"]', titre).find('[data-cy="review-comment"] img').should('not.exist');
    })

    it('affiche le titre en texte sans interpréter le HTML injecté', () => {
        const titre = `<img src="x" onerror="alert('XSS')"> ${Date.now()}`;

        cy.getBySel('review-input-rating-images').find('img').eq(4).click();
        cy.getBySel('review-input-title').type(titre);
        cy.getBySel('review-input-comment').type('Commentaire du test XSS sur le titre');
        cy.getBySel('review-submit').click();

        cy.contains('[data-cy="review-title"]', titre).find('img').should('not.exist');
    })
})
