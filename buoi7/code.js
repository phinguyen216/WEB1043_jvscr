// class  (lớp) là tập hợp của nhiều đối tượng có
// chung thuộc tính và phương thức

// tạo một class sinhvien
// thuộc tính gồm tên , năm sinh
// phương thức tính tuổi ( có trả về )
// tạo 1 mảng đối tượng gồm 5 phần tử thông qua class
// tin ra toàn bộ thuộc tính và tuổi 

 function sinhVien(ten,namsinh){
    // cú pháp của class
    // function tên_class()
    this.name = ten;
    this.namsinh = namsinh;

    // khai báo phương thức
    this.tinhTuoi = function (){
        let namNay = new Date().getFullYear();
        return namNay - this.age;
    }
 }
// tạo mảng rỗng 
 let arrSV = [];
 arrSV.push(new sinhVien("Nguyễn Văn A", 2004));
 console.log(arrSV);

 for(let item of arrSV){
    console.log(item.name);
    console.log(item.age);
    console.log(item.tinhTuoi);
    for(let key in item ){
        console.log(item[key])
    }
 }