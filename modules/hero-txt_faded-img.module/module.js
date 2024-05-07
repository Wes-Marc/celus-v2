const video = {
    video: document.getElementById('hero-media__video'),
    refControl: document.getElementById('hero-media__video').dataset.ref_control,
    webmId: document.getElementById('hero-media__video').dataset.video_webm,
    mp4Id: document.getElementById('hero-media__video').dataset.video_mp4,
    sourceWebm: document.getElementById('hero-media__video-webm'),
    sourceMp4: document.getElementById('hero-media__video-mp4'),
}

/**
 * Asynchronously fetches video data from a specific Hubspot API.
 * If the video object has a webmId, it fetches the webm video data.
 * If the video object has a mp4Id, it fetches the mp4 video data.
 * After fetching the data, it assigns the fileUrl to the sourceWebm or sourceMp4 property of the video object.
 * If any error occurs during the fetch operation, it logs the error to the console.
 * After all operations, it loads the video.
 *
 * @async
 * @function fetchVideoData
 * @returns {Promise<void>} A Promise that resolves when the function has completed.
 * @throws {Error} Throws an error if there is a problem fetching the video data.
 */
async function fetchVideoData() {
    if (video.webmId) {
        try {
            const webmResponse = await fetch(`https://api-na1.hubapi.com/video/v1/public/${video.webmId}/?portalId=${video.refControl}`);
            const webmData = await webmResponse.json();
            
            video.sourceWebm.src = webmData.fileUrl;
        } catch (error) {
            console.error('Fetch error:', error);
        }
    }

    if (video.mp4Id) {
        try {
            const mp4Response = await fetch(`https://api-na1.hubapi.com/video/v1/public/${video.mp4Id}/?portalId=${video.refControl}`);
            const mp4Data = await mp4Response.json();
            
            video.sourceMp4.src = mp4Data.fileUrl;
        } catch (error) {
            console.error('Fetch error:', error);
        }
    }

    video.video.load();
};

fetchVideoData();