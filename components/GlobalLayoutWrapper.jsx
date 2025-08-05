"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function GlobalLayoutWrapper({ children }) {
    const pathname = usePathname();
    const isVendor = pathname.startsWith("/Vendor");
    const isAdmin = pathname.startsWith("/Admin");

    const showLayout = !isVendor && !isAdmin;

    return (
        <>
            {showLayout && <Navbar />}
            <main>{children}</main>
            {showLayout && <Footer />}
        </>
    );
}
