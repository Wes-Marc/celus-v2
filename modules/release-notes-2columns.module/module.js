document.addEventListener("DOMContentLoaded", (event) => {
    const accordionHeaders = document.querySelectorAll('.accordion__item');
    
    Array.prototype.forEach.call(accordionHeaders, accordionHeader => {
        let accordionPanel = accordionHeader.parentElement.nextElementSibling;
        let accordionText = accordionPanel.firstElementChild;
        let accordionIcon = accordionHeader.firstElementChild;
        
        accordionHeader.onclick = () => {
            accordionHeader.setAttribute('aria-expanded', true);
            accordionHeader.disabled = true;
            accordionPanel.hidden = false;
            accordionIcon.removeAttribute("hidden");
            if (window.innerWidth < 1200) {
                accordionIcon.classList.add("accordion__icon--animation");
                accordionPanel.classList.add("accordion__panel--animation");
                accordionText.classList.add("accordion__text--animation");
            }
    
            /* Close all accordion headers and panels different than the current open one */
            Array.prototype.forEach.call(accordionHeaders, accHeader => {
                if (accHeader !== accordionHeader) {
                    let accordionPanel = accHeader.parentElement.nextElementSibling;
                    let accordionIcon = accHeader.firstElementChild;
                    accHeader.setAttribute('aria-expanded', false);
                    accHeader.disabled = false;
                    accordionPanel.classList.remove("accordion__panel--animation");
                    accordionPanel.hidden = true;
                    accordionIcon.setAttribute("hidden", true);
                    accordionIcon.classList.remove("accordion__icon--animation");
                }
            })
        }
    
    })
    
})