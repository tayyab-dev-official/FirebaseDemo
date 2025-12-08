import { Outlet } from "react-router-dom"

import Header from "./Header"
import Footer from "./Footer"
import SeedButton from "./SeedButton";


export default function Layout() {
    return (
        <>  
            <Header />
            <Outlet />
            <Footer />
            <SeedButton />
        </>
    )
}