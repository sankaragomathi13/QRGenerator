import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";

function App() {
  const [text, setText] = useState("");
  return (
    <div className="bg-blue-500 flex flex-col items-center justify-content min-h-screen
      bg-gradient-to-blue from-indigo-50 to-white ">
      <div className="w-full h-full max-w-ld bg-white/30 rounded-xl min-h-screen 
    shadow-lg p-12 flex flex-col items-center space-y-6 relative">
        <h1 className="text-3xl font-extrabold  text-indigo-700 mb-2 text-center">
          QR Code Generator</h1>
        <input type="text" className="border-2 border-indigo-300 focus:border-indigo-500
      rounded-lg px-4 py-2 text-lg w-1/3 transition-colors"placeholder="Enter text or URL" value={text}
          onChange={e => setText(e.target.value)} />
        {text && (
          <div className="bg-gray-100 p-4 rounded-lg shadow
         flex flex-col items-center spacy-y-2">
            <QRCodeSVG value={text} size={200} />
            <span className="text-xs text-gray-500 break-all max-w-[200px]
           text-center">{text}</span>

          </div>
        )}
        <p className="absolute bottom-0 font-bold">Developed By Sankaragomathi</p>
      </div>
    </div>
  );
}


export default App;