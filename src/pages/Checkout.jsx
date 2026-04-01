import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useBagStore } from "../stores/useBagStore";
import { toast } from "react-toastify";

const Checkout = () => {
  const navigate = useNavigate();
  // 1. ดึงข้อมูลจาก Store (ตรวจสอบชื่อตัวแปรให้ตรงกับ store ของคุณนะครับ)
  const { bagItems, addToBag, clearBag } = useBagStore();

  // 2. คำนวณราคารวม
  const totalPrice = bagItems.reduce(
    (acc, item) => acc + Number(item.price) * item.quantity,
    0,
  );

  // 3. ฟังก์ชันสำหรับปุ่มจ่ายเงิน
  const handleCheckout = () => {
    if (bagItems.length === 0) {
      toast.error("Your bag is empty");
      return;
    }
    // toast.success("Proceeding to payment..."); // เปิดไว้ถ้าต้องการแจ้งเตือน
    navigate("/payment"); // ไปหน้า payment
  };

  // 4. Return UI ออกไปตรงๆ (ไม่ต้องมีฟังก์ชันซ้อนข้างใน)
  return (
    <div className="min-h-screen bg-[#f9f8f3] flex flex-col">
      <Navbar />

      <div className="max-w-4xl mx-auto w-full px-6 py-16 flex-1">
        <h1 className="text-4xl font-serif text-[#004d3d] uppercase tracking-[0.2em] mb-12 text-center">
          Your Shopping Bag
        </h1>

        {bagItems.length > 0 ? (
          <div className="space-y-8">
            <div className="bg-white rounded-3xl shadow-sm overflow-hidden border border-[#004d3d]/5">
              {bagItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-6 p-6 border-b border-gray-50 last:border-0"
                >
                  <div className="w-24 h-24 bg-[#f2edd5] rounded-2xl overflow-hidden shrink-0">
                    <img
                      src={item.image_url}
                      alt={item.stone_name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-serif text-lg text-[#004d3d] font-bold">
                      {item.stone_name}
                    </h3>
                    <p className="text-sm text-gray-400 uppercase tracking-widest text-[10px]">
                      {item.category || "Divine Stone"}
                    </p>
                    <p className="text-[#004d3d] font-bold mt-1">
                      ฿{Number(item.price).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center border border-[#004d3d]/10 rounded-full px-3 py-1 gap-4">
                    <button
                      onClick={() => addToBag(item, -1)}
                      className="text-[#004d3d] hover:opacity-50 text-xl font-light"
                    >
                      −
                    </button>
                    <span className="font-bold text-[#004d3d] min-w-5 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => addToBag(item, 1)}
                      className="text-[#004d3d] hover:opacity-50 text-xl font-light"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-right min-w-25">
                    <p className="text-[#004d3d] font-bold">
                      ฿{(Number(item.price) * item.quantity).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg border border-[#004d3d]/10 space-y-6">
              <div className="flex justify-between items-center text-gray-500 uppercase tracking-widest text-xs">
                <span>Subtotal</span>
                <span>฿{totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-gray-500 uppercase tracking-widest text-xs">
                <span>Shipping</span>
                <span className="text-[#004d3d] font-bold underline">FREE</span>
              </div>
              <div className="border-t border-gray-100 pt-6 flex justify-between items-center">
                <span className="text-xl font-serif text-[#004d3d] uppercase tracking-wider">
                  Total Amount
                </span>
                <span className="text-3xl font-bold text-[#004d3d]">
                  ฿{totalPrice.toLocaleString()}
                </span>
              </div>

              {/* ปุ่มจ่ายเงินที่แก้ไขแล้ว */}
              <button
                onClick={handleCheckout}
                className="w-full py-5 bg-[#004d3d] text-white rounded-full font-bold uppercase tracking-[0.3em] text-sm hover:bg-[#025939] transition-all shadow-xl shadow-[#004d3d]/20 active:scale-[0.98] mt-4"
              >
                Proceed to Payment
              </button>

              <button
                onClick={() => navigate("/mainshop")}
                className="w-full text-[10px] uppercase tracking-widest text-gray-400 hover:text-[#004d3d] transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-dashed border-[#004d3d]/20">
            <p className="text-xl font-serif text-gray-300 italic mb-8">
              Your bag is currently empty.
            </p>
            <button
              onClick={() => navigate("/mainshop")}
              className="px-8 py-3 border border-[#004d3d] text-[#004d3d] rounded-full uppercase tracking-widest text-[10px] font-bold hover:bg-[#004d3d] hover:text-white transition-all"
            >
              Start Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Checkout;
