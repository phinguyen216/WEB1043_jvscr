// Bài 1:
function tinhTong(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
      sum += i;
    }
    return sum;
  }
  
  let n = parseInt(prompt("Nhập số n:"));
  let ketqua1 = tinhTong(n);
  console.log("Tổng các số từ 1 đến", n, "là:", ketqua1);
  
  // Bài 2:
  function isPrimeNumber(n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    
    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) {
        return false;
      }
    }
    return true;
  }
  
  let so = parseInt(prompt("Nhập một số nguyên dương:"));
  let ketqua2 = isPrimeNumber(so);
  if (ketqua2) {
    console.log(so, "là số nguyên tố.");
  } else {
    console.log(so, "không là số nguyên tố.");
  }
  
  // Bài 3:
  function daoNguoc(str) {
    return str.split('').reverse().join('');
  }
  
  let chuoi = prompt("Nhập một chuỗi kí tự:");
  let ketqua3 = daoNguoc(chuoi);
  console.log("Chuỗi đảo ngược là:", ketqua3);
  
  // Bài 4:
  function bangcuuChuong(n) {
    for (let i = 1; i <= 10; i++) {
      console.log(n + " x " + i + " = " + (n * i));
    }
  }
  
  let bangSo = parseInt(prompt("Nhập số n:"));
  console.log("Bảng cửu chương", bangSo, ":");
  bangcuuChuong(bangSo);
  