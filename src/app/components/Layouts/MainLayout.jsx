import Navbar from '../Common/Navbar'
import Footer from '../Common/Footer'
import { Outlet } from 'react-router-dom';



export default function MainLayout() {

  return (
    <div>
      <Navbar />
      <Outlet></Outlet>
      <Footer />


    </div>
  )
}
