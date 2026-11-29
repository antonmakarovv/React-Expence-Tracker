import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useTransactions, useNextId, useEditingId, editTransaction, addTransaction, resetEditingId } from "../../store/useBudgetStore";
import { useTheme } from "../../store/useSettingsStore";
import "./TransactionForm.css";

export default function TransactionForm() {
  const editingId = useEditingId();
  const transactions = useTransactions();
  const editingEl = transactions.find((t) => t.id === editingId)
  const [type, setType] = useState(editingId !== null ? editingEl.type : 'income');
  const [amount, setAmount] = useState(editingId !== null ? editingEl.amount : 1);
  const [date, setDate] = useState(editingId !== null ? editingEl.date : undefined);
  const [description, setDescription] = useState(editingId !== null  ? editingEl.description : '');
  const navigate = useNavigate();
  const id = useNextId()
  const dateRef = useRef(null);
  const theme = useTheme()

  const handleSubmit = (e) => {
    if (date === undefined) {
      dateRef.current.style.borderColor = "red";
      return;
    }

    e.preventDefault();
    if (editingId !== null) {
      editTransaction(editingId, type, amount, date, description);
      resetEditingId()
    } else {
      addTransaction(id, type, amount, date, description); 
      resetEditingId()
    }
    navigate("/");
  };

  return (
    <form className={`form  ${theme === 'dark' ? 'dark' : ''}`}>
      <div>
        <label>
          <input
            type="radio"
            name="type"
            value="income"
            defaultChecked={type === 'income' ? true : false}
            onChange={(e) => setType(e.target.value)}
          />
          Income
        </label>
        <label>
          <input
            type="radio"
            name="type"
            value="expense"
            defaultChecked={type === 'expense' ? true : false}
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
          value={date}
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
        {editingId !== null? "Edit Transaction" : 'Add Transaction'}
      </button>
    </form>
  );
}
