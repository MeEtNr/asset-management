import { useState, useEffect } from "react";

/* ---------- helpers ---------- */
const formatNumber = (value) => {
  if (value === "" || value === null || value === undefined) return "";
  return Number(value).toLocaleString("en-IN");
};

const parseNumber = (value) => {
  if (!value) return 0;
  return Number(value.replace(/,/g, ""));
};

const initialBaa = {
  tataCapital: { qty: 46, price: 0, basePrice: 326 },
  SBIFunds: { qty: 26, price: 0, basePrice: 574 },
  Dhoot: { qty: 17, price: 0, basePrice: 574 },
  LeapIndia: { qty: 94, price: 0, basePrice: 574 },
  MVElectric: { qty: 34, price: 0, basePrice: 574 },
};

const initialMasa = {
  orkla: { qty: 20, price: 0, basePrice: 730 },
};

const initialDada = {
  tataCapital: { qty: 46, price: 0, basePrice: 326 },
  truAlt: { qty: 30, price: 0, basePrice: 496 },
  vikramSolar: { qty: 45, price: 0, basePrice: 332 },
  LaserPower: { qty: 70, price: 0, basePrice: 214 },
  MilkyMist: { qty: 107, price: 0, basePrice: 140 },
  Shiprocket: { qty: 154, price: 0, basePrice: 131 },
};

const initialValues = {
  currentStockValues: 0,
  currentBankBalance: 0,
  currentMFBalance: 0,
  currentDematBalance: 0,
  rokada: 4000,
  pendingBalance: 0,
  momMoneyDeduction: 50000,
  donateMoneyDeduction: 3200,
  papaMoneyDeduction: 0,
  possibleAddition: 0,
};

const getInitialState = (key, defaultValue) => {
  try {
    const stored = localStorage.getItem(key);
    if (stored !== null) {
      return JSON.parse(stored);
    } else {
      localStorage.setItem(key, JSON.stringify(defaultValue));
      return defaultValue;
    }
  } catch (e) {
    console.error(`Error reading ${key} from localStorage`, e);
    return defaultValue;
  }
};

/* ---------- component ---------- */
export default function NetWorthCalculator() {
  const [values, setValues] = useState(() => {
    const stored = getInitialState("netWorthValues", initialValues);
    return { ...initialValues, ...stored };
  });

  const [baa, setBaa] = useState(() => getInitialState("baa", initialBaa));
  const [masa, setMasa] = useState(() => getInitialState("masa", initialMasa));
  const [dada, setDada] = useState(() => getInitialState("dada", initialDada));

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        localStorage.setItem("netWorthValues", JSON.stringify(values));
      } catch (e) {
        console.error("Error saving netWorthValues to localStorage", e);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [values]);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        localStorage.setItem("baa", JSON.stringify(baa));
      } catch (e) {
        console.error("Error saving baa to localStorage", e);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [baa]);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        localStorage.setItem("masa", JSON.stringify(masa));
      } catch (e) {
        console.error("Error saving masa to localStorage", e);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [masa]);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        localStorage.setItem("dada", JSON.stringify(dada));
      } catch (e) {
        console.error("Error saving dada to localStorage", e);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [dada]);

  /* ---------- modal state & handlers ---------- */
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newStock, setNewStock] = useState({
    account: "baa",
    name: "",
    qty: "",
    basePrice: "",
  });

  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    accountKey: "",
    accountTitle: "",
    stockKey: "",
  });

  const handleOpenModal = (account = "baa") => {
    setNewStock({ account, name: "", qty: "", basePrice: "" });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleOpenDeleteModal = (accountKey, accountTitle, stockKey) => {
    setDeleteModal({
      isOpen: true,
      accountKey,
      accountTitle,
      stockKey,
    });
  };

  const handleCloseDeleteModal = () => {
    setDeleteModal({
      isOpen: false,
      accountKey: "",
      accountTitle: "",
      stockKey: "",
    });
  };

  const handleConfirmDelete = () => {
    const { accountKey, stockKey } = deleteModal;
    if (accountKey === "baa") {
      setBaa((prev) => {
        const next = { ...prev };
        delete next[stockKey];
        return next;
      });
    } else if (accountKey === "masa") {
      setMasa((prev) => {
        const next = { ...prev };
        delete next[stockKey];
        return next;
      });
    } else if (accountKey === "dada") {
      setDada((prev) => {
        const next = { ...prev };
        delete next[stockKey];
        return next;
      });
    }
    handleCloseDeleteModal();
  };

  const handleAddStockSubmit = (e) => {
    e.preventDefault();
    if (!newStock.name.trim()) return;
    const qtyNum = parseNumber(String(newStock.qty));
    const basePriceNum = parseNumber(String(newStock.basePrice));

    const stockObj = {
      qty: qtyNum,
      price: basePriceNum,
      basePrice: basePriceNum,
    };

    const stockKey = newStock.name.trim();

    if (newStock.account === "baa") {
      setBaa((prev) => ({ ...prev, [stockKey]: stockObj }));
    } else if (newStock.account === "masa") {
      setMasa((prev) => ({ ...prev, [stockKey]: stockObj }));
    } else if (newStock.account === "dada") {
      setDada((prev) => ({ ...prev, [stockKey]: stockObj }));
    }

    setIsModalOpen(false);
  };

  /* ---------- handlers ---------- */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: parseNumber(value),
    }));
  };

  const calcGroupTotal = (group) =>
    Object.values(group).reduce((sum, s) => {
      const basePrice = s.basePrice ?? s.price;
      const baseAmount = s.qty * basePrice;
      const currentAmount = s.qty * s.price;
      const profit = currentAmount - baseAmount;
      if (profit > 0) {
        const remainingProfit = profit * 0.7; // 30% profit deduction
        return sum + baseAmount + remainingProfit;
      }
      return sum + currentAmount;
    }, 0);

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
  const renderStockGroup = (title, accountKey, group, setGroup) => {
    const stockEntries = Object.entries(group);

    return (
      <div className="bg-white rounded-2xl shadow p-4 space-y-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-lg">{title}</h3>
            <span className="text-xs bg-gray-100 text-gray-500 font-medium px-2 py-0.5 rounded-full">
              {stockEntries.length}
            </span>
          </div>
          <button
            type="button"
            onClick={() => handleOpenModal(accountKey)}
            className="text-xs bg-blue-50 text-blue-600 hover:bg-blue-100 font-medium px-3 py-1.5 rounded-lg transition cursor-pointer"
          >
            + Add Stock
          </button>
        </div>

        {stockEntries.length > 0 && (
          <div className="grid grid-cols-[minmax(0,1fr)_56px_84px_32px] sm:grid-cols-[minmax(0,1fr)_80px_120px_36px] gap-2 text-xs font-semibold text-gray-400 px-1">
            <span>Stock</span>
            <span className="text-center">Qty</span>
            <span className="text-right">Price (₹)</span>
            <span></span>
          </div>
        )}

        {stockEntries.length === 0 ? (
          <p className="text-sm text-gray-400 italic py-2 text-center">
            No stocks added yet.
          </p>
        ) : (
          stockEntries.map(([key, val]) => (
            <div
              key={key}
              className="grid grid-cols-[minmax(0,1fr)_56px_84px_32px] sm:grid-cols-[minmax(0,1fr)_80px_120px_36px] gap-2 items-center"
            >
              <span
                className="text-sm font-medium text-gray-700 capitalize truncate"
                title={key}
              >
                {key}
              </span>

              {/* quantity (fixed) */}
              <input
                type="number"
                value={val.qty}
                disabled
                className="input bg-gray-100 text-center text-sm"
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
                className="input text-right text-sm"
              />

              {/* remove button */}
              <button
                type="button"
                onClick={() => handleOpenDeleteModal(accountKey, title, key)}
                className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition cursor-pointer flex items-center justify-center"
                title={`Remove ${key}`}
                aria-label={`Remove ${key}`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            </div>
          ))
        )}
      </div>
    );
  };

  /* ---------- render ---------- */
  const accountNames = {
    baa: "Baa Holdings",
    masa: "Masa Holdings",
    dada: "Dada Holdings",
  };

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

        {renderStockGroup("Baa Holdings", "baa", baa, setBaa)}
        {renderStockGroup("Masa Holdings", "masa", masa, setMasa)}
        {renderStockGroup("Dada Holdings", "dada", dada, setDada)}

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

      {/* Add Stock Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h2 className="text-xl font-bold text-gray-800">
                Add Stock ({accountNames[newStock.account]})
              </h2>
              <button
                type="button"
                onClick={handleCloseModal}
                className="text-gray-400 hover:text-gray-600 text-2xl leading-none cursor-pointer"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleAddStockSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  Stock Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Reliance"
                  value={newStock.name}
                  onChange={(e) =>
                    setNewStock({ ...newStock, name: e.target.value })
                  }
                  className="input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  Quantity
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  placeholder="e.g. 50"
                  value={newStock.qty}
                  onChange={(e) =>
                    setNewStock({ ...newStock, qty: e.target.value })
                  }
                  className="input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  Base Price (₹)
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  placeholder="e.g. 350"
                  value={newStock.basePrice}
                  onChange={(e) =>
                    setNewStock({ ...newStock, basePrice: e.target.value })
                  }
                  className="input"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-100 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white shadow transition cursor-pointer"
                >
                  Add Stock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModal.isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center shrink-0 text-red-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-lg text-gray-800">
                  Remove Stock
                </h3>
                <p className="text-xs text-gray-500">
                  {deleteModal.accountTitle}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCloseDeleteModal}
                className="text-gray-400 hover:text-gray-600 text-2xl leading-none cursor-pointer"
              >
                &times;
              </button>
            </div>

            <p className="text-sm text-gray-600">
              Are you sure you want to remove{" "}
              <span className="font-semibold text-gray-900 capitalize">
                {deleteModal.stockKey}
              </span>
              ? This action will remove it from your portfolio calculations.
            </p>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={handleCloseDeleteModal}
                className="px-4 py-2 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-100 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-xl text-sm font-medium bg-red-600 hover:bg-red-700 text-white shadow transition cursor-pointer"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}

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
