import {useState, type FormEvent, useReducer} from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function Home() {
    const [searchParams] = useSearchParams();
    const [valor, setValor] = useState<string>("");
    const navigate = useNavigate();

    const q = searchParams.get("q");
    

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        navigate("/contact", { state: { message: valor } });
    }

    return (
        <>
            <h1>HOME</h1>
            <p>{q ?? "xd"}</p>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={valor}
                    onChange={(e) => setValor(e.target.value)}
                    placeholder="Escribe un mensaje..."
                />
            </form>
        </>
    );
}