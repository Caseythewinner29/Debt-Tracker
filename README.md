# Debt Tracker

Debt Tracker is a personal-finance application I developed to record informal debts accurately and transparently. Small loans between individuals are frequently managed from memory, which creates ambiguity about amounts, repayment status, and whether a balance has already been settled.

The application records both money owed by the user and money owed to the user. A dashboard presents current balances, while a permanent history preserves completed transactions for later reference.

## Features

- **Two-way debt tracking:** Record amounts owed to and by the user in a single system.
- **Balance dashboard:** Review outstanding obligations without manual calculation.
- **Transaction history:** Maintain a complete record of debts and settlements.
- **Account security:** Support authenticated access, password recovery, and additional verification.

I built Debt Tracker because financial records should be precise even when the amounts are small. A clear ledger prevents misunderstandings and ensures that every obligation can be verified.

The project was originally developed on Base44. Its source code is now maintained in this repository.

---

## Running it locally

**About**

View and Edit  your app on [Base44.com](http://Base44.com) 

This project contains everything you need to run your app locally.

**Edit the code in your local development environment**

Any change pushed to the repo will also be reflected in the Base44 Builder.

**Prerequisites:** 

1. Clone the repository using the project's Git URL 
2. Navigate to the project directory
3. Install dependencies: `npm install`
4. Create an `.env.local` file and set the right environment variables

```
VITE_BASE44_APP_ID=your_app_id
VITE_BASE44_APP_BASE_URL=your_backend_url

e.g.
VITE_BASE44_APP_ID=cbef744a8545c389ef439ea6
VITE_BASE44_APP_BASE_URL=https://my-to-do-list-81bfaad7.base44.app
```

Run the app: `npm run dev`

**Publish your changes**

Open [Base44.com](http://Base44.com) and click on Publish.

**Docs & Support**

Documentation: [https://docs.base44.com/Integrations/Using-GitHub](https://docs.base44.com/Integrations/Using-GitHub)

Support: [https://app.base44.com/support](https://app.base44.com/support)
