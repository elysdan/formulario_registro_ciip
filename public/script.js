document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registroForm');
  const submitBtn = document.getElementById('submitBtn');
  const statusMessage = document.getElementById('statusMessage');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Resetear mensajes
    statusMessage.className = 'hidden';
    statusMessage.textContent = '';
    
    // Cambiar estado del botón
    const originalBtnContent = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>ENVIANDO...</span><div class="loader"></div>';
    submitBtn.disabled = true;

    // Recolectar datos
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      // Ajusta la URL si hospedas el backend en un dominio diferente
      // Ej: 'https://api.tudominio.com/api/registro'
      const response = await fetch('/api/registro', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        statusMessage.textContent = '¡Registro enviado con éxito! Nos pondremos en contacto pronto.';
        statusMessage.className = 'success';
        form.reset();
      } else {
        throw new Error(result.message || 'Error desconocido al enviar el formulario');
      }

    } catch (error) {
      statusMessage.textContent = error.message;
      statusMessage.className = 'error';
    } finally {
      // Restaurar el botón
      submitBtn.innerHTML = originalBtnContent;
      submitBtn.disabled = false;
      
      statusMessage.classList.remove('hidden');
    }
  });
});
