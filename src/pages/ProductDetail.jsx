import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";
import { useBagStore } from "../stores/userBagStore";
import { Heart } from "lucide-react";

const ProductDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [stone, setStone] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const token = localStorage.getItem("token");

  const addToBag = useBagStore((state) => state.addToBag);

  const handleIncrease = () => setQuantity((prev) => prev + 1);
  const handleDecrease = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAddClick = () => {
    // console.log("ส่งTokenมาก่อนจย้า", token);
    if (!token) {
      toast.warn("กรุณาเข้าสู่ระบบก่อนเลือกสินค้าถุงนะคะ 🔮", {
        position: "top-center",
      });
      return; // หยุดการทำงาน ไม่ให้เพิ่มของลงถุง
    }

    addToBag(stone, quantity);
    toast.success(`เพิ่ม ${stone.stone_name} ลงถุง ${quantity} ชิ้นแล้ว ✨`, {
      position: "top-center",
      autoClose: 2000,
    });
  };

  const toggleWishlist = async (e) => {
    if (e) e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        toast.warn("กรุณาเข้าสู่ระบบก่อนกดหัวใจนะคะ 🔮", {
          position: "top-center",
        });
        return;
      }

      if (!stone || !stone.id) {
        toast.error("ไม่พบข้อมูลสินค้าชิ้นนี้");
        return;
      }

      const response = await axios.post(
        "http://localhost:9001/api/wishlist",
        { stoneId: stone.id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      // ตรวจสอบความสำเร็จจาก Backend
      if (
        response.status === 200 ||
        response.status === 201 ||
        response.data.success
      ) {
        const nextFavoriteStatus = !isFavorite;
        setIsFavorite(nextFavoriteStatus);

        if (nextFavoriteStatus) {
          toast.success(`เพิ่ม ${stone.stone_name} ในรายการที่ชอบแล้ว! ❤️`, {
            position: "top-center",
            autoClose: 2000,
          });
        } else {
          toast.info("นำออกจากรายการที่ชอบแล้ว", {
            position: "top-center",
            autoClose: 2000,
          });
        }
      }
    } catch (err) {
      console.error("Wishlist Error:", err);

      // ดัก Error 500 (Unique constraint) ที่โชว์ในรูป เพื่อให้ User ไม่ตกใจ
      if (err.response?.status === 500) {
        toast.info("หินก้อนนี้อยู่ในรายการที่ชอบของคุณอยู่แล้วค่ะ ✨", {
          position: "top-center",
        });
        setIsFavorite(true); // ปรับให้หัวใจเป็นสีทึบค้างไว้เลย
      } else {
        const errorMsg =
          err.response?.data?.message || "เกิดข้อผิดพลาดในการอัปเดต Wishlist";
        toast.error(errorMsg);
      }
    }
  };

  useEffect(() => {
    const fetchStoneDetail = async () => {
      try {
        const response = await axios.get(
          `http://localhost:9001/api/stones/${id}`,
        );
        console.log("ข้อมูลหิน " + id + " คือ:", response.data);
        if (response.data.success) {
          setStone(response.data.data);
        }
      } catch (err) {
        console.error("Error fetching stone detail:", err);
        toast.error("ไม่พบข้อมูลสินค้า");
      } finally {
        setLoading(false);
      }
    };
    fetchStoneDetail();
  }, [id]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen animate-pulse text-[#004d3d]">
        Loading Divine Energy...
      </div>
    );
  if (!stone)
    return (
      <div className="text-center py-20">
        <p>Stone not found</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 pt-10">
        <button
          onClick={() => navigate("/mainshop")}
          className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#004d3d]/60 hover:text-[#004d3d] transition-colors group"
        >
          <span className="text-lg transition-transform group-hover:-translate-x-1">
            ←
          </span>
          Back to Shop
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Left: Image Area + Heart Button */}
        <div className="relative bg-[#f9f8f3] rounded-3xl p-10 flex items-center justify-center lg:sticky lg:top-24">
          <button
            onClick={toggleWishlist}
            className="absolute top-6 right-6 z-10 p-3 bg-white rounded-full hover:scale-110 transition-all shadow-md"
          >
            <Heart
              size={24}
              fill={isFavorite ? "#004d3d" : "none"}
              stroke={isFavorite ? "#004d3d" : "#004d3d"}
              className="transition-colors duration-300"
            />
          </button>
          <img
            src={`${stone.image_url}`}
            alt={stone.stone_name}
            className="max-h-125 object-contain shadow-2xl rounded-lg hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Right: Details Area */}
        <div className="flex flex-col gap-6">
          <h1 className="text-4xl font-serif text-[#004d3d] uppercase tracking-wider">
            {stone.stone_name}
          </h1>
          <p className="text-2xl font-bold text-[#004d3d]">
            ฿{Number(stone.price).toLocaleString()}
          </p>

          <div className="border-t border-gray-100 pt-6">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#004d3d] mb-3">
              Meaning & Power
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm">
              {stone.description}
            </p>
          </div>

          <div className="flex flex-col gap-4 mt-8">
            <label className="text-[10px] uppercase font-bold tracking-widest text-[#004d3d]">
              Quantity
            </label>
            <div className="flex items-center gap-6">
              <div className="flex items-center border border-[#004d3d]/20 rounded-full px-4 py-2 bg-white shadow-sm">
                <button
                  onClick={handleDecrease}
                  className="w-8 h-8 flex items-center justify-center text-[#004d3d] hover:bg-[#004d3d]/5 rounded-full text-xl"
                >
                  −
                </button>
                <span className="w-12 text-center font-bold text-[#004d3d] text-lg">
                  {quantity}
                </span>
                <button
                  onClick={handleIncrease}
                  className="w-8 h-8 flex items-center justify-center text-[#004d3d] hover:bg-[#004d3d]/5 rounded-full text-xl"
                >
                  +
                </button>
              </div>
              <div className="text-right flex-1">
                <p className="text-[10px] uppercase text-gray-400 tracking-widest">
                  Total Price
                </p>
                <p className="text-xl font-bold text-[#004d3d]">
                  ฿{(Number(stone.price) * quantity).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="mt-2 flex items-center gap-2">
              <div
                className={`w-2 h-2 rounded-full ${stone.stock_quantity > 0 ? "bg-green-500" : "bg-red-500"}`}
              ></div>
              <p className="text-sm font-medium text-gray-500">
                {stone.stock_quantity > 0
                  ? `In Stock: ${stone.stock_quantity} items`
                  : "Out of Stock"}
              </p>
            </div>

            <button
              className="w-full py-4 mt-4 bg-[#004d3d] text-white rounded-full font-bold uppercase tracking-[0.2em] text-xs hover:bg-[#003d30] transition-all shadow-lg active:scale-95"
              onClick={handleAddClick}
            >
              Add {quantity} to Bag
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
