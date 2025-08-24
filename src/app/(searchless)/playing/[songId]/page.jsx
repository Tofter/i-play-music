import { IoPlayBack, IoPlayForward } from 'react-icons/io5';
import { FaBackwardStep, FaForwardStep } from "react-icons/fa6";
import { FaPlay } from 'react-icons/fa';
import '../../../../scss/player.scss';
import '../../../../scss/_reset.scss';
import Fetch from '@/components/fetch';
import { numberToTime } from '@/components/ms-calculator';

export async function generateMetadata({ params }) {
	const { songId } = await params;

	const chosenSong = await Fetch(`tracks/${songId}`);

    console.log(chosenSong);
    

	return {
		title: chosenSong.name
	}
}


async function Play({ params }) {
    const { songId } = params;
    const chosenSong = await Fetch(`tracks/${songId}`);

    return (
        <>
            <div>
                <img className='cover-img' src={chosenSong.album.images[0].url} alt="cover" />
                <div className='title-container'>
                    <h2 className='title-container__title'>{chosenSong?.name}</h2>
                    <h3 className='title-container__singer'>{chosenSong?.artists.map(artist => artist.name).join(', ')}</h3>
                </div>

                <div className='duration'>
                    <input className='duration__bar' type="range" min="0"
                    />
                    <div className='duration__timer'>
                        <p>0:00</p>
                        <p>{numberToTime(chosenSong?.duration_ms)}</p>
                    </div>

                </div>
                <div className='play'>
                    <FaBackwardStep className='play__icon play__icon--gradient' size={20} />
                    <IoPlayBack className='play__icon ' size={20} />
                    <FaPlay className='play__icon play__icon--middle' size={70} />
                    <IoPlayForward className='play__icon ' size={20} />
                    <FaForwardStep className='play__icon play__icon--gradient' size={20} />
                </div>
            </div>
            <svg height='0' width='0'>
                <linearGradient id="gradient" x1="0%" x2="100%" y1="0%" y2="0%">
                    <stop offset="0%" stopColor="#ee0979" />
                    <stop offset="100%" stopColor="#ff6a00" />
                </linearGradient>
            </svg>
        </>
    );
}

export default Play;