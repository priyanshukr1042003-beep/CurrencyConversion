// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'
// import InputBox from './components/InputBox'
// import useCurrencyInfo from './hooks/useCurrencyInfo'

// function App() {
//   const [amount, setAmount] = useState(0);
//   const[from, setFrom] = useState("inr");
//   const[to, setTo] = useState("usd");
//   const [convertedAmount, setConvertedAmount] = useState(0);

//   const currencyInfo = useCurrencyInfo(from);
//   const options = Object.keys(currencyInfo);

//   const swap=()=>{
//     setFrom(to)
//     setTo(from)
//     setConvertedAmount(amount);
//     setAmount(convertedAmount);
//   }
// const convert=()=>{
// setConvertedAmount(amount*currencyInfo[to]);
// }

//    return (
//         <div
//             className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
//             style={{
//                 backgroundImage: `url('https://images.pexels.com/photos/4386344/pexels-photo-4386344.jpeg')`,
//             }}
//         >
//             <div className="w-full">
//                 <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
//                     <form
//                         onSubmit={(e) => {
//                             e.preventDefault();
//                             convert();
                           
//                         }}
//                     >
//                         <div className="w-full mb-1">
//                             <InputBox
//                                 label="From"
//                                 amount={amount}
//                                 currencyOptions={options}
//                                 onCurrencyChange={(currency) => setAmount(currency)}
//                                 selectCurrency={from}
//                                 onAmountChange={(amount)=> setAmount(amount)}
                                
//                             />
//                         </div>
//                         <br></br>
//                         <div className="relative w-full h-0.5">
//                             <button
//                                 type="button"
//                                 className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
//                                 onClick={swap}
//                             >
//                                 swap
//                             </button>
                            
//                         </div>
//                         <br></br>
//                         <div className="w-full mt-1 mb-4">
//                             <InputBox
//                                  label="To"
//                                 amount={convertedAmount}
//                                 currencyOptions={options}
//                                 onCurrencyChange={(currency)=> setTo(currency)}
//                                 selectCurrency={to}
//                                 amountDisable={true}
                                
//                             />
//                         </div>
//                         <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg">
//                             Convert {from.toUpperCase()} to {to.toUpperCase()}
//                         </button>
//                     </form>
//                 </div>
//             </div>
//         </div>
//     );

// }

// export default App


import { useState } from 'react'
import InputBox from './components/InputBox'
import useCurrencyInfo from './hooks/useCurrencyInfo'
import './App.css'

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  symbol: ['$', '€', '£', '¥', '₹', '₿', '₩', 'Fr', '₺', '₴'][i % 10],
  left: `${(i * 17 + 5) % 95}%`,
  animDuration: `${8 + (i * 3.7) % 10}s`,
  animDelay: `${-(i * 1.3) % 8}s`,
  size: `${14 + (i * 7) % 18}px`,
  opacity: 0.08 + (i % 5) * 0.04,
}))

const ORBS = [
  { top: '10%', left: '15%', w: 300, h: 300, color: '#3b82f6', delay: '0s', dur: '12s' },
  { top: '55%', left: '70%', w: 400, h: 400, color: '#6366f1', delay: '-4s', dur: '15s' },
  { top: '70%', left: '10%', w: 250, h: 250, color: '#0ea5e9', delay: '-8s', dur: '10s' },
  { top: '20%', left: '75%', w: 200, h: 200, color: '#8b5cf6', delay: '-2s', dur: '13s' },
]

function App() {
  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState('inr')
  const [to, setTo] = useState('usd')
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo(from)
  const options = Object.keys(currencyInfo)

  const swap = () => {
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount)
    setAmount(convertedAmount)
  }

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to])
  }

  return (
    <div className="relative w-full h-screen flex flex-wrap justify-center items-center overflow-hidden bg-[#0f172a]">

      {/* Animated gradient orbs */}
      {ORBS.map((orb, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            top: orb.top,
            left: orb.left,
            width: orb.w,
            height: orb.h,
            background: orb.color,
            filter: 'blur(80px)',
            opacity: 0.25,
            animation: `orbFloat ${orb.dur} ease-in-out infinite alternate`,
            animationDelay: orb.delay,
          }}
        />
      ))}

      {/* Floating currency symbols */}
      {PARTICLES.map((p) => (
        <span
          key={p.id}
          className="absolute pointer-events-none select-none font-bold text-white"
          style={{
            left: p.left,
            bottom: '-2rem',
            fontSize: p.size,
            opacity: p.opacity,
            animation: `floatUp ${p.animDuration} linear infinite`,
            animationDelay: p.animDelay,
          }}
        >
          {p.symbol}
        </span>
      ))}

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Card */}
      <div className="relative w-full z-10">
        <div className="w-full max-w-md mx-auto border border-white/10 rounded-2xl p-5 backdrop-blur-md bg-white/10 shadow-2xl">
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
                onCurrencyChange={(currency) => setAmount(currency)}
                selectCurrency={from}
                onAmountChange={(amount) => setAmount(amount)}
              />
            </div>
            <br />
            <div className="relative w-full h-0.5">
              <button
                type="button"
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white/30 rounded-md bg-blue-600 text-white px-2 py-0.5 hover:bg-blue-500 transition-colors"
                onClick={swap}
              >
                swap
              </button>
            </div>
            <br />
            <div className="w-full mt-1 mb-4">
              <InputBox
                label="To"
                amount={convertedAmount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setTo(currency)}
                selectCurrency={to}
                amountDisable={true}
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 active:scale-[0.98] transition-all text-white px-4 py-3 rounded-lg font-medium"
            >
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>
          </form>
        </div>
      </div>

      {/* Keyframe styles */}
      <style>{`
        @keyframes floatUp {
          0%   { transform: translateY(0) rotate(0deg); opacity: inherit; }
          80%  { opacity: inherit; }
          100% { transform: translateY(-110vh) rotate(25deg); opacity: 0; }
        }
        @keyframes orbFloat {
          0%   { transform: translate(0, 0) scale(1); }
          100% { transform: translate(30px, -40px) scale(1.1); }
        }
      `}</style>
    </div>
  )
}

export default App