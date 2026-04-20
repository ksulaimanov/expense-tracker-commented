# Expense Tracker

A simple React application for tracking personal expenses.

## Overview

This project demonstrates a clean component-driven flow for creating and rendering expense entries:

- `ExpenseForm` collects user input.
- `NewExpenses` enriches each entry with a generated id.
- `App` owns the expense state and prepends new entries.
- `Expenses` renders the list using `ExpenseItem` and `ExpenseDate`.

## Tech Stack

- React
- JavaScript (ES6+)
- CSS
- Create React App

## Project Structure

```text
src/
  App.jsx
  components/
    expenses/
      ExpenseDate.jsx
      ExpenseItem.jsx
      Expenses.jsx
    newExepnses/
      ExpenseForm.jsx
      NewExpenses.jsx
    ui/
      Button.jsx
      Card.jsx
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Install Dependencies

```bash
npm install
```

### Run in Development

```bash
npm start
```

Open `http://localhost:3000` in your browser.

## Available Scripts

```bash
npm start
npm run build
npm test
```

## Notes

- New expenses are added to the top of the list to keep the latest entry visible.
- Dates are converted to JavaScript `Date` objects before rendering to keep formatting logic consistent.

## Future Improvements

- Add form validation and error messages.
- Add filtering by year and category.
- Persist expenses to local storage or a backend API.
