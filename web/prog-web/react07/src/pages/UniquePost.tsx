import axios from "axios"
import { Link, useParams } from "react-router"
import api from "../PostsAxiosData.json"
import type Post from "../models/Post"
import { useEffect, useState } from "react"
import { Alert, Button, Card, Container, Input, Snackbar, TextField } from "@mui/material"
import { CheckCircleOutlineOutlined, KeyboardReturnSharp } from "@mui/icons-material"
export default function UniquePost() {
    const [post, setPost] = useState<Post>()
    const params = useParams()
    const [open, setOpen] = useState(false)
    useEffect(() => {
        if (!params.id) return

        axios.get<Post>(api.posts.concat(params.id))
            .then(({ data }) => setPost(data))
    }, [params.id])

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()

        const obj = {
            title: post?.title,
            body: post?.body,
            userId: post?.userId,
            id: post?.id
        }
        if (!params.id) return
        axios.put(api.posts.concat(params.id), obj)
            .then(({ data }) => console.log(data)).then(() => setOpen(true)).then(() => setTimeout(() => setOpen(false), 3000))
    }

    return (
        <Container onSubmit={handleSubmit} component={"form"} style={{ padding: "2rem", marginTop: "2rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
            <Card style={{ padding: "1", display: "flex", gap: "1rem", flexDirection: "column" }
            } variant="outlined" sx={{ p: 2, mt: 2 }}>
                <Snackbar
                    anchorOrigin={{vertical: "top", horizontal: "center"}}
                    
                    autoHideDuration={6000}
                    message="Note archived"
                    open={open}
                />
                <h1>ID: {post?.id}</h1>
                <TextField
                    label="Título"
                    defaultValue={post?.title}
                    fullWidth
                    slotProps={{ inputLabel: { shrink: true } }}


                />
                <TextField
                    label="Cuerpo"
                    defaultValue={post?.body}
                    fullWidth
                    multiline
                    slotProps={{ inputLabel: { shrink: true } }}

                />
                <Container style={{ display: "flex", justifyContent: "flex-end", gap: "1rem" }}>
                    <Button type="submit" color="secondary" size="small" style={{ width: "10rem" }}> Save changes</Button>
                    <Button size="small" style={{ width: "10rem" }} color="error" component={Link} to="/posts" startIcon={<KeyboardReturnSharp />}>
                        Cancel
                    </Button>
                </Container>
            </Card>
        </Container>
    )
}