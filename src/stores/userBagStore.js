import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useBagStore = create(
  persist(
    (set, get) => ({
      bagItems: [], // รายการสินค้าในถุง

      // ฟังก์ชันเพิ่มสินค้า
      addToBag: (product, quantity) => {
        const { bagItems } = get(); //ดูว่ามีอะไรอยู่ใน bag แล้วบ้าง
        const exist = bagItems.find((item) => item.id === product.id); //check สินค้าว่ามีอยู่แล้วยัง

        if (exist) {
          const newQuantity = exist.quantity + quantity;

          // ถ้าสินค้าน้อยกว่าเท่ากับ 0 ให้ลบสินค้าชิ้นนั้นออกจากตะกร้าเลย
          if (newQuantity <= 0) {
            set({
              bagItems: bagItems.filter((item) => item.id !== product.id),
            });
          } else {
            // ถ้ามากกว่า 0 
            set({
              bagItems: bagItems.map((item) => //mapไล่ดูหินทุกก้อน
                item.id === product.id
                  ? { ...item, quantity: newQuantity }
                  : item,
              ),
            });
          }
        } else {
          // ถ้าเป็นหินอันใหม่ ไม่เคยเพิ่มมาก่อน
          if (quantity > 0) {
            set({ bagItems: [...bagItems, { ...product, quantity }] });
          }
        }
      },

      // ล้างตะกร้า 
      clearBag: () => set({ bagItems: [] }),
    }),
    {
      name: "silamantra-bag", // ชื่อ Key ใน LocalStorage
    },
  ),
);
