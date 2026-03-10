const slider = document.getElementById('slider');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const counter = document.getElementById('counter');

const totalImages = 10; // Теперь фото ровно 10
let currentIndex = 1;

for (let i = 1; i <= totalImages; i++) {
    const img = document.createElement('img');
    img.src = `img/${i}.png`; 
    img.id = `slide-${i}`;
    if (i === 1) img.classList.add('active');
    slider.appendChild(img);
}

function updateSlider(index) {
    document.querySelectorAll('.slider img').forEach(img => {
        img.classList.remove('active');
    });
    document.getElementById(`slide-${index}`).classList.add('active');
    counter.innerText = `${index} / ${totalImages}`;
}

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex < totalImages) ? currentIndex + 1 : 1;
    updateSlider(currentIndex);
});

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex > 1) ? currentIndex - 1 : totalImages;
    updateSlider(currentIndex);
});