import Link from "next/link";

function NewAlbums({ albums }) {
    return (
        <div className='new-release'>
            <div className='new-release__header'>
                <h3>New Releases</h3>
                <p>View All</p>
            </div>
            {albums?.map((album, indexNew) => (
                <Link href={`/albums/${album.id}`} className='new-release__album' key={indexNew} >
                    <img src={album.images[0].url} alt="" />
                    <div>
                        <h4>{album.name}</h4>
                        <p>{album.artists[0].name}</p>
                    </div>
                    <p>{album.total_tracks} songs</p>

                </Link>
            ))}
        </div>

    );
}


export default NewAlbums;