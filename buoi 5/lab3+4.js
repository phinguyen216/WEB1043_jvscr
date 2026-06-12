// Bài 1 : tính tổng mảng
function tinhTongMang(arr){
    let tong = 0;
    for (let i = 0; i < arr.length; i++){
        tong += arr[i];
    }
    return tong;
}
let mang1 = [1,2,3,4,5];
console.log(tinhTongMang(mang1));
// Bài 2 : tìm giá trị lớn nhất trong mảng 
function timGiaTriLonNhat(arr){
    let max = arr[0];
    for(let i = 1; i < arr.length; i++){
        if(arr[i] > max ){
            max = arr[i];
        }
    }
    return max;
}
let mang2 = [1,5,18,20,90];
console.log(timGiaTriLonNhat(mang2));
// Bài 3 : Tìm các số chẵn trong mảng 
function timSoChan(arr){
    let soChan = [];
    for ( let i = 0; i < arr.length; i++){
        if(arr[i] % 2 === 0 ){
            soChan.push(arr[i]);
        }
    }
    return soChan;
}
let mang3 = [0, 1, 2, 3, 4, 5, 6, 7, 8];
console.log(timSoChan(mang3));

// Bài 4 : Tìm số lần xuất hiện của một phần tử trong mảng 
function demSoLan(arr,giatri){
    let dem = 0;
    for(let i = 0; i < arr.length; i++ ){
        if(arr[i] === giatri ){
            dem++;
        }
    }
    return dem;
}
let mang4 = [1,2,3,4,5,6,7,3,2];
console.log(demSoLan(mang4), 2);
