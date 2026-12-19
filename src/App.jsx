import { useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import Buttons from "./components/Buttons";

export default function App() {
  const [text, setText] = useState("");
  const [darkMode, setDarkMode] = useState(true);
  const qrRef = useRef(null);

  const cleanText = text.trim();
  const hasValue = cleanText.length > 0;

  const handleDownload = () => {
    const canvas = qrRef.current?.querySelector("canvas");
    if (!canvas || !hasValue) return;

    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = "qrcode.png";
    link.click();
  };

  return (
    <main
      className={`relative min-h-screen overflow-hidden flex items-center justify-center px-4 py-8 transition-colors duration-300 ${
        darkMode
          ? "bg-black text-white"
          : "bg-linear-to-br from-slate-100 via-white to-slate-200 text-slate-900"
      }`}>
      {/* Neon Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className={`absolute top-10 left-10 h-80 w-80 rounded-full blur-3xl transition-opacity duration-300 ${
            darkMode ? "bg-cyan-500/20" : "bg-cyan-400/25"
          }`}/>
        <div
          className={`absolute bottom-10 right-10 h-80 w-80 rounded-full blur-3xl transition-opacity duration-300 ${
            darkMode ? "bg-purple-500/20" : "bg-purple-400/25"
          }`}/>
      </div>

      {/* Main Card */}
      <div
        className={`relative z-10 w-full max-w-lg rounded-3xl border backdrop-blur-xl p-6 sm:p-8 shadow-2xl transition-colors duration-300 ${
          darkMode
            ? "bg-white/[0.06] border-white/10"
            : "bg-white/85 border-slate-200"
        }`}>
        {/* Header */}
        <div className="mb-6">
          <p
            className={`text-xs font-mono uppercase tracking-widest mb-1.5 ${
              darkMode ? "text-cyan-400" : "text-cyan-700"
            }`}>
            QR Generator
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Buat QR Code
          </h1>
          <p
            className={`text-sm mt-1 ${
              darkMode ? "text-slate-400" : "text-slate-600"
            }`}>
            Ketik teks atau link, lalu unduh hasilnya dalam format PNG.
          </p>
        </div>

        {/* Input */}
        <div className="mb-6">
          <label
            htmlFor="qr-input"
            className={`block text-sm font-medium mb-2 ${
              darkMode ? "text-slate-300" : "text-slate-700"
            }`}>
            Teks atau URL
          </label>
          <input
            id="qr-input"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="https://example.com"
            className={`w-full rounded-xl border px-4 py-3 text-sm sm:text-base outline-none transition ${
              darkMode
                ? "bg-black/50 border-white/15 text-white placeholder-slate-500 focus:border-cyan-400"
                : "bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-cyan-600"
            }`}/>
        </div>

        {/* QR Preview */}
        <div
          ref={qrRef}
          className={`min-h-[280px] rounded-2xl border p-6 flex flex-col items-center justify-center transition-colors duration-300 ${
            darkMode
              ? "bg-black/60 border-white/10"
              : "bg-slate-50/90 border-slate-200"
          }`}>
          {hasValue ? (
            <div className="rounded-xl bg-white p-4 shadow-sm">
              <QRCodeCanvas
                value={cleanText}
                size={220}
                fgColor="#09090b"
                bgColor="#ffffff"
                level="H"/>
            </div>
          ) : (
            <p
              className={`text-sm text-center ${
                darkMode ? "text-slate-500" : "text-slate-400"
              }`}>
              Preview QR code akan muncul di sini setelah kamu mengisi input.
            </p>
          )}
        </div>

        {/* Buttons Component */}
        <Buttons
          darkMode={darkMode}
          onToggleTheme={() => setDarkMode((prev) => !prev)}
          onDownload={handleDownload}
          disabled={!hasValue}/>
      </div>
    </main>
  );
}