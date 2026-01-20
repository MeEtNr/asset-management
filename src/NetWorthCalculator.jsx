import { useState } from "react";

/* ---------- helpers ---------- */
const formatNumber = (value) => {
  if (value === "" || value === null || value === undefined) return "";
  return Number(value).toLocaleString("en-IN");
};

const parseNumber = (value) => {
  if (!value) return 0;
  return Number(value.replace(/,/g, ""));
};

/* ---------- component ---------- */
export default function NetWorthCalculator() {
  const [values, setValues] = useState({
    currentStockValues: 85645,
    currentBankBalance: 112195,
    currentMFBalance: 6504,
    currentDematBalance: 1389,
    rokada: 3050,
    pendingBalance: 16000,
    momMoneyDeduction: 50000,
    donateMoneyDeduction: 3100,
    papaMoneyDeduction: 134981,
    possibleAddition: 15319,
  });

  const [baa, setBaa] = useState({
    tataCapital: { qty: 46, price: 358 },
  });

  const [masa, setMasa] = useState({
    orkla: { qty: 20, price: 591 },
  });

  const [dada, setDada] = useState({
    tataCapital: { qty: 46, price: 358 },
    truAlt: { qty: 30, price: 352 },
    vikramSolar: { qty: 45, price: 214 },
  });

  /* ---------- handlers ---------- */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: parseNumber(value),
    }));
  };

  const calcGroupTotal = (group) =>
    Object.values(group).reduce((sum, s) => sum + s.qty * s.price, 0);

  /* ---------- calculations ---------- */
  const totalDeduction =
    values.momMoneyDeduction +
    values.donateMoneyDeduction +
    values.papaMoneyDeduction;

  const currentTotal =
    calcGroupTotal(baa) +
    calcGroupTotal(masa) +
    calcGroupTotal(dada) +
    values.currentBankBalance +
    values.currentDematBalance +
    values.currentStockValues +
    values.currentMFBalance +
    values.rokada +
    values.pendingBalance -
    totalDeduction;

  const possibleTotal = currentTotal + values.possibleAddition;

  /* ---------- UI helpers ---------- */
  const renderStockGroup = (title, group, setGroup) => (
    <div className="bg-white rounded-2xl shadow p-4 space-y-3">
      <h3 className="font-semibold text-lg">{title}</h3>

      {Object.entries(group).map(([key, val]) => (
        <div key={key} className="grid grid-cols-3 gap-2 items-center">
          <span className="text-sm capitalize">{key}</span>

          {/* quantity (fixed) */}
          <input
            type="number"
            value={val.qty}
            disabled
            className="input bg-gray-100"
          />

          {/* price (editable + formatted) */}
          <input
            type="text"
            value={formatNumber(val.price)}
            onChange={(e) =>
              setGroup({
                ...group,
                [key]: {
                  ...val,
                  price: parseNumber(e.target.value),
                },
              })
            }
            className="input"
          />
        </div>
      ))}
    </div>
  );

  /* ---------- render ---------- */
  return (
    <div className="min-h-screen bg-slate-100 p-4 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Net Worth Calculator
      </h1>

      <div className="grid gap-4">
        {/* values */}
        <div className="bg-white rounded-2xl shadow p-4 grid grid-cols-2 gap-3">
          {Object.entries(values).map(
            ([key, val]) =>
              key !== "possibleAddition" && (
                <div key={key}>
                  <label className="text-xs text-gray-500 capitalize">
                    {key.replace(/([A-Z])/g, " $1")}
                  </label>
                  <input
                    type="text"
                    name={key}
                    value={formatNumber(val)}
                    onChange={handleChange}
                    className="input"
                  />
                </div>
              ),
          )}
        </div>

        {renderStockGroup("Baa Holdings", baa, setBaa)}
        {renderStockGroup("Masa Holdings", masa, setMasa)}
        {renderStockGroup("Dada Holdings", dada, setDada)}

        {/* possible addition */}
        <div className="bg-white rounded-2xl shadow p-4">
          <label className="text-sm text-gray-600">
            Possible Future Addition
          </label>
          <input
            type="text"
            name="possibleAddition"
            value={formatNumber(values.possibleAddition)}
            onChange={handleChange}
            className="input"
          />
        </div>

        {/* totals */}
        <div className="bg-blue-600 mb-5 text-white rounded-2xl p-6 text-center space-y-2">
          <p className="text-sm opacity-80">Current Net Worth</p>
          <p className="text-3xl font-bold">
            ₹ {currentTotal.toLocaleString("en-IN")}
          </p>

          <p className="text-sm opacity-80 mt-4">Possible Net Worth</p>
          <p className="text-2xl font-semibold">
            ₹ {possibleTotal.toLocaleString("en-IN")}
          </p>
        </div>
      </div>

      {/* input styling */}
      <style jsx>{`
        .input {
          width: 100%;
          padding: 0.5rem;
          border-radius: 0.75rem;
          border: 1px solid #e5e7eb;
          outline: none;
        }
        .input:focus {
          border-color: #2563eb;
        }
      `}</style>
    </div>
  );
}
