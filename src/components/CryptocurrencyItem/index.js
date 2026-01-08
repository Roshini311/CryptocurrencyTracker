// Write your JS code here
import './index.css'

const CryptocurrencyItem = props => {
  const {details} = props
  const {currencyLogo, currencyName, usdValue, euroValue} = details

  return (
    <li className="crypto-row">
      <div className="coin-cell">
        <img src={currencyLogo} alt={currencyName} className="coin-logo" />
        <p className="coin-name">{currencyName}</p>
      </div>
      <div className="values-cell">
        <p className="value-text">{usdValue}</p>
        <p className="value-text">{euroValue}</p>
      </div>
    </li>
  )
}

export default CryptocurrencyItem
