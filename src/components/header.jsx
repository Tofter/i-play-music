'use client';
import { FaChevronLeft } from "react-icons/fa";
import { IoSearchOutline } from "react-icons/io5";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import '../scss/header.scss';

function Header({ navigateReturn = true, search = true, color = 'dark' }) {

    const router = useRouter();
    const pathname = usePathname().slice(1).split('/')[0];

    return (
        <> 
            <header className={`header-${color}`}>
                {navigateReturn && <FaChevronLeft onClick={() => router.back()} />}
                <h1>{pathname === '' ? 'featured' : pathname}</h1>
                {search && <IoSearchOutline />}
                
            </header>
        </>
    );
}

export default Header;