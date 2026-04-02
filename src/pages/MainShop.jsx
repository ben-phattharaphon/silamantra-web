import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";
import { Link } from "react-router";

function MainShop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // --- ดึงข้อมูลจาก API ---
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true); //บอกให้รู้ว่าไม่ได้ค้าง
        const resp = await axios.get("http://localhost:9001/api/stones");
        // console.log("ข้อมูลหิน:", resp.data);
        if (resp.data && resp.data.success) {
          setProducts(resp.data.data);
        } else {
          toast.error("ไม่สามารถโหลดข้อมูลสินค้าได้");
        }
      } catch (err) {
        console.error("Fetch Error:", err);
        toast.error("เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []); //[] ให้ดึงมาแค่รอบเดียว

  // --- filter ข้อมูลตาม Search Term ---
  const filteredProducts = products.filter((item) => {
    // console.log("item", item);
    const searchLower = searchTerm.toLowerCase();
    return (
      item.stone_name?.toLowerCase().includes(searchLower) ||
      item.description?.toLowerCase().includes(searchLower) ||
      item.tags?.toLowerCase().includes(searchLower) ||
      item.category?.toLowerCase().includes(searchLower)
    );
  });

  return (
    <div className="min-h-screen bg-[#f2edd5] flex flex-col">
      <Navbar />

      <div className="max-w-7xl mx-auto px-8 py-12 w-full">
        {/* ส่วนหัวข้อ */}
        <div className="mb-12 text-center md:text-left">
          <h1 className="text-4xl font-serif text-[#004d3d] font-bold uppercase tracking-[0.2em]">
            Stone Collection
          </h1>
          <p className="text-[#025939] opacity-70 font-serif italic mt-2">
            Find the perfect energy for your soul.
          </p>
        </div>

        {/* ส่วน Search Bar */}
        <div className="max-w-xl mx-auto mb-16 px-4">
          <div className="relative group">
            <input
              type="text"
              placeholder="Search by name, power, or category..."
              className="w-full py-4 px-8 pr-14 rounded-full border border-[#004d3d]/10 bg-white/80 backdrop-blur-md text-[#004d3d] placeholder:text-[#004d3d]/30 focus:outline-none focus:ring-2 focus:ring-[#004d3d]/20 focus:border-[#004d3d] transition-all shadow-sm hover:shadow-md"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="absolute right-6 top-1/2 -translate-y-1/2 text-[#004d3d]/40 group-focus-within:text-[#004d3d] transition-colors">
              <svg
                xmlns="http://www.w3.org"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>
          {searchTerm && (
            <p className="text-center mt-4 text-[10px] uppercase tracking-widest text-[#004d3d]/50">
              Showing results for: "{searchTerm}"
            </p>
          )}
        </div>

        {/* ส่วนแสดงผล (Loading / Grid / Empty) */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#004d3d]"></div>
          </div>
        ) : (
          <>
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                {filteredProducts.map((item) => (
                  <div
                    key={item.id}
                    className="group flex flex-col bg-white/60 backdrop-blur-sm p-5 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 border border-white/40 hover:border-[#004d3d]/20"
                  >
                    {/* Image Area */}
                    <div className="aspect-4/5 overflow-hidden rounded-2xl mb-6 bg-[#e5dfc5] relative">
                      <img
                        src={item.image_url}
                        alt={item.stone_name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                      />
                      <div className="absolute top-3 left-3">
                        <p className="text-[9px] text-white font-bold tracking-[0.15em] uppercase bg-[#004d3d]/80 backdrop-blur-sm px-3 py-1.5 rounded-full">
                          {item.category || "Divine"}
                        </p>
                      </div>
                    </div>

                    {/* Content Area */}
                    <div className="flex-1 space-y-3">
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-serif text-xl text-[#004d3d] font-bold leading-tight">
                          {item.stone_name}
                        </h3>
                        <p className="text-[#004d3d] font-bold text-lg whitespace-nowrap">
                          ฿{Number(item.price).toLocaleString()}
                        </p>
                      </div>
                      <p className="text-xs text-gray-500 line-clamp-2 font-light leading-relaxed min-h-[2.5rem]">
                        {item.description}
                      </p>
                    </div>

                    {/* Button */}
                    <Link
                      to={`/productdetail/${item.id}`}
                      className="flex items-center justify-center w-full mt-8 py-3.5 bg-transparent border border-[#004d3d] text-[#004d3d] rounded-full hover:bg-[#004d3d] hover:text-white transition-all duration-300 text-[10px] font-bold uppercase tracking-[0.2em] no-underline active:scale-95"
                    >
                      View Details
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              /* กรณีค้นหาแล้วไม่เจอ */
              <div className="text-center py-32 space-y-4">
                <div className="text-5xl">✨</div>
                <p className="text-xl font-serif text-[#004d3d]/40 italic">
                  No divine stones match your search.
                </p>
                <button
                  onClick={() => setSearchTerm("")}
                  className="text-xs uppercase tracking-widest text-[#004d3d] underline underline-offset-4 font-bold"
                >
                  Clear Search
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default MainShop;
