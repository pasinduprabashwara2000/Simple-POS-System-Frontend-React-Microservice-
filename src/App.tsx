import { BrowserRouter, Route, Routes } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import CustomerManagement from "./pages/CustomerManagement";

function App() {
    return (
      <BrowserRouter>
          <div>
            <Sidebar />
              <div>

              <Navbar />

              <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/customer" element={<CustomerManagement />} />
              </Routes>

              </div>

          </div>
      </BrowserRouter>
    )
}

export default App



