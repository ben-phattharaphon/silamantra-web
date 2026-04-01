import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import useUserStore from "../stores/userStore";
import { useBagStore } from "../stores/useBagStore"; // ✅ 1. เพิ่มการ Import นี้
import { toast } from "react-toastify";

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout } = useUserStore();
  const clearBag = useBagStore((state) => state.clearBag); // ✅ 2. ดึงฟังก์ชันล้างตะกร้ามาใช้

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || user?.username || "",
    birthday: user?.birthday || "",
    address: user?.address || "Thailand",
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      useUserStore.setState({ user: { ...user, ...formData } });
      setIsEditing(false);
      toast.success("Profile updated successfully ✨");
    } catch (err) {
      toast.error("Failed to update profile");
    }
  };

  // ✅ 3. ปรับฟังก์ชัน Logout ให้ล้างตะกร้าด้วย
  const handleLogout = () => {
    logout(); // ล้างข้อมูล User
    clearBag(); // ล้างตะกร้าให้เป็น 0
    toast.info("Logged out successfully");
    navigate("/"); // หรือ "/login" ตามที่ต้องการ
  };

  if (!user) return <div className="text-center py-20">Please Login</div>;

  // (ลบส่วน const ProfilePage = () => { ... } ที่ซ้อนกันออกไปเลยครับ)

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="max-w-4xl mx-auto px-8 py-16">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-3xl font-serif text-black uppercase tracking-wider">
            Hi {isEditing ? formData.name : user.name || user.username}
          </h1>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="text-[10px] uppercase tracking-widest font-bold border-b border-black pb-1 hover:opacity-50 transition-all"
            >
              Edit Profile
            </button>
          )}
        </div>

        {/* Tab Menu */}
        <div className="flex gap-12 border-b border-gray-200 mb-12 text-[10px] uppercase tracking-[0.2em] font-bold">
          <button className="pb-4 border-b-2 border-black">
            Account Details
          </button>
          <button className="pb-4 text-gray-400">Order History</button>
        </div>

        <div className="space-y-12 text-sm">
          {/* Account Role */}
          {/* <div className="flex items-start">
            <label className="w-48 text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold pt-1">
              Account Role
            </label>
            <div className="flex-1">
              <span
                className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest ${
                  user.role === "admin"
                    ? "bg-red-100 text-red-600"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {user.role}
              </span>
            </div>
          </div> */}

          <hr className="border-gray-100" />

          {/* Profile Name & Email */}
          <div className="flex items-start">
            <label className="w-48 text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold pt-1">
              Profile
            </label>
            <div className="flex-1 space-y-3">
              {isEditing ? (
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full border-b border-gray-300 py-1 focus:outline-none focus:border-black"
                />
              ) : (
                <p className="font-medium">{user.name || user.username}</p>
              )}
              <p className="text-gray-400 italic text-xs">
                {user.email} (Email cannot be changed)
              </p>
            </div>
          </div>

          {/* {/* {user.role === "admin" && (
            <>
              <hr className="border-gray-100" />
              <div className="flex items-start">
                <label className="w-48 text-[10px] uppercase tracking-[0.2em] text-red-500 font-bold pt-1">
                  Admin Panel
                </label>
                <div className="flex-1">
                  <Link
                    to="/admin/payment"
                    className="inline-block border border-red-500 text-red-500 px-6 py-2 text-[9px] uppercase tracking-widest font-bold hover:bg-red-500 hover:text-white transition-all"
                  >
                    Verify Payments ➔
                  </Link>
                </div>
              </div>
            </> */}
          {/* )} */}

          <hr className="border-gray-100" />

          {/* Birthday & Address (ใส่โค้ดเดิมของคุณต่อได้เลยครับ...) */}
          <div className="flex items-start">
            <label className="w-48 text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold pt-1">
              Address
            </label>
            <div className="flex-1">
              {isEditing ? (
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full border border-gray-200 p-3 rounded-lg"
                  rows="3"
                />
              ) : (
                <p>{user.address || "Thailand"}</p>
              )}
            </div>
          </div>

          <hr className="border-gray-100" />
        </div>

        {/* Control Buttons Area */}
        <div className="mt-20 flex flex-col items-center gap-6">
          {isEditing ? (
            <div className="flex gap-4">
              <button
                onClick={handleSave}
                className="bg-black text-white px-12 py-3 text-[10px] uppercase tracking-[0.3em] font-bold"
              >
                Save Changes
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="bg-gray-100 text-black px-12 py-3 text-[10px] uppercase tracking-[0.3em] font-bold"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={handleLogout} // ✅ เรียกฟังก์ชันที่รวม logout + clearBag
              className="bg-[#dcdcdc] text-black px-12 py-3 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-black hover:text-white transition-all duration-300"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
