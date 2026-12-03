import axios from "axios"
import api from '../PostsAxiosData.json'
import type Todo from "../models/Todo"
import { useEffect, useState } from "react"
import Checkbox from "@mui/material/Checkbox"
import FileDownloadIcon from "@mui/icons-material/FileDownload"
import Loading from "../componets/Loading"
import { DataGrid, ExportCsv, Toolbar, ToolbarButton } from "@mui/x-data-grid"
import { Button, Link } from "@mui/material"

function TodoToolbar() {
    return (
        <Toolbar>
            <ExportCsv render={<ToolbarButton aria-label="Export CSV" title="Export CSV" />}>
                <FileDownloadIcon fontSize="small" />
            </ExportCsv>
        </Toolbar>
    )
}

export default function Todo() {
    const [todos, setTodos] = useState<Todo[] | null>(null)
    
    useEffect(() => {
        axios.get<Todo[]>(api.todos).then(({ data }) => setTimeout(()=>setTodos(data), 2000))

    }, [])
    const paginationModel = {
        pageSize: 10,
        page: 0,
      };
    return (
        !todos? <Loading></Loading>: <div>
            <DataGrid
            rows={todos}
            showToolbar
            slots={{ toolbar: TodoToolbar }}
            columns={[
                { field: 'id', headerName: 'ID' },
                { field: 'userId', headerName: 'User ID', renderCell: ({ value }) => <Link color="secondary">{value}</Link>    },
                { field: 'title', headerName: 'Title', 
                    renderCell: ({ value }) => <Button style={{backgroundColor: 'lightgray'}} color="inherit">{value}</Button> },
                {
                    field: 'completed',
                    headerName: 'Completed',
        
                    renderCell: ({ value }) => <Checkbox checked={value === true} readOnly />
                }
            ]}
            pageSizeOptions={[10, 20, 50]}
            initialState={{
                pagination: {
                  paginationModel,
                },
              }}
          ></DataGrid>
        </div>
    )
}          