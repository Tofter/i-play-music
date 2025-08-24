import './albums.scss';
import Link from 'next/link';

function FeaturedAlbums({ albums }) {

    return (
        <>
            <div className='album-header'>
                <h3>
                    Featured Albums
                </h3>
                <p>View All</p>
            </div>

            <div className='featured'>
                {albums?.map((album) => (
                    <Link
                        key={album.id}
                        href={`/albums/${album.id}`}
                    >
                        <img src={album.images[0].url} alt="" />
                    </Link>
                ))}
            </div>

            
        </>
    );
}

export default FeaturedAlbums;