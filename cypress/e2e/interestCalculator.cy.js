import interestCalculatorPage from '../support/pages/interestCalculatorPage';
import testData from '../fixtures/testData.json';

describe('Interest Calculator', () => {
  const appUrl = 'PASTE_APP_URL_HERE';

  beforeEach(() => {
    interestCalculatorPage.visit(appUrl);
  });

  it('should calculate weekly interest correctly', () => {
    interestCalculatorPage.enterPrincipal(testData.weekly.principal);
    interestCalculatorPage.selectRate(testData.weekly.rate);
    interestCalculatorPage.selectDuration(testData.weekly.duration);
    interestCalculatorPage.clickCalculate();

    interestCalculatorPage.verifyInterest(testData.weekly.expectedInterest);
    interestCalculatorPage.verifyTotal(testData.weekly.expectedTotal);
  });

  it('should calculate monthly interest correctly', () => {
    interestCalculatorPage.enterPrincipal(testData.monthly.principal);
    interestCalculatorPage.selectRate(testData.monthly.rate);
    interestCalculatorPage.selectDuration(testData.monthly.duration);
    interestCalculatorPage.clickCalculate();

    interestCalculatorPage.verifyInterest(testData.monthly.expectedInterest);
    interestCalculatorPage.verifyTotal(testData.monthly.expectedTotal);
  });

  it('should calculate yearly interest correctly', () => {
    interestCalculatorPage.enterPrincipal(testData.yearly.principal);
    interestCalculatorPage.selectRate(testData.yearly.rate);
    interestCalculatorPage.selectDuration(testData.yearly.duration);
    interestCalculatorPage.clickCalculate();

    interestCalculatorPage.verifyInterest(testData.yearly.expectedInterest);
    interestCalculatorPage.verifyTotal(testData.yearly.expectedTotal);
  });

  it('should validate required fields if submitted empty', () => {
    interestCalculatorPage.clickCalculate();
    interestCalculatorPage.verifyValidationMessage('required');
  });
});



// describe('Calculator Test', () => {

//   it('opens the page', () => {
//     cy.visit('https://example.com')
//   })

// })
// import interestCalculatorPage from '../support/pages/interestCalculatorPage';
// import testData from '../fixtures/testData.json';

// describe('Interest Calculator', () => {
//   const appUrl = 'PASTE_APP_URL_HERE';

//   beforeEach(() => {
//     interestCalculatorPage.visit(appUrl);
//   });

//   it('should calculate weekly interest correctly', () => {
//     interestCalculatorPage.enterPrincipal(testData.weekly.principal);
//     interestCalculatorPage.selectRate(testData.weekly.rate);
//     interestCalculatorPage.selectDuration(testData.weekly.duration);
//     interestCalculatorPage.clickCalculate();

//     interestCalculatorPage.verifyInterest(testData.weekly.expectedInterest);
//     interestCalculatorPage.verifyTotal(testData.weekly.expectedTotal);
//   });

//   it('should calculate monthly interest correctly', () => {
//     interestCalculatorPage.enterPrincipal(testData.monthly.principal);
//     interestCalculatorPage.selectRate(testData.monthly.rate);
//     interestCalculatorPage.selectDuration(testData.monthly.duration);
//     interestCalculatorPage.clickCalculate();

//     interestCalculatorPage.verifyInterest(testData.monthly.expectedInterest);
//     interestCalculatorPage.verifyTotal(testData.monthly.expectedTotal);
//   });

//   it('should calculate yearly interest correctly', () => {
//     interestCalculatorPage.enterPrincipal(testData.yearly.principal);
//     interestCalculatorPage.selectRate(testData.yearly.rate);
//     interestCalculatorPage.selectDuration(testData.yearly.duration);
//     interestCalculatorPage.clickCalculate();

//     interestCalculatorPage.verifyInterest(testData.yearly.expectedInterest);
//     interestCalculatorPage.verifyTotal(testData.yearly.expectedTotal);
//   });
// });
