import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { addTransaction, useTransactions } from "../../store/useBudgetStore";
import "./TransactionForm.css";

export default function TransactionForm() {
  const [type, setType] = useState("income");
  const [amount, setAmount] = useState(1);
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();
  const id = useTransactions().length;
  const dateRef = useRef(null);

  const handleSubmit = (e) => {
    if (date === "") {
      dateRef.current.style.borderColor = "red";
      return;
    }

    e.preventDefault;
    navigate("/");
    addTransaction(id, type, amount, date, description);
  };

  return (
    <form className="form">
      <div>
        <label>
          <input
            type="radio"
            name="type"
            value="income"
            defaultChecked
            onChange={(e) => setType(e.target.value)}
          />
          Income
        </label>
        <label>
          <input
            type="radio"
            name="type"
            value="expense"
            onChange={(e) => setType(e.target.value)}
          />
          Expense
        </label>
      </div>
      <label>
        Amount
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          name="amount"
          min={1}
        />
      </label>
      <label>
        Date
        <input
          type="date"
          ref={dateRef}
          onChange={(e) => setDate(e.target.value)}
          name="date"
          required
        />
      </label>
      <div className="text-area">
        <label>
          Description
          <textarea
            cols="20"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="4"
          ></textarea>
        </label>
      </div>
      <button type="submit" onClick={(e) => handleSubmit(e)}>
        Add Transaction
      </button>
    </form>
  );
}
