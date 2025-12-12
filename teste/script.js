const events = document.querySelectorAll(".event");
const content = document.getElementById("content");
const title = document.getElementById("event-title");
const description = document.getElementById("event-description");

events.forEach(event => {
    event.addEventListener('mouseover', () => {
        
        title.textContent = event.getAttribute("data-title");
        description.textContent = event.getAttribute("data-description");

       
        const imgUrl = event.getAttribute("data-image");
        if (imgUrl) {
            content.style.backgroundImage = `url("${imgUrl}")`;
        }
    });
});