const portal = document.getElementById('m-coverage').dataset.portal;
const media_wrapper = document.getElementById('m-coverage__content-wrapper');
const pagination = document.getElementById('m-coverage__pagination');
const buttons = document.getElementsByClassName('m-coverage__page-link');
let limit = 5;
let afterTokens;
let currentToken = 0;

/**
 * Asynchronously fetches and renders media coverage articles data. The amount 
 * of articles to fetch is based on the limit value.
 * If the 'aft' parameter is not equal to 'currentToken', it fetches the next set 
 * of article data and renders it in the 'media_wrapper' element.
 * After rendering the data, it assigns 'aft' to 'currentToken'.
 * If 'aft' is equal to 'currentToken', it means the user clicked the same button 
 * in the pagination, so it simply returns without doing anything.
 *
 * @async
 * @function renderMediaData
 * @param {number} lim - The limit for the number of media items to fetch.
 * @param {number} por - The portal from which to fetch the media items.
 * @param {string} aft - The token to use for fetching the next set of media items.
 * @returns {Promise<void>} A Promise that resolves when the function has completed.
 * @throws {Error} Throws an error if there is a problem fetching or rendering the media data.
 */
async function renderMediaData(lim, por, aft) {
    if (aft !== currentToken) {
        const data = await fetchMediaData(lim, por, aft);
        
        media_wrapper.innerHTML = '';
        
        data.forEach(item => {
            media_wrapper.insertAdjacentHTML('beforeend', 
                `<div class="m-coverage__card">
                    <div class="m-coverage__content">
                        <span class="m-coverage__media">
                            <img class="m-coverage__image" src="${item.values.source_logo.url}" alt="" width="66" height="44">
                        </span>
                        <span class="m-coverage__post">
                            <time class="m-coverage__date" datetime="${ new Intl.DateTimeFormat('en-Us').format(item.values.date)}">
                                ${ new Intl.DateTimeFormat('en-Us', { month: "long", day: "numeric", year: "numeric" }).format(item.values.date)}
                            </time>
                            <h3 class="m-coverage__title">
                                <a class="m-coverage__link" href="${item.values.link}" target="_blank">${item.values.title}</a>
                            </h3>
                        </span>
                    </div>
                    <span class="m-coverage__arrow-icon">
                        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M28 13.884C28 14.1493 27.8946 14.4036 27.7071 14.5911C27.5196 14.7787 27.2652 14.884 27 14.884C26.7348 14.884 26.4804 14.7787 26.2929 14.5911C26.1054 14.4036 26 14.1493 26 13.884V8.29903L17.7087 16.5915C17.5211 16.7792 17.2666 16.8846 17.0012 16.8846C16.7359 16.8846 16.4814 16.7792 16.2938 16.5915C16.1061 16.4039 16.0007 16.1494 16.0007 15.884C16.0007 15.6187 16.1061 15.3642 16.2938 15.1765L24.585 6.88403H19C18.7348 6.88403 18.4804 6.77868 18.2929 6.59114C18.1054 6.4036 18 6.14925 18 5.88403C18 5.61882 18.1054 5.36446 18.2929 5.17693C18.4804 4.98939 18.7348 4.88403 19 4.88403H27C27.2652 4.88403 27.5196 4.98939 27.7071 5.17693C27.8946 5.36446 28 5.61882 28 5.88403V13.884ZM23 16.884C22.7348 16.884 22.4804 16.9894 22.2929 17.1769C22.1054 17.3645 22 17.6188 22 17.884V26.884H6V10.884H15C15.2652 10.884 15.5196 10.7787 15.7071 10.5911C15.8946 10.4036 16 10.1492 16 9.88403C16 9.61882 15.8946 9.36446 15.7071 9.17693C15.5196 8.98939 15.2652 8.88403 15 8.88403H6C5.46957 8.88403 4.96086 9.09475 4.58579 9.46982C4.21071 9.84489 4 10.3536 4 10.884V26.884C4 27.4145 4.21071 27.9232 4.58579 28.2982C4.96086 28.6733 5.46957 28.884 6 28.884H22C22.5304 28.884 23.0391 28.6733 23.4142 28.2982C23.7893 27.9232 24 27.4145 24 26.884V17.884C24 17.6188 23.8946 17.3645 23.7071 17.1769C23.5196 16.9894 23.2652 16.884 23 16.884Z" fill="#5A626D"/>
                        </svg>
                    </span>
                </div>`
            );
        });
        
        currentToken = aft;
    } else {
        return;
    }
};

renderMediaData(limit, portal);

/**
 * Asynchronously fetches media coverage articles data from HubDB public API.
 * After fetching the data, it checks if 'afterTokens' is not defined. If so, it 
 * calculates the cursor token and creates pagination buttons.
 * It then returns the 'results' property of the fetched data.
 * If any error occurs during the fetch operation, it logs the error to the console.
 *
 * @async
 * @function fetchMediaData
 * @param {number} limit - The limit for the number of media items to fetch.
 * @param {string} portal - The portal from which to fetch the media items.
 * @param {string} after - The token to use for fetching the next set of media items.
 * @returns {Promise<Array>} A Promise that resolves to an array of media items.
 * @throws {Error} Throws an error if there is a problem fetching the media data.
 */
async function fetchMediaData(limit, portal, after) {
    try {
        const response = await fetch(`https://api.hubapi.com/cms/v3/hubdb/tables/media_coverage/rows?portalId=${portal}&limit=${limit}&after=${after}&sort=-date`);
        const data = await response.json();

        if (!afterTokens) {
            calculateCursorToken(data.total, limit);
            createPaginationButtons(afterTokens);
        };

        return data.results;
    } catch(error) {
        console.error('Error:', error);
    };
};

/**
 * Calculates cursor tokens for pagination.
 * It creates an array 'cursorStop' and fills it with cursor tokens.
 * Each cursor token is calculated by encoding the current cursor position 
 * (which starts at 'limit' and increments by 'limit' until it reaches 'total').
 * The calculated cursor tokens are then assigned to the 'afterTokens' variable.
 *
 * @function calculateCursorToken
 * @param {number} total - The total number of items to paginate through.
 * @param {number} limit - The number of items per page.
 */
function calculateCursorToken(total, limit) {
    const cursorStop = [];
    let current = limit;

    while (current < total) {
        cursorStop.push(encodeURIComponent(btoa(String(current))));
        current += limit;
    };

    afterTokens = cursorStop;
};

/**
 * Creates pagination buttons for each token.
 * It then adds a click event listener to the button that calls the 'renderMediaData'
 * function with the 'limit', 'portal', and 'token' which represents the next page
 * in the pagination to call.
 * The created button is then appended to the 'pagination' element.
 *
 * @function createPaginationButtons
 * @param {Array<string>} tokens - An array of tokens for which to create pagination buttons.
 */
function createPaginationButtons(tokens) {
    tokens.forEach( (token, index) => {
        if (index === 0) {
            const button = document.createElement('button');
            button.classList.add('m-coverage__page-link');
            button.textContent = index + 1;

            button.addEventListener('click', function(e) {
                renderMediaData(limit, portal)
            });
            
            pagination.appendChild(button);
        };

        const button = document.createElement('button');
        button.classList.add('m-coverage__page-link');
        button.textContent = index + 2;
    
        button.addEventListener('click', function(e) {
            renderMediaData(limit, portal, token)
        });

        pagination.appendChild(button);
    });
};
