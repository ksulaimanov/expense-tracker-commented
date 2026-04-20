import Card from '../ui/Card';
import ExpenseItem from './ExpenseItem';
import './Expenses.css';

/**
 * Renders the expense collection and delegates item presentation.
 * @param {{expenses: Array<{id: string|number, title: string, price: string|number, date: Date}>}} props
 */
const Expenses = (props) => {
  return (
    <Card className="expenses">
      {props.expenses.map((el) => {
        // Stable keys let React preserve item identity during list updates.
        return <ExpenseItem key={el.id} expense={el} />;
      })}
    </Card>
  );
};

export default Expenses;
