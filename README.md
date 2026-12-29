# Debt Tracker

**Live site:** [https://debttrackerbycasey.vercel.app](https://debttrackerbycasey.vercel.app)

Debt Tracker is a personal-finance application I developed to record informal debts accurately and transparently. Small loans between individuals are frequently managed from memory, which creates ambiguity about amounts, repayment status, and whether a balance has already been settled.

The application records both money owed by the user and money owed to the user. A dashboard presents current balances, while a permanent history preserves completed transactions for later reference.

## Features

- **Two-way debt tracking:** Record amounts owed to and by the user in a single system.
- **Balance dashboard:** Review outstanding obligations without manual calculation.
- **Transaction history:** Maintain a complete record of debts and settlements.

I built Debt Tracker because financial records should be precise even when the amounts are small. A clear ledger prevents misunderstandings and ensures that every obligation can be verified.

## Running it locally

Debt Tracker is a self-contained web application. It requires no account, no
environment variables, and no backend service: entries and history are stored
in the browser's local storage on the device where the app is used, so each
device keeps its own ledger.

**Prerequisites:** Node.js and npm.

1. Clone the repository and navigate to the project directory.
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Build for production: `npm run build` (output in `dist/`)
