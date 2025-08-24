'use client'

import { FaPlay } from "react-icons/fa6";
import '../playlist/playlist.scss';
import { useContext } from "react";
import { playerContext } from "@/providers/player-provider";
import { numberToTime } from "../ms-calculator";

function SongsCard({ song }) {
    const { setShowPlayer, setCurrentTrack } = useContext(playerContext);

    function clickHandler(e) {
        setShowPlayer(true);
        setCurrentTrack(song);
        console.log(song);

    }

    return (

        <button onClick={clickHandler} className='playlist__songs'>
            <div className='playlist__songs__info'>
                <FaPlay />
                <div>
                    <h4>{song.name}</h4>
                    <p>{song.artists[0].name}</p>
                </div>
            </div>

            <p>{numberToTime(song.duration_ms)}</p>
        </button>

    );
}

export default SongsCard;