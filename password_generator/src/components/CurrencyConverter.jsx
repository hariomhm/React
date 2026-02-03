import { useState } from "react";
import useCurrencyInfo from "../hooks/useCurrencyInfo";
import InputBox from "./InputBox";

const CurrencyConverter = () => {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const currencyInfo = useCurrencyInfo(from);
  const currencyOptions = Object.keys(currencyInfo);
  const [convertedAmount, setConvertedAmount] = useState(0);

  const swap = () => {
    setFrom(to)
    setTo(from)
    setAmount(setConvertedAmount)
    setConvertedAmount(setAmount)
  };

  const handleConvert = () => {
    setConvertedAmount((amount * currencyInfo[to]).toFixed(2));
  };

  return (
    <div
      className="w-full h-screen flex flex-wrap justify-center items-center bg-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: `url(https://cdn.pixabay.com/photo/2019/07/15/08/11/bitcoin-4338836_1280.jpg)`,
      }}
    >
      <div className="backdrop-blur-sm p-5">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleConvert();
          }}
        >
          <div className="w-full mb-1">
            <InputBox
              label="from"
              amount={amount}
              onAmountChange={(amount) => setAmount(amount)}
              option={currencyOptions}
              onOptionChange={(op) => setFrom(op)}
              selectCurrency={from}
            />
          </div>
          <div className="relative w-full h-0.5">
            <button
              type="button"
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
              onClick={swap}
            >
              swap
            </button>
          </div>
          <div className="w-full mb-4">
            <InputBox
              label="to"
              amount={convertedAmount}
              onOptionChange={(op) => setTo(op)}
              option={currencyOptions}
              selectCurrency={to}
              amountDisabled={true}
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg"
          >
            Convert {from} to {to}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CurrencyConverter;
