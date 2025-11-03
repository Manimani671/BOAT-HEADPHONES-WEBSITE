import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { store } from "./products/store.js"

import { Provider } from "react-redux"


import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Mycontext from './mycontext/Mycontext.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Mycontext>
       <Provider store={store}>
    <App />
     </Provider>
     </Mycontext>
    </BrowserRouter>
   
  </StrictMode>,
)
