import Playlist from "@/components/playlist/playlist";
import '../../../scss/playlists.scss';
import '../../../scss/_reset.scss';

export const metadata = {
    title: 'Playlists'
}

async function Playlists({ searchParams }) {
    const { index } = await searchParams;

    return (
        <>
            <div className="background"></div>
            <Playlist playlistIndex={index} />
        </>
    );
}

export default Playlists;