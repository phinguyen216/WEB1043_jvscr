let indexSlide = 0;
Slide();

function nextSlide(n) {
    Slide(indexSlide += n);
}

function Slide() {
    let slideImage = document.getElementsByClassName('mySlide');
    let soThuTu = document.getElementById('soThuTu');

    if (indexSlide >= slideImage.length) {
        indexSlide = 0;
    }
    if (indexSlide < 0) {
        indexSlide = slideImage.length - 1;
    }

    soThuTu.innerHTML = `${indexSlide + 1} / ${slideImage.length}`;

    for (let i = 0; i < slideImage.length; i++) {
        slideImage[i].style.display = "none";
    }

    slideImage[indexSlide].style.display = "block";
}

let autoImage;

function autoSlide() {
    let slideImage = document.getElementsByClassName('mySlide');

    if (indexSlide >= slideImage.length) {
        indexSlide = 0;
    }

    for (let i = 0; i < slideImage.length; i++) {
        slideImage[i].style.display = "none";
    }

    slideImage[indexSlide].style.display = 'block';
    indexSlide++;

    autoImage = setTimeout(autoSlide, 2000);
}

function stopSlide() {
    clearTimeout(autoImage);
}
