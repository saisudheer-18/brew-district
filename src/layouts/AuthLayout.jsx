import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-[#fff7f0] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-md rounded-[2rem] bg-white p-8 shadow-soft">
        <Outlet />
      </div>
    </div>
  );
}
