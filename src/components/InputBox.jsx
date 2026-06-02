import { useId } from "react";
import React from 'react'


function InputBox({
    label,
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions =[],
    selectCurrency ="inr",
    amountDisable= false,
    currencyDisable= false,
    
    className = "",
}) {

  const amountInputId= useId(); 
   

    // return (
    //    <div className={`bg-green-300/30 backdrop-blur-sm p-3 rounded-lg text-sm flex ${className}`}>
    //         <div className="w-1/2">
    //             <label htmlFor={amountInputId}  className="text-black/40 mb-2 inline-block">
    //                 {label}
    //             </label>
    //             <input
    //                 id={amountInputId}
    //                 className=" bg-white outline-none w-full bg-transparent py-1.5 px-2 rounded-lg"
    //                 type="number"
    //                 placeholder="Amount"
    //                 disabled={amountDisable}
    //                 value={amount}
    //                 onChange={(e)=> onAmountChange &&
    //                 onAmountChange(Number(e.target.value))  
    //                 }
    //             />
    //         </div>
    //         <div className="w-1/2 flex flex-wrap justify-end text-right">
    //             <p className="text-black/40 mb-2 w-full">Currency Type</p>
    //             <select
    //                 className="rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none"
    //                 value={selectCurrency}
    //                 onChange={(e)=> onCurrencyChange && onCurrencyChange(e.target.value)}
    //                 disabled={currencyDisable}
    //             >
                    
    //                     {currencyOptions.map((currency) => (
    //                     <option key={currency} value={currency}>
    //                     {currency}
    //                     </option>
    //                      ))}
                
    //             </select>
    //         </div>
    //     </div>
    // );

    return (
  <div className={`bg-white/10 backdrop-blur-sm border border-white/10 p-3 rounded-lg text-sm flex ${className}`}>
    <div className="w-1/2">
      <label htmlFor={amountInputId} className="text-white/50 mb-2 inline-block">
        {label}
      </label>
      <input
        id={amountInputId}
        className="bg-white/10 border border-white/10 outline-none w-full text-white placeholder-white/30 py-1.5 px-2 rounded-lg focus:border-white/30 transition-colors"
        type="number"
        placeholder="Amount"
        disabled={amountDisable}
        value={amount}
        onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
      />
    </div>
    <div className="w-1/2 flex flex-wrap justify-end text-right">
      <p className="text-white/50 mb-2 w-full">Currency Type</p>
      <select
        className="rounded-lg px-1 py-1 bg-white/10 border border-white/10 text-white cursor-pointer outline-none focus:border-white/30 transition-colors"
        value={selectCurrency}
        onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
        disabled={currencyDisable}
      >
        {currencyOptions.map((currency) => (
          <option key={currency} value={currency} className="bg-slate-800 text-white">
            {currency}
          </option>
        ))}
      </select>
    </div>
  </div>
)
}

export default InputBox;




