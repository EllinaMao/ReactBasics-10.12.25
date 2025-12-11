import React from 'react'

/**Создайте классовый компонент Counter. Он должен иметь состояние count, инициализированное значением 0. Компонент должен отображать текущее значение count. */
class Counter extends React.Component {
  constructor() {
    super();
    this.state = {
      count: 0
    };
  }

  render() {
    return (
      <div>
        <h2>Count: {this.state.count}</h2>
      </div>
    );
  }
}

export default Counter;