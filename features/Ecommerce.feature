Feature: Ecommerce Validations

  Scenario: Placing the Order
    Given a login to Ecommerce application with "suganeshbhoir@gmail.com" and "Sug@9224bhoir"
    When add "ADIDAS ORIGINAL" to cart
    Then verify "ADIDAS ORIGINAL" display in cart
    When Enter valid detials and place Order
    Then verify order in present in orderHoistory