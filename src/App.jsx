import React from "react";
import { useState } from "react";
import AppRoutes from "./routes/AppRoutes";
import Navbar from "./components/layout/Navbar";

function App() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        search={search}
        setSearch={setSearch}
        cartCount={cart.length}
      />

      <main className="flex-1 container mx-auto px-4 py-6">
        <AppRoutes
          search={search}
          cart={cart}
          setCart={setCart}
        />
      </main>
    </div>
  );
}

export default App;
