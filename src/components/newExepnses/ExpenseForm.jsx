import React, { useState } from 'react';
import './ExpenseForm.css';
import Button from '../ui/Button';

/**
 * Controlled form that collects new expense data before passing it upward.
 * @param {{onGet: (expense: {title: string, price: string, date: Date}) => void}} props
 */
const ExpenseForm = ({ onGet }) => {
  const [userInputs, setUserInputs] = useState({
    title: '',
    price: '',
    date: '',
  });

  /**
   * Keep all fields in one state object to submit a complete expense snapshot.
   * @param {React.ChangeEvent<HTMLInputElement>} e
   */
  const inputChangeHandler = (e) => {
    const { name, value } = e.target;
    setUserInputs((prevInputs) => ({
      ...prevInputs,
      [name]: value,
    }));
  };

  /**
   * Converts the date string to a Date instance so presentation components
   * can rely on date formatting APIs without additional parsing.
   * @param {React.FormEvent<HTMLFormElement>} e
   */
  const submitHandler = (e) => {
    e.preventDefault();
    onGet({
      title: userInputs.title,
      price: userInputs.price,
      date: new Date(userInputs.date),
    });
  };

  return (
    <form onSubmit={submitHandler}>
      <div className="new-expense__controls">
        <div className="new-expense__control">
          <label htmlFor="">Title</label>
          <input name="title" type="text" onChange={inputChangeHandler} />
        </div>
        <div className="new-expense__control">
          <label htmlFor="">Price</label>
          <input name="price" type="number" onChange={inputChangeHandler} />
        </div>
        <div className="new-expense__control">
          <label htmlFor="">Date</label>
          <input name="date" type="date" onChange={inputChangeHandler} />
        </div>
        <div className="new-expense__actions">
          <Button>Add Expense</Button>
        </div>
      </div>
    </form>
  );
};

export default ExpenseForm;
