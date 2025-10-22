import PropTypes from 'prop-types'
import Button from './Button'

const Header = ({title, onAdd, showAdd}) => {

//     const onClick = (e) => {
//     console.log("clicked Me", e);
    
//   }

  return (
    <header className='header'>
        {/* <h1 style={headingStyles}>{title} </h1> */}
        <h1>{title} </h1>
        <Button color={showAdd ? 'Red' : 'Green'} 
        text={showAdd ? 'Close' : 'Add'} onClickButton={onAdd}  />
    </header>
  )
}

    Header.defaultProps = {
        title : 'Task',
    }

    Header.propTypes = {
        title : PropTypes.string.isRequired
    }

    //css in js
    // const headingStyles = {
    //     color : 'red',
    //     backgroundColor : 'black'
    // }

export default Header