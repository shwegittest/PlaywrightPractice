Feature: Login functionality

  Scenario: Valid login
    Given I navigate to the login page
    When I enter valid credentials
    Then I should see the homepage 

  Scenario: Invalid login
    Given I navigate to the login page
    When I enter invalid credentials
    Then I should see an error message