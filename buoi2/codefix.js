let hoTen1 = prompt("Nhập họ tên: ");
let namSinh = prompt("Nhập năm sinh: ");
let gioiTinh = prompt("Nhập giới tính (nam = 0, nữ = 1): ");

let tuoi = new Date().getFullYear() - namSinh;

let ongBa = gioiTinh == 0 ? "Ông" : "Bà";
let checkTuoi = tuoi >= 18 && tuoi <= 27 ? "đủ" : "chưa đủ";
console.log(`${ongBa} ${hoTen1} ${checkTuoi}`);
