# E2E Banking Cypress

This project contains end-to-end tests for a banking application using Cypress.

## Project Structure

- `cypress.config.js`: Cypress configuration file.
- `package.json`: Project dependencies and scripts.
- `cypress/e2e/`: Contains end-to-end test files.
  - `bank-transfer.cy.js`: Example test for bank transfer functionality.
- `cypress/support/e2e.js`: Custom support commands and setup for tests.

## Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run tests**:
   ```bash
   npx cypress open
   ```
   or
   ```bash
   npx cypress run
   ```

## Writing Tests

- Add new test files in the `cypress/e2e/` directory.
- Use Cypress commands to interact with the application and assert expected behavior.

## Resources

- [Cypress Documentation](https://docs.cypress.io/)

## License

This project is for demonstration and testing purposes.