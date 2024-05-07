const europeMap = document.getElementById('europe_map');
const mapModal = document.querySelector('.co-location__google-maps');
const btnClose = document.getElementById('btn-close-map');
const mapIframe = document.getElementById('google-maps-iframe');
const mapUrls = {
    "map_germany": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2662.7288203455328!2d11.5310888!3d48.1347528!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479e728ce59f242b%3A0x2951a5ac6c8f5e79!2sCELUS!5e0!3m2!1sen!2sbr!4v1710537360760!5m2!1sen!2sbr",
    "map_portugal": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3004.065635952362!2d-8.626656099999998!3d41.1549191!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd24654ae266df19%3A0xa290149ed0002fdd!2sAtlantic%20Seal%2C%20Unipessoal%20LDA%20A%20CELUS%20Company!5e0!3m2!1sen!2sbr!4v1710538145759!5m2!1sen!2sbr",
};

/**
 * Event listener for clicks on the `europeMap` element.
 * If the clicked element has a URL associated with it in the `mapUrls` object,
 * sets the `src` attribute of `mapIframe` to that URL and opens the map.
 */
europeMap.addEventListener('click', (e) => {
    const url = mapUrls[e.target.classList];
    e.stopPropagation();
    if (url) {
        mapIframe.setAttribute('src', url);
        openMap();
    }
});

/**
 * Event listener for clicks on the `btnClose` element.
 * When the button is clicked, closes the map.
 */
btnClose.onclick = closeMap;

/**
 * Event listener for clicks on the `window` object.
 * If the map is currently visible, closes the map.
 */
window.addEventListener('click', e => {
    if (mapModal.classList.contains('map--visible')) {
        closeMap();
    };
});

/**
 * Function to open the map.
 * Replaces the 'map--hidden' class on `mapModal` with 'map--visible'.
 */
function openMap() {
    mapModal.classList.replace('map--hidden', 'map--visible');
};

/**
 * Function to close the map.
 * Replaces the 'map--visible' class on `mapModal` with 'map--hidden'.
 */
function closeMap() {
    mapModal.classList.replace('map--visible', 'map--hidden');
};
