// Bài 1:
function Rectangle(chieuRong, chieuCao) {
    this.width = chieuRong;
    this.height = chieuCao;
  
    this.tinhDienTich = function() {
      let dienTich = this.width * this.height;
      console.log("Diện tích hình chữ nhật là:", dienTich);
    };

    this.tinhchuVi = function(){
        let chuVi = 2  *  (this.width + this.height);
        console.log("Chu Vi hình chữ nhật là :", chuVi); 
      };
  }
  
  let chieuRong = Number(prompt("Nhập chiều rộng"));
  let chieuCao = Number(prompt("Nhập chiều cao"));

  let ketqua = new Rectangle(chieuRong, chieuCao);
  ketqua.tinhDienTich();
  ketqua.tinhchuVi();
  // Bài 2:
  function MobilePhone(hangSX, mauSP, giaSP) {
  this.brand = hangSX;
  this.model = mauSP;
  this.price = giaSP;

  this.displayInfo = function() {
    console.log(`Thông tin điện thoại: ${this.brand} ${this.model} ${this.price} đồng`);
  };
}

let dienthoai = new MobilePhone("Samsung", "Samsung A12", 4000000);
dienthoai.displayInfo();
// Bài 3:
function Product(tenSP,giaSP){
    this.name = tenSP;
    this.price = giaSP;

this.discount = function (giamGia){
    this.price = this.price * (1 - giamGia);
};
}
let sanPham = new Product ("Áo Thun", 200000);
console.log("Giá Gốc: ", sanPham.price);

sanPham.discount(0.2);
console.log("Giá sau khi giảm: ", sanPham.price);