import React from "react";

export default function HeaderNav({
  isLoggedIn,
  isAdmin,
}: {
  isLoggedIn: boolean;
  isAdmin: boolean;
}) {
  return (
    <header className="bg-black text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">GYM MANAGEMENT</h1>
      <nav>
        <ul className="flex gap-6 list-none m-0 p-0">
          <li>
            <a href="#" className="hover:text-blue-400">
              Trang chủ
            </a>
          </li>
          {isLoggedIn && (
            <li>
              <a href="#" className="hover:text-blue-400">
                Lịch tập
              </a>
            </li>
          )}
          {!isLoggedIn && (
            <>
              <li>
                <a href="#" className="hover:text-blue-400">
                  Đăng ký
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400">
                  Đăng nhập
                </a>
              </li>
            </>
          )}
          {isAdmin && (
            <li>
              <a href="#" className="hover:text-blue-400">
                Quản lý Admin
              </a>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}
