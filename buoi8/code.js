// Dom là gì và để làm gì?
// DOM truy cập vào phần tử của HTML theo tên thẻ
// 
//let a = document.getElementsByTagName('p')
//getElementsByTagName ( tên thẻ )trả về hoặc trả ra một mảng đối tượng
//console.log(a);

// thuộc tính innerHTML có thể tùy chỉnh nội dung text

//a[2].innerHTML = "Hihi chao cac ban";

// thuoc tinh outerText lay toan bo gia tri 
//console.log(a[1].outerText);



// duyet mang de in toan bo gia tri 
//for(let item of a ){
 //   console.log(item.outerText);
//}
// thuoc tinh style co the can thiep vi tri css trong cac the 

//a[2].style.color = "red";
//a[2].style.fontSize = "50px";
//a[2].style.display = "none";
// tao 5 ten nm bang h3
// Dung DOM de in ra toan bo nym
// Dung DOM de thay doi mau
// Dung DOM de doi ten nym thu 3 thanh ten nyc

//let b = document.getElementsByTagName('h3')
//let color = ["red", "green","violet","pink","blue"];

//for(let i = 0; i < b.length; i++){
//    console.log(b[i].outerText);
//    b[i].style.color = color[i];
//}

//b[2].innerHTML = "NYC";
// tao nut tien su kien onclick
// trong ham thuc hien su kien onclick thuc hien viec sau
// sau moi lan an nut thi mau se thanh mau do va se di chuyen 
// lan luot qua cac ten NYM
// cac ten duoc luot qua se thanh mau den  
// Lấy danh sách các phần tử NYM và nút
// Lấy danh sách các phần tử NYM và nút
const nymElements = document.querySelectorAll("h3");
const changeColorBtn = document.querySelector("button");

let currentIndex = 0;

function thayMau() {
  // Đặt màu đỏ cho phần tử NYM hiện tại
  nymElements[currentIndex].style.color = "red";

  // Đặt màu đen cho các phần tử NYM trước đó
  if (currentIndex > 0) {
    nymElements[currentIndex - 1].style.color = "black";
  }

  currentIndex++;

  // Nếu đã duyệt qua tất cả các phần tử NYM, quay lại đầu
  if (currentIndex === nymElements.length) {
    currentIndex = 0;
    nymElements[nymElements.length - 1].style.color = "black";
  }
}
