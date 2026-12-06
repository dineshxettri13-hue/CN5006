import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './App.jsx'
import Welcome from './MyApp.jsx'
import Product from './Product.jsx'
import DiscountCalculator from './DiscountCalculator.jsx'
import AddNumbers from './AddNumbers.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/*<App/>*/}
    <Welcome name= "Dinesh Gharti"/>
    <Product productName="Laptop" price={800} />
    <hr />
    <DiscountCalculator productName="Headphones" price={150} />
    <hr />
    <AddNumbers num1={25} num2={17} color="green" />
  </StrictMode>
)
