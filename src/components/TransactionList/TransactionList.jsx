import { useNavigate } from "react-router-dom";
import { useTransactions } from "../../store/useBudgetStore";
import { setEditingId, deleteTransaction } from "../../store/useBudgetStore";
import { useCurrency } from "../../store/useSettingsStore";
import { useTheme } from "../../store/useSettingsStore";
import "./TransactionList.css";

export default function TransactionList() {
  const transactions = useTransactions();
  const currency = useCurrency()
  const navigate = useNavigate();
  const theme = useTheme()

  return (<ul className={`list  ${theme === 'dark' ? 'dark' : ''}`}>
      {transactions.length === 0 ?
       <li className='plug'>It’s empty for now, add the first transaction.</li> :
       transactions.map((transaction) => (
        <li className="item" key={transaction.id}>
          <p
            className={`amount ${
              transaction.type === "income" ? "income" : "expense"
            }`}
          >
            {transaction.type === "income"
              ? `+ ${transaction.amount} ${currency}`
              : `- ${transaction.amount} ${currency}`}
          </p>
          <p className="date">{transaction.date}</p>
          <p className="description">{transaction.description}</p>
          <div className="actions">
            <button
              className="button"
              onClick={() => {
                setEditingId(transaction.id);
                navigate("/transaction_form");
              }}
            >
              Edit
            </button>
            <button
              className="button danger"
              onClick={() => {
                deleteTransaction(transaction.id);
              }}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>)
}
