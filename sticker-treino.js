/* ============================================================
   TEAM BERTASSOLI · Sticker do treino (PNG transparente)
   Uso:
     const canvas = await gerarStickerTreino({
       treino: "SBD",            // nome do treino (texto livre)
       volumeKg: 1966,           // volume total em kg
       series: 22,               // séries válidas
       duracao: "00:10",         // texto pronto, ou número em segundos
       progressoes: 0,           // quantidade de progressões
       pr: { exercicio: "Puxada fechada anatômica", deltaKg: 9 }, // opcional
       handle: "@teambertassoli"  // opcional
     });
     // canvas.toDataURL("image/png")  -> PNG com fundo transparente
   Fontes necessárias (coloque no <head> do index.html):
     <link rel="preconnect" href="https://fonts.googleapis.com">
     <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
     <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@1,800&family=Inter:wght@500;600&display=swap" rel="stylesheet">
   ============================================================ */
(function (global) {
  "use strict";

  var W = 1080;
  var C = {
    cream: "#F5F3EC",
    gold: "#FFC300",
    navy: "#000814"
  };
  var F_DISPLAY = "'Barlow Condensed','Arial Narrow',Impact,sans-serif";
  var F_TEXT = "'Inter','Helvetica Neue',Arial,sans-serif";

  // Logo (Atlas + Team Bertassoli) em SVG embutido, sem depender de arquivo externo.
  var LOGO_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 407 143" width="407" height="143"><g transform="translate(-3 -2.5)"><circle cx="50" cy="45" r="40" fill="none" stroke="#F5F3EC" stroke-width="5"/><g transform="translate(40.8 24.0) scale(1.05) skewX(-12)"><path fill="#FFC300" fill-rule="evenodd" d="M0 0 L18 0 L26 7 L26 15 L22 20 L26 25 L26 33 L18 40 L0 40 Z M9 8 L17 8 L17 14 L9 14 Z M9 26 L17 26 L17 32 L9 32 Z"/></g><path fill="none" stroke="#F5F3EC" stroke-linejoin="miter" stroke-width="9" d="M50 86 L68 74 L85 62"/><path fill="none" stroke="#F5F3EC" stroke-linejoin="miter" stroke-width="8" d="M44 86 L34 84 L27 77"/><polygon fill="#F5F3EC" stroke="#000814" stroke-width="1.8" stroke-linejoin="miter" points="19,106 22,94 30,84 44,80 54,84 58,96 52,108 44,116 30,116 20,114"/><polygon fill="#F5F3EC" stroke="#000814" stroke-width="1.8" stroke-linejoin="miter" points="55,82 63,79 68,86 66,95 59,98 54,92"/><path fill="none" stroke="#F5F3EC" stroke-linejoin="miter" stroke-width="14" d="M40 112 L64 116 L62 131"/><polygon fill="#F5F3EC" points="56,130 72,130 77,135 56,135"/><path fill="none" stroke="#F5F3EC" stroke-linejoin="miter" stroke-width="13" d="M30 114 L22 130 L7 133"/><path d="M30 116 L44 116 M44 82 L52 96" stroke="#000814" stroke-width="1.6" fill="none"/></g><g transform="translate(122 34.2) scale(0.95)"><path transform="translate(9.00 14) scale(0.00488 -0.00488)" fill="#FFC300" d="M83 1265H543V0H810V1265H1269V1490H83Z"/><path transform="translate(24.60 14) scale(0.00488 -0.00488)" fill="#FFC300" d="M150 0H1122V225H417V641H1066V863H417V1265H1118V1490H150Z"/><path transform="translate(39.66 14) scale(0.00488 -0.00488)" fill="#FFC300" d="M50 0H342L464 369H1021L1148 0H1441L909 1490H570ZM535 584 598 774C639 907 684 1074 737 1282C792 1076 839 911 883 774L948 584Z"/><path transform="translate(55.93 14) scale(0.00488 -0.00488)" fill="#FFC300" d="M150 0H412V752C412 865 406 1071 402 1240C457 1048 517 849 552 752L831 0H1058L1333 752C1368 852 1431 1057 1482 1248C1479 1071 1473 863 1473 752V0H1739V1490H1336L1056 721C1027 632 981 448 946 301C912 450 865 633 835 721L552 1490H150Z"/><g transform="translate(9 24) scale(0.95) skewX(-12)"><path transform="translate(0 0)" fill="#FFC300" fill-rule="evenodd" d="M0 0 L18 0 L26 7 L26 15 L22 20 L26 25 L26 33 L18 40 L0 40 Z M9 8 L17 8 L17 14 L9 14 Z M9 26 L17 26 L17 32 L9 32 Z"/><path transform="translate(31 0)" fill="#F5F3EC" fill-rule="evenodd" d="M0 0 L26 0 L26 8 L9 8 L9 16 L22 16 L22 24 L9 24 L9 32 L26 32 L26 40 L0 40 Z"/><path transform="translate(62 0)" fill="#F5F3EC" fill-rule="evenodd" d="M0 0 L18 0 L26 7 L26 17 L21 22 L26 40 L17 40 L13 25 L9 25 L9 40 L0 40 Z M9 8 L17 8 L17 17 L9 17 Z"/><path transform="translate(93 0)" fill="#F5F3EC" fill-rule="evenodd" d="M0 0 L26 0 L26 8 L17.5 8 L17.5 40 L8.5 40 L8.5 8 L0 8 Z"/><path transform="translate(124 0)" fill="#F5F3EC" fill-rule="evenodd" d="M9 0 L17 0 L26 40 L17 40 L16 32 L10 32 L9 40 L0 40 Z M11.4 24 L14.6 24 L13 14 Z"/><path transform="translate(155 0)" fill="#F5F3EC" fill-rule="evenodd" d="M7 0 L26 0 L26 8 L10 8 L10 15 L19 15 L26 22 L26 33 L19 40 L0 40 L0 32 L16 32 L16 25 L7 25 L0 18 L0 7 Z"/><path transform="translate(186 0)" fill="#F5F3EC" fill-rule="evenodd" d="M7 0 L26 0 L26 8 L10 8 L10 15 L19 15 L26 22 L26 33 L19 40 L0 40 L0 32 L16 32 L16 25 L7 25 L0 18 L0 7 Z"/><path transform="translate(217 0)" fill="#F5F3EC" fill-rule="evenodd" d="M7 0 L19 0 L26 7 L26 33 L19 40 L7 40 L0 33 L0 7 Z M9 9 L17 9 L17 31 L9 31 Z"/><path transform="translate(248 0)" fill="#F5F3EC" fill-rule="evenodd" d="M0 0 L9 0 L9 32 L26 32 L26 40 L0 40 Z"/><path transform="translate(279 0)" fill="#F5F3EC" fill-rule="evenodd" d="M0 0 L9 0 L9 40 L0 40 Z"/></g></g></svg>';
  var LOGO_RATIO = 143 / 407;

  function loadLogo() {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = reject;
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(LOGO_SVG);
    });
  }

  function loadFonts() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    return Promise.all([
      document.fonts.load("italic 800 120px 'Barlow Condensed'"),
      document.fonts.load("500 30px Inter"),
      document.fonts.load("600 30px Inter")
    ]).catch(function () {});
  }

  function fmtNum(n) {
    return Math.round(Number(n) || 0).toLocaleString("pt-BR");
  }

  function fmtDur(d) {
    if (typeof d === "string" && d.trim()) return d.trim();
    var s = Math.max(0, Math.round(Number(d) || 0));
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
    var p = function (x) { return (x < 10 ? "0" : "") + x; };
    return h > 0 ? h + ":" + p(m) + ":" + p(r) : p(m) + ":" + p(r);
  }

  // Texto com espaçamento entre letras (funciona em qualquer navegador).
  function spaced(ctx, text, cx, y, spacing) {
    var chars = Array.from(text);
    var widths = chars.map(function (ch) { return ctx.measureText(ch).width; });
    var total = widths.reduce(function (a, b) { return a + b; }, 0) + spacing * (chars.length - 1);
    var x = cx - total / 2;
    var prev = ctx.textAlign;
    ctx.textAlign = "left";
    chars.forEach(function (ch, i) { ctx.fillText(ch, x, y); x += widths[i] + spacing; });
    ctx.textAlign = prev;
  }

  function fit(ctx, text, fontFn, maxW, start, min) {
    var size = start;
    ctx.font = fontFn(size);
    while (ctx.measureText(text).width > maxW && size > min) {
      size -= 2;
      ctx.font = fontFn(size);
    }
    return size;
  }

  function shadow(ctx, on) {
    ctx.shadowColor = on ? "rgba(0,0,0,0.55)" : "transparent";
    ctx.shadowBlur = on ? 18 : 0;
    ctx.shadowOffsetY = on ? 4 : 0;
  }

  // Número grande + unidade, centralizados juntos em cx (reduz o tamanho se não couber na coluna).
  function bigStat(ctx, value, unit, cx, baseY, size, maxW) {
    maxW = maxW || 380;
    var vw, uw, uSize, gap = unit ? 12 : 0;
    for (;;) {
      ctx.font = "italic 800 " + size + "px " + F_DISPLAY;
      vw = ctx.measureText(value).width;
      uSize = Math.round(size * 0.38);
      uw = 0;
      if (unit) {
        ctx.font = "italic 800 " + uSize + "px " + F_DISPLAY;
        uw = ctx.measureText(unit).width;
      }
      if (vw + gap + uw <= maxW || size <= 90) break;
      size -= 4;
    }
    var x = cx - (vw + gap + uw) / 2;
    ctx.textAlign = "left";
    ctx.fillStyle = C.gold;
    ctx.font = "italic 800 " + size + "px " + F_DISPLAY;
    ctx.fillText(value, x, baseY);
    if (unit) {
      ctx.fillStyle = C.cream;
      ctx.font = "italic 800 " + uSize + "px " + F_DISPLAY;
      ctx.fillText(unit, x + vw + gap, baseY);
    }
  }

  function label(ctx, text, cx, y) {
    ctx.fillStyle = "rgba(245,243,236,0.72)";
    ctx.font = "600 28px " + F_TEXT;
    spaced(ctx, text, cx, y, 6);
  }

  // Quebra o nome do treino em até 2 linhas se não couber em uma só.
  function layoutNome(texto) {
    var m = document.createElement("canvas").getContext("2d");
    var fontN = function (s) { return "italic 800 " + s + "px " + F_DISPLAY; };
    var nome = String(texto || "Treino").toUpperCase().trim();
    var lines = [nome];
    var size = fit(m, nome, fontN, 900, 200, 110);
    m.font = fontN(size);
    if (m.measureText(nome).width > 900) {
      var words = nome.split(/\s+/), best = null, bestDiff = 1e9;
      m.font = fontN(100);
      for (var i = 1; i < words.length; i++) {
        var l1 = words.slice(0, i).join(" "), l2 = words.slice(i).join(" ");
        var diff = Math.abs(m.measureText(l1).width - m.measureText(l2).width);
        if (diff < bestDiff) { bestDiff = diff; best = [l1, l2]; }
      }
      if (best) lines = best;
      size = Math.min.apply(null, lines.map(function (l) { return fit(m, l, fontN, 900, 150, 60); }));
    }
    return { lines: lines, size: size, lineH: Math.round(size * 0.92) };
  }

  async function gerarStickerTreino(d, opts) {
    d = d || {};
    opts = opts || {};
    await loadFonts();
    var logo = await loadLogo();

    var hasPR = !!(d.pr && d.pr.exercicio);
    var nm = layoutNome(d.treino);
    var extra = (nm.lines.length - 1) * nm.lineH;
    var H = (hasPR ? 1340 : 1130) + extra;
    var scale = opts.scale || 1;

    var canvas = document.createElement("canvas");
    canvas.width = W * scale;
    canvas.height = H * scale;
    var ctx = canvas.getContext("2d");
    ctx.scale(scale, scale);
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "center";

    // 1) Logo
    var lw = 600, lh = Math.round(lw * LOGO_RATIO);
    shadow(ctx, true);
    ctx.drawImage(logo, (W - lw) / 2, 64, lw, lh);

    // 2) Divisor dourado com losango
    shadow(ctx, false);
    var dy = 64 + lh + 52;
    var g = ctx.createLinearGradient(190, 0, 890, 0);
    g.addColorStop(0, "rgba(255,195,0,0)");
    g.addColorStop(0.5, "rgba(255,195,0,1)");
    g.addColorStop(1, "rgba(255,195,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(190, dy - 1.5, 700, 3);
    ctx.save();
    ctx.translate(W / 2, dy);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = C.gold;
    ctx.fillRect(-8, -8, 16, 16);
    ctx.restore();

    // 3) Etiqueta + nome do treino (1 ou 2 linhas)
    shadow(ctx, true);
    ctx.fillStyle = "rgba(245,243,236,0.78)";
    ctx.font = "600 32px " + F_TEXT;
    spaced(ctx, "TREINO CONCLUÍDO", W / 2, dy + 82, 10);

    ctx.fillStyle = C.cream;
    ctx.font = "italic 800 " + nm.size + "px " + F_DISPLAY;
    ctx.textAlign = "center";
    var ny = dy + 82 + 40 + Math.round(nm.size * 0.78);
    nm.lines.forEach(function (ln, i) { ctx.fillText(ln, W / 2, ny + i * nm.lineH); });
    ny += extra;

    // 4) Estatísticas principais
    var sy = ny + 110;                 // rótulos
    var colL = 330, colR = 750;
    label(ctx, "VOLUME TOTAL", colL, sy);
    label(ctx, "SÉRIES", colR, sy);
    bigStat(ctx, fmtNum(d.volumeKg), "kg", colL, sy + 150, 170);
    bigStat(ctx, fmtNum(d.series), "", colR, sy + 150, 170);

    shadow(ctx, false);
    ctx.fillStyle = "rgba(245,243,236,0.28)";
    ctx.fillRect(W / 2 - 1, sy - 30, 2, 200);

    // 5) Estatísticas secundárias
    var s2 = sy + 250;
    shadow(ctx, true);
    label(ctx, "DURAÇÃO", colL, s2);
    label(ctx, "PROGRESSÕES", colR, s2);
    ctx.fillStyle = C.cream;
    ctx.font = "italic 800 100px " + F_DISPLAY;
    ctx.textAlign = "center";
    ctx.fillText(fmtDur(d.duracao), colL, s2 + 100);
    ctx.fillStyle = C.gold;
    ctx.fillText(String(Math.round(Number(d.progressoes) || 0)), colR, s2 + 100);

    // 6) PR (opcional)
    if (hasPR) {
      var py = s2 + 190;
      shadow(ctx, false);
      var g2 = ctx.createLinearGradient(240, 0, 840, 0);
      g2.addColorStop(0, "rgba(255,195,0,0)");
      g2.addColorStop(0.5, "rgba(255,195,0,0.9)");
      g2.addColorStop(1, "rgba(255,195,0,0)");
      ctx.fillStyle = g2;
      ctx.fillRect(240, py - 50, 600, 2);

      shadow(ctx, true);
      ctx.fillStyle = C.gold;
      ctx.font = "600 28px " + F_TEXT;
      spaced(ctx, "PR · MAIOR PROGRESSO", W / 2, py, 8);

      var delta = d.pr.deltaKg != null && d.pr.deltaKg !== "" ? " · +" + fmtNum(d.pr.deltaKg) + " kg" : "";
      var linha = d.pr.exercicio + delta;
      var pSize = fit(ctx, linha, function (s) { return "600 " + s + "px " + F_TEXT; }, 860, 44, 26);
      ctx.fillStyle = C.cream;
      ctx.font = "600 " + pSize + "px " + F_TEXT;
      ctx.textAlign = "center";
      ctx.fillText(linha, W / 2, py + 64);
    }

    // 7) Handle (opcional)
    if (d.handle) {
      ctx.fillStyle = "rgba(245,243,236,0.6)";
      ctx.font = "500 26px " + F_TEXT;
      spaced(ctx, String(d.handle), W / 2, H - 44, 4);
    }

    shadow(ctx, false);
    return canvas;
  }

  function canvasParaBlob(canvas) {
    return new Promise(function (resolve) { canvas.toBlob(resolve, "image/png"); });
  }

  async function stickerTreinoBlob(d, opts) {
    return canvasParaBlob(await gerarStickerTreino(d, opts));
  }

  async function baixarStickerTreino(d, nomeArquivo) {
    var blob = await stickerTreinoBlob(d);
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = nomeArquivo || "team-bertassoli-treino.png";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }

  // Em celular abre a folha de compartilhamento (Stories, WhatsApp, Salvar imagem);
  // onde não houver suporte, baixa o PNG.
  async function compartilharStickerTreino(d, nomeArquivo) {
    var blob = await stickerTreinoBlob(d);
    var nome = nomeArquivo || "team-bertassoli-treino.png";
    try {
      var file = new File([blob], nome, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: "Treino concluído" });
        return "compartilhado";
      }
    } catch (e) {
      if (e && e.name === "AbortError") return "cancelado";
    }
    await baixarStickerTreino(d, nome);
    return "baixado";
  }

  global.gerarStickerTreino = gerarStickerTreino;
  global.stickerTreinoBlob = stickerTreinoBlob;
  global.baixarStickerTreino = baixarStickerTreino;
  global.compartilharStickerTreino = compartilharStickerTreino;
})(window);
