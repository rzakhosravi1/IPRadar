import { useState } from "react";
// ایمپورت آیکون‌های جدید برای زیباتر شدن لینک‌ها
import {
  GlobeLock,
  Menu,
  X,
  ChevronRight,
  Shield,
  Info,
  Activity,
} from "lucide-react";

const Header = () => {
  const [isOpen, setIsopen] = useState(false);
  return (
    <>
      <nav className="flex justify-between items-center mx-7 p-4">
        <div className="flex items-center gap-1 text-xl font-bold">
          <GlobeLock />
          IPRadar
        </div>
        <div className="md:flex items-center gap-6 hidden">
          <a
            href="#MyIP"
            className="text-gray-500 hover:text-primary transition-colors"
          >
            MyIP
          </a>
          <a
            href="#AboutUs"
            className="text-gray-500 hover:text-primary transition-colors"
          >
            AboutUs
          </a>
          <a
            href="#ping"
            className="text-gray-500 hover:text-primary transition-colors"
          >
            ping
          </a>
        </div>
        <div>
          <button className="btn btn-secondary btn-outlines max-md:hidden">
            Buy VPN Now
          </button>
          <Menu
            onClick={() => {
              setIsopen(!isOpen);
            }}
            className="md:hidden"
          />
        </div>
      </nav>
      {/* ۲. سایدبار کشویی اصلی با انیمیشن فلوئید و روان */}
      {/* ۲. سایدبار کشویی اصلی با انیمیشن فلوئید و روان */}
      {isOpen && (
        <div className="fixed top-0 right-0 h-screen w-80 bg-base-200 z-50 p-6 shadow-2xl border-l border-base-300 md:hidden flex flex-col justify-between animate-in slide-in-from-right duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
          <div>
            {/* هدر سایدبار با حاشیه نرم */}
            <div className="flex justify-between items-center pb-5 border-b border-base-300/60 mb-6">
              <span className="text-xl font-bold tracking-wide">Menu</span>
              <button
                onClick={() => setIsopen(false)}
                className="btn btn-ghost btn-circle btn-sm hover:bg-base-300/50 active:scale-90 transition-transform"
              >
                <X size={20} />
              </button>
            </div>

            {/* لیست لینک‌ها به صورت آیتم‌های تعاملی شیک */}
            <ul className="flex flex-col gap-3 p-0">
              {/* لینک اول: MyIP */}
              <li className="list-none">
                <a
                  href="#MyIP"
                  onClick={() => setIsopen(false)}
                  className="flex justify-between items-center p-4 bg-base-100 hover:bg-base-300 rounded-xl active:scale-95 transition-all duration-200 shadow-sm"
                >
                  <div className="flex items-center gap-3 text-base-content/80 font-medium">
                    <Shield size={18} className="text-primary" />
                    <span>MyIP</span>
                  </div>
                  <ChevronRight size={16} className="text-base-content/30" />
                </a>
              </li>

              {/* لینک دوم: AboutUs */}
              <li className="list-none">
                <a
                  href="#AboutUs"
                  onClick={() => setIsopen(false)}
                  className="flex justify-between items-center p-4 bg-base-100 hover:bg-base-300 rounded-xl active:scale-95 transition-all duration-200 shadow-sm"
                >
                  <div className="flex items-center gap-3 text-base-content/80 font-medium">
                    <Info size={18} className="text-secondary" />
                    <span>AboutUs</span>
                  </div>
                  <ChevronRight size={16} className="text-base-content/30" />
                </a>
              </li>

              {/* لینک سوم: Ping */}
              <li className="list-none">
                <a
                  href="#ping"
                  onClick={() => setIsopen(false)}
                  className="flex justify-between items-center p-4 bg-base-100 hover:bg-base-300 rounded-xl active:scale-95 transition-all duration-200 shadow-sm"
                >
                  <div className="flex items-center gap-3 text-base-content/80 font-medium">
                    <Activity size={18} className="text-accent" />
                    <span>Ping Test</span>
                  </div>
                  <ChevronRight size={16} className="text-base-content/30" />
                </a>
              </li>
            </ul>
          </div>
          <div className="pt-6 border-t border-base-300/60">
            <button className="btn btn-secondary btn-outline w-full py-4 h-auto text-base rounded-xl active:scale-95 hover:shadow-lg transition-all duration-200">
              Buy VPN Now
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
