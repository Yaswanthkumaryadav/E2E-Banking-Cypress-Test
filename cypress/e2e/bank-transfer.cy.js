describe('E2E – Bank Transfer', () => {
  it('User makes a successful fund transfer', () => {
    cy.visit('/');
    cy.get('#signin_button').click();
    cy.get('#user_login').type('username');
    cy.get('#user_password').type('password');
    cy.get('input[name="submit"]').click();

    cy.get('body').then(($body) => {
      if ($body.find('.close').length) cy.get('.close').click();
    });

    cy.contains('Transfer Funds').click();

    cy.get('#tf_fromAccountId').select('2');
    cy.get('#tf_toAccountId').select('3');
    cy.get('#tf_amount').type('100');
    cy.get('#tf_description').type('Demo Transfer');

    cy.get('#btn_submit').click();
    cy.get('#btn_submit').click();

    cy.contains('You successfully submitted your transaction.').should('be.visible');
  });
});