/* Màn "đã chuyển sang NemThanh One" cho app kho Hà Nội cũ (V-261230-06, anh Toàn 30/12/2026).
 * Mở lại app cũ: gỡ dòng <script src="da-chuyen.js"> cuối quan-ly-khov2_3.html.
 * Chỉ che giao diện, không xóa dữ liệu. Phiếu còn trong máy = chưa đẩy lên Sheet (đẩy xong app cũ tự dọn),
 * máy nào còn thì cho vào đẩy nốt. Quản lý cần xem app cũ: thêm ?cu=1 vào địa chỉ. */
(function () {
  if (/[?&]cu=1\b/.test(location.search)) return;
  var MOI = 'https://dovantoanai-ui.github.io/nemthanh-one/';
  function conPhieu() {
    var n = 0, ngay = {};
    for (var i = 0; i < localStorage.length; i++) {
      var m = /^(?:hang|kho|dl)_(\d{4})-(\d\d)-(\d\d)$/.exec(localStorage.key(i)); if (!m) continue;
      try { var c = (JSON.parse(localStorage.getItem(m[0])) || []).filter(function (x) { return x && !x.pushed; }).length; if (c) { n += c; ngay[m[1] + m[2] + m[3]] = m[3] + '/' + m[2]; } } catch (e) {}
    }
    return { n: n, ngay: Object.keys(ngay).sort().map(function (k) { return ngay[k]; }) };
  }
  function che() {
    var con = conPhieu(), o = document.createElement('div');
    o.id = 'dachuyen';
    o.setAttribute('style', 'position:fixed;inset:0;z-index:2147483647;background:#f4f7f5;color:#1c2b22;display:flex;align-items:center;justify-content:center;padding:24px;font:16px/1.5 system-ui,sans-serif;text-align:center;overflow:auto');
    o.innerHTML = '<div style="max-width:360px"><h2 style="margin:0 0 8px">App kho này đã chuyển sang NemThanh One</h2>' +
      '<p>Từ nay nhập phiếu kho trên app mới. Đăng nhập bằng tên và mã PIN của bạn.</p>' +
      '<a href="' + MOI + '" style="display:block;margin-top:16px;background:#1e7a46;color:#fff;border-radius:10px;padding:16px;font-weight:700;text-decoration:none">Mở NemThanh One</a>' +
      (con.n ? '<div style="margin-top:20px;padding:12px;border:1px solid #e0a800;border-radius:10px"><p style="margin:0 0 8px">Máy này còn <b>' + con.n + ' phiếu</b> chưa gửi lên Sheet, ngày ' + con.ngay.join(', ') + '. Phiếu nào đã nhập lại trên app mới thì đừng gửi nữa.</p>' +
        '<button id="dcgui" style="border:0;border-radius:8px;padding:12px 16px;font:inherit;font-weight:700;background:#ffe9a8;color:#1c2b22">Vào app cũ để gửi nốt</button></div>' : '') + '</div>';
    document.body.appendChild(o);
    var b = document.getElementById('dcgui'); if (b) b.onclick = function () { o.remove(); };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', che); else che();
})();
