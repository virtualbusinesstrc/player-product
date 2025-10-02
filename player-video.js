// Arquivo: player-video.js

(function() {
  // --- CONFIGURAÇÃO DINÂMICA ---
  const scriptTag = document.currentScript;
  const videoId = scriptTag.getAttribute('data-video-id');

  if (!videoId) {
    console.error("Player de Vídeo: O atributo 'data-video-id' não foi encontrado na tag <script>.");
    return;
  }
  // -----------------------------

  const styles = `
    .shorts-preview-circle {
      position: fixed; left: 20px; top: 50%; transform: translateY(-50%) scale(1);
      width: 90px; height: 90px; background-color: #f0f0f0; border-radius: 50%;
      border: 3px solid #ff0000; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      cursor: pointer; overflow: hidden; z-index: 9998; transition: transform 0.2s ease-in-out;
    }
    .shorts-preview-circle:hover { transform: translateY(-50%) scale(1.1); }
    .shorts-preview-circle iframe {
      position: absolute; top: 50%; left: 50%; width: 180px; height: 320px;
      transform: translate(-50%, -50%); pointer-events: none;
    }
    .shorts-modal-overlay {
      position: fixed; top: 0; left: 0; width: 100%; height: 100%;
      background-color: rgba(0, 0, 0, 0.85); display: none; justify-content: center;
      align-items: center; z-index: 9999;
    }
    .shorts-modal-content {
      position: relative; width: 90%; max-width: 380px; aspect-ratio: 9 / 16; background-color: #000;
    }
    .shorts-modal-content iframe { width: 100%; height: 100%; border: none; }
    .shorts-modal-close {
      position: absolute; top: -35px; right: 0; color: #fff; font-size: 30px;
      font-weight: bold; cursor: pointer; font-family: Arial, sans-serif;
    }
  `;

  const styleSheet = document.createElement("style");
  styleSheet.type = "text/css";
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);

  const playerHtml = `
    <div id="shortsCircle" class="shorts-preview-circle"></div>
    <div id="shortsModal" class="shorts-modal-overlay">
      <span id="shortsCloseBtn" class="shorts-modal-close">&times;</span>
      <div class="shorts-modal-content">
        <iframe id="shortsPlayer" src="" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>
    </div>
  `;
  
  document.body.insertAdjacentHTML('beforeend', playerHtml);

  document.addEventListener("DOMContentLoaded", function () {
    const shortsCircle = document.getElementById("shortsCircle");
    const shortsModal = document.getElementById("shortsModal");
    const shortsCloseBtn = document.getElementById("shortsCloseBtn");
    const shortsPlayer = document.getElementById("shortsPlayer");

    const previewUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&showinfo=0&modestbranding=1`;
    const fullVideoUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&controls=1`;

    const previewIframe = document.createElement("iframe");
    previewIframe.setAttribute("src", previewUrl);
    previewIframe.setAttribute("frameborder", "0");
    previewIframe.setAttribute("allow", "autoplay; encrypted-media");
    shortsCircle.appendChild(previewIframe);

    function openModal() { shortsPlayer.src = fullVideoUrl; shortsModal.style.display = "flex"; }
    function closeModal() { shortsModal.style.display = "none"; shortsPlayer.src = ""; }

    shortsCircle.addEventListener("click", openModal);
    shortsCloseBtn.addEventListener("click", closeModal);
    shortsModal.addEventListener("click", function (event) { if (event.target === shortsModal) { closeModal(); } });
  });
})();
