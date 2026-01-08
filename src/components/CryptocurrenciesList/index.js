// Write your JS code here
import CryptocurrencyItem from '../CryptocurrencyItem'
import './index.css'

const CryptocurrenciesList = props => {
  const {currencies} = props

  return (
    <ul className="crypto-list">
      {currencies.map(each => (
        <CryptocurrencyItem key={each.id} details={each} />
      ))}
    </ul>
  )
}

export default CryptocurrenciesList
