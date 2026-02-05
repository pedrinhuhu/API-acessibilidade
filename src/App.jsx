/* =========================
   ACESSIBILIDADE
========================= */

export function Acessibilidade() {
  const [showMenu, setShowMenu] = useState(false);

  //logica para mudar o tamanho do cursor
  const handleFontSize = (size) => {
    document.body.style.fontSize = `${size}px`;
  };

  //logica para mudar o tema
  const handleTheme = (theme) => {
    if (theme === "high-contrast") {
      document.body.style.backgroundColor = "#000";
      document.body.style.color = "#FFD700";
    } else if (theme === "default") {
      document.body.style.backgroundColor = "";
      document.body.style.color = "";
    }
  };

  //Lógica para mudar o tamanho do cursor
  function changeCursorSize(size) {
  let cursorSize;
  switch (size) {
    case "pequeno":
      cursorSize = "16px";
      break;
    case "medio":
      cursorSize = "24px";
      break;
    case "grande":
      cursorSize = "32px";
      break;
    default:
      cursorSize = "16px";
  }
  document.body.style.cursor = `url("./assets/images/cursor.png") ${size} ${size}, auto`;
}

  return (
  //botão flutuante para abrir o menu de acessibilidade
    <>
      <button
        className="fixed bottom-110 right-7 flex flex-col items-center justify-center border-4 rounded-4xl bg-red-700 border-white text-white w-19 h-19 z-50 hover:bg-red-800"
        onClick={() => setShowMenu((v) => !v)}
        aria-label="Menu de Acessibilidade">
        <div className="flex-1 flex items-center justify-center w-full">
          <Accessibility size={50}/>
        </div>
      </button>



      {showMenu && (
        <div className="fixed bottom-24 right-6 z-50 bg-gray-300 dark:bg-gray-800 border border-gray-300 rounded-lg shadow-lg p-4 w-64 h-80 animate-fade-in">
          <h2 className="text-lg font-bold ">Acessibilidade</h2>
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



          <div>
            <label className="block text-sm font-medium mb-1">
              Tamanho do cursor
            </label>
            <div className="flex gap-2">
              <button className="px-2 py-1 rounded bg-gray-200 hover:bg-gray-300"
                onClick={() => changeCursorSize("pequeno")}>
                  Pequeno
              </button>
              <button className="px-2 py-1 rounded bg-gray-200 hover:bg-gray-300"
                onClick={() => changeCursorSize("medio")}>
                  Médio
              </button>
              <button className="px-2 py-1 rounded bg-gray-200 hover:bg-gray-300"
                onClick={() => changeCursorSize("grande")}>
                  Grande
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
