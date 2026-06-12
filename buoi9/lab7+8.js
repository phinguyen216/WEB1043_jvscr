function tinhChuViVaDienTich() {
    let chieuDai = parseFloat(document.getElementById('chieuDai').value);
    let chieuRong = parseFloat(document.getElementById('chieuRong').value);
    let chuVi = 2 * (chieuDai + chieuRong);
    let dienTich = chieuDai * chieuRong;
    let result = `
        <tr>
            <th>Chiều Dài</th>
            <th>Chiều Rộng</th>
            <th>Chu Vi</th>
            <th>Diện Tích</th>
        </tr>
        <tr>
            <td>${chieuDai}</td>
            <td>${chieuRong}</td>
            <td>${chuVi}</td>
            <td>${dienTich}</td>
        </tr>
    `;
    let ketqua = document.getElementById('ketqua');
    ketqua.innerHTML = result;
}