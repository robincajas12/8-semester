import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';

export default function Loading() {
  return (
    <div style={{display:'flex', width: '', height: '', justifyContent:'center', alignItems:'center'}}>
            <Box sx={{ display: 'flex' }}>
              <img src="https://www.iwastesomuchtime.com/wp-content/uploads/sites/68/2021/12/10252014134466-51924.gif" alt="Loading..." />
            </Box>
    </div>
  );
}
