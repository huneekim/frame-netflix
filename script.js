(function () {
  var $ = function (i) {
    return document.getElementById(i);
  };
  var AGE_SVG = {
    전체: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500"><path d="M443.642 500H56.38C25.256 500 0 474.764 0 443.632V56.368C0 25.235 25.256 0 56.379 0h387.263C474.775 0 500 25.235 500 56.368v387.264C500 474.764 474.775 500 443.642 500" style="fill:#00964b"/><path d="m144.95 378.216-6.064-38.323-44.366.01-6.064 38.292-57.17.02v-.687l54.138-256.2h62.527l54.138 256.22.02.668h-57.16zm-28.257-174.19-14.129 87.439h28.247l-14.118-87.439zM212.167 378.213V121.316h57.17v205.447h67.246v51.45zM348.693 378.199V121.312l57.17.01-.03 205.447h67.277v51.461z" style="fill:#fff"/></svg>',
    "12세":
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500"><path d="M443.617 500H56.373C25.24 500 0 474.77 0 443.648V56.373C0 25.24 25.241 0 56.373 0h387.244C474.738 0 500 25.241 500 56.373v387.275C500 474.769 474.738 500 443.617 500" style="fill:#eabc00"/><path d="M108.175 422.27V173.766H80.664l35.629-96.046h69.009v344.55zM407.596 77.719H219.137a7.695 7.695 0 0 0-7.695 7.695v104.143h75.332v-46.903H340v41.477l-131.272 187.18v50.535h205.686v-67.224H304.372l96.045-134.841c3.012-4.22 5.405-7.891 7.22-11.058 1.816-3.157 3.312-6.22 4.519-9.253 1.186-2.992 2.021-6.303 2.465-9.913.464-3.61.67-7.963.67-13.08V85.414a7.689 7.689 0 0 0-7.695-7.695" style="fill:#fff"/></svg>',
    "15세":
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500"><path d="M443.638 500H56.352C25.252 500 0 474.759 0 443.638V56.362C0 25.242 25.252 0 56.352 0h387.286C474.768 0 500 25.241 500 56.362v387.276c0 31.12-25.231 56.362-56.362 56.362" style="fill:#dc7317"/><path d="M107.957 422.277V173.783H80.436l35.619-96.076h69.04v344.57zM407.825 195.418H286.972v-50.514h126.3V77.701H211.217v183.56h129.446v96.055h-54.578v-45.109h-74.868v102.358c0 4.25 3.456 7.695 7.705 7.695H407.825a7.695 7.695 0 0 0 7.695-7.695V203.114a7.695 7.695 0 0 0-7.695-7.696" style="fill:#fff"/></svg>',
    "19세":
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44.278 44.082001"><g style="display:inline"><path d="M0 0h-97.219c-7.816 0-14.146 6.302-14.146 14.083v96.787c0 7.779 6.33 14.087 14.146 14.087H0c7.814 0 14.148-6.308 14.148-14.087V14.083C14.148 6.302 7.814 0 0 0" style="fill:#d92c35;fill-opacity:1;fill-rule:nonzero;stroke:none" transform="matrix(.35278 0 0 -.35278 39.287 44.082)"/></g><path d="M0 0a1.93 1.93 0 0 0 1.934 1.923h9.941A1.93 1.93 0 0 0 13.809 0v-15.069a1.93 1.93 0 0 0-1.934-1.923H1.934A1.93 1.93 0 0 0 0-15.069v.823zm30.894 17.762h-48.099a1.93 1.93 0 0 1-1.934-1.923v-43.364a3.855 3.855 0 0 1 3.854-3.854h29.32v-20.739H.334v11.274h-18.795v-25.582c0-1.062.865-1.923 1.932-1.923h47.424c1.066 0 1.931.861 1.931 1.923v82.265a1.93 1.93 0 0 1-1.932 1.923" style="fill:#fff;fill-opacity:1;fill-rule:nonzero;stroke:none" transform="matrix(.35278 0 0 -.35278 25.338 13.118)"/><path d="M9.38 37.229v-21.91H6.943L10.1 6.852h6.109V37.23Z" style="fill:#fff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:.352778"/></svg>',
  };
  var DEF = {
    hTitle: "제목",
    hTags: ["태그 1", "태그 2", "태그 3"],
    sTitle: "제목",
    sYear: "년도",
    sAge: "15세",
    sSeasons: 3,
    epCount: 2,
    eps: ["1화", "2화"],
    thumbs: ["", ""],
    hTitleImg: "",
    hCover: "",
    hPosters: ["", "", "", ""],
    sDesc: "줄거리",
    sCast: "출연",
  };
  var S = JSON.parse(JSON.stringify(DEF));
  var rowTpl = $("eps").firstElementChild.cloneNode(true);

  function renderTags() {
    var box = $("hTags");
    box.textContent = "";
    S.hTags
      .filter(function (t) {
        return t.trim();
      })
      .forEach(function (t, i) {
        if (i) {
          var d = document.createElement("span");
          d.className = "d";
          box.appendChild(d);
        }
        var s = document.createElement("span");
        s.textContent = t;
        box.appendChild(s);
      });
  }
  function renderEps() {
    var box = $("eps");
    box.textContent = "";
    S.eps.forEach(function (t, i) {
      var r = rowTpl.cloneNode(true);
      var tx = r.querySelector(".tx");
      tx.firstChild.textContent = i + 1 + ". " + t;
      var th = r.querySelector(".thumb");
      if (S.thumbs[i]) {
        th.style.backgroundImage =
          "url(" + S.thumbs[i] + ")";
        th.style.backgroundSize = "cover";
        th.style.backgroundPosition = "center";
      }
      box.appendChild(r);
    });
    var first = S.eps[0] || "";
    $("sEp").textContent = '시즌 1: 1화 "' + first + '"';
    $("sSave").textContent = "시즌 1: 1화 저장";
  }
  function buildEpInputs() {
    var box = $("fEps");
    box.textContent = "";
    S.eps.forEach(function (t, i) {
      var w = document.createElement("div");
      w.className = "ep-in";
      var l = document.createElement("span");
      l.textContent = i + 1 + "화";
      var inp = document.createElement("input");
      inp.type = "text";
      inp.className = "sidebar__input";
      inp.value = t;
      inp.addEventListener("input", function () {
        S.eps[i] = inp.value;
        renderEps();
      });
      var col = document.createElement("div");
      col.className = "ep-col";
      var row = document.createElement("div");
      row.className = "ep-img";
      var lb = document.createElement("label");
      lb.className = "imgBtn";
      lb.textContent = S.thumbs[i]
        ? "이미지 변경"
        : "이미지 추가";
      var fi = document.createElement("input");
      fi.type = "file";
      fi.accept = "image/*";
      fi.addEventListener("change", function () {
        var f = fi.files && fi.files[0];
        if (!f) return;
        var rd = new FileReader();
        rd.onload = function () {
          S.thumbs[i] = rd.result;
          renderEps();
          buildEpInputs();
        };
        rd.readAsDataURL(f);
      });
      lb.appendChild(fi);
      row.appendChild(lb);
      if (S.thumbs[i]) {
        var del = document.createElement("button");
        del.type = "button";
        del.className = "imgDel";
        del.textContent = "삭제";
        del.addEventListener("click", function () {
          S.thumbs[i] = "";
          renderEps();
          buildEpInputs();
        });
        row.appendChild(del);
      }
      col.appendChild(inp);
      col.appendChild(row);
      w.appendChild(l);
      w.appendChild(col);
      box.appendChild(w);
    });
  }
  function imgRow(url, onSet) {
    var row = document.createElement("div");
    row.className = "ep-img";
    var lb = document.createElement("label");
    lb.className = "imgBtn";
    lb.textContent = url ? "이미지 변경" : "이미지 추가";
    var fi = document.createElement("input");
    fi.type = "file";
    fi.accept = "image/*";
    fi.addEventListener("change", function () {
      var f = fi.files && fi.files[0];
      if (!f) return;
      var rd = new FileReader();
      rd.onload = function () {
        onSet(rd.result);
      };
      rd.readAsDataURL(f);
    });
    lb.appendChild(fi);
    row.appendChild(lb);
    if (url) {
      var del = document.createElement("button");
      del.type = "button";
      del.className = "imgDel";
      del.textContent = "삭제";
      del.addEventListener("click", function () {
        onSet("");
      });
      row.appendChild(del);
    }
    return row;
  }
  var heroImg = document.querySelector(".hm .hero img"),
    heroSrc0 = heroImg.getAttribute("src");
  var posters = document.querySelectorAll(".hm .poster");
  function renderHomeImgs() {
    heroImg.src = S.hCover || heroSrc0;
    posters.forEach(function (el, i) {
      var u = S.hPosters[i];
      el.style.backgroundImage = u ? "url(" + u + ")" : "";
      el.style.backgroundSize = u ? "cover" : "";
      el.style.backgroundPosition = u ? "center" : "";
    });
  }
  function renderTitles() {
    [["hTitle", "hTitleImg", "hTitle"]].forEach(
      function (a) {
        var el = $(a[0]),
          u = S[a[1]];
        el.textContent = "";
        if (u) {
          var im = document.createElement("img");
          im.src = u;
          im.alt = S[a[2]] || "";
          el.appendChild(im);
        } else el.textContent = S[a[2]];
      },
    );
  }
  function buildTitleImgs() {
    [["fHTitleImg", "hTitleImg"]].forEach(function (a) {
      var c = $(a[0]);
      c.textContent = "";
      c.appendChild(
        imgRow(S[a[1]], function (v) {
          S[a[1]] = v;
          renderTitles();
          buildTitleImgs();
        }),
      );
    });
  }
  function buildHomeImgs() {
    var c = $("fCover");
    c.textContent = "";
    c.appendChild(
      imgRow(S.hCover, function (v) {
        S.hCover = v;
        renderHomeImgs();
        buildHomeImgs();
      }),
    );
    var box = $("fPosters");
    box.textContent = "";
    S.hPosters.forEach(function (u, i) {
      var w = document.createElement("div");
      w.className = "ep-in";
      var l = document.createElement("span");
      l.textContent = i + 1;
      var col = document.createElement("div");
      col.className = "ep-col";
      col.appendChild(
        imgRow(u, function (v) {
          S.hPosters[i] = v;
          renderHomeImgs();
          buildHomeImgs();
        }),
      );
      w.appendChild(l);
      w.appendChild(col);
      box.appendChild(w);
    });
  }
  function render() {
    renderTags();
    renderTitles();
    $("sTitle").textContent = S.sTitle;
    $("sYear").textContent = S.sYear;
    $("sAge").innerHTML = AGE_SVG[S.sAge] || "";
    $("sSeasons").textContent = "시즌 " + S.sSeasons + "개";
    $("sDesc").textContent = S.sDesc;
    $("sCast").textContent = S.sCast;
    renderEps();
    renderHomeImgs();
  }
  function fill() {
    $("fHTitle").value = S.hTitle;
    for (var i = 0; i < 3; i++)
      $("fHTag" + i).value = S.hTags[i] || "";
    $("fSTitle").value = S.sTitle;
    $("fSYear").value = S.sYear;
    $("fSAge").value = S.sAge;
    $("fSSeasons").value = S.sSeasons;
    $("fEpCount").value = S.epCount;
    $("fSDesc").value = S.sDesc;
    $("fSCast").value = S.sCast;
    buildEpInputs();
    buildHomeImgs();
    buildTitleImgs();
  }
  function bind(id, fn) {
    $(id).addEventListener("input", function () {
      fn($(id).value);
      render();
    });
  }
  $("fHTitle").addEventListener("input", function () {
    var t = $("fHTitle"),
      l = t.value.split("\n");
    if (l.length > 2) {
      t.value = l.slice(0, 2).join("\n");
    }
    S.hTitle = t.value;
    render();
  });
  [0, 1, 2].forEach(function (i) {
    bind("fHTag" + i, function (v) {
      S.hTags[i] = v;
    });
  });
  bind("fSTitle", function (v) {
    S.sTitle = v;
  });
  bind("fSYear", function (v) {
    S.sYear = v;
  });
  bind("fSAge", function (v) {
    S.sAge = v;
  });
  bind("fSSeasons", function (v) {
    S.sSeasons = v;
  });
  bind("fSDesc", function (v) {
    S.sDesc = v;
  });
  bind("fSCast", function (v) {
    S.sCast = v;
  });
  $("fEpCount").addEventListener("input", function () {
    var n = parseInt($("fEpCount").value, 10);
    if (!(n >= 1)) return;
    n = Math.min(n, 30);
    while (S.eps.length < n)
      S.eps.push(S.eps.length + 1 + "화");
    while (S.thumbs.length < n) S.thumbs.push("");
    S.thumbs.length = n;
    S.eps.length = n;
    S.epCount = n;
    buildEpInputs();
    renderEps();
  });
  $("resetBtn").onclick = function () {
    $("resetModalOverlay").classList.add("open");
  };
  $("mNo").onclick = function () {
    $("resetModalOverlay").classList.remove("open");
  };
  $("mYes").onclick = function () {
    S = JSON.parse(JSON.stringify(DEF));
    fill();
    render();
    $("resetModalOverlay").classList.remove("open");
  };
  function setView(v) {
    document
      .querySelectorAll(".tabBtn")
      .forEach(function (x) {
        x.classList.toggle("active", x.dataset.tab === v);
      });
    document
      .querySelectorAll(".tab-panel")
      .forEach(function (p) {
        p.classList.toggle("active", p.id === "panel-" + v);
      });
    stage.setAttribute("data-view", v);
    fit();
  }
  document
    .querySelectorAll(".tabBtn")
    .forEach(function (b) {
      b.onclick = function () {
        setView(b.dataset.tab);
      };
    });
  var wrap = $("stageWrap"),
    stage = $("stage");
  function fit() {
    var sw =
      parseFloat(
        getComputedStyle(
          document.documentElement,
        ).getPropertyValue("--sidebar-w"),
      ) || 416;
    var closed = document.body.classList.contains(
      "sidebar-closed",
    );
    var avail = closed
      ? document.documentElement.clientWidth - 32
      : document.documentElement.clientWidth -
        (sw + 24) -
        16;
    var W = 417;
    var k = Math.max(0.25, Math.min(1, avail / W));
    stage.style.transform = "scale(" + k + ")";
    wrap.style.width = W * k + "px";
    wrap.style.height = 876 * k + "px";
  }
  window.addEventListener("resize", fit);
  fit();
  (function () {
    var sb = document.querySelector(".sidebar"),
      ob = $("openBtn");
    $("closeBtn").addEventListener("click", function () {
      sb.hidden = true;
      ob.hidden = false;
      document.body.classList.add("sidebar-closed");
      fit();
    });
    ob.addEventListener("click", function () {
      sb.hidden = false;
      ob.hidden = true;
      document.body.classList.remove("sidebar-closed");
      fit();
    });
  })();
  fill();
  render();

  // ===== 밝은 화면 / 어두운 화면 모드 =====
  (function () {
    var btn = $("themeBtn"),
      KEY = "netflix-ui-theme";
    function apply(light) {
      document.body.classList.toggle("light", light);
      var t = light
        ? "어두운 화면 모드로 전환"
        : "밝은 화면 모드로 전환";
      btn.setAttribute("aria-label", t);
      btn.title = t;
      btn.setAttribute("aria-pressed", String(light));
    }
    var saved = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch (e) {}
    apply(saved === "light");
    btn.addEventListener("click", function () {
      var light =
        !document.body.classList.contains("light");
      apply(light);
      try {
        localStorage.setItem(KEY, light ? "light" : "dark");
      } catch (e) {}
    });
  })();

  // ===== 현재 상태 저장 / 복원 (IndexedDB, 이미지 포함) =====
  (function () {
    var DB = "netflix-ui-editor",
      ST = "state",
      KEY = "current";
    var btn = $("saveBtn"),
      at = $("savedAt");
    function openDb() {
      return new Promise(function (res, rej) {
        var r = indexedDB.open(DB, 1);
        r.onupgradeneeded = function () {
          r.result.createObjectStore(ST);
        };
        r.onsuccess = function () {
          res(r.result);
        };
        r.onerror = function () {
          rej(r.error);
        };
      });
    }
    function run(mode, fn) {
      return openDb().then(function (d) {
        return new Promise(function (res, rej) {
          var tx = d.transaction(ST, mode),
            rq = fn(tx.objectStore(ST));
          tx.oncomplete = function () {
            d.close();
            res(rq.result);
          };
          tx.onerror = tx.onabort = function () {
            d.close();
            rej(tx.error);
          };
        });
      });
    }
    function showAt(ts) {
      at.textContent =
        "마지막 저장: " +
        new Date(ts).toLocaleString("ko-KR");
    }
    btn.addEventListener("click", function () {
      var label = btn.textContent;
      btn.disabled = true;
      var st = {
        version: 1,
        savedAt: Date.now(),
        view: stage.getAttribute("data-view"),
        S: JSON.parse(JSON.stringify(S)),
      };
      run("readwrite", function (os) {
        return os.put(st, KEY);
      })
        .then(function () {
          showAt(st.savedAt);
          btn.textContent = "저장되었습니다";
          setTimeout(function () {
            btn.textContent = label;
          }, 1500);
        })
        .catch(function (err) {
          console.error("save failed:", err);
          alert(
            "상태 저장에 실패했습니다: " +
              ((err && err.message) || "알 수 없는 오류"),
          );
        })
        .then(function () {
          btn.disabled = false;
        });
    });
    run("readonly", function (os) {
      return os.get(KEY);
    })
      .then(function (st) {
        if (!st || !st.S) return;
        S = Object.assign(
          JSON.parse(JSON.stringify(DEF)),
          st.S,
        );
        fill();
        render();
        setView(st.view === "series" ? "series" : "home");
        showAt(st.savedAt);
      })
      .catch(function (err) {
        console.warn(
          "저장된 상태를 불러오지 못했습니다.",
          err,
        );
      });
  })();

  // ===== 이미지로 저장 (현재 보이는 화면, PNG) =====
  (function () {
    var btn = $("captureBtn"),
      PAD = 40,
      W = 417,
      H = 876;
    function filename() {
      var v = stage.getAttribute("data-view"),
        t = (v === "series" ? S.sTitle : S.hTitle) || "";
      t = t.replace(/[\\/:*?"<>|\r\n]+/g, " ").trim();
      return (
        [v === "series" ? "시리즈" : "홈", t]
          .filter(Boolean)
          .join(" ") + ".png"
      );
    }
    btn.addEventListener("click", function () {
      if (!window.htmlToImage) {
        alert(
          "html-to-image 라이브러리를 불러오지 못했습니다. 네트워크 연결을 확인해주세요.",
        );
        return;
      }
      var label = btn.textContent;
      btn.disabled = true;
      btn.textContent = "이미지 만드는 중…";
      if (
        document.activeElement &&
        document.activeElement.blur
      )
        document.activeElement.blur();
      // <use href="#nlogo"> 가 캡처본에서도 보이도록 심볼 정의를 잠시 stage 안에 복사
      var defs = document.querySelector(
          "svg[aria-hidden=true] symbol#nlogo",
        ),
        tmp = null;
      if (defs) {
        tmp = defs.ownerSVGElement.cloneNode(true);
        stage.insertBefore(tmp, stage.firstChild);
      }
      document.body.classList.add("capturing");
      var p =
        document.fonts && document.fonts.ready
          ? document.fonts.ready
          : Promise.resolve();
      p.then(function () {
        return window.htmlToImage.toBlob(stage, {
          width: W + PAD * 2,
          height: H + PAD * 2,
          pixelRatio: 2,
          skipFonts: true,
          backgroundColor: document.body.classList.contains(
            "light",
          )
            ? "#ffffff"
            : "#141414",
          style: {
            transform:
              "translate(" + PAD + "px," + PAD + "px)",
            transformOrigin: "0 0",
          },
          filter: function (n) {
            return n.tagName !== "SCRIPT";
          },
        });
      })
        .then(function (blob) {
          if (!blob)
            throw new Error("이미지를 만들지 못했습니다.");
          var a = document.createElement("a"),
            href = URL.createObjectURL(blob);
          a.href = href;
          a.download = filename();
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(function () {
            URL.revokeObjectURL(href);
          }, 10000);
        })
        .catch(function (err) {
          console.error("capture failed:", err);
          alert(
            "이미지 저장에 실패했습니다: " +
              ((err && err.message) || "알 수 없는 오류"),
          );
        })
        .then(function () {
          document.body.classList.remove("capturing");
          if (tmp && tmp.parentNode)
            tmp.parentNode.removeChild(tmp);
          btn.disabled = false;
          btn.textContent = label;
        });
    });
  })();
})();
