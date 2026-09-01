import { useState } from "react";
import "./App.css";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setBmiStatus] = useState("");
  const [error, setError] = useState("");

  const calculateBmi = () => {
    if (height === "" || weight === "") {
      setBmi(null);
      setBmiStatus("");
      setError("Please enter both height and weight.");
      return;
    }

    const heightValue = Number(height);
    const weightValue = Number(weight);

    if (
      isNaN(heightValue) ||
      isNaN(weightValue) ||
      heightValue <= 0 ||
      weightValue <= 0
    ) {
      setBmi(null);
      setBmiStatus("");
      setError("Please enter valid positive numbers.");
      return;
    }

    const heightInM = heightValue / 100;
    const bmiValue = weightValue / (heightInM * heightInM);

    setBmi(bmiValue.toFixed(2));
    setError("");

    if (bmiValue < 18.5) {
      setBmiStatus("Underweight");
    } else if (bmiValue < 25) {
      setBmiStatus("Normal Weight");
    } else if (bmiValue < 30) {
      setBmiStatus("Overweight");
    } else {
      setBmiStatus("Obesity");
    }
  };

  const resetBmi = () => {
    setHeight("");
    setWeight("");
    setBmi(null);
    setBmiStatus("");
    setError("");
  };

  const getStatusColor = () => {
    if (status === "Underweight") return "text-yellow-500";
    if (status === "Normal Weight") return "text-green-500";
    if (status === "Overweight") return "text-orange-500";
    if (status === "Obesity") return "text-red-500";
    return "text-gray-700";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-lg">

        {/* Header */}
        <div className="text-center text-white mb-6">
          <div className="text-5xl mb-3">⚖️</div>

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            BMI Calculator
          </h1>

          <p className="mt-3 text-blue-100">
            Check your Body Mass Index quickly and easily
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl p-6 md:p-8">

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 mb-6 text-center text-sm font-medium">
              ⚠️ {error}
            </div>
          )}

          {/* Height */}
          <div className="mb-5">
            <label
              htmlFor="height"
              className="block text-sm font-bold text-gray-700 mb-2"
            >
              HEIGHT
            </label>

            <div className="relative">
              <input
                id="height"
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="Enter your height"
                className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-4 pr-16 text-gray-800 font-medium outline-none transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />

              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-semibold">
                CM
              </span>
            </div>
          </div>

          {/* Weight */}
          <div className="mb-6">
            <label
              htmlFor="weight"
              className="block text-sm font-bold text-gray-700 mb-2"
            >
              WEIGHT
            </label>

            <div className="relative">
              <input
                id="weight"
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="Enter your weight"
                className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-4 pr-16 text-gray-800 font-medium outline-none transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />

              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-semibold">
                KG
              </span>
            </div>
          </div>

          {/* Buttons */}
          <div className="grid grid-cols-2 gap-4">

            <button
              onClick={calculateBmi}
              className="bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 transition-all duration-200"
            >
              Calculate BMI
            </button>

            <button
              onClick={resetBmi}
              className="bg-gray-100 hover:bg-gray-200 active:scale-95 text-gray-700 font-bold py-4 rounded-xl transition-all duration-200"
            >
              Reset
            </button>

          </div>

          {/* Result */}
          {bmi !== null && (
            <div className="mt-7 bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl p-6 text-center shadow-inner">

              <p className="text-gray-500 text-sm font-semibold uppercase tracking-wider">
                Your BMI
              </p>

              <p className="text-6xl font-extrabold text-gray-800 mt-2">
                {bmi}
              </p>

              <div
                className={`mt-3 text-xl font-bold ${getStatusColor()}`}
              >
                {status}
              </div>

            </div>
          )}

          {/* BMI Guide */}
          <div className="mt-7">

            <h2 className="text-lg font-bold text-gray-800 mb-4">
              BMI Classification
            </h2>

            <div className="space-y-2 text-sm">

              <div className="flex justify-between bg-yellow-50 rounded-lg px-4 py-3">
                <span className="font-medium text-gray-700">
                  Underweight
                </span>
                <span className="font-bold text-yellow-600">
                  Below 18.5
                </span>
              </div>

              <div className="flex justify-between bg-green-50 rounded-lg px-4 py-3">
                <span className="font-medium text-gray-700">
                  Normal Weight
                </span>
                <span className="font-bold text-green-600">
                  18.5 – 24.9
                </span>
              </div>

              <div className="flex justify-between bg-orange-50 rounded-lg px-4 py-3">
                <span className="font-medium text-gray-700">
                  Overweight
                </span>
                <span className="font-bold text-orange-600">
                  25 – 29.9
                </span>
              </div>

              <div className="flex justify-between bg-red-50 rounded-lg px-4 py-3">
                <span className="font-medium text-gray-700">
                  Obesity
                </span>
                <span className="font-bold text-red-600">
                  30+
                </span>
              </div>

            </div>

          </div>

        </div>

        {/* Footer */}
        <p className="text-center text-blue-100 text-sm mt-6">
          Stay healthy • Stay active • Stay strong 💪
        </p>

      </div>
    </div>
  );
}

export default App;
