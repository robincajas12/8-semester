import { useEffect, useState } from "react"
import api from '../PostsAxiosData.json'
import axios from "axios"
import type Post from "../models/Post"
import { Container, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material"
import { useNavigate } from "react-router"
import  Loading from "../componets/Loading"
export default function Posts() {
    const navigate = useNavigate()
    const [posts, setPosts] = useState<Post[] | null>(null)
    useEffect(() => {
        axios.get<Post[]>(api.posts).then(({ data }) => setTimeout(()=>setPosts(data), 2000))

    }, [])


    function tableCell(post: Post){
        function onClick(){
            navigate('/posts/' + post.id)
        }
        return <TableRow onClick={onClick} hover={true}  key={post.id}>
                        <TableCell>{post.id}</TableCell>
                        <TableCell>{post.userId}</TableCell>

                        <TableCell>{post.title}</TableCell>

                        <TableCell>{post.body}</TableCell>

        </TableRow>
    }
    return (
        !posts? <Loading/> : <div>
        <Container style={{marginTop: "2rem", display: "flex", flexDirection: "column", gap: "1rem"}}>
            <Table stickyHeader>
                <TableHead>
                    <TableRow>
                        <TableCell>ID</TableCell>
                        <TableCell>UserID</TableCell>
                        <TableCell>Title</TableCell>
                        <TableCell>Body</TableCell>

                    </TableRow>
                </TableHead>
                <TableBody>
                    {posts.map(tableCell)}
                </TableBody>
            </Table>
        </Container>

        </div>
    )
}