import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router";
import useUserStore from "../stores/userStore"; // ✅ 1. Import Store มาใช้

function Home() {
  const [showNavbar, setShowNavbar] = useState(false);

  // ✅ 2. ดึงสถานะ user จาก Store
  const user = useUserStore((state) => state.user);

  useEffect(() => {
    const handleScroll = () => {
      setShowNavbar(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="scroll-smooth">
      <div
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 transform ${
          showNavbar
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0"
        }`}
      >
        <Navbar />
      </div>

      <div className="relative min-h-screen flex flex-col overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src="/video/bg-video.mp4" type="video/mp4" />
        </video>

        <div className="relative z-10 flex flex-col min-h-screen">
          <main className="flex-1 flex items-center justify-center px-4">
            <h1 className="text-[150px] max-md:text-[45px] font-['Abhaya_Libre',serif] text-[#f2edd5] leading-none text-center select-none tracking-tighter">
              SILAMANTRA
            </h1>
          </main>

          <div className="relative pb-16">
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
              <a
                href="#about-us"
                className=" block text-[#f2edd5] opacity-60 hover:opacity-100 transition-opacity text-5xl font-extralight select-none"
                style={{ fontFamily: "serif", transform: "scaleX(1.8)" }}
              >
                ^
              </a>
            </div>

            {/* ✅ 3. ใช้ Conditional Rendering เช็กสถานะ User */}
            <div className="flex justify-center gap-180 max-md:gap-12 pb-15 mb-12 font-['Abhaya_Libre',serif] font-semibold text-[28px] max-md:text-lg text-[#f2edd5] tracking-[2px] uppercase">
              {!user ? (
                // --- ถ้ายังไม่ Login (!user เป็น true) ให้โชว์ปุ่มเดิม ---
                <>
                  <Link
                    to="/Login"
                    className="hover:scale-110 transition-transform underline-offset-8 hover:underline"
                  >
                    Login
                  </Link>
                  <Link
                    to="/Register"
                    className="hover:scale-110 transition-transform underline-offset-8 hover:underline"
                  >
                    Register
                  </Link>
                </>
              ) : (
                // --- ถ้า Login แล้ว ให้โชว์ปุ่มไปหน้า Shop แทน (หรือจะปล่อยว่างก็ได้) ---
                <Link
                  to="/mainshop"
                  className=" font-['Abhaya_Libre',serif] hover:scale-110 transition-transform underline-offset-8 rounded-2xl  hover:underline border border-[#f2edd5] px-6 py-1"
                >
                  Go to Shop
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      <section
        id="about-us"
        className="min-h-screen bg-[#f2edd5] flex items-center justify-center py-24 px-6 scroll-mt-20"
      >
        <div className="max-w-4xl text-center text-[#025939]">
          <h2 className="text-[80px] max-md:text-[45px] font-['Abhaya_Libre',serif] mb-8">
            About Us
          </h2>
          <p className="text-2xl max-md:text-lg font-['Abhaya_Libre',serif] leading-relaxed italic opacity-90">
            "We are a retailer of authentic gemstones, carefully selected from
            natural sources around the world, to bring positive energy into your
            life."
          </p>
          <div className="mt-12 h-1 w-24 bg-[#025939] mx-auto opacity-20"></div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
