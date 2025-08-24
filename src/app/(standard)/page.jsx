import FeaturedCard from "../../components/card/featured-card";
import '../../scss/_reset.scss';
import Fetch from "@/components/fetch";

export const metadata = {
    title: 'Featured'
}

async function HomePage() {
    const data = await Fetch('albums?ids=0A4r9XhPvTM5Axc2ctn3Kv%2C382ObEPsp2rxGrnsizN5TX%2C2up3OPMp9Tb4dAKM2erWXQ%2C6P1p6YKpnipMo8CQKfTGOB%2C4aawyAB9vmqN3uQ7FjRGTy');

    return (
        <>
            <div>
                <h2>Featured</h2>
            </div>
            <FeaturedCard data={data?.albums} />
        </>
    );
}

export default HomePage;