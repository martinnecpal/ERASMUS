// Map of project routes + mobility table filter. Data comes from window.SITE (built by Jekyll).
(function () {
  var S = window.SITE || { home: { lat: 48.377, lon: 17.588 }, projects: [], active: "" };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var xy = function (lat, lon) { return [(lon - 14.2) * 62, (49.6 - lat) * 55]; };

  // ---- map ----
  var map = document.getElementById("map");
  if (map) {
    var h = xy(S.home.lat, S.home.lon), hx = h[0], hy = h[1], a = S.active;
    var s = '<defs><radialGradient id="gl" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#3b5fe0"/><stop offset="1" stop-color="#1d3fbb" stop-opacity="0"/></radialGradient>' +
      '<path id="st" d="M0,-9 2.6,-3 9,-2.8 4,1.4 5.6,8 0,4.4 -5.6,8 -4,1.4 -9,-2.8 -2.6,-3Z" fill="#ffd617"/></defs>' +
      '<circle cx="260" cy="210" r="200" fill="url(#gl)"/>';
    for (var i = 0; i < 12; i++) {
      var an = i * Math.PI / 6;
      s += '<use href="#st" opacity=".55" transform="translate(' + (260 + 185 * Math.sin(an)).toFixed(1) + ' ' + (210 - 185 * Math.cos(an)).toFixed(1) + ') scale(.75)"/>';
    }
    S.projects.forEach(function (p) {
      var c = xy(p.lat, p.lon), x = c[0], y = c[1], on = !a || a === p.id;
      var cx = (hx + x) / 2 + 90, cy = (hy + y) / 2 - 20;
      var d = "M" + hx.toFixed(0) + " " + hy.toFixed(0) + " Q" + cx.toFixed(0) + " " + cy.toFixed(0) + " " + x.toFixed(0) + " " + y.toFixed(0);
      s += '<path d="' + d + '" fill="none" stroke="#ffd617" stroke-width="3" stroke-dasharray="8 8" stroke-linecap="round" opacity="' + (on ? 1 : .3) + '"/>';
      if (on) s += '<g class="plane" style="offset-path:path(\'' + d + '\');offset-rotate:auto"><path d="M-10,-4 10,0 -10,4 -6,0Z" fill="#fff"/></g>';
      s += '<a href="' + esc(p.url) + '"><circle cx="' + x + '" cy="' + y + '" r="8" fill="#fff" opacity="' + (on ? 1 : .55) + '"/>' +
        '<circle cx="' + x + '" cy="' + y + '" r="15" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>' +
        '<text x="' + (x + 22) + '" y="' + (y + 6) + '" fill="#fff" font-family="Inter Tight,sans-serif" font-weight="700" font-size="19" opacity="' + (on ? 1 : .6) + '">' + esc(p.city) + '</text></a>';
    });
    s += '<circle cx="' + hx + '" cy="' + hy + '" r="9" fill="#ffd617"/><text x="' + (hx - 20) + '" y="' + (hy + 6) + '" fill="#fff" font-family="Inter Tight,sans-serif" font-weight="700" font-size="19" text-anchor="end">' + esc(S.home.city || "Trnava") + '</text>';
    map.innerHTML = s;
  }

  // ---- mobility filter ----
  var fl = document.querySelector(".filters"), rows = document.querySelectorAll(".mob-table tbody tr");
  if (fl && rows.length) {
    var F = [["all", "All"], ["done", "Completed"], ["prep", "In preparation"], ["open", "Open"]], cur = "all";
    var count = function (k) { var n = 0; rows.forEach(function (r) { if (k === "all" || r.dataset.status === k) n++; }); return n; };
    var draw = function () {
      fl.innerHTML = F.map(function (f) {
        return '<button type="button" data-k="' + f[0] + '" aria-pressed="' + (f[0] === cur) + '">' + f[1] + " (" + count(f[0]) + ")</button>";
      }).join("");
      rows.forEach(function (r) { r.hidden = !(cur === "all" || r.dataset.status === cur); });
    };
    fl.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { cur = b.dataset.k; draw(); } });
    draw();
  }

  // ---- table labels for phones ----
  document.querySelectorAll(".stack td").forEach(function (c) {
    var i = 0, p = c; while ((p = p.previousElementSibling)) i += p.colSpan;
    var th = c.closest("table").rows[0].cells[i]; if (th) c.dataset.l = th.textContent;
  });

  // ---- EU flag stars ----
  var flag = document.getElementById("flag");
  if (flag) {
    var f = ""; for (var j = 0; j < 12; j++) { var b = j * Math.PI / 6; f += '<circle cx="' + (27 + 11 * Math.sin(b)).toFixed(1) + '" cy="' + (18 - 11 * Math.cos(b)).toFixed(1) + '" r="1.6" fill="#ffd617"/>'; }
    flag.innerHTML = f;
  }
})();
