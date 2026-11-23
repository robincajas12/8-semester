import {useLocation, useNavigate, useParams} from "react-router-dom";
import {type FormEvent, useEffect, useState} from "react";
import axios from "axios";
type ContactState = {
    message?: string;
} | null;

export type Persona = {
    message: string;
    age: number;

}

export default  function Form3(){
    const myPromise = new Promise((resolve, reject) => {
        setTimeout(()=> resolve("UwU"), 1000)
    });


    const { name } = useParams<{ name?: string }>();

    const location = useLocation();
    const navigate = useNavigate();
    const [valor, setValor] = useState<string>("");
    const [persona, setPersona] = useState<Persona>({message: '', age: 0})
    const state = location.state as ContactState;

    function handleReturn(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        navigate(`/contact`, {state: persona});
    }
    useEffect(()=>{
        async function call(callback: (xd:string)=> void){
            const requestInfo :  RequestInit = {
                method: 'GET',
                headers:{

                }
            }
            axios.get('https://randomuser.me/api/')
            axios.post('https://randomuser.me/api/')
            const res = await fetch('https://randomuser.me/api/', {


            });
            callback(await res.json())
        }

        call(v=>{
            console.log(v)
        })
    }, [])
    return (
        <>
            <h1>FORM3+++++++++++++++++++</h1>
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

