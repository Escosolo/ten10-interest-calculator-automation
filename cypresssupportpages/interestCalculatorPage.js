class InterestCalculatorPage {

  visit(url) {
    cy.visit(url)
  }

  enterPrincipal(amount) {
    cy.get('input').first().clear().type(amount)
  }

  selectRate(rate) {
    cy.get('select').eq(0).select(rate.toString())
  }

  selectDuration(duration) {
    cy.get('select').eq(1).select(duration)
  }

  clickCalculate() {
    cy.contains('button', /calculate|submit/i).click()
  }

  getInterestResult() {
    return cy.contains(/interest/i).parent()
  }

  getTotalResult() {
    return cy.contains(/total/i).parent()
  }

}

export default new InterestCalculatorPage()


// // class InterestCalculatorPage {
// //   visit(url) {
// //     cy.visit(url);
// //   }

// //   enterPrincipal(amount) {
// //     cy.get('INPUT_SELECTOR').clear().type(amount);
// //   }

// //   selectRate(rate) {
// //     cy.get('RATE_SELECTOR').select(rate);
// //   }

// //   selectDuration(duration) {
// //     cy.get('DURATION_SELECTOR').select(duration);
// //   }

// //   clickCalculate() {
// //     cy.get('CALCULATE_BUTTON_SELECTOR').click();
// //   }

// //   verifyInterest(expectedInterest) {
// //     cy.get('INTEREST_RESULT_SELECTOR').should('contain', expectedInterest);
// //   }

// //   verifyTotal(expectedTotal) {
// //     cy.get('TOTAL_RESULT_SELECTOR').should('contain', expectedTotal);
// //   }
// // }

// // export default new InterestCalculatorPage();


// class InterestCalculatorPage {
//   visit(url) {
//     cy.visit(url);
//   }

//   enterPrincipal(amount) {
//     cy.get('input')
//       .first()
//       .clear()
//       .type(amount);
//   }

//   selectRate(rate) {
//     cy.get('select').eq(0).select(rate.toString());
//   }

//   selectDuration(duration) {
//     cy.get('select').eq(1).select(duration);
//   }

//   clickCalculate() {
//     cy.contains('button', /calculate|submit/i).click();
//   }

//   verifyInterest(expectedInterest) {
//     cy.contains(/interest/i)
//       .parent()
//       .should('contain.text', expectedInterest);
//   }

//   verifyTotal(expectedTotal) {
//     cy.contains(/total/i)
//       .parent()
//       .should('contain.text', expectedTotal);
//   }

//   verifyValidationMessage(message) {
//     cy.contains(message).should('be.visible');
//   }
// }

// export default new InterestCalculatorPage();