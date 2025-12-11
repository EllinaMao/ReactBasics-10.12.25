
import React from 'react'

class ColorChanger extends React.Component {
    constructor(props) {
        super()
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
            <div className="color-changer" style={{ backgroundColor: backgroundColor, padding: '20px', border: '1px solid black' }}>
                <form>
                    <label><strong>Choose a background color: </strong>
                    <select onChange={this.handleColorChange}>
                        {colors.map((colors) => {
                            return <option key={colors} value={colors}>{colors}</option>
                        })}
                    </select></label>
                </form>
            </div>
        )
    }

}
export default ColorChanger;