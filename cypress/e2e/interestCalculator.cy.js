import interestCalculatorPage from '../support/pages/interestCalculatorPage'

describe('Interest Calculator', () => {
  const username = 'emekaonuorha@gmail.com'
  const password = 'erhgREER4545$'

  beforeEach(() => {
    interestCalculatorPage.login(username, password)
  })

  it('should login and calculate daily interest', () => {
    interestCalculatorPage.setPrincipal(7500)
    interestCalculatorPage.selectInterestRate(10)
    interestCalculatorPage.selectDuration('Daily')
    interestCalculatorPage.acceptConsent()
    interestCalculatorPage.clickCalculate()

    interestCalculatorPage.verifyInterestAmount('2.05')
    interestCalculatorPage.verifyTotalAmount('7502.05')
  })

  it('should calculate monthly interest', () => {
    interestCalculatorPage.setPrincipal(7500)
    interestCalculatorPage.selectInterestRate(15)
    interestCalculatorPage.selectDuration('Monthly')
    interestCalculatorPage.acceptConsent()
    interestCalculatorPage.clickCalculate()

    interestCalculatorPage.verifyInterestAmount('112.50')
    interestCalculatorPage.verifyTotalAmount('7612.50')
  })

  it('should calculate yearly interest', () => {
    interestCalculatorPage.setPrincipal(7500)
    interestCalculatorPage.selectInterestRate(15)
    interestCalculatorPage.selectDuration('Yearly')
    interestCalculatorPage.acceptConsent()
    interestCalculatorPage.clickCalculate()

    interestCalculatorPage.verifyInterestAmount('1125.00')
    interestCalculatorPage.verifyTotalAmount('8625.00')
  })

  it('when principal is set to 15000', () => {
    interestCalculatorPage.setPrincipal(15000)
    interestCalculatorPage.selectInterestRate(12)
    interestCalculatorPage.selectDuration('Daily')
    interestCalculatorPage.acceptConsent()
    interestCalculatorPage.clickCalculate()

    interestCalculatorPage.verifyInterestAmount('4.93')
    interestCalculatorPage.verifyTotalAmount('15004.93')
  })

  it('should not calculate without consent', () => {

 cy.get('input[type="range"]')
      .invoke('val', 7500)
      .trigger('input')
cy.get('#dropdownMenuButton').click()
cy.contains('.dropdown-item', '9%')
  .scrollIntoView()
  .click({ force: true })
cy.contains('.dropdown-item', '9%')
  .find('input[type="checkbox"]')
  .check({ force: true })
cy.contains('.dropdown-item', '9%')
  .find('input[type="checkbox"]')
  .should('be.checked')
cy.get('#durationList a[data-value="Yearly"]').click()
// cy.get('input[type="checkbox"]').check({ force: true })
cy.get('button[onclick="calculateInterest()"]').click()

cy.on('window:alert', (text) => {
expect(text).to.contains('Please fill in all fields')
})
})
})