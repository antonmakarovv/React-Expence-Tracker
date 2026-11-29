# Personal Budget

A single-page expense tracker for recording income and expenses, reviewing a balance summary, and managing a transaction list.

Built with React, React Router, Zustand, and Vite. Transactions and settings are persisted in `localStorage`.

## Features

- Add, edit, and delete transactions
- Mark a transaction as income or expense
- Summary cards for balance, total income, and total expenses
- Transaction list with amount, date, description, and action buttons
- Currency selection: RUB (`₽`), USD (`$`), EUR (`€`)
- Light and dark themes applied to the page and components
- Responsive layout for smaller screens

## Screenshots

![Home page with summary cards and transaction list](src/public/screenshots/home/image.png)

## Tech Stack

- React 19
- React Router 7
- Zustand 5
- Vite 8
- ESLint

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open the local URL printed by Vite in the terminal.

### Production Build

```bash
npm run build
npm run preview
```

### Linting

```bash
npm run lint
```

## Routes

| Route | Description |
| --- | --- |
| `/` | Dashboard with summary cards and the transaction list |
| `/transaction_form` | Add a new transaction or edit an existing one |
| `/setting` | Currency and theme settings |

## Project Structure

```text
src/
  components/
    Layout/            Shared header, navigation, and page outlet
    Main/              Dashboard page composition
    Settings/          Currency and theme settings
    SummaryCards/      Balance, income, and expense cards
    TransactionForm/   Add/edit transaction form
    TransactionList/   Transaction list with edit/delete actions
  store/
    useBudgetStore.jsx    Transactions and editing state
    useSettingsStore.jsx  Theme and currency state
  App.jsx              Route definitions
  main.jsx             Application entry point
public/
  screenshots/
    home/
      image.png
```

> Note: the screenshot referenced above is located in `src/public/screenshots/home/image.png`.

## Persistence

- Transactions are stored in `localStorage` under the `transactions` key.
- Theme and currency are stored under the `settings` key.

Both stores use Zustand `persist`, so data remains available after a page reload.
