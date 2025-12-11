import React, { useState } from "react";//спасибо main за подсказку хд

/**Создайте функциональный компонент ButtonWithLimit, который принимает свойство limit (число). Компонент также имеет состояние clicks (количество нажатий), начиная с 0.
Кнопка должна увеличивать clicks на 1, пока clicks не станет равным limit. После достижения лимита кнопка должна стать неактивной (disabled).
*/

function ButtonWithLimit({ limit }) {
  const start = 0;
  const [clicks, setClick] = useState(start);

  function handleClick() {
    if (clicks < limit) {
      setClick(clicks + 1);
    }
  }
  const isLimitReached = clicks >= limit;
  return (
    <div>
      <h2>Clicks: {clicks}</h2>
      <button onClick={handleClick} disabled={isLimitReached}>
        {isLimitReached ? "Dont touch me!" : `You can click me ${limit - clicks} more times`}
      </button>
    </div>
  );
}
export default ButtonWithLimit;
