import {useEffect, useState} from "react";
import type {Post} from "./App.tsx";

export default function Fetch(){
    const [post, setPost] = useState<Post>()
    useEffect(()=>{
        async function callUser() {
            return await fetch('https://jsonplaceholder.typicode.com/posts/1',{
                method: 'GET',
                headers:{
                    'Content-Type' : 'application/json'
                }
            }).then(res=>res.json())
        }
        callUser().then(res=> setPost(res))
    })


    return <>
        <h1>Fetch</h1>
        <h2>{post && post.title}</h2>
        <p>{post && post.body}</p>
    </>
}