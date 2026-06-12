// Hàm là một đoạn code được đóng gói để sử dụng  
// Hàm mang tính tái sử dụng 

// Hàm có 2 loại :
// hàm có trả về thì có return 
// hàm không trả về thì không có return 

// khai báo hàm không trả về 
// bài toán tính tổng 

 // cú pháp function => tên hàm (){ đoạn mã code }  
 // trong khe ngoặc () nếu có biến bên trong thì nó là hàm có tham số  và ngược lại 

//function tingTong(a,b){

//    let tong = a + b;
//    alert(tong);
//} 
//tingTong(8,9);


//function chuviTG(a,b,c){
//   
//    let chuvi = a + b + c;
//    alert(chuvi);
//}
//chuviTG(5,5,5)

// hàm có trả về 
//function tingTongReturn(a,b){
//    return a + b;
//
//}
//var tong1 = tingTongReturn(20,37);
//alert(tong1);

// nhập vào chiều dài , chiều rộng hình chữ nhật 
// tính chu vi và diện tích của hình chữ nhật
// sừ dụng hàm có trả về có tham số

// nhập n cho biết n là số chẵn hay số lẻ 

//let n = prompt("Nhập giá trị của n: ");
//function chanle(n) {
//if (n%2 === 0) {
//     return a = n + " là số chẵn";
//      } else {
//     return b = n + " là số lẻ";
//    }
//}
//let c = chanle(n);
//alert(c);
// 
//var chieudai = parseFloat(prompt("Nhập chiều dài: "));
//var chieurong = parseFloat(prompt("Nhập chiều rộng: "));

//function tinhChuVi(chieuDai, chieuRong) {
//    var chuVi = 2 * (chieuDai + chieuRong);
//    return chuVi;
//}

//var chuVi = tinhChuVi(chieudai, chieurong);
//alert("Chu vi của hình chữ nhật là: " + chuVi);

//function tinhDienTich(chieuDai, chieuRong) {
//    var dienTich =  chieuDai * chieuRong;
//    return dienTich;
//}

//var dienTich = tinhDienTich(chieudai, chieurong);
//alert("Chu vi của hình chữ nhật là: " + dienTich);

// Nhập vào từ bàn phím 1 số N yêu cầu tính gai thừa của n
// có hàm trả về 

let n = prompt("Nhap N: ");
function giaiThua(n){
    let s = 1;
    for(let i = 1; i <=n; i++){
        s*=i;
        
    }
}