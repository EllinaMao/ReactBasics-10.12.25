import ColorChanger from './ColorChanger.jsx'
import Counter from './Counter.jsx';
import ButtonWithLimit from './ButtonWithLimit.jsx';
import DataLoader from './DataLoader.jsx';
import OptimizedCounter from './OptimizedCounter.jsx';
import './App.css'
/**Создайте компонент ColorChanger, который позволяет пользователю выбирать цвет из списка, и изменять цвет фона компонента на выбранный. Компонент должен использовать this.props и this.state. */
function App() {
  const colors = ['white', 'lightyellow', 'pink', 'lightgreen', 'lightblue', 'lavender'];

  return (
    <BuildBody colors={colors} />
  )
}

function BuildBody(props) {
  return (
    <div className="App">
      <h1>Main Task</h1>
      <ColorChanger colors={props.colors} />
      <hr />
      <h1>Extra task 1 and 2</h1>
      <Counter />
      <hr/>
      <h1>Extra task 3</h1>
      <ButtonWithLimit limit={5} />
      <hr/>
      <h1>Extra task 4</h1>
      <DataLoader />  
      <hr />
      <h1>Extra task 5</h1>
      <OptimizedCounter />
    </div>
    
  )
} 


export default App
