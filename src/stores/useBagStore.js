import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useBagStore = create(
  persist(
    (set, get) => ({
      bagItems: [], // รายการสินค้าในถุง

      // ฟังก์ชันเพิ่มสินค้า
      addToBag: (product, quantity) => {
        const { bagItems } = get(); // ตรวจสอบชื่อตัวแปรใน store ของคุณว่า cartItems หรือ bagItems
        const exist = bagItems.find((item) => item.id === product.id);

        if (exist) {
          const newQuantity = exist.quantity + quantity;

          // เงื่อนไข: ถ้าจำนวนใหม่น้อยกว่าหรือเท่ากับ 0 ให้ลบสินค้าชิ้นนั้นออกจากตะกร้าเลย
          if (newQuantity <= 0) {
            set({
              bagItems: bagItems.filter((item) => item.id !== product.id),
            });
          } else {
            // ถ้ามากกว่า 0 ก็อัปเดตจำนวนตามปกติ
            set({
              bagItems: bagItems.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: newQuantity }
                  : item,
              ),
            });
          }
        } else {
          // ถ้ายังไม่มีสินค้าในตะกร้าและเป็นการเพิ่ม (quantity > 0)
          if (quantity > 0) {
            set({ bagItems: [...bagItems, { ...product, quantity }] });
          }
        }
      },

      // ฟังก์ชันล้างตะกร้า (ใช้ตอนจ่ายเงินเสร็จ)
      clearBag: () => set({ bagItems: [] }),
    }),
    {
      name: "silamantra-bag", // ชื่อ Key ใน LocalStorage
    },
  ),
);
