import React from 'react'

/**Создайте классовый компонент Counter. Он должен иметь состояние count, инициализированное значением 0. Компонент должен отображать текущее значение count. */

/**Используя компонент Counter из предыдущей задачи, добавьте кнопку с текстом "Увеличить". Реализуйте обработчик события onClick для кнопки, который увеличивает значение count в состоянии на 1 при каждом нажатии.
 */

class Counter extends React.Component {
    constructor() {
        super();
        this.handleIncrement = this.handleIncrement.bind(this);
        this.state = {
            count: 0
        };
    }
    handleIncrement = () => {
        this.setState((prevState) => ({
            count: prevState.count + 1
        }));
    }
    render() {
        return (
            <div>
                <h2>Count: {this.state.count}</h2>
                <button onClick={this.handleIncrement}>Увеличить</button>
            </div>

);
}
}

export default Counter;

    function ButtonWithLimit({limit}) {
        const [clicks, setClicks] = React.useState(0);

        const handleClick = () => {
            if (clicks < limit) {
                setClicks(clicks + 1);
            }
        };

        return (
            <div>
            <h3>My limit is {limit}</h3>
            <button onClick={handleClick} disabled={clicks >= limit}>
                Click me
            </button>
            </div>
        );
    }
/**Создайте функциональный компонент ButtonWithLimit, который принимает свойство limit (число). Компонент также имеет состояние clicks (количество нажатий), начиная с 0.
Кнопка должна увеличивать clicks на 1, пока clicks не станет равным limit. После достижения лимита кнопка должна стать неактивной (disabled).
*/

/*Создайте классовый компонент DataLoader. Используйте метод жизненного цикла componentDidMount() для имитации загрузки данных, например, с помощью setTimeout. Измените состояние isLoading с true на false через 2 секунды. Пока isLoading равно true, отображайте "Загрузка...", а затем "Данные загружены!".
 */

/*Создайте классовый компонент OptimizedCounter, похожий на Counter. Добавьте кнопку "Обновить". Используйте метод жизненного цикла shouldComponentUpdate(nextProps, nextState). Сделайте так, чтобы компонент обновлялся только в том случае, если новое значение count четное. Нажатие на кнопку "Обновить" должно увеличивать count на 1.*/