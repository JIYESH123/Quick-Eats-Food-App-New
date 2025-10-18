import React from 'react'
import NavbarHeader from '../assets/components/NavbarHeader'
import { Outlet } from 'react-router'
import Footer from '../assets/components/Footer'
Outlet
function Root() {
    return (
        <div>
            <NavbarHeader />
            <Outlet />
            <Footer />
        </div>
    )
}

export default Root
