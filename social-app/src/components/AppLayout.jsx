import Sidebar from "./Sidebar.jsx";

// Layout for every page after login: sidebar on the left, page content on the right.
function AppLayout({ children }) {
  return (
    <div className="mx-auto flex min-h-screen max-w-6xl">
      <Sidebar />
      <main className="flex-1 p-4">{children}</main>
    </div>
  );
}

export default AppLayout;
