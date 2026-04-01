import React from "react";

function Footer() {
  return (
    <>
      {/* เส้นคั่นด้านบน */}
      <div className="border-t-[3px] border-black w-full mb-8"></div>

      {/* ใช้ Flex แทน Grid: justify-between จะดันสองฝั่งแยกจากกันเป๊ะๆ */}
      <div className="flex justify-between items-start w-full px-4">
        {/* ฝั่งซ้าย: โลโก้ */}
        <div className="flex-none">
          {/* เพิ่ม flex flex-col และ items-center เพื่อให้บรรทัดบนกับล่างจัดกึ่งกลางกันเอง */}
          <h2 className="flex flex-col items-center font-['Abhaya_Libre',serif] font-bold uppercase leading-[0.9] text-[64px] text-[#025939]">
            <span>SILA</span>
            <span>MANTRA</span>
          </h2>
        </div>

        {/* ฝั่งขวา: เมนู Nav */}
        <nav className="flex-none text-[#025939]">
          {/* ใช้ text-right เพื่อให้ตัวหนังสือชิดขวาขนานไปกับขอบจอ */}
          <ul className="space-y-4 text-right ">
            <li>
              <a
                href="#about"
                className="link link-hover font-['Abhaya_Libre',serif] uppercase"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="link link-hover font-['Abhaya_Libre',serif] uppercase "
              >
                Contact
              </a>
            </li>
            <li>
              <a
                href="#follow"
                className="link link-hover font-['Abhaya_Libre',serif] uppercase"
              >
                Follow@silamantra
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}

export default Footer;
