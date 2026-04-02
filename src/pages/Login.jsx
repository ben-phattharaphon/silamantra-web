import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import { useNavigate, useLocation } from "react-router-dom";
import useUserStore from "../stores/userStore";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../validation/schema";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const loginAction = useUserStore((state) => state.login);

  useEffect(() => {
    const origin = location.state?.from; //เช็คว่าไม่มีการดีดเข้าจากหน้าอื่น

    const isLoggingOut = localStorage.getItem("logging_out"); //เช็คว่าตั้งใจออกหรือเปล่า

    if (isLoggingOut) {
      // ถ้า logout จริงๆ ให้ลบ flag ทิ้งแล้วไม่ต้องทำอะไรต่อ
      localStorage.removeItem("logging_out");
      return;
    }

    // 2. ไม่ได้ logout แต่จะเข้านี้ โชว์ Toast เลย
    if (origin === "wishlist") {
      toast.warn("Please login to see your wishlist", {
        toastId: "auth-denied",
      });
    } else if (origin === "profile") {
      toast.warn("Please login to view your profile", {
        toastId: "auth-denied",
      });
    } else if (origin === "checkout") {
      toast.warn("Please login to view your bag", { toastId: "auth-denied" });
    }

    window.history.replaceState({}, document.title); //ลบป้ายที่แจ้งเตือนมา
  }, [location]);

  const { handleSubmit, register, formState } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "onSubmit",
  });

  const { isSubmitting, errors } = formState;

  //เช็คว่ากรอกถูกไหม
  const onInvalid = (errors) => {
    const errorKeys = Object.keys(errors);
    if (errorKeys.length > 0) {
      toast.warn(errors[errorKeys[0]].message);
    }
  };

  const onSubmit = async (data) => {
    try {
      await loginAction(data);
      toast.success("Login Success! ✨");
      navigate("/", { replace: true }); //ลบประวัติไม่ให้กดปุ่มกลับมาหน้า Login ได้อีก
    } catch (err) {
      const errMsg = err.response?.data?.message || "Something went wrong";
      toast.error(errMsg);
    }
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <div className="sticky top-0 z-50 bg-[#f3f0e3] border-b border-gray-200">
        <Navbar />
      </div>

      <div className="flex flex-1 overflow-hidden">
        <div className="hidden md:block md:w-1/2 h-full">
          <img
            src="https://i.pinimg.com/736x/0f/9e/1c/0f9e1ce6846e156de7ddb27ab428b558.jpg"
            className="w-full h-full object-cover"
            alt="Jewelry Crystals"
          />
        </div>

        <div className="w-full md:w-1/2 flex items-center justify-center bg-[#f2edd5] px-8 lg:px-8 ">
          <div className="w-full max-w-sm">
            <h2 className="text-4xl text-center mb-12 font-serif text-[#004d3d] uppercase font-bold">
              Login
            </h2>

            <form
              onSubmit={handleSubmit(onSubmit, onInvalid)}
              className="space-y-12"
            >
              <div className="relative border-b border-black">
                <input
                  {...register("email")}
                  type="text"
                  placeholder="Email Address"
                  className="w-full py-3 bg-transparent outline-none placeholder:text-gray-400 font-serif"
                />
                {errors.email && (
                  <p className="text-red-500 text-[10px] absolute -bottom-5">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className="relative border-b border-black">
                <input
                  {...register("password")}
                  type="password"
                  placeholder="Password"
                  className="w-full py-3 bg-transparent outline-none placeholder:text-gray-400 font-serif"
                />
                {errors.password && (
                  <p className="text-red-500 text-[10px] absolute -bottom-5">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div>
                <span
                  onClick={() => navigate("/register")}
                  className="text-sm font-serif text-[#004d3d] hover:underline cursor-pointer"
                >
                  Do not have an account?
                </span>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="flex-1 text-xl bg-[#004d3d] font-serif text-white py-4 rounded-full hover:opacity-90 transition-all disabled:bg-gray-400"
                >
                  {isSubmitting ? "Loading..." : "Log in"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
