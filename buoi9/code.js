function myButton(){
    // dung DOM de truy cap den cac phan thu html theo class
  //  let arr = document.getElementsByClassName('test');
    // tra ra mang doi tuong chinh la cac phan tu HTML co trong class
    //console.log(arr);

    // console.log(arr[0]).outerText);

    //for (let item of arr){
     //   console.log(item.outerText);
    //}
// Dung Dom de truy cap den cac phan thu HTML theo class test2
// in ra toan bo gia tri cua mang test2
// lay ra gia tri cua phan tu xin chao 4
//}
//function myButton1(){
//   let test = document.getElementsByClassName('test2');
  //  console.log(test);
       
   // for (let item of test){
    //    console.log(item.outerText);
 
  // }
   //console.log(test2[1].outerText);
   //arrtest2[1].style.color = 'red';
//}

let ten = document.getElementById('name').value;
let tuoi = document.getElementById('tuoi').value;
let tinhThanh = document.getElementById('Tinh');
let queQuan = "";

if (tinhThanh.value === "1") {
    console.log("Ha Noi");
    queQuan = "Ha Noi";
} else if (tinhThanh.value === "2") {
    console.log("Hai Phong");
    queQuan = "Hai Phong";
} else if (tinhThanh.value === "3") {
    console.log("TPHCM");
    queQuan = "TPHCM";
}
let result = `
        <tr>
            <th>Ho va Ten</th>
            <th>Tuoi</th>
            <th>Que Quan</th>
        </tr>

        <tr>
            <td>${ten}</td>
            <td>${tuoi}</td>
            <td>${queQuan}</td>
        </tr>
    `;

    let ketqua = document.getElementById('ketqua');
    ketqua.innerHTML = result;
}
// chèn chuỗi HTML 
// tạo 2 ô input nhập vào chiều dài và chiều rộng của HCM
// tạo 1 nút button có sự kiện onclick
// trong hàm thực hiện sự kiện onclick tính chu vi và diện tích HCM
// hiển thị tất cả góa trị ra talbe
// ( chiều dài , chiều rộng, chu vi , diện tích )