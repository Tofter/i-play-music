import Link from "next/link";

function Slider({ playlist, playlistId, index }) {
    
    return (
        <Link
            className={`album${playlistId == index ? ' selected' : ''}`}
            href={`/playlists?index=${index}`}
        >
            <img src={playlist.images ? playlist.images[0].url : 'https://placehold.co/150'} alt={playlist.name} />
        </Link>
    );
}

export default Slider;