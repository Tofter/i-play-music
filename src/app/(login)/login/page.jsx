import Link from "next/link";
import '../../../scss/_reset.scss';
import { FaSpotify } from "react-icons/fa6";
import '../../../scss/login.scss';

export const metadata = {
    title: 'Login',
}

function LoginPage() {
    return (
        <section className="login">
            <h1 className="login__title">Log In</h1>
            <Link className="login__button" href={
                `https://accounts.spotify.com/authorize?response_type=code&client_id=${process.env.CLIENT_ID}&scope=user-read-private%20user-read-email&redirect_uri=${process.env.CALLBACK_URL}`
            }>Login with Spotify <FaSpotify size={25} />
            </Link>
        </section>
    );
}

export default LoginPage;