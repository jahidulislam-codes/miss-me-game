  const noBtn = document.getElementById("noBtn");
      const noText = document.querySelector(".no-text");
      const sadIcon = document.querySelector(".sad-icon");
      const yesBtn = document.getElementById("yesBtn");
      const stage = document.getElementById("stage");
      const wrap = document.getElementById("wrap");
      const celebrate = document.getElementById("celebrate");

      const texts = [
        "No",
        "No",
        "Are you sure?",
        "Really?",
        "You can't catch me!",
      ];
      const icons = ["🙁", "🙁", "😟", "😢", "😄"];
      let dodges = 0;
      let lastMove = 0;

      const margin = 16;

      stage.addEventListener("animationend", () => {
        stage.style.transform = "translate(-50%, -50%)";
      });

      function viewportSize() {
        return {
          w: window.visualViewport
            ? window.visualViewport.width
            : window.innerWidth,
          h: window.visualViewport
            ? window.visualViewport.height
            : window.innerHeight,
        };
      }

      function activateRoaming() {
        if (noBtn.classList.contains("roaming")) return;
        const rect = noBtn.getBoundingClientRect();
        wrap.appendChild(noBtn);
        noBtn.classList.add("roaming");
        noBtn.style.transitionDuration = "0s";
        noBtn.style.left = rect.left + "px";
        noBtn.style.top = rect.top + "px";
        noBtn.offsetHeight;
      }

      function clampToViewport() {
        if (!noBtn.classList.contains("roaming")) return;
        const { w, h } = viewportSize();
        const btnW = noBtn.offsetWidth || 96;
        const btnH = noBtn.offsetHeight || 46;
        const maxX = Math.max(w - btnW - margin, margin);
        const maxY = Math.max(h - btnH - margin, margin);
        const curX = parseFloat(noBtn.style.left) || margin;
        const curY = parseFloat(noBtn.style.top) || margin;
        noBtn.style.left = Math.min(Math.max(curX, margin), maxX) + "px";
        noBtn.style.top = Math.min(Math.max(curY, margin), maxY) + "px";
      }

      function dodge() {
        const now = performance.now();
        if (now - lastMove < 120) return;
        lastMove = now;
        dodges++;

        const idx = Math.min(dodges, texts.length - 1);
        noText.textContent = texts[idx];
        sadIcon.textContent = icons[idx];

        activateRoaming();

        const speed = dodges > 2 ? 0.35 : 0.6;
        noBtn.style.transitionDuration = speed + "s";

        const { w, h } = viewportSize();
        const btnW = noBtn.offsetWidth || 96;
        const btnH = noBtn.offsetHeight || 46;
        const maxX = Math.max(w - btnW - margin, margin);
        const maxY = Math.max(h - btnH - margin, margin);

        const x = margin + Math.random() * (maxX - margin);
        const y = margin + Math.random() * (maxY - margin);

        noBtn.style.transform = "scale(0.92)";
        noBtn.style.left = x + "px";
        noBtn.style.top = y + "px";

        setTimeout(
          () => {
            noBtn.style.transform = "scale(1)";
          },
          speed * 1000 * 0.55
        );
      }

      noBtn.addEventListener("pointerenter", dodge);
      noBtn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        dodge();
      });
      noBtn.addEventListener("mouseenter", dodge);
      noBtn.addEventListener("mousemove", dodge);
      noBtn.addEventListener(
        "touchstart",
        (e) => {
          e.preventDefault();
          dodge();
        },
        { passive: false }
      );
      noBtn.addEventListener(
        "touchmove",
        (e) => {
          e.preventDefault();
        },
        { passive: false }
      );
      noBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        dodge();
      });
      noBtn.addEventListener("contextmenu", (e) => e.preventDefault());

      window.addEventListener("resize", clampToViewport);
      window.addEventListener("orientationchange", () => {
        setTimeout(clampToViewport, 200);
      });
      if (window.visualViewport) {
        window.visualViewport.addEventListener("resize", clampToViewport);
      }

      function burstHearts() {
        const emojis = ["❤️", "💕", "💖", "✨"];
        for (let i = 0; i < 30; i++) {
          const span = document.createElement("span");
          span.textContent = emojis[i % emojis.length];
          span.className = "heart";
          span.style.left = Math.random() * 100 + "%";
          span.style.fontSize = 14 + Math.random() * 16 + "px";
          span.style.animationDuration = 2.4 + Math.random() * 1.8 + "s";
          span.style.animationDelay = Math.random() * 0.9 + "s";
          span.style.setProperty("--drift", Math.random() * 80 - 40 + "px");
          celebrate.appendChild(span);
        }
      }

      yesBtn.addEventListener("click", () => {
        noBtn.style.display = "none";
        stage.style.display = "none";
        celebrate.style.display = "flex";
        burstHearts();
      });