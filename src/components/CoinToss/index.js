import {Component} from 'react'
import './index.css'

class CoinToss extends Component {
  state = {
    isTails: false,
    total: 0,
    heads: 0,
    tails: 0,
  }

  showResult = () => {
    const tossResult = Math.floor(Math.random() * 2)

    this.setState(prevState => ({
      isTails: tossResult === 1,
      total: prevState.total + 1,
      heads: prevState.heads + (tossResult === 0 ? 1 : 0),
      tails: prevState.tails + (tossResult === 0 ? 0 : 1),
    }))
  }

  render() {
    const {isTails, total, heads, tails} = this.state
    const coinImgUrl = isTails
      ? 'https://assets.ccbp.in/frontend/react-js/tails-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/heads-img.png'

    return (
      <div className="main-container">
        <div className="content-container">
          <h1 className="heading">Coin Toss Game</h1>
          <p className="h-or-t">Heads (or) Tails</p>
          <img src={coinImgUrl} alt="toss result" className="coin-img" />
          <button
            className="custom-btn"
            type="button"
            onClick={this.showResult}
          >
            Toss Coin
          </button>
          <div className="result-container">
            <p className="result">Total: {total}</p>
            <p className="result">Heads: {heads}</p>
            <p className="result">Tails: {tails}</p>
          </div>
        </div>
      </div>
    )
  }
}

export default CoinToss
