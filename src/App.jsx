import { useState } from "react";
import "./App.css";

function App() {
  const [showMenu, setShowMenu] = useState(false);

  const handleFontSize = (size) => {
    document.body.style.fontSize = `${size}px`;
  };

  const handleTheme = (theme) => {
    if (theme === "high-contrast") {
      document.body.style.backgroundColor = "#000";
      document.body.style.color = "#FFD700";
    } else if (theme === "default") {
      document.body.style.backgroundColor = "";
      document.body.style.color = "";
    }
  };

  return (
    <>
      <button
        className="fixed bottom-145 right-13 text-white w-20 h-20 flex flex-col items-center justify-center"
        onClick={() => setShowMenu((v) => !v)}
        aria-label="Abrir menu de acessibilidade"
      >
        <span className="text-8xl">♿</span>
        <p className="text-2xl p-1">Menu de acessibilidade</p>
      </button>

      {showMenu && (
        <div className="fixed bottom-24 right-6 z-50 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg shadow-lg p-4 w-64 animate-fade-in">
          <h2 className="text-lg font-bold mb-2">Acessibilidade</h2>
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1">
              Tamanho da fonte
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => handleFontSize(14)}
                className="px-2 py-1 rounded bg-gray-200 hover:bg-gray-300"
              >
                A-
              </button>
              <button
                onClick={() => handleFontSize(16)}
                className="px-2 py-1 rounded bg-gray-200 hover:bg-gray-300"
              >
                A
              </button>
              <button
                onClick={() => handleFontSize(20)}
                className="px-2 py-1 rounded bg-gray-200 hover:bg-gray-300"
              >
                A+
              </button>
            </div>
          </div>
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1">Tema</label>
            <div className="flex gap-2">
              <button
                onClick={() => handleTheme("default")}
                className="px-2 py-1 rounded bg-gray-200 hover:bg-gray-300"
              >
                Padrão
              </button>
              <button
                onClick={() => handleTheme("high-contrast")}
                className="px-2 py-1 rounded bg-black text-yellow-400 hover:bg-gray-900"
              >
                Alto Contraste
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
