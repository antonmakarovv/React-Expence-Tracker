import "./Setting.css";
import { useTheme, useCurrency, setCurrency, setTheme } from "../../store/useSettingsStore";

export default function Setting() {
  return (
    <>
      <label>
        Валюта
        <select onChange={(e) => setCurrency(e.target.value)}>
          <option value="₽" selected={useCurrency() === '₽' ? true : false}>RUB ₽</option>
          <option value="$" selected={useCurrency() === '$' ? true : false}>USDT $</option>
          <option value="€" selected={useCurrency() === '€' ? true : false}>EUR €</option>
        </select>
      </label>
      <div>
        <p>Тема</p>
        <label>
          Light
          <input
            defaultChecked={useTheme() === 'light' ? true : false}
            type="radio"
            name="theme"
            value="light"
            onChange={(e) => setTheme(e.target.value)}
          />
        </label>
        <label>
          Dark
          <input
            defaultChecked={useTheme() === 'dark' ? true : false}
            type="radio"
            name="theme"
            value="dark"
            onChange={(e) => setTheme(e.target.value)}
          />
        </label>
      </div>
    </>
  );
}
