Feature: Search for the last date of the security and privacy on UOL.
    Description: Search the UOL page and view the updated date of the security and privacy.

Scenario: Validate the last date of the security and privacy page
    Given that the Uol page was accessed
    When I click on the Security and Privacy button
    Then scroll to the 'Atualização' element on the page