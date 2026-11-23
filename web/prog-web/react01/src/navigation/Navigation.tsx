import {BrowserRouter, Link, Route, Routes} from "react-router-dom";
import Home from "./Home.tsx";
import Contact from "./Contact.tsx";
import Form3 from "./Form3.tsx";



export default function Navigation() {
    return (
        <div>
            <nav
                style={{
                    gap: "1rem",
                    display: "flex",
                    flexDirection: "row",
                    backgroundColor: "#ddd",
                    padding: "1rem",
                }}
            >
                <Link to="/">Home</Link>
                <Link to="/contact">Contact</Link>
                <Link to="/form3">Form3</Link>

            </nav>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/contact/:name?" element={<Contact />} />
                <Route path="/form3/" element={<Form3 />} />
            </Routes>
        </div>
    );
}