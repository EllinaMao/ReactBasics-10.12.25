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

