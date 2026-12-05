import { useState } from "react";
import logo from "./assets/CS.png";

function App() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [tenure, setTenure] = useState("");

  const numAmount = Number(amount) || 0;
  const numRate = Number(rate) || 0;
  const numTenure = Number(tenure) || 0;

  const monthlyRate = numRate / 12 / 100;
  const months = numTenure * 12;

  const emi =
    monthlyRate === 0
      ? numAmount / months
      : (numAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  const handleChange = (setter) => (e) => {
    const val = e.target.value;
    if (val === "") {
      setter("");
      return;
    }
    const num = Number(val);
    if (!isNaN(num) && num >= 0) setter(val);
  };

  const showEmi = numAmount > 0 && months > 0 && !isNaN(emi) && isFinite(emi);

  return (
    <div className="w-full min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl flex flex-col overflow-hidden">
        <div className="w-full bg-green-300 rounded-b-[35%] px-6 pt-8 pb-12 flex items-center justify-center gap-3">
          <img src={logo} alt="logo" className="w-50 h-20" />
          <div className="text-left">
            <h1 className="text-2xl font-bold text-gray-800">Credit Samadhan</h1>
            <p className="text-sm text-gray-600">EMI Calculator</p>
          </div>
        </div>

        <div className="px-8 py-6">
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Loan Amount (INR)
              </label>
              <input
                type="number"
                value={amount}
                onChange={handleChange(setAmount)}
                min="0"
                placeholder="e.g. 300000"
                className="w-full h-12 outline-none border-2 border-[#b1f1c2] px-4 py-2.5 bg-white rounded-xl shadow-sm transition-all duration-200 focus:border-[#6b8fd6] focus:ring-2 focus:ring-[#b1c3f1]/40 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [moz-appearance:textfield]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Interest Rate (% per annum)
              </label>
              <input
                type="number"
                value={rate}
                onChange={handleChange(setRate)}
                min="0"
                placeholder="e.g. 12%"
                className="w-full h-12 outline-none border-2 border-[#b1f1c2] px-4 py-2.5 bg-white rounded-xl shadow-sm transition-all duration-200 focus:border-[#6b8fd6] focus:ring-2 focus:ring-[#b1c3f1]/40 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [moz-appearance:textfield]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Loan Tenure (Years)
              </label>
              <input
                type="number"
                value={tenure}
                onChange={handleChange(setTenure)}
                min="0"
                placeholder="e.g. 3"
                className="w-full h-12 outline-none border-2 border-[#b1f1c2] px-4 py-2.5 bg-white rounded-xl shadow-sm transition-all duration-200 focus:border-[#6b8fd6] focus:ring-2 focus:ring-[#b1c3f1]/40 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [moz-appearance:textfield]"
              />
            </div>

            <div className="rounded-xl bg-green-400 p-6 text-center text-black transition-colors duration-200 hover:bg-green-500">
              <p className="text-sm text-black-100 mb-1">Your Monthly EMI</p>
              <h2 className="text-3xl font-semibold" >
                {showEmi ? formatCurrency(emi) : "—"}
              </h2>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;