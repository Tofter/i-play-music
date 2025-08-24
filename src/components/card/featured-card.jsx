import './featured-card.scss';

async function FeaturedCard({ data }) {
    return (
        <>
            <div className='featured-card'>
                {data?.map((album, index) => (
                    <section className='featured-card__container' key={index}>
                        <h3>{album.name}</h3>
                        <p>{album.artists[0].name}</p>
                        <img src={album.images[0].url} alt={album.albumTitle} />
                    </section>
                ))}
            </div>
        </>
    );
}

export default FeaturedCard;