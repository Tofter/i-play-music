'use client';

import { useContext, useEffect, useRef, useState } from 'react';
import { FaPause, FaPlay } from 'react-icons/fa6';
import './player.scss';
import { playerContext } from '@/providers/player-provider';
import { numberToTime } from '../ms-calculator';

function Player() {
    const { showPlayer, currentTrack } = useContext(playerContext);
    const controlRef = useRef()
    const embedControllerRef = useRef(null)
    const [isPaused, setIsPaused] = useState(false);
    const [timing, setTiming] = useState({ duration: 0, position: 0})

    useEffect(function () {



        window.onSpotifyIframeApiReady = function (IFrameAPI) {
            const options = {
                uri: currentTrack.uri,
                width: 0,
                height: 0
            };
            const callback = (EmbedController) => {
                embedControllerRef.current = EmbedController
                EmbedController.play();
                EmbedController.addListener('playback_update', function (event) {
                    setIsPaused(event.data.isPaused)
                    if (event.data.duration === event.data.position){
                        setIsPaused(true);
                    }
                    setTiming(() => {
                        return {
                            duration: event.data.duration,
                            position: event.data.position
                        }
                    })
                })
            };

            IFrameAPI.createController(
                controlRef.current, options, callback);
        };
    }, [currentTrack]);

    function onTogglePlayClick() {
        if (!embedControllerRef.current) return;
        embedControllerRef.current.togglePlay();
    };

    function inputChange(e) {
        if (!embedControllerRef.current) return;
        const newTime = e.target.value / 1000;
        embedControllerRef.current.seek(newTime)
    }

    return showPlayer ? (
        <div className="player">
            <div id='embed-iframe' ref={controlRef}></div>
            <script src="https://open.spotify.com/embed/iframe-api/v1" async></script>
            <div className="player__info">
                <img src={currentTrack?.album.images[0].url} alt={`${currentTrack?.name} cover`} className="player__cover" />
                <section>
                    <h3 className="">{currentTrack?.name}</h3>
                    <p className="">{currentTrack?.artists.map(artist => artist.name).join(', ')}</p>
                </section>
            </div>
            <div className='player__input'>
                <button className='player__button' onClick={onTogglePlayClick}>
                {isPaused ? <FaPlay className='player__play' /> : <FaPause className='player__pause' />}
            </button>
            <input
                
                type="range"
                onChange={inputChange}
                max={timing.duration}
                value={timing.position} />
            <span className="col-span-1 place-self-end">{numberToTime(timing.duration - timing.position)}</span>
            </div>
            
        </div>
    ) : null;
}

export default Player;