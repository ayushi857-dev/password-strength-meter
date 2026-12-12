    const COMMON = ["password","123456","qwerty","letmein","welcome","admin","iloveyou","monkey","dragon","password1"];
    const pw = document.getElementById("pw");
    const bar = document.getElementById("bar");
    const label = document.getElementById("label");
    const entropyEl = document.getElementById("entropy");
    const tip = document.getElementById("tip");

    // Estimate entropy: length * log2(pool size)
    function poolSize(v) {
      let p = 0;
      if (/[a-z]/.test(v)) p += 26;
      if (/[A-Z]/.test(v)) p += 26;
      if (/\d/.test(v)) p += 10;
      if (/[^A-Za-z0-9]/.test(v)) p += 32;
      return p;
    }

    const LEVELS = [
      { max: 28, name: "Very weak", color: "#f43f5e", w: 15 },
      { max: 45, name: "Weak", color: "#fb923c", w: 35 },
      { max: 60, name: "Fair", color: "#facc15", w: 55 },
      { max: 80, name: "Strong", color: "#84cc16", w: 78 },
      { max: Infinity, name: "Very strong", color: "#34d399", w: 100 },
    ];

    function update() {
      const v = pw.value;
      const checks = {
        len: v.length >= 12,
        upper: /[a-z]/.test(v) && /[A-Z]/.test(v),
        num: /\d/.test(v),
        sym: /[^A-Za-z0-9]/.test(v),
        common: v.length > 0 && !COMMON.some(c => v.toLowerCase().includes(c)),
      };
      document.querySelectorAll("#rules li").forEach(li => li.classList.toggle("ok", !!checks[li.dataset.r]));

      if (!v) {
        bar.style.width = "0%";
        label.textContent = "Empty"; label.style.color = "";
        entropyEl.textContent = ""; tip.textContent = "";
        return;
      }
      const bits = Math.round(v.length * Math.log2(Math.max(2, poolSize(v))));
      const lvl = LEVELS.find(l => bits <= l.max);
      bar.style.width = lvl.w + "%";
      bar.style.background = lvl.color;
      label.textContent = lvl.name;
      label.style.color = lvl.color;
      entropyEl.textContent = `~${bits} bits of entropy`;
      tip.textContent = !checks.common ? "⚠ This password is too common. Pick something unique."
        : v.length < 12 ? "Tip: longer passwords are much harder to crack."
        : "Looks good. Store it in a password manager.";
    }

    pw.addEventListener("input", update);
    document.getElementById("eye").addEventListener("click", e => {
      pw.type = pw.type === "password" ? "text" : "password";
      e.currentTarget.textContent = pw.type === "password" ? "👁" : "🙈";
    });
  
