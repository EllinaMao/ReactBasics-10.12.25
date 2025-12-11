
import React from 'react'

class ColorChanger extends React.Component {
  constructor(props) {
    super()
    this.handleColorChange = this.handleColorChange.bind(this);
    this.state = {
      backgroundColor: 'transparent'
    };

  }

  handleColorChange = (event) => {
    this.setState({ backgroundColor: event.target.value });

  }
  render() {
    const { colors } = this.props;
    const { backgroundColor } = this.state;

    return (
      <div className = "color-changer">
        <h2>Choose a background color:</h2>
        <div className="imChanging" style={{ backgroundColor: backgroundColor, height: '100px', width: '100px', borderRadius: '50%'}}></div>
        <form>
          <select onChange={this.handleColorChange}>
            {colors.map((colors)=> {
              return <option key={colors} value={colors}>{colors}</option>
            })}
          </select>
        </form>

      </div>
    )
  }

}
export default ColorChanger;