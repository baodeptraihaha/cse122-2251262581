const phepTinh = document.getElementById('phep-tinh');
const ketQua = document.getElementById('ket-qua');
const luoiPhim = document.querySelector('.luoi-phim');
let bieuThuc = '';
let daTinh = false;

function capNhatManHinh() {
    phepTinh.textContent = bieuThuc || '\u00a0';
}

function xoaManHinh() {
    bieuThuc = '';
    daTinh = false;
    ketQua.textContent = '0';
    capNhatManHinh();
}

function tinhBieuThuc(source) {
    const compact = source.replace(/\s+/g, '');
    const tokens = compact.match(/(?:\d+\.?\d*|\.\d+)|[()+\-−×÷*\/%]/g) || [];
    if (!compact || tokens.join('') !== compact) {
        throw new Error('Biểu thức không hợp lệ');
    }

    let viTri = 0;

    function bieuThucCongTru() {
        let giaTri = hangNhanChia();
        while (tokens[viTri] === '+' || tokens[viTri] === '-' || tokens[viTri] === '−') {
            const phepToan = tokens[viTri++];
            const soHang = hangNhanChia();
            giaTri = phepToan === '+' ? giaTri + soHang : giaTri - soHang;
        }
        return giaTri;
    }

    function hangNhanChia() {
        let giaTri = soCoDau();
        while (['×', '*', '÷', '/'].includes(tokens[viTri])) {
            const phepToan = tokens[viTri++];
            const soHang = soCoDau();
            giaTri = phepToan === '×' || phepToan === '*'
                ? giaTri * soHang
                : giaTri / soHang;
        }
        return giaTri;
    }

    function soCoDau() {
        if (tokens[viTri] === '+' || tokens[viTri] === '-' || tokens[viTri] === '−') {
            const dau = tokens[viTri++];
            const giaTri = soCoPhanTram();
            return dau === '+' ? giaTri : -giaTri;
        }
        return soCoPhanTram();
    }

    function soCoPhanTram() {
        let giaTri = soNguyenTo();
        while (tokens[viTri] === '%') {
            viTri++;
            giaTri /= 100;
        }
        return giaTri;
    }

    function soNguyenTo() {
        const token = tokens[viTri++];
        if (token === '(') {
            const giaTri = bieuThucCongTru();
            if (tokens[viTri] !== ')') {
                throw new Error('Thiếu dấu đóng ngoặc');
            }
            viTri++;
            return giaTri;
        }
        if (token === undefined || !/^(?:\d+\.?\d*|\.\d+)$/.test(token)) {
            throw new Error('Biểu thức không hợp lệ');
        }
        return Number(token);
    }

    const ketQuaTinh = bieuThucCongTru();
    if (viTri !== tokens.length || !Number.isFinite(ketQuaTinh)) {
        throw new Error('Biểu thức không hợp lệ');
    }
    return Number(ketQuaTinh.toPrecision(12)).toString();
}

function themToanTu(phepToan) {
    const hienTai = bieuThuc.trimEnd();
    const kyTuCuoi = hienTai.slice(-1);
    const dangCoToanTuCuoi = ['+', '−', '-', '×', '÷', '*', '/'].includes(kyTuCuoi);

    if (!hienTai) {
        if (phepToan === '−') bieuThuc = '−';
        return;
    }

    if (dangCoToanTuCuoi) {
        if (phepToan === '−' && kyTuCuoi !== '−' && kyTuCuoi !== '-') {
            bieuThuc = `${hienTai} − `;
        } else if (phepToan !== '−') {
            bieuThuc = `${hienTai.slice(0, -1).trimEnd()} ${phepToan} `;
        }
        return;
    }

    if (kyTuCuoi === '(') {
        if (phepToan === '−') bieuThuc += '−';
        return;
    }
    bieuThuc = `${hienTai} ${phepToan} `;
}

function themNgoac() {
    const compact = bieuThuc.replace(/\s/g, '');
    const moNgoac = (compact.match(/\(/g) || []).length;
    const dongNgoac = (compact.match(/\)/g) || []).length;
    const kyTuCuoi = compact.slice(-1);
    const coTheDong = /[\d.)%]/.test(kyTuCuoi);

    if (moNgoac > dongNgoac && (coTheDong || kyTuCuoi === '(')) {
        bieuThuc += ')';
    } else {
        if (coTheDong) bieuThuc += ' × ';
        bieuThuc += '(';
    }
}

function themGiaTri(giaTri) {
    if (daTinh && /[\d.]/.test(giaTri)) {
        bieuThuc = '';
        ketQua.textContent = '0';
    }
    daTinh = false;

    const kyTuCuoi = bieuThuc.trimEnd().slice(-1);
    if (/^[\d.]$/.test(giaTri) && (kyTuCuoi === ')' || kyTuCuoi === '%')) {
        bieuThuc += ' × ';
    }

    if (giaTri === '.') {
        const phanSoHienTai = bieuThuc.split(/[+−\-×÷*\/%()]/).pop();
        if (phanSoHienTai.includes('.')) return;
        if (!phanSoHienTai || /[+−\-×÷*/(]\s*$/.test(bieuThuc)) {
            bieuThuc += '0';
        }
    }

    bieuThuc += giaTri;
}

function xoaKyTuCuoi() {
    bieuThuc = bieuThuc.trimEnd();
    if (bieuThuc.endsWith(' ')) bieuThuc = bieuThuc.trimEnd();
    bieuThuc = bieuThuc.slice(0, -1).trimEnd();
    daTinh = false;
    capNhatManHinh();
}

function thucHien(phepToan) {
    if (['+', '−', '×', '÷'].includes(phepToan)) {
        if (daTinh) {
            bieuThuc = ketQua.textContent;
            daTinh = false;
        }
        themToanTu(phepToan);
    } else if (phepToan === '%') {
        if (/[\d.)]$/.test(bieuThuc.trimEnd())) bieuThuc += '%';
    } else {
        themGiaTri(phepToan);
    }
    capNhatManHinh();
}

function tinh() {
    if (!bieuThuc.trim()) return;
    try {
        ketQua.textContent = tinhBieuThuc(bieuThuc);
        daTinh = true;
    } catch {
        ketQua.textContent = 'Lỗi';
        daTinh = true;
    }
}

luoiPhim.addEventListener('click', (event) => {
    const nut = event.target.closest('button');
    if (!nut) return;

    if (nut.dataset.action === 'clear') {
        xoaManHinh();
    } else if (nut.dataset.action === 'equals') {
        tinh();
    } else if (nut.hasAttribute('data-parenthesis')) {
        if (daTinh) {
            bieuThuc = '';
            ketQua.textContent = '0';
            daTinh = false;
        }
        themNgoac();
        capNhatManHinh();
    } else if (nut.dataset.value) {
        thucHien(nut.dataset.value);
    }
});

document.addEventListener('keydown', (event) => {
    if (/^\d$/.test(event.key) || event.key === '.') {
        thucHien(event.key);
    } else if (event.key === '+') {
        thucHien('+');
    } else if (event.key === '-') {
        thucHien('−');
    } else if (event.key === '*') {
        thucHien('×');
    } else if (event.key === '/') {
        thucHien('÷');
    } else if (event.key === '%') {
        thucHien('%');
    } else if (event.key === '(' || event.key === ')') {
        if (!daTinh) {
            bieuThuc += event.key;
            capNhatManHinh();
        }
    } else if (event.key === 'Enter' || event.key === '=') {
        event.preventDefault();
        tinh();
    } else if (event.key === 'Backspace') {
        event.preventDefault();
        xoaKyTuCuoi();
    } else if (event.key === 'Escape') {
        xoaManHinh();
    } else {
        return;
    }
    event.preventDefault();
});
