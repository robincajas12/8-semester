import axios from "axios"
import { Link, useParams } from "react-router"
import api from "../PostsAxiosData.json"
import type Post from "../models/Post"
import { useEffect, useState } from "react"
import { Button, Container } from "@mui/material"
import { KeyboardReturnSharp } from "@mui/icons-material"

export default function UniquePost() {
    const [post, setPost] = useState<Post>()
    const params = useParams()

    useEffect(() => {
        if (!params.id) return

        axios.get<Post>(api.posts.concat(params.id))
            .then(({ data }) => setPost(data))
    }, [params.id])

    return (
        <Container component="main">
            <Button component={Link} to="/posts" startIcon={<KeyboardReturnSharp />}>
                Volver a publicaciones
            </Button>

            <article>
                <header>
                    <h1>{post?.title}</h1>
                    <p>Publicado por el usuario {post?.userId}</p>
                </header>

                <section>
                    <h2>Contenido</h2>
                    <p>{post?.body}</p>
                </section>
            </article>
        </Container>
    )
}