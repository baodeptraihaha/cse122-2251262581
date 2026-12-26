const kyQuan = [
    {
        ten: 'Vịnh Hạ Long',
        anh: 'VinhHaLong.jpg',
        moTaAnh: 'Những đảo đá vôi trên Vịnh Hạ Long',
        moTa: 'Gần 2.000 đảo đá vôi tạo nên cảnh quan độc đáo. Di sản thiên nhiên thế giới thuộc tỉnh Quảng Ninh.'
    },
    {
        ten: 'Hang Sơn Đoòng',
        anh: 'HangDongSonDoong.jpg',
        moTaAnh: 'Không gian rộng lớn bên trong Hang Sơn Đoòng',
        moTa: 'Hang động tự nhiên lớn nhất thế giới, nằm trong vùng Phong Nha – Kẻ Bàng, tỉnh Quảng Bình.'
    },
    {
        ten: 'Thác Bản Giốc',
        anh: 'ThacBanGioc.jpg',
        moTaAnh: 'Dòng thác Bản Giốc giữa núi rừng Cao Bằng',
        moTa: 'Một trong những thác nước đẹp nhất Việt Nam, nằm giữa khung cảnh núi rừng Cao Bằng.'
    },
    {
        ten: 'Fansipan',
        anh: 'Fansipan.webp',
        moTaAnh: 'Đỉnh Fansipan cao vút giữa mây trời',
        moTa: '“Mái nhà Đông Dương” cao 3.147 m, là điểm đến nổi tiếng thuộc tỉnh Lào Cai.'
    },
    {
        ten: 'Đồng bằng sông Cửu Long',
        anh: 'DbSongCuuLong.jpg',
        moTaAnh: 'Sông nước và vườn cây ở đồng bằng sông Cửu Long',
        moTa: 'Vựa lúa và miệt vườn trù phú với mạng lưới sông ngòi, kênh rạch đặc trưng miền Nam.'
    },
    {
        ten: 'Động Phong Nha',
        anh: 'DongPhongNha.jpg',
        moTaAnh: 'Thạch nhũ kỳ vĩ trong Động Phong Nha',
        moTa: 'Hệ thống hang động kỳ vĩ, thuộc Di sản thiên nhiên thế giới Phong Nha – Kẻ Bàng.'
    }
];

const luoiKyQuan = document.getElementById('luoi-ky-quan');

kyQuan.forEach((diaDanh, index) => {
    const the = document.createElement('article');
    the.className = 'the';

    const anh = document.createElement('img');
    anh.src = diaDanh.anh;
    anh.alt = diaDanh.moTaAnh;

    const noiDung = document.createElement('div');
    noiDung.className = 'noi-dung-the';

    const tieuDe = document.createElement('h2');
    tieuDe.textContent = `${index + 1}. ${diaDanh.ten}`;

    const moTa = document.createElement('p');
    moTa.textContent = diaDanh.moTa;

    noiDung.append(tieuDe, moTa);
    the.append(anh, noiDung);
    luoiKyQuan.append(the);
});
