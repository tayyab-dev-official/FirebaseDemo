import { Outlet } from "react-router-dom"
import { lazy, Suspense } from "react";
import { LoadingFallback } from "../components/LoadingFallback";

import Header from "./Header"
const Footer = lazy(() => import("./Footer"));
import SeedButton from "./SeedButton";


export default function Layout() {
    return (
        <>  
            <Header />
            <Outlet />
            <Suspense fallback={null}>
              <Footer />
            </Suspense>
            <SeedButton />
        </>
    )
}