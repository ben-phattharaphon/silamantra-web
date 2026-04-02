import React from "react";
import { Link } from "react-router-dom"; // เปลี่ยนเป็น react-router-dom เพื่อความชัวร์
import { HashLink } from "react-router-hash-link";
import { useBagStore } from "../stores/userBagStore"; // 1. Import Store มาใช้

function Navbar() {
  // 2. ดึงข้อมูลจาก Store
  const bagItems = useBagStore((state) => state.bagItems) || [];

  // 3. คำนวณจำนวนสินค้าทั้งหมดในถุง
  const totalItems =
    bagItems?.reduce((acc, item) => acc + (item.quantity || 0), 0) || 0;

  return (
    <nav className="bg-[#f2edd5] flex justify-between items-center px-16 max-md:px-4 py-6 text-[#025939] shadow-md sticky top-0 z-50 w-full">
      {/* ส่วนซ้าย */}
      <div className="flex-1 flex gap-12 max-md:gap-3 text-2xl max-md:text-sm font-['Abhaya_Libre',serif]">
        <Link
          to="/mainshop"
          className="link link-hover underline-offset-4 shrink-0"
        >
          Shop
        </Link>

        <Link
          to="/wishlist"
          className="link link-hover underline-offset-4 shrink-0"
        >
          Wishlist
        </Link>

        {/* ส่วน Bag พร้อมตัวเลขแจ้งเตือน */}
        <Link
          to="/checkout"
          className="relative link link-hover underline-offset-4 shrink-0"
        >
          Bag
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-4 bg-[#004d3d] text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-sans font-bold shadow-sm">
              {totalItems}
            </span>
          )}
        </Link>
      </div>

      {/* ส่วนกลาง: โลโก้ */}
      <div className="flex-none text-center font-['Abhaya_Libre',serif] font-bold text-[40px] max-md:text-xl tracking-wide px-4">
        <Link
          to="/home"
          className="hover:opacity-80 transition-opacity whitespace-nowrap"
        >
          SILAMANTRA
        </Link>
      </div>

      {/* ส่วนขวา */}
      <div className="flex-1 flex gap-12 max-md:gap-3 justify-end text-2xl max-md:text-sm font-['Abhaya_Libre',serif]">
        <Link
          to="/profile"
          className="link link-hover underline-offset-4 shrink-0"
        >
          Account
        </Link>
        <HashLink
          smooth
          to="/#about-us"
          className="link link-hover underline-offset-4 shrink-0"
        >
          About
        </HashLink>
      </div>
    </nav>
  );
}

export default Navbar;
