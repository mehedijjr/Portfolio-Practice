import { Outlet } from "react-router-dom";
import { NavBar } from "./components/NavBar";
import { Footer } from "./components/Footer";


export const App = () => {
  return (
    <div className="">
      <div className="min-h-screen overflow-hidden bg-black text-white">
        <NavBar />
        <main className="my-4">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
};
