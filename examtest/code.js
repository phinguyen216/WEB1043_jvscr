let indexSlide = 0;
Slide();
function tiepTuc(n){
    Slide(indexSlide += n);
}
function Slide(){
    let chuyenDong = document.getElementsByClassName('chuyenDong');
    let soThuTu = document.getElementById('soThuTu');

    if(indexSlide >= chuyenDong.length){
        indexSlide = 0;
    }

    if(indexSlide < 0){
        indexSlide = chuyenDong.length -1;
    }

    soThuTu.innerHTML = `${indexSlide + 1 } / ${chuyenDong.length}`;

    for (let i = 0;i < chuyenDong.length;i++){
        chuyenDong[i].style.display = "none";
    }
    chuyenDong[indexSlide].style.display = "block";
}

let autoImages;

function autoSlide(){
    let slideImage = document.getElementsByClassName('chuyenDong');

    if (indexSlide >= slideImage.length) {
        indexSlide = 0;
    }

    for (let i = 0; i < slideImage.length; i++) {
        slideImage[i].style.display = "none";
    }

    slideImage[indexSlide].style.display = 'block';
    indexSlide++;

    autoImages = setTimeout(autoSlide, 2000);
}

function stopSlide(){
    clearTimeout(autoImages);
}

function thongTin(){
    var name = document.getElementById('name').value;
    var email = document.getElementById('email').value;
    var phone = document.getElementById('phone').value;
    var user = document.getElementById('Username').value;
    var pass = document.getElementById('Password').value;
    var repass = document.getElementById('rePass').value;
    if (!name || !email || !phone || !user || !pass || !repass){
        alert('vui long nhap day du thong tin');
        return;
    } 
    var emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
            if (!emailPattern.test(email)) {
                alert('Email không hợp lệ');
                return;
            }
            if (user.length < 8) {
                alert('User phải có ít nhất 8 kí tự');
                return;
            }
            if (pass !== repass) {
                alert('Mật khẩu không trùng khớp');
                return;
            }
}
