import React, { useEffect, useState } from "react";
import { mainApi } from "../api/mainApi";
import { toast } from "react-toastify";

function AdminPayment() {
  const [payments, setPayments] = useState([]);

  // 1. ดึงข้อมูลรายการรอตรวจ
  const fetchPayments = async () => {
    try {
      const rs = await mainApi.get("/admin/payments/pending");
      setPayments(rs.data.result);
    } catch (err) {
      toast.error("ดึงข้อมูลไม่สำเร็จ");
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  // 2. ฟังก์ชันกดยืนยัน (Approve / Reject)
  const handleAction = async (paymentId, orderId, isApproved) => {
    try {
      await mainApi.patch(`/admin/payments/${paymentId}/approve`, {
        orderId,
        isApproved,
      });
      toast.success(isApproved ? "อนุมัติเรียบร้อย" : "ปฏิเสธเรียบร้อย");
      fetchPayments(); // ดึงข้อมูลใหม่
    } catch (err) {
      toast.error("ทำรายการไม่สำเร็จ");
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-serif mb-6 text-[#004d3d]">
        Admin: Check Payment Slip
      </h1>
      <table className="w-full border-collapse bg-white shadow-sm">
        <thead>
          <tr className="bg-[#f3f0e3] text-left">
            <th className="p-4">User</th>
            <th className="p-4">ยอดเงิน</th>
            <th className="p-4">สลิป</th>
            <th className="p-4">จัดการ</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((item) => (
            <tr key={item.id} className="border-b">
              <td className="p-4">{item.user.username}</td>
              <td className="p-4">{item.order.total_price}฿</td>
              <td className="p-4">
                {/* 🟢 แสดงรูปสลิปจาก Cloudinary */}
                <a href={item.payment_slip} target="_blank" rel="noreferrer">
                  <img
                    src={item.payment_slip}
                    className="w-20 h-20 object-cover border"
                    alt="slip"
                  />
                </a>
              </td>
              <td className="p-4 space-x-2">
                <button
                  onClick={() => handleAction(item.id, item.orderId, true)}
                  className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
                >
                  {" "}
                  Approve{" "}
                </button>
                <button
                  onClick={() => handleAction(item.id, item.orderId, false)}
                  className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
                >
                  {" "}
                  Reject{" "}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminPayment;
