Feature: Guardrail creation flow

  Scenario: User logs in and creates a guardrail
    When User navigates to Cognito login page
    Then user login the website username and password
    Then User creates a new guardrail with required details
    Then User configures repository and team information
    Then User reviews and successfully creates the guardrail
