// in tu 1 den 10
var n = prompt("nhap n: ",n);
for(var x = 1; x<=n;x++ ){
    console.log(x);
}


//cac kieu du lieu trong js 

//string type

let hoTen = "Nguyen Van Phi";
console.log(hoTen);
//dem so ki tu
//ham length
console.log(hoTen.length);
// note : Dau cach cung la 1 ki tu 

// cắt chuỗi từ vị trí x đến vị trí y 
console.log(hoTen.substring(2,5));
// lấy từ vị trí x đến hết vị trí của y


// bỏ khoảng trắng ở đầu và cuối của chuỗi
console.log(`${hoTen.trimStart()}`);



// bỏ khoảng trắng ở đầu chuỗi
console.log(`${hoTen.trimStart()}`);
// bỏ khoảng trắng ở cuối
console.log(`${hoTen.trimEnd()}`);

// nối chuỗi của 2 hàm riêng biệt
console.log(chucVu.concat(" ",hoTen));
// viết hoa tất cả các kí tự có trong chuỗi 
console.log(hoTen.toUpperCase());
// viết thường tất cả kí tự có trong chuỗi
console.log(hoTen.toLowerCase());

let so1 = 3 ;
let so2 = 1.23456;

let a = "abc";

// nếu là false thì sẽ là number
// nếu là true thì sẽ là chuỗi 
// hàm isNAN
console.log(isNaN(so1));
console.log(isNaN(so2));
// hàm isInteger
// nếu kết quả là true thì kiểu là number
console.log(Number.isInteger(so1));
// làm tròn 
// toFixed
console.log(so2.toFixed(3));
// lưu ý : làm tròn đến phần từ thứ x trong ()
// nếu số đường sau từ 0 - 4 thì số x sẽ làm tròn xuống
// nếu số đứng sau từ 5 - 9 thì số x sẽ làm tròn lên 

console.log(so2.toPrecision(3));
// lafm Precions lafm tròn cả phân số nguyên trước dấu , 

//bigint 
let isBigInt = 987654321n;
console.log(typeof isBigInt);

//boolean type
// co 2 trang thai true hoac flase'

// nhập họ tên năm sinh giới ( nam = 0 , nữ = 1)
// kiểm tra xem người này có đủ tuổi đi nghĩa vụ hay không
// in ra được là ông / bà theo giới tính
// nếu đủ tuổi >= && <=27 

let hoTen1 = prompt("Nhap vao ho va ten: ");
let namSinh = prompt("Nhap nam sinh: ");
let gioiTinh = prompt("Nhap vao gioi tinh");

let tuoi = new Date().getFullYear() - namSinh;

if(gioiTinh == 0 && tuoi >= 18 && tuoi <=27 ){
    console.log(`Ông ${hoTen} đủ tuổi đi nghĩa vụ quân sự`);
} else if (gioiTinh == 1 && tuoi >= 18 && tuoi <=27){
    console.log(`Ông ${hoTen} không đủ tuổi đi ngĩa vụ quân sự`);
} else if (gioiTinh == 0 && tuoi < 18  || tuoi > 27){
    console.log(`Bà ${hoTen} không đủ tuổi đi ngĩa vụ quân sự`);
} else if (gioiTinh == 1 && tuoi < 18  || tuoi > 27){
    console.log(`Bà ${hoTen} không đủ tuổi đi ngĩa vụ quân sự`);
}


let ongBa = gioiTinh == 0 ? "Ông":"Bà";
let checkTuoi = tuoi >= 18 && tuoi <=27 ? "đủ":"chưa đủ"
console.log(`${ongBa} ${hoTen1} ${checkTuoi}`)


