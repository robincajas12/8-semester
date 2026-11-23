import { useState, type FormEvent } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

type ContactState = {
    message?: string;
} | null;

export default function Contact() {
    const { name } = useParams<{ name?: string }>();
    const location = useLocation();
    const navigate = useNavigate();
    const [valor, setValor] = useState<string>("");

    const state = location.state as ContactState;

    function handleReturn(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        navigate(`/?q=${(valor)}`);
    }

    return (
        <>
            <h1>CONTACT</h1>
            {state?.message && <p>Mensaje: {state.message}</p>}
            {name && <p>Contacto: {name}</p>}
            <form onSubmit={handleReturn}>
                <input
                    type="text"
                    value={valor}
                    onChange={(e) => setValor(e.target.value)}
                    placeholder="Valor para ?q="
                />
                <button type="submit">regresar</button>
            </form>
        </>
    );
}