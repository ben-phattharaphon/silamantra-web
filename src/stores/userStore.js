import { createJSONStorage, persist } from "zustand/middleware";
import { mainApi } from "../api/mainApi";
import { create } from "zustand";

const useUserStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: "",
      login: async (body) => {
        const rs = await mainApi.post("/auth/login", body); //ส่ง body user ไปที่หลังบ้าน

        // เก็บ Token แยกออกมาเพื่อดึงใช้ได้ง่ายๆ
        if (rs.data && rs.data.token) {
          localStorage.setItem("token", rs.data.token);
        }

        set({ token: rs.data.token, user: rs.data.user });
        return rs.data; // คืนค่า data กลับไปให้หน้า Login
      },
      logout: () => {
        localStorage.removeItem("token"); // ลบออกตอน logout
        set({ token: "", user: null });
      },
    }),
    {
      name: "authState",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export default useUserStore;
