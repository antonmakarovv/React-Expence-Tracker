import './Setting.css'

export default function Setting() {
  return (
    <>
      <label> Валюта
        <select>
          <option>RUB ₽</option>
          <option>USDT $</option>
          <option>EUR €</option>
        </select>
      </label>
      <div>
        <p>Тема</p>
        <label> Dark
          <input type='radio' defaultChecked name='theme' />
        </label>
        <label> Light
          <input type='radio' name='theme' />
        </label>
      </div>
    </>
  )
}