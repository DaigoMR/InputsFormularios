
const form = document.getElementById("formulario");

form.addEventListener("submit", function(event) {
  event.preventDefault(); // No recarga la página
  validateForm();        
});

function validateForm() {
  let valido = true;

  form.querySelectorAll('input').forEach(input => {
    const error = input.nextElementSibling; 
    if (!error || !error.classList.contains('error')) return; 

    error.style.display = 'none';
    error.textContent = '';

    // Validación de required (campo obligatorio)
    if (input.hasAttribute('required') && input.value.trim() === '') {
      error.textContent = "Este campo es obligatorio";
      error.style.display = 'block';
      input.classList.add('error-input');
      valido = false;
    }

    // Validación de email
    if (input.type === 'email' && input.value.trim() !== '') {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(input.value.trim())) {
        error.textContent = "Formato de correo inválido";
        error.style.display = 'block';
        input.classList.add('error-input');
        valido = false;
      }
    }

    //Validación de edad
    if (input.type === 'number' && input.value.trim() !== '') {
      const edad = parseInt(input.value.trim(), 10);
      if (isNaN(edad) || edad < 10 || edad > 100) {
        error.textContent = "La edad debe estar entre 10 y 100 años";
        error.style.display = 'block';
        input.classList.add('error-input');
        valido = false;
      }
    }
  });
  // Obtener todos los radios del grupo
  const radios = form.querySelectorAll('input[name="pi"]');
  const radioError = form.querySelector('.error-radio');

  let radioSeleccionado = false;
  radios.forEach(radio => {
    if (radio.checked) radioSeleccionado = true;
  });

  if (!radioSeleccionado) {
    radioError.textContent = "Debes seleccionar una opción";
    radioError.style.display = "block";
    valido = false;
  } else {
    radioError.textContent = "";
    radioError.style.display = "none";
  }

  if (valido) alert("Registro enviado con éxito.");

  return false; // evita envío real
}