(function () {
  const existingPopup = document.getElementById('vueling-cro-popup');
  const existingStyle = document.getElementById('vueling-cro-styles');
  if (existingPopup) existingPopup.remove();
  if (existingStyle) existingStyle.remove();

  const style = document.createElement('style');
  style.id = 'vueling-cro-styles';
  style.textContent = `
    #vueling-cro-popup {
      position: fixed;
      bottom: 24px;
      right: 24px;
      width: 340px;
      max-width: calc(100vw - 48px);
      background-color: #FFFFFF;
      color: #333333;
      border-radius: 12px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
      border-top: 6px solid #FFCC00;
      padding: 24px;
      font-family: Arial, Helvetica, sans-serif;
      z-index: 999999;
      /* Posición inicial fuera de pantalla a la derecha */
      transform: translateX(130%);
      opacity: 0;
      transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease;
    }

    #vueling-cro-popup.is-visible {
      /* Posición final visible */
      transform: translateX(0);
      opacity: 1;
    }

    #vueling-cro-close {
      position: absolute;
      top: 12px;
      right: 14px;
      background: transparent;
      border: none;
      font-size: 20px;
      font-weight: bold;
      color: #666666;
      cursor: pointer;
      line-height: 1;
      padding: 4px;
    }

    #vueling-cro-close:hover {
      color: #333333;
    }

    .vueling-cro-badge {
      display: inline-block;
      background-color: #FFCC00;
      color: #333333;
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      padding: 4px 8px;
      border-radius: 4px;
      margin-bottom: 10px;
      letter-spacing: 0.5px;
    }

    #vueling-cro-popup h3 {
      margin: 0 0 8px 0;
      font-size: 20px;
      font-weight: 700;
      color: #333333;
      line-height: 1.25;
    }

    #vueling-cro-popup p {
      margin: 0 0 16px 0;
      font-size: 14px;
      color: #555555;
      line-height: 1.45;
    }

    #vueling-cro-email {
      width: 100%;
      box-sizing: border-box;
      padding: 11px 12px;
      border: 1px solid #CCCCCC;
      border-radius: 6px;
      font-size: 14px;
      margin-bottom: 6px;
      outline: none;
      transition: border-color 0.2s;
    }

    #vueling-cro-email:focus {
      border-color: #333333;
    }

    #vueling-cro-error {
      display: none;
      color: #D32F2F;
      font-size: 12px;
      margin-bottom: 10px;
    }

    #vueling-cro-cta {
      display: block;
      width: 100%;
      box-sizing: border-box;
      background-color: #FFCC00;
      color: #333333;
      font-weight: 700;
      font-size: 15px;
      text-align: center;
      text-decoration: none;
      padding: 12px 16px;
      border: none;
      border-radius: 25px;
      cursor: pointer;
      margin-top: 8px;
      transition: background-color 0.2s, transform 0.1s;
    }

    #vueling-cro-cta:hover {
      background-color: #F2C200;
    }
  `;
  document.head.appendChild(style);

  const popup = document.createElement('div');
  popup.id = 'vueling-cro-popup';
  popup.innerHTML = `
    <button id="vueling-cro-close" aria-label="Cerrar ventana">&times;</button>
    <span class="vueling-cro-badge">Newsletter Vuela</span>
    <h3>¡Vuela al mejor precio antes que nadie!</h3>
    <p>Suscríbete ahora y recibe ofertas exclusivas, descuentos flash y novedades directamente en tu bandeja de entrada.</p>
    <input type="email" id="vueling-cro-email" placeholder="Introduce tu correo electrónico" required />
    <div id="vueling-cro-error">Por favor, introduce un correo electrónico válido.</div>
    <button id="vueling-cro-cta">¡Quiero suscribirme!</button>
  `;
  document.body.appendChild(popup);

  const closeBtn = document.getElementById('vueling-cro-close');
  const ctaBtn = document.getElementById('vueling-cro-cta');
  const emailInput = document.getElementById('vueling-cro-email');
  const errorMsg = document.getElementById('vueling-cro-error');
  const targetUrl = 'https://www.vueling.com/es/servicios-vueling/mas-servicios-vueling/newsletter-vuela';

  closeBtn.addEventListener('click', () => {
    popup.classList.remove('is-visible');
    setTimeout(() => popup.remove(), 500);
  });

  ctaBtn.addEventListener('click', () => {
    const emailValue = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(emailValue)) {
      errorMsg.style.display = 'block';
      emailInput.style.borderColor = '#D32F2F';
      return;
    }

    errorMsg.style.display = 'none';
    window.location.href = targetUrl;
  });

  setTimeout(() => {
    popup.classList.add('is-visible');
  }, 3000);
})();