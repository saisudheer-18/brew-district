import { Outlet } from 'react-router-dom';

export default function EmptyLayout() {
  return (
    <div className="min-h-screen bg-[#fff7f0] flex items-center justify-center p-4">
      <Outlet />
    </div>
  );
}
