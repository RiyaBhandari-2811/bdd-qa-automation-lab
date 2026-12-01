@todo
Feature: Simple Todo Application
  As a user
  I want to create and manage my todos
  So that I can keep track of things I need to do

  @smoke
  Scenario: Create a new todo
    Given I am on the Todo app
    When I add a todo "Buy milk"
    Then I should see "Buy milk" in the todo list
    And the todo count should be 1

  Scenario: Add multiple todos
    Given I am on the Todo app
    When I add a todo "Todo 1"
    And I add a todo "Todo 2"
    Then the todo count should be 2

  Scenario: Delete a todo
    Given I am on the Todo app
    And I have a todo "Temporary Todo"
    When I delete the todo "Temporary Todo"
    Then the todo list should not contain "Temporary Todo"

  Scenario: Edit a todo
    Given I am on the Todo app
    And I have a todo "Original Title"
    When I edit the todo "Original Title" to "Updated Title"
    Then I should see "Updated Title" in the todo list
    And the todo list should not contain "Original Title"
