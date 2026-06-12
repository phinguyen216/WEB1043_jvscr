// đối tượng có 2 thành phần 
// thuộc tính ( cấu đặc điểm ) là những thành phần cầu thành nên đối tượng
// phương thức (các hoạt động) của đối tượng
// đa hình , trìu tượng , đóng gói , kế thừa 

 //let sv1 = {
 //   ten: "Nguyễn Văn A", // thuộc tính
 //   tuoi: 18, // tên_thuộc_tính : giá trị 
 //   lop: "WD18406",
 //   nganhhoc: "CNTT",
 //   di: function(){ // phương thức
  //      alert("Đi bằng 2 chân"); // ten_phuong_thuc: function(){}
 //   },
  //  hienthi: function (){
  //      return this.ten + "-" + this.lop;
   // } 
 //}
 //console.log(sv1);
 //console.log(sv1['ten']);
 // gọi phương thức
 //sv1.di();
 //console.log(sv1.hienthi());
 // tạo 1 đối tượng là crush gồm những gồm những thuộc tính sau
 // Tên , năm sinh , lớp , vòng 1 , vòng 2 ,vòng 3 
 // hiện thị lần lượt các thuộc tính trên 
 // đối tượng có 1 phương thức là tính trung bình số đo 3 vòng

 //let crush = {
   // ten: "Võ",
//    tuoi: 2004,
  //  lop: "WD18406",
   // vong1:90,
   // vong2:60,
   // vong3:90,
   // hienthi: function (){
    //    return this.ten + "-"  +this.lop;
   // },
   // tinhTrungBinh: function(){
    //    return (this.vong1 + this.vong2 + this.vong3) / 3 
      //   }
 //}
 //console.log(crush);   
 //console.log("trung bình số đo 3 vòng là: ",crush.tinhTrungBinh());
 // tạo một nút hình chữ nhật với sự kiện onclick
 // tạo hàm tính toán 
 // gồm 2 thuộc tính chiều dài và chiều rộng 
 // chiều dài chiều rộng nhập từ bàn phím 
 // phương thức tính chu vi và tính diện tích 
 // click vào hình chữ nhật lập tính in ra màn hình kết quả
 // diện tích và chu vi hình chữ nhật 
function hinhChuNhat(){
    let chieuDai = Number(promt ("nhập chiều dài"));
    let chieuRong = Number(promt ("nhập nhiều rộng"));
    let hinhChuNhat = {
    chieu_dai: chieuDai,
    chieu_rong: chieuRong,

    tinhChuvi: funciton(){
        let chuVi = (this.chieu_dai + this.chieu_rong) * 2;
        console.log("chu vi hình chữ nhật là: ", chuVi);

    },
    tinhDienTich: funciton(){
        let dienTich = this.chieu_Dai * this.chieu_rong 
    }
    }
    
 }
