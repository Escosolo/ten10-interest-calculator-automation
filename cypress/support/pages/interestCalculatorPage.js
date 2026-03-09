class InterestCalculatorPage {
  visitHomePage() {
    cy.visit('http://3.8.242.61')
  }

  clickLoginFromHome() {
    cy.contains('button', 'Login').click()
  }

  enterUsername(username) {
    cy.get('#UserName').clear().type(username)
  }

  enterPassword(password) {
    cy.get('#Password').clear().type(password, { log: false })
  }

  clickLoginButton() {
    cy.contains('button', 'Log in').click()
  }

  setPrincipal(amount) {
    cy.get('input[type="range"]')
      .invoke('val', amount)
      .trigger('input')
      .trigger('change')
  }

  openInterestRateDropdown() {
    cy.get('#dropdownMenuButton').click()
  }

  selectInterestRate(rate) {
    cy.get('#dropdownMenuButton').click()
    cy.contains('.dropdown-item', `${rate}%`)
      .find('input[type="checkbox"]')
      .check({ force: true })
  }

  selectDuration(duration) {
    cy.contains('a', duration).click({ force: true })
  }

  acceptConsent() {
    cy.get('input[type="checkbox"]').last().check({ force: true })
  }

  clickCalculate() {
    cy.get('button[onclick="calculateInterest()"]').click()
  }

  verifyInterestAmount(amount) {
    cy.contains(`Interest Amount: ${amount}`)
  }

  verifyTotalAmount(amount) {
    cy.contains(`Total Amount with Interest: ${amount}`)
  }

  login(username, password) {
    this.visitHomePage()
    this.clickLoginFromHome()
    this.enterUsername(username)
    this.enterPassword(password)
    this.clickLoginButton()
  }
}

export default new InterestCalculatorPage()