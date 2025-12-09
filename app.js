const images = ['CV1.jpg', 'CV2.jpg', 'CV3.jpg', 'CV4.jpg'];
const targetImage = document.querySelector('.photo img');
let i = 0;

targetImage.addEventListener('click', () => {
    i = (i + 1) % images.length;

    // Loo uus Image objekt
    const newImage = new Image();
    newImage.src = 'images/' + images[i];

    newImage.onload = () => {
        // Kui pilt on laetud, tee kerge fade
        targetImage.style.opacity = 0;

        setTimeout(() => {
            targetImage.src = newImage.src;
            targetImage.style.opacity = 1;
        }, 100); // kerge delay, et fade tunduks loomulik
    };
});

