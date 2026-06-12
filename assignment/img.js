// JavaScript để chạy banner tự động
const bannerImages = document.querySelectorAll('#banner .banner-img');
let currentImageIndex = 0;

function showNextImage() {
    bannerImages[currentImageIndex].classList.remove('active');
    currentImageIndex = (currentImageIndex + 1) % bannerImages.length;
    bannerImages[currentImageIndex].classList.add('active');
}

setInterval(showNextImage, 2000); // Chuyển đổi hình ảnh sau mỗi 3 giây
