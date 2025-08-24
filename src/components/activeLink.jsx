'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";

function ActiveLink({path, icon}) {

    const pathname = usePathname();

    return (
<Link href={path} className={`link ${pathname === path ? 'active' : ''}`}>
            {icon}
        </Link>
    );
}

export default ActiveLink;