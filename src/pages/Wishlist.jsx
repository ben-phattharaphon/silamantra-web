import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { mainApi } from "../api/mainApi";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import useUserStore from "../stores/userStore";

const Wishlist = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate(); // ✅ ประกาศใช้คนขับรถ
  const user = useUserStore((state) => state.user); // ✅ เช็กว่ามี user ไหม (หรือใช้ token ก็ได้)

  const fetchWishlist = async () => {
    // ✅ 1. ดักตั้งแต่เริ่มโหลดหน้า: ถ้าไม่มี User ให้เด้งไป Login ทันที
    if (!user) {
      toast.warn("Please login to see your wishlist");
      navigate("/login");
      return;
    }

    try {
      const rs = await mainApi.get("/wishlist");
      setItems(rs.data.result);
    } catch (err) {
      // ถ้า Error เพราะ Token หมดอายุ (401) ก็ให้เด้งไป Login เช่นกัน
      if (err.response?.status === 401) {
        navigate("/login");
      }
      toast.error("Failed to fetch wishlist");
    } finally {
      setLoading(false);
    }
  };

  const removeItem = async (id) => {
    try {
      await mainApi.delete(`/wishlist/${id}`);
      setItems(items.filter((item) => item.id !== id));
      toast.success("Removed from wishlist");
    } catch (err) {
      toast.error("Failed to remove item");
    }
  };

  useEffect(() => {
    // เช็กตั้งแต่เข้าหน้า ถ้าไม่มี user ให้แจ้งเตือนแล้วเด้งออก
    if (!user) {
      toast.warn("Please login to see your wishlist", {
        position: "top-right",
        autoClose: 2000, // ให้เวลา toast แสดงตัวนิดนึง
      });
      navigate("/login");
    } else {
      fetchWishlist();
    }
  }, [user, navigate]); // ทำงานทุกครั้งที่เข้าหน้า หรือสถานะ user เปลี่ยน

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-6xl mx-auto px-8 py-16">
        <h1 className="text-3xl font-serif text-black uppercase tracking-widest mb-12 text-center">
          My Wishlist
        </h1>

        {loading ? (
          <p className="text-center font-serif">Loading...</p>
        ) : items.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 font-serif mb-8 text-sm uppercase tracking-widest">
              Your wishlist is empty
            </p>
            <Link
              to="/mainshop"
              className="bg-black text-white px-8 py-3 text-[10px] uppercase tracking-[0.2em] font-bold"
            >
              Shop Now
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {items.map((item) => (
              <div key={item.id} className="group relative">
                <Link to={`/productdetail/${item.stone.id}`}>
                  <div className="aspect-[3/4] overflow-hidden bg-gray-100 mb-4">
                    <img
                      src={item.stone.image_url}
                      alt={item.stone.stone_name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="text-[10px] uppercase tracking-widest font-bold mb-1">
                    {item.stone.stone_name}
                  </h3>
                  <p className="text-gray-500 text-xs italic mb-4">
                    ฿{item.stone.price}
                  </p>
                </Link>

                <button
                  onClick={() => removeItem(item.id)}
                  className="w-full border border-gray-200 py-2 text-[8px] uppercase tracking-[0.2em] font-bold hover:bg-black hover:text-white transition-all"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
