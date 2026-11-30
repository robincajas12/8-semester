import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';

export default function Loading() {
  return (
    <div style={{display:'flex', width: '100vw', height: '100vw', justifyContent:'center', alignItems:'center'}}>
            <Box sx={{ display: 'flex' }}>
      <CircularProgress aria-label="Loading…" />
    </Box>
    </div>
  );
}
