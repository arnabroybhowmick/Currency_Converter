import { useState } from 'react'
import './App.css'
import './index.css'
import InputBox from './components/Index.js'
import { useCurrencyInfo } from './hooks/useCurrencyInfo.js'

function App() {
  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState('usd')
  const [to, setTo] = useState('inr')
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo(from)
  const options = Object.keys(currencyInfo || {}) // ✅ safe check

  const swap = () => {
    setFrom(to)
    setTo(from)
    setAmount(convertedAmount) // ✅ corrected order
    setConvertedAmount(amount)
  }

  const convert = () => {
    if (currencyInfo && currencyInfo[to]) {
      setConvertedAmount(amount * currencyInfo[to])
    }
  }

  return (
    <div
      className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: `url(https://images.pexels.com/photos/4497591/pexels-photo-4497591.jpeg?auto=compress&cs=tinysrgb&w=1600)`
      }}
    >
      <div className="w-full max-w-md mx-auto border border-gray-600 rounded-lg p-5 backdrop-blur-sm bg-white/30">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            convert()
          }}
        >
          <div className="w-full mb-1">
            <InputBox
              label="From"
              amount={amount}
              currencyOptions={options}
              onCurrencyChange={(currency) => setFrom(currency)}   
              onAmountChange={(amt) => setAmount(amt)}             
              selectedCurrency={from}
            />
          </div>

          <div className="w-full mb-1">
            <InputBox
              label="To"
              amount={convertedAmount}
              currencyOptions={options}
              onCurrencyChange={(currency) => setTo(currency)}
              selectedCurrency={to}
              disabled={true} 
            />
          </div>

          <button
            type="submit"
            className="w-full mt-4 bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
            onClick={convert}
          >
            Convert {from.toUpperCase()} to {to.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={swap}
            className="w-full mt-2 bg-gray-500 text-white py-2 rounded hover:bg-gray-600 transition"
          >
            Swap
          </button>
        </form>
      </div>
    </div>
  )
}

export default App
