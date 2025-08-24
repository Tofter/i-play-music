import '../../../../scss/_reset.scss';
import Fetch from "@/components/fetch";
import '../../../../scss/album-details.scss';
import SongsCard from '@/components/card/songs-card';

export async function generateMetadata({ params }) {
	const { albumId } = await params;

	 const album = await Fetch(`albums/${albumId}`);

	return {
		title: album.name
	}
}



async function AlbumDetails({ params }) {
    const { albumId } = await params;

    const album = await Fetch(`albums/${albumId}`);
    return (
        <>
            <img className='album__cover' src={album.images[0].url} alt={album.name} />
            <section className='album__info'>
                <h2 className='album__info__title'>{album.name}</h2>
                <p className='album__info__tracks'>{album.total_tracks} Songs</p>
            </section>
            <div className='album__songs'>
                <h3>All Songs</h3>
                {album.tracks.items.map((song, songIndex) => (
                    <SongsCard song={{
                        ...song,
                        album: {
                            images: album.images
                        }
                    }} key={songIndex} />
                ))}
            </div>
        </>
    );
}

export default AlbumDetails;