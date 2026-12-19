export default function Buttons({ darkMode, onToggleTheme, onDownload, disabled = false, }) {
    return (
        <div className="grid grid-cols-2 gap-4 mt-6">
            <button
                type="button"
                onClick={onToggleTheme}
                className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors cursor-pointer ${darkMode
                        ? "border-slate-700 bg-slate-800 text-slate-100 hover:bg-slate-700"
                        : "border-slate-300 bg-slate-100 text-slate-900 hover:bg-slate-200"
                    }`}>
                <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
            </button>

            <button
                type="button"
                onClick={onDownload}
                disabled={disabled}
                className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${darkMode
                        ? "bg-cyan-500 text-slate-950 hover:bg-cyan-400"
                        : "bg-cyan-600 text-white hover:bg-cyan-700"
                    }`}>
                <span>Download QR</span>
            </button>
        </div>
    );
}