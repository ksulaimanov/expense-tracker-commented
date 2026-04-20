import React from 'react';
import ExpenseForm from './ExpenseForm';
import './NewExpenses.css';
import Card from '../ui/Card';

/**
 * Wraps the expense form and normalizes new entries before they reach app state.
 * @param {{onAdd: (expense: {id: string, title: string, price: string|number, date: Date}) => void}} props
 */
const NewExpenses = (props) => {
  /**
   * Generate a local id so list rendering can stay stable immediately after submit.
   * @param {{title: string, price: string|number, date: Date}} expense
   */
  const getExpenseHandler = (expense) => {
    const expenseWithId = { ...expense, id: Math.random().toString() };
    props.onAdd(expenseWithId);
  };

  return (
    <Card className="new-expense">
      <ExpenseForm onGet={getExpenseHandler} />
    </Card>
  );
};

export default NewExpenses;
