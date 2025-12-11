import ColorChanger from './components/ColorChanger'
import Counter from './components/Counter'
import ButtonWithLimit from './components/ButtonWithLimit'
import DataLoader from './components/DataLoader'
import OptimizedCounter from './components/OptimizedCounter'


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
      <h1>Main Task with changing background color</h1>
      <ColorChanger colors={props.colors} />
      <hr />
      <h2>Extra task 1 and 2 Click counter</h2>
      <Counter />
      <hr/>
      <h2>Extra task 3 You can click limited times!</h2>
      <ButtonWithLimit limit={5} />
      <hr/>
      <h2>Extra task 4 I'm loading 2 seconds</h2>
      <DataLoader />  
      <hr />
      <h2>Extra task 5 Click two times!</h2>
      <OptimizedCounter />
    </div>
    
  )
} 


export default App
