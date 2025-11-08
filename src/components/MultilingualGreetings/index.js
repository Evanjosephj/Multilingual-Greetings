import './index.css'

const MultilingualGreetings = props => {
  const {buttonDetails, onUpdateBtnId, activeBtnId} = props

  const {id, buttonText} = buttonDetails

  const onClickBtn = () => {
    onUpdateBtnId(id)
  }

  const isActive = activeBtnId === id ? 'active-btn' : ''

  return (
    <li className="li-items">
      <button className={`btn ${isActive}`} type="button" onClick={onClickBtn}>
        {buttonText}
      </button>
    </li>
  )
}

export default MultilingualGreetings
