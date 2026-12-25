import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import Box from './components/Box.jsx';
import './components/boxStyling.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Box />
  </StrictMode>,
)
