import { useTransactions } from "../../store/useBudgetStore";
import { useCurrency } from "../../store/useSettingsStore";
import { useTheme } from "../../store/useSettingsStore";
import "./SummaryCards.css";

export default function SummaryCards() {
  const transactions = useTransactions();
  const currency = useCurrency()
  const theme = useTheme();

  const getBalance = () => {
    let balance = 0;
    for (let transaction of transactions) {
      if (transaction.type === "income") {
        balance += Number(transaction.amount);
      } else {
        balance -= Number(transaction.amount);
      }
    }

    return balance;
  };

  const getIncome = () => {
    let income = 0;

    for (let transaction of transactions) {
      if (transaction.type === "income") {
        income += Number(transaction.amount);
      }
    }

    return income;
  };

  const getExpense = () => {
    let expense = 0;

    for (let transaction of transactions) {
      if (transaction.type === "expense") {
        expense += Number(transaction.amount);
      }
    }

    return expense;
  };

  return (
    <div className={`summary  ${theme === 'dark' ? 'dark' : ''}`}>
      <div className="card">
        <span className="label">Balance</span>
        <h2 className="value">{getBalance()} {currency}</h2>
      </div>
      <div className="card income">
        <span className="label">Income</span>
        <h2 className="value">{getIncome()} {currency}</h2>
      </div>
      <div className="card expense">
        <span className="label">Expense</span>
        <h2 className="value">{getExpense()} {currency}</h2>
      </div>
    </div>
  );
}
