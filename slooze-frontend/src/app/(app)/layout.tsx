import Sidebar from '../../components/Sidebar';
import CartDrawer from '../../components/CartDrawer';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-screen">
        <main className="flex-1 p-8 overflow-y-auto">
          {children}
        </main>
        <CartDrawer />
      </div>
    </div>
  );
}
