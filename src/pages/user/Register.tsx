import React, { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
export default function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Mật khẩu không khớp!");
      return;
    }
    try {
      const newUser = { fullName, email, password, phone: "", role: "user" };
      const res = await fetch("http://localhost:3000/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });
      if (res.ok) {
        const createdUser = await res.json();
        console.log("Đăng ký thành công:", createdUser);
        localStorage.setItem("user", JSON.stringify(createdUser));
        navigate("/");
      } else {
        alert("Đăng ký thất bại!");
      }
    } catch (err) {
      console.error("Lỗi khi đăng ký:", err);
      alert("Có lỗi xảy ra, vui lòng thử lại!");
    }
  };
  return (
    <div className="flex h-screen justify-center items-center bg-gray-100">
      {" "}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-md w-96 flex flex-col"
      >
        {" "}
        <h2 className="text-center text-2xl font-bold mb-6 text-gray-700">
          {" "}
          Đăng ký{" "}
        </h2>{" "}
        <label className="mb-1 text-sm text-gray-600">Họ tên</label>{" "}
        <input
          type="text"
          placeholder="Nhập họ tên"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
          className="p-2 mb-4 border border-gray-300 rounded focus:ring-2 focus:ring-blue-400"
        />{" "}
        <label className="mb-1 text-sm text-gray-600">Email</label>{" "}
        <input
          type="email"
          placeholder="Nhập email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="p-2 mb-4 border border-gray-300 rounded focus:ring-2 focus:ring-blue-400"
        />{" "}
        <label className="mb-1 text-sm text-gray-600">Mật khẩu</label>{" "}
        <input
          type="password"
          placeholder="Nhập mật khẩu"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="p-2 mb-4 border border-gray-300 rounded focus:ring-2 focus:ring-blue-400"
        />{" "}
        <label className="mb-1 text-sm text-gray-600">Xác nhận mật khẩu</label>{" "}
        <input
          type="password"
          placeholder="Nhập lại mật khẩu"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          className="p-2 mb-4 border border-gray-300 rounded focus:ring-2 focus:ring-blue-400"
        />{" "}
        <button
          type="submit"
          className="bg-blue-500 text-white py-2 rounded font-semibold hover:bg-blue-600 transition"
        >
          {" "}
          Đăng ký{" "}
        </button>{" "}
        <p className="text-center text-sm text-gray-600 mt-4">
          {" "}
          Đã có tài khoản?{" "}
          <a href="/login" className="text-blue-500 font-medium">
            {" "}
            Đăng nhập ngay{" "}
          </a>{" "}
        </p>{" "}
      </form>{" "}
    </div>
  );
}
