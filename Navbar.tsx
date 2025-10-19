import { SignOutButton } from "../SignOutButton";

interface NavbarProps {
  currentPage: "home" | "dashboard";
  setCurrentPage: (page: "home" | "dashboard") => void;
}

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  return (
    <nav className="bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-rose-700">
              🚨 Women Safety Alert
            </h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setCurrentPage("home")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                currentPage === "home"
                  ? "bg-rose-700 text-white"
                  : "text-rose-700 hover:bg-rose-50"
              }`}
            >
              🏠 Home
            </button>
            <button
              onClick={() => setCurrentPage("dashboard")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                currentPage === "dashboard"
                  ? "bg-rose-700 text-white"
                  : "text-rose-700 hover:bg-rose-50"
              }`}
            >
              📊 Dashboard
            </button>
            <SignOutButton />
          </div>
        </div>
      </div>
    </nav>
  );
}
