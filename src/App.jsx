import { useState } from 'react';
import './App.css';
import Expenses from './components/expenses/Expenses';
import NewExpenses from './components/newExepnses/NewExpenses';

// Seed data keeps the UI meaningful on first render and simplifies local demos.
const DUMMY_EXPENSES = [
	{
		id: 1,
		title: 'Cola',
		price: 100,
		date: new Date(2025, 1, 12),
	},
	{
		id: 2,
		title: 'Carpet',
		price: 2500,
		date: new Date(2026, 10, 9),
	},
	{
		id: 3,
		title: 'Sofa',
		price: 10330,
		date: new Date(2024, 3, 6),
	},
];

/**
 * Root container that owns the expense state and coordinates add/list flow.
 * Keeping state here ensures form and list stay synchronized via props.
 */
function App() {
	const [expenses, setExpenses] = useState(DUMMY_EXPENSES);

	/**
	 * Prepend new expenses so users immediately see the latest entry at the top.
	 * @param {{id: string|number, title: string, price: string|number, date: Date}} expense
	 */
	const addExpenseHandler = (expense) => {
		setExpenses((prevExpenses) => [expense, ...prevExpenses]);
	};

	return (
		<div className="App">
			<NewExpenses onAdd={addExpenseHandler} />
			<Expenses expenses={expenses} />
		</div>
	);
}

export default App;
