// tạo 1 nút nhập email in ra giá trị mà bạn nhập vào

function myNut(){
    let thongBao = document.getElementsByClassName('thongBao');
    let email = document.getElementById('email');
    // khai báo hàm regex kiểm tra email
    let regexEmail = /^\b[a-zA-Z0-9._%+-]+@[a-zA-Z0-9._%+-]+\.[a-zA-Z]{2,4}\b$/i;
    // kiem tra gia tri nhap vao co phai email hay khong
    let checkEmail = regexEmail.test(email.value);
    // Neu email se tra ve True con khong se la False
    console.log(checkEmail); 
    // Kiem tra truong hop de trong 
    if (email.value == "" || email.value == null ){
        thongBao[0].innerHTML = "Bạn Chưa nhập email" 
        return; 
    } else if (!checkEmail){ // kiem tra gia tri co phai email hay khong 
        thongBao[0].innerHTML = "Bạn đã nhập sai email";
    } else {
        thongBao[0].innerHTML
    }
    // Tuong tu lam sdt
    let phone = document.getElementById('phone');
    let regexPhone = /^\b[0-9]+[0|+84]+[0-9|0-9]\b/i;
    let checkPhone = regexPhone.test(phone.value);
    console.log(checkPhone);
    if (phone.value == "" || email.value == null){
        thongBao[1].innerHTML = "Bạn chưa nhập số điện thoại"
        return;
    } else if (!checkPhone){
        thongBao[1].innerHTML = "Bạn đã nhập sai số điện thoại"
    } else {
        thongBao[1].innerHTML
    }










    // Lay gia tri tu form raido
    let gioiTinh = document.getElementsByClassName('gioiTinh');

    for (let item of gioiTinh){
        //Kiem tra xem chon cai nao 
        if(item.checked == true ){
            console.log(item.value);
            var a = item.value;
        } 

    }
    console.log(a);
    
   }
   
