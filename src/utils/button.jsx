import './index.css'

const Button =({value, onClick ,variant}) => {
  return (
        <button className={`btn ${variant}`} onClick={onClick}>{value || 'click'} </button>
  )
}

export default Button