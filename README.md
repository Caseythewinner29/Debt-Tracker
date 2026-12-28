# Debt Tracker

Hi, I'm Casey, and I made Debt Tracker because "I'll pay you back later" is how money just disappears.

Debt Tracker keeps track of what I owe people and what people owe me. Every debt gets logged with who it is with and how much it is, so there is never a "wait, did you already pay me?" moment. The history page shows everything that has been settled, so I can always check.

What it does:

- **Track both ways** - money I owe and money owed to me, in one place.
- **Dashboard** - see my current balances at a glance instead of doing mental math.
- **History** - a full log of past debts and payments, so nothing gets lost or argued about.
- **Accounts** - sign in securely, with password reset and extra verification if I want it.

I like my money organized and exact. If I lend someone five dollars, I want it written down somewhere that is not just my memory.

I originally built this on Base44 and copied the code here to GitHub so I have my own copy of it. The app still uses Base44 for its data and logins for now.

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
