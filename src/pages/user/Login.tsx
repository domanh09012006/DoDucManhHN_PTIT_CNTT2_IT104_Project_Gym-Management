import React, { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const res = await fetch(
        `http://localhost:3001/users?email=${email}&password=${password}`
      );
      const data = await res.json();

      if (data.length > 0) {
        const user = data[0];
        console.log("Đăng nhập thành công:", user);
        localStorage.setItem("user", JSON.stringify(user));
        navigate("/");
      } else {
        alert("Sai email hoặc mật khẩu!");
      }
    } catch (err) {
      console.error("Lỗi khi đăng nhập:", err);
      alert("Có lỗi xảy ra, vui lòng thử lại!");
    }
  };

  return (
    <div className="flex h-screen justify-center items-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-md w-80 flex flex-col"
      >
        <h2 className="text-center text-2xl font-bold mb-6 text-gray-700">
          Đăng nhập
        </h2>

        <label className="mb-1 text-sm text-gray-600">Email</label>
        <input
          type="email"
          placeholder="Nhập email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="p-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <label className="mb-1 text-sm text-gray-600">Mật khẩu</label>
        <input
          type="password"
          placeholder="Nhập mật khẩu"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="p-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          type="submit"
          className="bg-blue-500 text-white py-2 rounded font-semibold hover:bg-blue-600 transition"
        >
          Đăng nhập
        </button>

        <p className="text-center text-sm text-gray-600 mt-4">
          Chưa có tài khoản?{" "}
          <a href="/register" className="text-blue-500 font-medium">
            Đăng ký ngay
          </a>
        </p>
      </form>
    </div>
  );
}
