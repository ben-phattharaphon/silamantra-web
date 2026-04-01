import React, { useState } from "react";
import Navbar from "../components/Navbar";
import useUserStore from "../stores/userStore";
import { useBagStore } from "../stores/useBagStore";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

const Payment = () => {
  const navigate = useNavigate();
  const { user } = useUserStore();
  const { bagItems, clearBag } = useBagStore();

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const totalPrice = (bagItems || []).reduce(
    (acc, item) => acc + Number(item.price) * item.quantity,
    0,
  );

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmitPayment = async () => {
    if (!file) {
      toast.error("Please upload your payment slip 📸");
      return;
    }

    setLoading(true);
    try {
      // 1. เตรียมข้อมูลเพื่อส่งไป Backend
      const formData = new FormData();
      formData.append("image", file); // ชื่อ key 'image' ต้องตรงกับที่ Backend รับ (เช่นใน Multer)
      formData.append("orderItems", JSON.stringify(bagItems)); // ส่งรายการสินค้าทั้งหมด
      formData.append("totalPrice", totalPrice);
      formData.append("address", user?.address || "Thailand");
      console.log("file", formData.orderItems);

      if (user?.id) {
        formData.append("userId", user.id);
      } else {
        // ถ้าไม่มี userId ให้แจ้งเตือนก่อน เพราะ Prisma จะบันทึกไม่ได้
        toast.error("User ID not found, please login again.");
        setLoading(false);
        return;
      }

      // 2. ยิง API ไปที่ Backend
      const response = await axios.post(
        "http://localhost:9001/api/order/upload",

        formData,

        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      // 3. ถ้าสำเร็จ
      toast.success("Payment submitted successfully! ✨");
      clearBag(); // ล้างตะกร้า
      navigate("/profile"); // กลับหน้าโปรไฟล์เพื่อดูประวัติ
    } catch (err) {
      console.error("Upload Error:", err);
      toast.error(err.response?.data?.message || "Failed to submit payment");
    } finally {
      setLoading(false);
    }
  };

  if (!bagItems || bagItems.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="flex flex-col items-center justify-center py-40">
          <p className="text-[10px] uppercase tracking-widest font-bold mb-4 text-gray-400">
            Your bag is empty
          </p>
          <button
            onClick={() => navigate("/")}
            className="border-b border-black text-[10px] uppercase tracking-widest font-bold pb-1"
          >
            Go Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-6xl mx-auto px-8 py-16 grid grid-cols-1 md:grid-cols-2 gap-20">
        {/* Left Side: Order Summary */}
        <div className="space-y-12">
          <div>
            <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 border-b pb-4">
              1. Order Summary
            </h2>
            <div className="space-y-4">
              {bagItems.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    {item.stone_name} x {item.quantity}
                  </span>
                  <span className="font-medium">
                    ฿{(Number(item.price) * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
              <div className="border-t pt-4 flex justify-between font-bold text-lg">
                <span className="uppercase tracking-widest text-xs">Total</span>
                <span>฿{totalPrice.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-6 border-b pb-4">
              2. Shipping Address
            </h2>
            <div className="text-sm text-gray-600 leading-relaxed">
              <p className="font-bold text-black uppercase text-[10px] mb-1">
                {user?.name || user?.username}
              </p>
              <p>{user?.address || "Thailand"}</p>
              <p className="mt-2 italic text-[10px]">{user?.email}</p>
            </div>
          </div>
        </div>

        {/* Right Side: Bank Transfer & File Upload */}
        <div className="bg-gray-50 p-10 rounded-sm shadow-sm">
          <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 text-center">
            3. Bank Transfer
          </h2>
          <div className="mb-8 text-center space-y-2">
            <p className="text-[10px] text-gray-400 uppercase tracking-widest">
              Transfer to:
            </p>
            <p className="font-serif text-xl text-[#004d3d]">
              Kasikorn Bank (K-Bank)
            </p>
            <p className="text-lg font-bold tracking-widest text-black">
              123-4-56789-0
            </p>
            <p className="text-[10px] uppercase font-bold text-gray-400">
              My Brand Co., Ltd.
            </p>
          </div>

          <div className="space-y-6">
            <div className="border-2 border-dashed border-gray-300 p-8 text-center bg-white rounded-lg hover:border-[#004d3d] transition-all">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                id="slip-upload"
              />
              <label htmlFor="slip-upload" className="cursor-pointer">
                {file ? (
                  <div className="space-y-2">
                    <p className="text-green-600 text-[10px] font-bold uppercase tracking-widest">
                      File Selected ✅
                    </p>
                    <p className="text-xs text-gray-500 truncate max-w-[200px] mx-auto">
                      {file.name}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">
                      Upload Transfer Slip
                    </p>
                    <p className="text-[9px] text-gray-300 italic">
                      JPG, PNG supported
                    </p>
                  </div>
                )}
              </label>
            </div>

            <button
              onClick={handleSubmitPayment}
              disabled={loading}
              className={`w-full py-4 text-[10px] uppercase tracking-[0.4em] font-bold transition-all ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-[#004d3d] text-white hover:bg-[#025939]"
              }`}
            >
              {loading ? "Processing..." : "Confirm Payment ➔"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
