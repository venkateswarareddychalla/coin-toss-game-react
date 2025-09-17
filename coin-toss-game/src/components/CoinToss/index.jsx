import { useState } from 'react'

import './index.css'

const HEADS_IMG_URL = 'https://assets.ccbp.in/frontend/react-js/heads-img.png'

const TAILS_IMG_URL = 'https://assets.ccbp.in/frontend/react-js/tails-img.png'

const CoinToss = () => {
  const [tossResultImage, setTossResultImage] = useState(HEADS_IMG_URL)
  const [headsCount, setHeadsCount] = useState(0)
  const [tailsCount, setTailsCount] = useState(0)

  const onTossCoin = () => {
    const toss = Math.floor(Math.random() * 2)
    let tossImage = ''
    let latestHeadsCount = headsCount
    let latestTailsCount = tailsCount

    if (toss === 0) {
      tossImage = HEADS_IMG_URL
      latestHeadsCount += 1
    } else {
      tossImage = TAILS_IMG_URL
      latestTailsCount += 1
    }
    setTossResultImage(tossImage)
    setHeadsCount(latestHeadsCount)
    setTailsCount(latestTailsCount)
  }

  const totalCount = headsCount + tailsCount

  return (
    <div className="app-container">
      <div className="coin-toss-container">
        <h1 className="heading">Coin Toss Game</h1>
        <p className="description">Heads (or) Tails</p>
        <img
          src={tossResultImage}
          alt="toss result"
          className="toss-result-img"
        />
        <button type="button" className="button" onClick={onTossCoin}>
          Toss Coin
        </button>
        <div className="counts-container">
          <p className="count">Total: {totalCount}</p>
          <p className="count">Heads: {headsCount}</p>
          <p className="count">Tails: {tailsCount}</p>
        </div>
      </div>
    </div>
  )
}

export default CoinToss
