
async function FetchDeezer({ spotifyTrackName}) {
    const response = await fetch(`https://api.deezer.com/search?q=track:"${spotifyTrackName}`);
    
    

    const data = await response.json();

    return data;
}



export default FetchDeezer