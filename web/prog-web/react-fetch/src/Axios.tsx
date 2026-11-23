import {useEffect, useState} from "react";
import type {Post} from "./App.tsx";
import axios from "axios";

export default function Axios(){
    const [post, setPost] = useState<Post>()
    useEffect(()=>{
        async function callUser() {
            return await axios.get('https://jsonplaceholder.typicode.com/posts/5',{
                method: 'GET',
                headers:{
                    'Content-Type' : 'application/json'
                }
            })
        }
        callUser().then(res=> setPost(res.data))
    })


    return <>
        <h1>Fetch</h1>
        <h2>{post && post.title}</h2>
        <p>{post && post.body}</p>
    </>
}