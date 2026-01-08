// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import CryptocurrenciesList from '../CryptocurrenciesList'
import './index.css'

class CryptocurrencyTracker extends Component {
  state = {isLoading: true, currencies: []}

  componentDidMount() {
    this.getCryptocurrencies()
  }

  getCryptocurrencies = async () => {
    const response = await fetch('https://apis.ccbp.in/crypto-currency-converter')
    const data = await response.json()

    const updatedData = data.map(each => ({
      id: each.id,
      currencyName: each.currency_name,
      usdValue: each.usd_value,
      euroValue: each.euro_value,
      currencyLogo: each.currency_logo,
    }))

    this.setState({currencies: updatedData, isLoading: false})
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="Rings" color="#ffffff" height={80} width={80} />
    </div>
  )

  render() {
    const {isLoading, currencies} = this.state

    return (
      <div className="crypto-app-bg">
        <div className="crypto-content">
          <h1 className="heading">Cryptocurrency Tracker</h1>
          <img
            src="https://assets.ccbp.in/frontend/react-js/cryptocurrency-bg.png"
            alt="cryptocurrency"
            className="crypto-image"
          />
          <div className="table-card">
            <div className="table-header">
              <p className="column-title">Coin Type</p>
              <div className="values-header">
                <p className="column-title">USD</p>
                <p className="column-title">EURO</p>
              </div>
            </div>
            {isLoading ? (
              this.renderLoader()
            ) : (
              <CryptocurrenciesList currencies={currencies} />
            )}
          </div>
        </div>
      </div>
    )
  }
}

export default CryptocurrencyTracker
