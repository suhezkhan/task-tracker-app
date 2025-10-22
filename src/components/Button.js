import React from 'react'
import PropTypes from 'prop-types'


const Button = ({color, text, onClickButton}) => {

  return <button onClick={onClickButton} style={{backgroundColor:color}} className='btn'>{text}</button>

}

Button.defaultProps = {
    color : 'steelblue',
}

Button.propTypes = {
    text : PropTypes.string,
    color : PropTypes.string,
    onClickButton : PropTypes.func.isRequired
}

export default Button