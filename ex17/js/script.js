const formDangKy = document.getElementById('form-dang-ky');
const thongBaoForm = document.getElementById('thong-bao-form');
const daKiemTra = new Set();

const cacTruong = {
    'ho-ten': {
        kiemTra: (giaTri) => Array.from(giaTri.trim()).length >= 2
            ? ''
            : 'Vui lòng nhập họ và tên gồm ít nhất 2 ký tự.'
    },
    email: {
        kiemTra: (giaTri) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(giaTri.trim())
            ? ''
            : 'Vui lòng nhập email hợp lệ, ví dụ an.nv@tlu.edu.vn.'
    },
    'mat-khau': {
        kiemTra: (giaTri) => Array.from(giaTri).length >= 6
            ? ''
            : 'Mật khẩu cần có ít nhất 6 ký tự.'
    },
    'xac-nhan': {
        kiemTra: (giaTri) => {
            if (!giaTri) return 'Vui lòng nhập lại mật khẩu.';
            return giaTri === document.getElementById('mat-khau').value
                ? ''
                : 'Mật khẩu xác nhận chưa khớp.';
        }
    }
};

function kiemTraTruong(id) {
    const oNhap = document.getElementById(id);
    const thongBao = document.getElementById(`tb-${id}`);
    const loi = cacTruong[id].kiemTra(oNhap.value);

    oNhap.classList.remove('loi', 'ok');
    thongBao.classList.remove('loi', 'ok');

    if (loi) {
        oNhap.classList.add('loi');
        oNhap.setAttribute('aria-invalid', 'true');
        thongBao.classList.add('loi');
        thongBao.textContent = `✗ ${loi}`;
        return false;
    }

    oNhap.classList.add('ok');
    oNhap.setAttribute('aria-invalid', 'false');
    thongBao.classList.add('ok');
    thongBao.textContent = '✓ Hợp lệ.';
    return true;
}

formDangKy.addEventListener('input', (event) => {
    const id = event.target.id;
    if (!cacTruong[id]) return;

    daKiemTra.add(id);
    kiemTraTruong(id);
    thongBaoForm.textContent = '';

    if (id === 'mat-khau' && (daKiemTra.has('xac-nhan') || document.getElementById('xac-nhan').value)) {
        daKiemTra.add('xac-nhan');
        kiemTraTruong('xac-nhan');
    }
});

formDangKy.addEventListener('submit', (event) => {
    event.preventDefault();
    let hopLe = true;
    let truongLoiDauTien = null;

    Object.keys(cacTruong).forEach((id) => {
        daKiemTra.add(id);
        if (!kiemTraTruong(id)) {
            hopLe = false;
            truongLoiDauTien ||= document.getElementById(id);
        }
    });

    if (!hopLe) {
        thongBaoForm.textContent = '';
        truongLoiDauTien.focus();
        return;
    }

    thongBaoForm.textContent = 'Đăng ký hợp lệ!';
});
