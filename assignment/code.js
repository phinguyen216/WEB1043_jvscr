 // Kiểm tra là số
 function isNum(num) {
    var regex = /^\d+$/;
    return regex.test(num);
}

// Kiểm tra là email
function isEmail(email) {
    var regex = /^\b[A-Z0-9._%-]+@[A-Z0-9.-]+\.[A-Z]{2,4}\b$/i;
    return regex.test(email);
}

// Kiểm tra là số điện thoại việt nam
function isMobileVietNam(mobile) {
    var regex = /((09|03|07|08|05)+([0-9]{8})\b)/g;
    return regex.test(mobile);
}
function generateCode(length) {
    var result = [];
    var characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    var charactersLength = characters.length;
    for (var i = 0; i < length; i++) {
        result.push(characters.charAt(Math.floor(Math.random() * charactersLength)));
    }
    return result.join('');
}

function inthongTin() {
    var name = document.getElementById('name').value;
    var cmnd = document.getElementById('CMND').value;
    var email = document.getElementById('email').value;
    var phone = document.getElementById('Phone').value;
    var birthdate = document.getElementById('birthdate').value;
    var hanhLy = document.getElementById('text').value;
    var payment_method = document.getElementById('pay').value;
    var chuyenBay = document.getElementById('payment_method').value;
    var gender = document.querySelector('input[name="gender"]:checked');

    if (!name || !cmnd || !email || !phone || !birthdate || !hanhLy) {
        alert('Vui lòng điền đầy đủ thông tin');
        return;
    }

    if (!isNum(cmnd) || cmnd.length !== 12) {
        alert('Chứng minh thư phải là 12 số không có chữ');
        return;
    }

    if (!isEmail(email)) {
        alert('Email không hợp lệ vui lòng nhập đúng như hướng dẫn ( không bao gồm các kí tự đặc biệt khác ngoài @ )');
        return;
    }

    if (!isMobileVietNam(phone)) {
        alert('Số điện thoại không hợp lệ');
        return;
    }
    var code = generateCode(6);
    var tableContent = `
        <tr>
            <th>Họ và Tên</th>
            <th>Chứng Minh Thư</th>
            <th>Email</th>
            <th>Giới Tính</th>
            <th>Số Điện Thoại</th>
            <th>Chọn Chuyến Bay</th>
            <th>Ngày Sinh</th>
            <th>Hành Lý</th>
            <th>Hình Thức Thanh Toán</th>
        </tr>
        <tr>
            <td>${name}</td>
            <td>${cmnd}</td>
            <td>${email}</td>
            <td>${gender ? gender.value : ''}</td>
            <td>${phone}</td>
            <td>${chuyenBay}</td>
            <td>${birthdate}</td>
            <td>${hanhLy}</td>
            <td>${payment_method}</td>
        </tr>
    `;
    document.getElementById("ketqua").innerHTML = tableContent;
    Swal.fire({
        title: "Thông tin đặt vé",
        html: tableContent,
        icon: "success",
    });
}