const duongDanAnh = '../Anh/Bai13/';

function capNhatChuSo(id, n) {
    const chuSoChuc = Math.floor(n / 10);
    const chuSoDonVi = n % 10;
    const imgChuc = document.getElementById(`${id}-chuc`);
    const imgDonVi = document.getElementById(`${id}-don-vi`);

    imgChuc.src = `${duongDanAnh}${chuSoChuc.toString().padStart(2, '0')}.gif`;
    imgDonVi.src = `${duongDanAnh}${chuSoDonVi.toString().padStart(2, '0')}.gif`;
    imgChuc.alt = String(chuSoChuc);
    imgDonVi.alt = String(chuSoDonVi);
}

function capNhat() {
    const bayGio = new Date();
    capNhatChuSo('gio', bayGio.getHours());
    capNhatChuSo('phut', bayGio.getMinutes());
    capNhatChuSo('giay', bayGio.getSeconds());

    const gio = bayGio.getHours();
    document.getElementById('loi-chao').textContent = gio < 12
        ? 'Chào buổi sáng!'
        : gio < 18 ? 'Chào buổi chiều!' : 'Chào buổi tối!';
}

capNhat();
setInterval(capNhat, 1000);
