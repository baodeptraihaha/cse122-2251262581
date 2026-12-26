const formLich = document.getElementById('form-lich');
const oNgay = document.getElementById('ngay');
const oThang = document.getElementById('thang');
const oNam = document.getElementById('nam');
const loiNhap = document.getElementById('loi-nhap');

function hienThiNgay(date) {
    document.getElementById('nam-hien-thi').textContent = date.getFullYear();
    document.getElementById('thang-hien-thi').textContent = `Tháng ${date.getMonth() + 1}`;
    document.getElementById('ngay-hien-thi').textContent = date.getDate();

    const thu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' }).format(date);
    document.getElementById('thu-hien-thi').textContent = thu.charAt(0).toLocaleUpperCase('vi-VN') + thu.slice(1);
}

const bayGio = new Date();
hienThiNgay(bayGio);
oNgay.value = bayGio.getDate();
oThang.value = bayGio.getMonth() + 1;
oNam.value = bayGio.getFullYear();

const gio = new Date().getHours();
document.getElementById('loi-chao').textContent = gio < 12
    ? 'Chào buổi sáng!'
    : gio < 18 ? 'Chào buổi chiều!' : 'Chào buổi tối!';

formLich.addEventListener('submit', (event) => {
    event.preventDefault();
    loiNhap.textContent = '';

    const ngay = Number(oNgay.value);
    const thang = Number(oThang.value);
    const nam = Number(oNam.value);

    if (!Number.isInteger(ngay) || !Number.isInteger(thang) || !Number.isInteger(nam) || nam < 1 || thang < 1 || thang > 12 || ngay < 1 || ngay > 31) {
        loiNhap.textContent = 'Vui lòng nhập ngày, tháng và năm hợp lệ.';
        return;
    }

    const ngayChon = new Date(nam, thang - 1, ngay);
    if (ngayChon.getFullYear() !== nam || ngayChon.getMonth() !== thang - 1 || ngayChon.getDate() !== ngay) {
        loiNhap.textContent = 'Ngày này không tồn tại trong tháng đã chọn.';
        return;
    }

    hienThiNgay(ngayChon);
});
