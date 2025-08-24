import Fetch from "@/components/fetch";
import FeaturedAlbums from "../../../components/albums/featured-albums";
import NewAlbums from "@/components/albums/new-albums";
import '../../../scss/_reset.scss';

export const metadata = {
    title: 'Albums',
}

async function Albums() {

    const featuredAlbums = await Fetch('albums?ids=0A4r9XhPvTM5Axc2ctn3Kv%2C382ObEPsp2rxGrnsizN5TX%2C2up3OPMp9Tb4dAKM2erWXQ%2C6P1p6YKpnipMo8CQKfTGOB%2C4aawyAB9vmqN3uQ7FjRGTy');
    const newAlbums = await Fetch('browse/new-releases');

    return (
        <>
            <div>
                <h2>All Albums</h2>
            </div>
            <FeaturedAlbums albums={featuredAlbums?.albums} />
            <NewAlbums albums={newAlbums?.albums?.items} />
        </>

    );
}

export default Albums;