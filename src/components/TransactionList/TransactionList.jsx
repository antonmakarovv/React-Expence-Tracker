import { useTransactions } from "../../store/useBudgetStore";
import "./TransactionList.css";

export default function TransactionList() {
  const transactions = useTransactions();

  return (
    <ul className="list">
      {transactions.map((transaction) => (
        <li className="item" key={transaction.id}>
          <p
            className={`amount ${
              transaction.type === "income" ? "income" : "expense"
            }`}
          >
            {transaction.type === "income"
              ? `+ ${transaction.amount}`
              : `- ${transaction.amount}`}
          </p>
          <p className="date">{transaction.date}</p>
          <div className="actions">
            <button className="button">Edit</button>
            <button className="button danger">Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
