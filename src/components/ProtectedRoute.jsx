import { Navigate } from "react-router-dom";
import useUserStore from "../stores/userStore";

const ProtectedRoute = ({ children }) => {
  const user = useUserStore((state) => state.user);

  // ถ้าไม่มี user (ยังไม่ได้ Login) ให้ดีดไปหน้า Login ทันที
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // ถ้า Login แล้ว ให้แสดงผลหน้าที่ต้องการได้ปกติ
  return children;
};

export default ProtectedRoute;
