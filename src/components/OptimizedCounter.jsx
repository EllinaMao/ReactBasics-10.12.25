    /*Создайте классовый компонент OptimizedCounter, похожий на Counter. Добавьте кнопку "Обновить". Используйте метод жизненного цикла shouldComponentUpdate(nextProps, nextState). Сделайте так, чтобы компонент обновлялся только в том случае, если новое значение count четное. Нажатие на кнопку "Обновить" должно увеличивать count на 1.*/

    import Counter from "./Counter";

    class OptimizedCounter extends Counter {
        constructor() {
            super();
        }

        shouldComponentUpdate(nextProps, nextState) {
            return nextState.count % 2 === 0;
        }

        render(){
            return (
                <div>
                    <h2>Optimized Count: {this.state.count}</h2>
                    <button onClick={this.handleIncrement}>Обновить</button>
                </div>
            )
        }
    }

    export default OptimizedCounter;