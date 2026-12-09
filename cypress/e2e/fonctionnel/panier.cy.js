describe('Panier sans connexion', () => {
    it('redirige vers la connexion si on n\'est pas connecté', () => {
        cy.visit('/#/cart');
        cy.url().should('include', '/#/login');
        cy.getBySel('nav-link-cart').should('not.exist');
    });
})

describe('Panier connecté', () => {
    let produits;
    let messages;
    beforeEach(() => {
        cy.connexion();
        cy.viderPanier();
        cy.fixture('products').then((data) => {
            produits = data;
        });
        cy.fixture('messages').then((data) => {
            messages = data;
        });
        // Chaque test démarre de la page d'accueil
        cy.visit('/');
    });

    it('affiche le panier si l\'utilisateur est connecté', () => {
        cy.getBySel('nav-link-cart').should('be.visible');
        cy.getBySel('nav-link-cart').click();
        cy.url().should('include', '/#/cart');
    })

    it('ajoute un produit au panier', () => {
        cy.getBySel('nav-link-products').click();
        cy.contains('[data-cy="product"]', produits.enStock.name).find('[data-cy="product-link"]').click();
        cy.getBySel('detail-product-name').should('contain', produits.enStock.name);
        cy.getBySel('detail-product-add').click();
        cy.url().should('include', '/#/cart');
        cy.getBySel('cart-line').should('have.length', 1);
        cy.contains('[data-cy="cart-line"]', produits.enStock.name)
            .find('[data-cy="cart-line-quantity"]').should('have.value', '1');
    })

    it('vérifie par l\'API le produit ajouté depuis le site', () => {
        cy.getBySel('nav-link-products').click();
        cy.contains('[data-cy="product"]', produits.enStock.name).find('[data-cy="product-link"]').click();
        cy.getBySel('detail-product-name').should('contain', produits.enStock.name);
        cy.getBySel('detail-product-add').click();
        cy.url().should('include', '/#/cart');

        // Vérifier le contenu du panier côté API
        cy.connexionAPI().then((token) => {
            cy.request({
                method: 'GET',
                url: `${Cypress.expose('apiUrl')}/orders`,
                headers: { Authorization: `Bearer ${token}` },
            }).then((response) => {
                expect(response.body.orderLines).to.have.length(1);
                expect(response.body.orderLines[0].product.id).to.eq(produits.enStock.id);
            });
        });
    })

    it('supprime un produit du panier', () => {
        cy.getBySel('nav-link-products').click();
        cy.contains('[data-cy="product"]', produits.enStock.name).find('[data-cy="product-link"]').click();
        cy.getBySel('detail-product-name').should('contain', produits.enStock.name);
        cy.getBySel('detail-product-add').click();
        cy.url().should('include', '/#/cart');
        cy.getBySel('cart-line').should('have.length', 1);
        cy.getBySel('cart-line-delete').click();
        cy.getBySel('cart-line').should('not.exist');
        cy.getBySel('cart-empty').should('be.visible');
    })

    it('met à jour le stock du produit après l\'ajout au panier', () => {
        cy.getBySel('nav-link-products').click();
        cy.contains('[data-cy="product"]', produits.enStock.name).find('[data-cy="product-link"]').click();
        cy.getBySel('detail-product-stock').should('contain', `${produits.enStock.stock} ${messages.enStock}`);
        cy.getBySel('detail-product-quantity').clear().type('2');
        cy.getBySel('detail-product-add').click();
        cy.url().should('include', '/#/cart');
        cy.getBySel('nav-link-products').click();
        cy.contains('[data-cy="product"]', produits.enStock.name).find('[data-cy="product-link"]').click();
        cy.getBySel('detail-product-stock').should('contain', `${produits.enStock.stock - 2} ${messages.enStock}`);
    })

    it('modifie la quantité d\'un produit dans le panier', () => {
        cy.getBySel('nav-link-products').click();
        cy.contains('[data-cy="product"]', produits.enStock.name).find('[data-cy="product-link"]').click();
        cy.getBySel('detail-product-name').should('contain', produits.enStock.name);
        cy.getBySel('detail-product-add').click();
        cy.url().should('include', '/#/cart');
        cy.getBySel('cart-line-quantity').type('{selectall}3');
        // 3 savons à 24 € : le total de la ligne passe à 72 €
        cy.getBySel('cart-line-total').should('contain', '72,00 €');
        // La quantité est conservée après rechargement du panier
        cy.reload();
        cy.getBySel('cart-line-quantity').should('have.value', '3');
    })

    it('refuse une quantité supérieure à 20', () => {
        cy.getBySel('nav-link-products').click();
        cy.contains('[data-cy="product"]', produits.enStock.name).find('[data-cy="product-link"]').click();
        cy.getBySel('detail-product-name').should('contain', produits.enStock.name);
        cy.getBySel('detail-product-quantity').clear().type('21');
        cy.getBySel('detail-product-add').click();
        // Le formulaire doit signaler la quantité invalide et rester sur la fiche
        cy.getBySel('detail-product-quantity').should('have.class', 'ng-invalid');
    })

    it('refuse une quantité négative', () => {
        cy.getBySel('nav-link-products').click();
        cy.contains('[data-cy="product"]', produits.enStock.name).find('[data-cy="product-link"]').click();
        cy.getBySel('detail-product-name').should('contain', produits.enStock.name);
        cy.getBySel('detail-product-quantity').clear().type('-1');
        cy.getBySel('detail-product-add').click();
        // Le formulaire doit signaler la quantité invalide et rester sur la fiche
        cy.getBySel('detail-product-quantity').should('have.class', 'ng-invalid');
    })

    it('refuse de valider la commande avec un champ vide', () => {
        cy.getBySel('nav-link-products').click();
        cy.contains('[data-cy="product"]', produits.commande.name).find('[data-cy="product-link"]').click();
        cy.getBySel('detail-product-name').should('contain', produits.commande.name);
        cy.getBySel('detail-product-add').click();
        cy.url().should('include', '/#/cart');

        // Les champs non remplis laissés vides
        cy.getBySel('cart-submit').click();
        cy.getBySel('cart-input-city').should('have.class', 'ng-invalid');
        cy.url().should('include', '/#/cart');
    })

    it('valide la commande avec une adresse complète', () => {
        cy.getBySel('nav-link-products').click();
        cy.contains('[data-cy="product"]', produits.commande.name).find('[data-cy="product-link"]').click();
        cy.getBySel('detail-product-name').should('contain', produits.commande.name);
        cy.getBySel('detail-product-add').click();
        cy.url().should('include', '/#/cart');
        // Nom et prénom sont préremplis depuis le profil
        cy.getBySel('cart-input-lastname').should('not.have.value', '');
        cy.getBySel('cart-input-firstname').should('not.have.value', '');
        cy.getBySel('cart-input-address').type('1 rue de la Paix');
        cy.getBySel('cart-input-zipcode').type('75001');
        cy.getBySel('cart-input-city').type('Paris');
        cy.getBySel('cart-submit').click();
        cy.url().should('include', '/#/confirmation');
        cy.contains(messages.commandeValidee).should('be.visible');
    })
})
