import "./Setting.css";
import { useTheme, useCurrency, setCurrency, setTheme } from "../../store/useSettingsStore";

export default function Setting() {
  const theme = useTheme()

  return (
    <>
      <label className={theme === 'dark' ? 'dark' : ''}>
        Currency
        <select onChange={(e) => setCurrency(e.target.value)}>
          <option value="₽" selected={useCurrency() === '₽' ? true : false}>RUB ₽</option>
          <option value="$" selected={useCurrency() === '$' ? true : false}>USDT $</option>
          <option value="€" selected={useCurrency() === '€' ? true : false}>EUR €</option>
        </select>
      </label>
      <div className={theme === 'dark' ? 'dark' : ''}>
        <p>Theme</p>
        <label className={theme === 'dark' ? 'dark' : ''}>
          Light
          <input
            defaultChecked={theme === 'light' ? true : false}
            type="radio"
            name="theme"
            value="light"
            onChange={(e) => setTheme(e.target.value)}
          />
        </label>
        <label className={theme === 'dark' ? 'dark' : ''}>
          Dark
          <input
            defaultChecked={theme === 'dark' ? true : false}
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
