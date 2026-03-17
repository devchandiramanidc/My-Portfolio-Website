import { useEffect, useState } from "react";
import { FaWifi, FaBatteryThreeQuarters } from "react-icons/fa";
import { IoMdSearch } from "react-icons/io";
import { BsWindows } from "react-icons/bs";
import { FaChrome } from "react-icons/fa";

export default function Taskbar({ toggleStart }) {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
      setDate(now.toLocaleDateString());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-0 w-full h-12 bg-black/40 backdrop-blur-md border-t border-white/20 text-white flex items-center px-4 justify-between">

      {/* LEFT → Weather */}
      <div className="text-sm flex items-center gap-2">
        🌤 24°C
      </div>

      {/* CENTER → Apps */}
      <div className="flex items-center gap-4">

        {/* Start */}
        <button
          onClick={toggleStart}
          className="p-2 hover:bg-white/20 rounded-md"
        >
          <BsWindows size={20} />
        </button>

        {/* Search */}
        <div className="flex items-center gap-1 bg-white/20 px-3 py-1 rounded-md">
          <IoMdSearch />
          <span className="text-xs">Search</span>
        </div>

        {/* App Icons */}
        <FaChrome className="cursor-pointer hover:scale-110 transition" />
        <FaChrome className="cursor-pointer hover:scale-110 transition" />

      </div>

      {/* RIGHT → System Icons */}
      <div className="flex items-center gap-4 text-sm">

        <FaWifi />
        <FaBatteryThreeQuarters />

        <div className="text-right">
          <div>{time}</div>
          <div className="text-xs">{date}</div>
        </div>

      </div>

    </div>
  );
}