import './playlist.scss';
import SongsCard from '../card/songs-card';
import Fetch from '../fetch';
import { Fragment } from 'react';
import Slider from './slider';

async function Playlist({playlistIndex}) {
    const playlists = await Fetch('me/playlists');
    const currentPlaylistId = playlists?.items[playlistIndex]?.id;
    const songs = await Fetch(`playlists/${currentPlaylistId}/tracks`);

    return (
        <>
            <div className='albums'>
                {playlists?.items?.map((playlist, index) => (
                    <Fragment key={index}>
                        <Slider
                            playlist={playlist}
                            playlistId={playlistIndex}
                            index={index} />
                    </Fragment>
                    
                ))}
            </div>
            <h3 className='albums__title'>{playlists?.items[playlistIndex]?.name}</h3>
            <div className='playlist'>
                {songs.items.map((song, index) => (
                    <SongsCard song={song.track} key={index} />
                ))}
            </div>
            <button className='button'>listen all</button>
        </>
    );
}

export default Playlist;