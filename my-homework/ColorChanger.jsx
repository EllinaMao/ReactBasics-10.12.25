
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
            <div className="color-changer">
                <form>
                    <label><strong>Choose a background color: </strong>
                    <select onChange={this.handleColorChange}>
                        {colors.map((colors) => {
                            return <option key={colors} value={colors}>{colors}</option>
                        })}
                    </select></label>
                </form>
                <div className="imChanging" style={{ backgroundColor: backgroundColor, height: '100px', width: '100px', borderRadius: '50%' }}></div>

            </div>
        )
    }

}
export default ColorChanger;