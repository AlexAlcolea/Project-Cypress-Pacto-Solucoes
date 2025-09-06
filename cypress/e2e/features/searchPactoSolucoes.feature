Feature: Search for Pacto Soluções
    Description: Search for Pacto Soluçoes and ensure that the search returns the expected result.

Scenario: Search for Pacto Soluções in the Yahoo search engine
    Given that I accessed the Yahoo page
    When I type -Pacto Soluções- in the search field.
    And press the enter key
    Then it should display the result -Pacto Soluçoes-