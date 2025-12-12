// Bài tập 1
{
  document.querySelector("#form-bt1").onsubmit = (event) => {
    event.preventDefault();

    // Lấy dữ liệu
    let diemChuan = +document.querySelector("#diemChuan").value;
    let khuVuc = +document.querySelector("#khuVuc").value;
    let doiTuong = +document.querySelector("#doiTuong").value;
    let d1 = +document.querySelector("#diemMon1").value;
    let d2 = +document.querySelector("#diemMon2").value;
    let d3 = +document.querySelector("#diemMon3").value;

    let tongDiem = tinhDiem(d1, d2, d3, khuVuc, doiTuong);
    let dat = tongDiem >= diemChuan && tongDiem > 0;

    const strHTML = `
      Thông tin bảng điểm SV: <br/>
      - Điểm chuẩn: ${diemChuan} <br/>
      - Điểm cộng khu vực ưu tiên: ${khuVuc} <br/>
      - Điểm cộng đối tượng ưu tiên: ${doiTuong} <br/>
      - Điểm môn thứ 1: ${d1} <br/>
      - Điểm môn thứ 2: ${d2} <br/>
      - Điểm môn thứ 3: ${d3} <br/>
      - Tổng điểm: ${tongDiem} <br/>
      => Sinh viên <b>${dat ? "đậu" : "rớt"}</b>
  `;

    document.querySelector("#kqBT1").innerHTML = strHTML;
  };

  // Kiểm tra điểm đủ điều kiện
  function xacNhanDuTieuChan(d1, d2, d3) {
    return d1 > 0 && d2 > 0 && d3 > 0;
  }

  // Tính tổng điểm
  function tinhDiem(d1, d2, d3, uuTienKV, uuTienDT) {
    if (!xacNhanDuTieuChan(d1, d2, d3)) return 0;
    return d1 + d2 + d3 + uuTienKV + uuTienDT;
  }
}

// Bài tập 2
{
  document.querySelector("#form-bt2").onsubmit = (event) => {
    event.preventDefault();
    //input
    let tenNguoiNop = document.querySelector("#tenNop").value;
    let soKiloWatt = +document.querySelector("#soKW").value;
    //output:
    let thanhTien = tinhTienDien(soKiloWatt);
    let strHTML = `Tên người nộp: ${tenNguoiNop} - Thanh toán tiền điền: ${thanhTien.toLocaleString()} đồng`;
    document.querySelector("#kqBT2").innerHTML = strHTML;
  };

  function tinhTienDien(soKw) {
    let thanhToan = 0;
    if (soKw <= 0) {
      return 0;
    } else if (soKw <= 50) {
      thanhToan = soKw * 500;
    } else if (soKw <= 100) {
      thanhToan = 50 * 500 + (soKw - 50) * 650;
    } else if (soKw <= 200) {
      thanhToan = 50 * 500 + 50 * 650 + (soKw - 100) * 850;
    } else if (soKw <= 350) {
      thanhToan = 50 * 500 + 50 * 650 + 100 * 850 + (soKw - 200) * 1100;
    } else {
      thanhToan =
        50 * 500 + 50 * 650 + 100 * 850 + 150 * 1100 + (soKw - 350) * 1300;
    }
    return thanhToan;
  }
}

// Bài tập 3
{
  document.querySelector("#form-bt3").onsubmit = (event) => {
    event.preventDefault();
    let hoTenNop = document.querySelector("#hoTenNop").value;
    let tongThuNhap = +document.querySelector("#tongThuNhap").value;
    let soNguoiPhuThuoc = +document.querySelector("#soNguoiPhuThuoc").value;

    // 1. Tính thu nhập chịu thuế
    let thuNhapChiuThue = tongThuNhap - 4000000 - soNguoiPhuThuoc * 1600000;

    if (thuNhapChiuThue < 0) thuNhapChiuThue = 0;

    // 2. Tính thuế dựa trên thu nhập chịu thuế
    let thueThuNhap = tinhThueThuNhap(thuNhapChiuThue);

    // 3. output:
    let strHTML = `- Họ tên: ${hoTenNop} <br/>
   - Tổng thu nhập: ${tongThuNhap} <br/>
   - Số người phụ thuộc: ${soNguoiPhuThuoc} <br/>
   => Thuế thu nhập: ${thueThuNhap}`;
    document.querySelector("#kqBT4").innerHTML = strHTML;
  };

  function tinhThueThuNhap(tongThuNhap) {
    let thue = 0;

    if (tongThuNhap <= 60000000) {
      thue = tongThuNhap * 0.05;
    } else if (tongThuNhap <= 120000000) {
      thue = 60000000 * 0.05 + (tongThuNhap - 60000000) * 0.1;
    } else if (tongThuNhap <= 210000000) {
      thue =
        60000000 * 0.05 + 60000000 * 0.1 + (tongThuNhap - 120000000) * 0.15;
    } else if (tongThuNhap <= 384000000) {
      thue =
        60000000 * 0.05 +
        60000000 * 0.1 +
        90000000 * 0.15 +
        (tongThuNhap - 210000000) * 0.2;
    } else if (tongThuNhap <= 624000000) {
      thue =
        60000000 * 0.05 +
        60000000 * 0.1 +
        90000000 * 0.15 +
        174000000 * 0.2 +
        (tongThuNhap - 384000000) * 0.25;
    } else if (tongThuNhap <= 960000000) {
      thue =
        60000000 * 0.05 +
        60000000 * 0.1 +
        90000000 * 0.15 +
        174000000 * 0.2 +
        240000000 * 0.25 +
        (tongThuNhap - 624000000) * 0.3;
    } else {
      thue =
        60000000 * 0.05 +
        60000000 * 0.1 +
        90000000 * 0.15 +
        174000000 * 0.2 +
        240000000 * 0.25 +
        336000000 * 0.3 +
        (tongThuNhap - 960000000) * 0.35;
    }

    return thue;
  }
}

// Bài tập 4

{
  // 📌 Công thức tính tiền cáp

  // ==========================
  // 1. Khách hàng Nhà dân
  // ==========================

  // Phí xử lý hóa đơn: 4.5$
  // Phí dịch vụ cơ bản: 20.5$
  // Thuê kênh cao cấp: 7.5$ mỗi kênh

  // 👉 Công thức:
  // total = 4.5 + 20.5 + (soKenh * 7.5)

  // ==========================
  // 2. Khách hàng Doanh nghiệp
  // ==========================

  // Phí xử lý hóa đơn: 15$
  // Phí dịch vụ cơ bản: 75$ cho 10 kết nối đầu
  // Mỗi kết nối thêm: 5$ / kết nối (tính từ kết nối thứ 11)
  // Thuê kênh cao cấp: 50$ mỗi kênh

  // 👉 Công thức:
  // Nếu soKetNoi ≤ 10:
  //     phiCoBan = 75
  // Nếu soKetNoi > 10:
  //     phiCoBan = 75 + (soKetNoi - 10) * 5

  // Tổng tiền khách doanh nghiệp:
  // total = 15 + phiCoBan + (soKenh * 50)

  // ==========================
  // 3. Công thức tổng quát
  // ==========================

  // Nếu Nhà dân:
  //     total = 4.5 + 20.5 + soKenh * 7.5

  // Nếu Doanh nghiệp:
  //     total = 15 + (75 + extraConnections * 5) + soKenh * 50
  //     (extraConnections = Math.max(0, soKetNoi - 10))
  const loaiKHEl = document.querySelector("#loaiKH");
  const ketNoiGroup = document.querySelector("#group-soKetNoi");

  // Ẩn ô kết nối nếu chọn Nhà dân
  loaiKHEl.onchange = () => {
    if (loaiKHEl.value === "dn") {
      ketNoiGroup.style.display = "block";
    } else {
      ketNoiGroup.style.display = "none";
    }
  };

  // Mặc định ẩn nếu đang là nhà dân
  ketNoiGroup.style.display = "none";

  document.querySelector("#form-bt4").onsubmit = (event) => {
    event.preventDefault();

    let maKH = document.querySelector("#maKH").value;
    let loaiKH = document.querySelector("#loaiKH").value;
    let soKetNoi = +document.querySelector("#soKetNoi").value;
    let soKenh = +document.querySelector("#soKenh").value;

    let thanhTien = tinhTienCap(loaiKH, soKetNoi, soKenh);

    let strHTML = `
      Mã khách hàng: ${maKH} <br>
      Loại khách hàng: ${loaiKH === "nd" ? "Nhà dân" : "Doanh nghiệp"} <br>
      Tổng tiền cáp phải trả: <b>${thanhTien.toLocaleString("en-US")} $</b>
    `;

    document.querySelector("#kqBT4_cable").innerHTML = strHTML;
  };

  function tinhTienCap(loai, soKetNoi, soKenh) {
    let phiXL, phiCoBan, phiKenhCaoCap;

    if (loai === "nd") {
      // Nhà dân
      phiXL = 4.5;
      phiCoBan = 20.5;
      phiKenhCaoCap = soKenh * 7.5;

      return phiXL + phiCoBan + phiKenhCaoCap;
    } else {
      // Doanh nghiệp
      phiXL = 15;
      phiKenhCaoCap = soKenh * 50;

      // Phí cơ bản cho 10 kết nối đầu
      if (soKetNoi <= 10) {
        phiCoBan = 75;
      } else {
        phiCoBan = 75 + (soKetNoi - 10) * 5;
      }

      return phiXL + phiCoBan + phiKenhCaoCap;
    }
  }
}
