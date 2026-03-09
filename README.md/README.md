# Ten10 Interest Calculator Automation

## Overview
This project contains automated tests for the Ten10 interest calculator using Cypress and JavaScript.

## Tech Stack
- Cypress
- JavaScript
- Node.js

## Test Coverage
The automation covers:
- Daily interest calculation
- Monthly interest calculation
- Yearly interest calculation
- Display of calculated interest amount
- Display of total amount including interest
- Consent validation

## Assumptions
Based on observed application behaviour:
- Daily interest = Principal × Rate / 365
- Monthly interest = Principal × Rate / 12
- Yearly interest = Principal × Rate
- Results are rounded to 2 decimal places

## How to Run
1. Install dependencies:
   npm install

2. Run in interactive mode:
   npx cypress open

3. Run headless:
   npx cypress run

## Notes
This solution focuses on core business-critical scenarios within the time limit provided.