import { BrowserRouter as Router,Route,Routes } from "react-router-dom";
import Login from "../pages/Login";
import Header from "../components/Footer";
import CrearCuenta from "../pages/CrearCuenta";
import App from "../App";
function Routing() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/header" element={<Header />} />
                <Route path="/inicio" element={<App />} />
                <Route path="/registro" element={<CrearCuenta />} />
            </Routes>
        </Router>
    )
}
export default Routing
