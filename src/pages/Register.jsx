import React from "react";
import Navbar from "../components/Navbar";
import { registerSchema } from "../validation/shema"; // ตรวจสอบตัวสะกดชื่อไฟล์ด้วยนะ
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function RegisterForm() {
  const navigate = useNavigate();

  const { formState, register, handleSubmit } = useForm({
    resolver: zodResolver(registerSchema),
    mode: "onSubmit",
    defaultValues: {
      email: "",
      username: "",
      birth_date: "",
      password: "",
      confirmPassword: "",
    },
  });

  const { errors } = formState;

  // ✅ 1. ฟังก์ชันเมื่อข้อมูลถูกต้อง (ส่งไป Backend)
  const onSubmit = async (data) => {
    try {
      const resp = await axios.post(
        "http://localhost:9001/api/auth/register",
        data,
      );
      toast.success(resp.data.message || "Register Success! 🎉");
      document.getElementById("register_success_modal").showModal();
    } catch (err) {
      const errMsg = err.response?.data?.message || "Register Failed";
      toast.error(errMsg);
    }
  };

  // ✅ 2. ฟังก์ชันเมื่อข้อมูลไม่ครบ (ให้ Toast เด้งเตือนทันที)
  const onInvalid = (errors) => {
    // ดึง Error ข้อความแรกที่เจอมาโชว์ใน Toast
    const errorMessages = Object.values(errors);
    if (errorMessages.length > 0) {
      toast.warn(errorMessages[0].message);
    }
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-[#f2edd5]">
      <Navbar />

      <div className="flex flex-1 overflow-hidden">
        <div className="hidden md:block md:w-1/2 h-full">
          <img
            src="https://i.pinimg.com/736x/4c/67/8c/4c678c18979bef8bb26581f66e1f8773.jpg"
            className="w-full h-full object-cover"
            alt="Jewelry Crystals"
          />
        </div>

        <div className="w-full md:w-1/2 flex items-center justify-center p-8 overflow-y-auto">
          <div className="w-full max-w-sm">
            <h2 className="text-4xl text-center mb-10 font-serif text-[#004d3d] uppercase font-bold tracking-widest">
              Register
            </h2>

            {/* ✅ 3. ใส่ onSubmit และ onInvalid เข้าไปใน handleSubmit */}
            <form
              onSubmit={handleSubmit(onSubmit, onInvalid)}
              className="space-y-8"
            >
              {/* Email */}
              <div className="relative border-b border-black">
                <input
                  type="text"
                  {...register("email")}
                  placeholder="Email Address"
                  className="w-full py-2 bg-transparent outline-none placeholder:text-gray-400 font-serif"
                />
                {errors.email && (
                  <p className="text-[10px] text-red-600 absolute -bottom-5">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Username */}
              <div className="relative border-b border-black">
                <input
                  type="text"
                  {...register("username")}
                  placeholder="Username"
                  className="w-full py-2 bg-transparent outline-none placeholder:text-gray-400 font-serif"
                />
                {errors.username && (
                  <p className="text-[10px] text-red-600 absolute -bottom-5">
                    {errors.username.message}
                  </p>
                )}
              </div>

              {/* Birthday */}
              <div className="relative border-b border-black">
                <input
                  type="date"
                  {...register("birth_date")}
                  className="w-full py-2 bg-transparent outline-none text-gray-500 font-serif"
                />
                {errors.birth_date && (
                  <p className="text-[10px] text-red-600 absolute -bottom-5">
                    {errors.birth_date.message}
                  </p>
                )}
              </div>

              {/* Password */}
              <div className="relative border-b border-black">
                <input
                  type="password"
                  {...register("password")}
                  placeholder="Password"
                  className="w-full py-2 bg-transparent outline-none placeholder:text-gray-400 font-serif"
                />
                {errors.password && (
                  <p className="text-[10px] text-red-600 absolute -bottom-5">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div className="relative border-b border-black">
                <input
                  type="password"
                  {...register("confirmPassword")}
                  placeholder="Confirm Password"
                  className="w-full py-2 bg-transparent outline-none placeholder:text-gray-400 font-serif"
                />
                {errors.confirmPassword && (
                  <p className="text-[10px] text-red-600 absolute -bottom-5">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              <div>
                <span
                  onClick={() => navigate("/login")}
                  className="text-sm font-serif text-[#004d3d] hover:underline cursor-pointer"
                >
                  Already have an account ?
                </span>
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  className="w-full bg-[#004d3d] font-serif text-white py-4 rounded-full hover:opacity-90 transition-all text-lg tracking-widest uppercase"
                >
                  Register
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <dialog id="register_success_modal" className="modal">
        <div className="modal-box bg-[#f2edd5] border-2 border-[#004d3d]">
          <h3 className="font-bold text-2xl text-[#004d3d] font-serif">
            สำเร็จ! 🎉
          </h3>
          <p className="py-4 text-[#004d3d] font-serif text-lg">
            สมัครสมาชิกเรียบร้อยแล้วค่ะ
          </p>
          <div className="modal-action">
            <button
              className="btn bg-[#004d3d] text-white hover:bg-[#037a4e] border-none px-8 rounded-full"
              onClick={() => navigate("/login")}
            >
              ไปหน้า Log in
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}

export default RegisterForm;
