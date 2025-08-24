import { BiCategory, BiSolidPlaylist } from "react-icons/bi";
import { RiUserStarLine } from "react-icons/ri";
import { VscColorMode } from "react-icons/vsc";
import '../scss/footer.scss';
import ActiveLink from "./activeLink";
import { IoIosAlbums } from "react-icons/io";

function Footer() {
    return (
        <>
            <footer className="footer">
                <nav className="footer__nav">
                    <ul className="footer__nav__list">
                        <li className="footer__nav__list__item"><ActiveLink path={'/albums'} icon={<IoIosAlbums />} />
                        </li>
                        <li className="footer__nav__list__item"><ActiveLink path={'/playlists?index=0'} icon={<BiSolidPlaylist />} />
                        </li>
                        <li className="footer__nav__list__item"><ActiveLink path={'/'} icon={<RiUserStarLine className="middle-icon" />} />
                        </li>
                        <li className="footer__nav__list__item"><VscColorMode className="link-icon" />
                        </li>
                        <li className="footer__nav__list__item"><ActiveLink path={'/categories'} icon={<BiCategory />} />
                        </li>
                    </ul>
                </nav>
            </footer>
            <svg height='0' width='0'>
                <linearGradient id="gradient" x1="0%" x2="100%" y1="0%" y2="0%">
                <stop offset="0%" stopColor="#ee0979" />
                <stop offset="100%" stopColor="#ff6a00" />
            </linearGradient>
            </svg>
            
        </>
    );
}

export default Footer;