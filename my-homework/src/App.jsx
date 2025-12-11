import ColorChanger from '../ColorChanger.jsx'
import Counter from './Counter.jsx';

import './App.css'
/**Создайте компонент ColorChanger, который позволяет пользователю выбирать цвет из списка, и изменять цвет фона компонента на выбранный. Компонент должен использовать this.props и this.state. */
function App() {
  const colors = ['white', 'red', 'green', 'blue', 'yellow', 'purple', 'orange', 'pink', 'lightgreen'];

  return (
    <IHateMyLife colors={colors} />
  )
}

function IHateMyLife(props) {
  return (
    <div className="App">
      <h1>Why am I doing this? Main task by the way</h1>
      <ColorChanger colors={props.colors} />
      <hr />
      <Counter />
      <hr/>
    </div>
    
  )
} 


export default App
