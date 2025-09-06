import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";

Given("that the Uol page was accessed", () => {
  cy.visit('https://www.uol.com.br')
})

When("I click on the Security and Privacy button", () => {
  cy.get('a[title="Segurança e privacidade"]')
    .scrollIntoView()
    .should('be.visible')
    .click()
})

Then("scroll to the 'Atualização' element on the page", () => {
  cy.contains('strong', 'Atualização:')
    .scrollIntoView()
    .should('be.visible')
})
