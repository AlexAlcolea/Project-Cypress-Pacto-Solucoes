import { Given, When, Then, And } from "cypress-cucumber-preprocessor/steps";

Given("that I accessed the Yahoo page", () => {
  cy.visit('https://br.search.yahoo.com/?fr2=p:fprd,mkt:br');
})

When("I type -Pacto Soluções- in the search field.", () => {
    cy.get('#yschsp').type('Pacto Soluções')
})

And("press the enter key", () => {
    cy.focused().type('{enter}')
})

Then("it should display the result -Pacto Soluçoes-", () => {
    cy.get('a[href="https://lgn.pactosolucoes.com.br/pt/auth"]')
  .should('be.visible')
  .and('contain.text', 'Login')

})