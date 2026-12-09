describe('Liste des produits', () => {
    beforeEach(() => {
        cy.visit('/');
        cy.getBySel('nav-link-products').click();
        cy.url().should('include', '/#/products');
    });

    it('affiche l\'image, le nom, les ingrédients, le prix et le bouton de chaque produit', () => {
        cy.getBySel('product').should('have.length.greaterThan', 0);
        cy.getBySel('product').each(($produit) => {
            cy.wrap($produit).find('[data-cy="product-picture"]').should('be.visible');
            cy.wrap($produit).find('[data-cy="product-name"]').should('not.be.empty');
            cy.wrap($produit).find('[data-cy="product-ingredients"]').should('not.be.empty');
            cy.wrap($produit).find('[data-cy="product-price"]').should('contain', '€');
            cy.wrap($produit).find('[data-cy="product-link"]').should('contain', 'Consulter');
        });
    })
})

describe('Fiche produit', () => {
    let produits;
    let messages;
    beforeEach(() => {
        cy.fixture('products').then((data) => {
            produits = data;
        });
        cy.fixture('messages').then((data) => {
            messages = data;
        });
        cy.visit('/');
        cy.getBySel('nav-link-products').click();
    });

    it('ouvre la fiche du produit depuis la liste', () => {
        cy.contains('[data-cy="product"]', produits.enStock.name).find('[data-cy="product-link"]').click();
        cy.url().should('include', `/#/products/${produits.enStock.id}`);
        cy.getBySel('detail-product-name').should('contain', produits.enStock.name);
    })

    it('affiche toutes les informations de la fiche produit', () => {
        cy.contains('[data-cy="product"]', produits.enStock.name).find('[data-cy="product-link"]').click();
        cy.getBySel('detail-product-img').should('be.visible');
        cy.getBySel('detail-product-name').should('contain', produits.enStock.name);
        cy.getBySel('detail-product-description').should('not.be.empty');
        cy.getBySel('detail-product-skin').should('not.be.empty');
        cy.getBySel('detail-product-aromas').should('not.be.empty');
        cy.getBySel('detail-product-ingredients').should('not.be.empty');
        cy.getBySel('detail-product-price').should('contain', '€');
        cy.getBySel('detail-product-stock').should('contain', messages.enStock);
    })

})
