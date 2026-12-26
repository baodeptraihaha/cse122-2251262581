const formCongViec = document.getElementById('form-cong-viec');
const oCongViecMoi = document.getElementById('cong-viec-moi');
const danhSach = document.getElementById('danh-sach');
const thongBaoTrong = document.getElementById('thong-bao-trong');
const thongKe = document.getElementById('thong-ke');

let congViec = [];
let idTiepTheo = 1;

function veDanhSach() {
    danhSach.replaceChildren();

    congViec.forEach((viec) => {
        const dong = document.createElement('li');
        dong.dataset.id = viec.id;
        if (viec.done) dong.classList.add('done');

        const oKiem = document.createElement('button');
        oKiem.className = 'o-kiem';
        oKiem.type = 'button';
        oKiem.setAttribute('aria-pressed', String(viec.done));
        oKiem.setAttribute('aria-label', viec.done ? 'Đánh dấu chưa hoàn thành' : 'Đánh dấu hoàn thành');
        oKiem.textContent = viec.done ? '✓' : '';

        const tenViec = document.createElement('button');
        tenViec.className = 'ten-viec';
        tenViec.type = 'button';
        tenViec.textContent = viec.ten;

        const nutXoa = document.createElement('button');
        nutXoa.className = 'nut-xoa';
        nutXoa.type = 'button';
        nutXoa.dataset.action = 'xoa';
        nutXoa.setAttribute('aria-label', `Xóa công việc: ${viec.ten}`);
        nutXoa.textContent = 'Xoá';

        dong.append(oKiem, tenViec, nutXoa);
        danhSach.append(dong);
    });

    const soViecChuaXong = congViec.filter((viec) => !viec.done).length;
    thongKe.textContent = `Còn ${soViecChuaXong} việc chưa hoàn thành`;
    thongBaoTrong.hidden = congViec.length > 0;
}

formCongViec.addEventListener('submit', (event) => {
    event.preventDefault();
    const ten = oCongViecMoi.value.trim();
    if (!ten) {
        oCongViecMoi.focus();
        return;
    }

    congViec.push({ id: idTiepTheo++, ten, done: false });
    oCongViecMoi.value = '';
    veDanhSach();
    oCongViecMoi.focus();
});

danhSach.addEventListener('click', (event) => {
    const dong = event.target.closest('li[data-id]');
    if (!dong) return;

    const id = Number(dong.dataset.id);
    if (event.target.closest('[data-action="xoa"]')) {
        congViec = congViec.filter((viec) => viec.id !== id);
    } else {
        const viec = congViec.find((item) => item.id === id);
        if (viec) viec.done = !viec.done;
    }

    veDanhSach();
});

veDanhSach();
