export default function Desktop() {
  return (
    <div className="h-screen w-screen bg-[url('https://images.unsplash.com/photo-1621609764095-b32bbe35cf3a?q=80&w=2070')] bg-cover bg-center relative">

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Desktop Icons */}
      <div className="relative p-6 grid grid-cols-6 gap-6 w-fit text-white">

        {/* Icon */}
        <div className="flex flex-col items-center cursor-pointer group">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-3xl group-hover:bg-white/30 transition">
            📁
          </div>
          <span className="text-xs mt-2 text-center group-hover:text-blue-300">
            Projects
          </span>
        </div>

        <div className="flex flex-col items-center cursor-pointer group">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-3xl group-hover:bg-white/30 transition">
            👤
          </div>
          <span className="text-xs mt-2 group-hover:text-blue-300">
            Profile
          </span>
        </div>

      </div>
    </div>
  );
}