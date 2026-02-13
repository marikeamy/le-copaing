"use strict"

const noBtn = document.getElementById('noBtn');
const buttonContainer = document.querySelector('.button-container');
const yesBtn = document.getElementById('yesBtn');
const reponse = document.getElementById('reponse');


noBtn.addEventListener('mouseenter', () => {
    moveButton();
});

function moveButton() {
    const maxX = buttonContainer.offsetWidth - noBtn.offsetWidth;
    const maxY = buttonContainer.offsetHeight - noBtn.offsetHeight;

    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;

    noBtn.style.position = 'absolute';
    noBtn.style.left = newX + 'px';
    noBtn.style.top = newY + 'px';
}

yesBtn.addEventListener('click', () => {
    document.querySelector('main').innerHTML = '';
    document.querySelector('main').appendChild(reponse);
    reponse.style.display = 'block';
});