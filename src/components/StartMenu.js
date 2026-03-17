export default function StartMenu({ isOpen }) {
  return (
    <div
      className={`fixed bottom-20 left-1/2 transform -translate-x-1/2 w-[400px] bg-white/20 backdrop-blur-xl rounded-2xl shadow-2xl p-6 transition-all duration-300 ${
        isOpen ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
      }`}
    >
      <h2 className="text-white text-lg font-semibold mb-4">Pinned Apps</h2>

      <div className="grid grid-cols-4 gap-4 text-white text-center">

        {["Profile", "Projects", "Skills", "Work"].map((item, i) => (
          <div
            key={i}
            className="p-3 rounded-xl hover:bg-white/20 cursor-pointer transition"
          >
            <div className="text-2xl">📦</div>
            <div className="text-xs mt-1">{item}</div>
          </div>
        ))}

      </div>
    </div>
  );
}