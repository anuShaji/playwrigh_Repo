Feature:Login Funtionality
Scenario:login with valid Credentials
Given user is on login page
When  User Enters Valid username and Password
And click on login button
Then user should navigate to the home page


Scenario: Login with valid username and invalid password
Given user is on login page
When user enters valid username
And user enters invalid password
And user clicks on login button
Then appropriate error message should be displayed