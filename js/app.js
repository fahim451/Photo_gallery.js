
let images = document.querySelectorAll('section img');
let popup = document.querySelector('.popup');
let popupImg = document.querySelector('.popup img');
let closeBtn = document.querySelector('.popup button');


function openPopup(event) {
    popup.classList.add('show');
    popupImg.src = event.target.src;
}

function closePopup() {
    popup.classList.remove('show');
}

closeBtn.addEventListener('click', closePopup);


images.forEach(img => {
    img.addEventListener('click', openPopup);
});

// বাইরের অংশে ক্লিক করলে popup close hobe,
popup.addEventListener('click', (event) => {
    if (event.target === popup) {
        closePopup();
    }
});


