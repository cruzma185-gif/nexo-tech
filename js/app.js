/* =========================================================
   NEXO TECH - LÓGICA E INTERACTIVIDAD (JS EXTERNO)
   1. Menú hamburguesa desplegable en móvil
   2. Cambio de tema Claro / Oscuro con localStorage
   3. Filtrado por categoría (18 equipos)
   4. Validación personalizada de formulario de contacto
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  /* ---------------------------------------------------------
     1. MENÚ MÓVIL DESPLEGABLE
     --------------------------------------------------------- */
  const btnMenu = document.getElementById('btn-menu');
  const navPrincipal = document.getElementById('nav-principal');
  const enlacesNav = document.querySelectorAll('.nav-enlace');

  if (btnMenu && navPrincipal) {
    btnMenu.addEventListener('click', () => {
      const estaAbierto = navPrincipal.classList.toggle('abierto');
      btnMenu.setAttribute('aria-expanded', String(estaAbierto));
    });

    enlacesNav.forEach((enlace) => {
      enlace.addEventListener('click', () => {
        navPrincipal.classList.remove('abierto');
        btnMenu.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------------------------------------------------------
     2. CAMBIO DE TEMA CLARO / OSCURO (CON LOCALSTORAGE)
     --------------------------------------------------------- */
  const btnTema = document.getElementById('btn-tema');
  const iconoTema = document.getElementById('icono-tema');
  const textoTema = document.getElementById('texto-tema');
  const raizHtml = document.documentElement;

  const aplicarTema = (tema) => {
    if (tema === 'oscuro') {
      raizHtml.setAttribute('data-tema', 'oscuro');
      if (iconoTema) iconoTema.textContent = '☀️';
      if (textoTema) textoTema.textContent = 'Claro';
    } else {
      raizHtml.removeAttribute('data-tema');
      if (iconoTema) iconoTema.textContent = '🌙';
      if (textoTema) textoTema.textContent = 'Oscuro';
    }
  };

  const temaGuardado = localStorage.getItem('nexo-tema');
  if (temaGuardado) {
    aplicarTema(temaGuardado);
  }

  if (btnTema) {
    btnTema.addEventListener('click', () => {
      const esOscuro = raizHtml.getAttribute('data-tema') === 'oscuro';
      const nuevoTema = esOscuro ? 'claro' : 'oscuro';
      aplicarTema(nuevoTema);
      localStorage.setItem('nexo-tema', nuevoTema);
    });
  }

  /* ---------------------------------------------------------
     3. FILTRADO DINÁMICO POR CATEGORÍA
     --------------------------------------------------------- */
  const botonesFiltro = document.querySelectorAll('.btn-filtro');
  const tarjetasProducto = document.querySelectorAll('.tarjeta-producto');
  const contadorProductos = document.getElementById('contador-productos');
  const totalProductos = tarjetasProducto.length;

  botonesFiltro.forEach((boton) => {
    boton.addEventListener('click', () => {
      const categoriaSeleccionada = boton.dataset.categoria;

      botonesFiltro.forEach((btn) => {
        btn.classList.remove('activo');
        btn.setAttribute('aria-pressed', 'false');
      });
      boton.classList.add('activo');
      boton.setAttribute('aria-pressed', 'true');

      let visibles = 0;
      tarjetasProducto.forEach((tarjeta) => {
        const coincide =
          categoriaSeleccionada === 'todos' ||
          tarjeta.dataset.categoria === categoriaSeleccionada;

        tarjeta.classList.toggle('oculto', !coincide);
        if (coincide) visibles += 1;
      });

      if (contadorProductos) {
        contadorProductos.textContent = `Mostrando ${visibles} de ${totalProductos} equipos`;
      }
    });
  });

  /* ---------------------------------------------------------
     4. VALIDACIÓN PERSONALIZADA DEL FORMULARIO DE CONTACTO
     --------------------------------------------------------- */
  const formulario = document.getElementById('formulario-contacto');
  const campoNombre = document.getElementById('nombre');
  const campoCorreo = document.getElementById('correo');
  const campoInteres = document.getElementById('interes');
  const campoMensaje = document.getElementById('mensaje');
  const estadoFormulario = document.getElementById('estado-formulario');

  const mostrarError = (campo, idSpan, mensaje) => {
    const spanError = document.getElementById(idSpan);
    if (spanError) spanError.textContent = mensaje;
    campo.classList.toggle('campo-invalido', Boolean(mensaje));
    campo.setAttribute('aria-invalid', mensaje ? 'true' : 'false');
  };

  const validarFormulario = () => {
    let esValido = true;

    const valorNombre = campoNombre.value.trim();
    if (valorNombre.length < 3) {
      mostrarError(campoNombre, 'error-nombre', 'Ingresa tu nombre completo (mínimo 3 caracteres).');
      esValido = false;
    } else {
      mostrarError(campoNombre, 'error-nombre', '');
    }

    const valorCorreo = campoCorreo.value.trim();
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!regexCorreo.test(valorCorreo)) {
      mostrarError(campoCorreo, 'error-correo', 'Ingresa un correo electrónico válido (ej. nombre@dominio.com).');
      esValido = false;
    } else {
      mostrarError(campoCorreo, 'error-correo', '');
    }

    if (!campoInteres.value) {
      mostrarError(campoInteres, 'error-interes', 'Selecciona una línea de interés.');
      esValido = false;
    } else {
      mostrarError(campoInteres, 'error-interes', '');
    }

    const valorMensaje = campoMensaje.value.trim();
    if (valorMensaje.length < 15) {
      mostrarError(campoMensaje, 'error-mensaje', 'Describe tu consulta con al menos 15 caracteres.');
      esValido = false;
    } else {
      mostrarError(campoMensaje, 'error-mensaje', '');
    }

    return esValido;
  };

  if (formulario) {
    [campoNombre, campoCorreo, campoInteres, campoMensaje].forEach((campo) => {
      campo.addEventListener('input', () => {
        if (campo.classList.contains('campo-invalido')) {
          validarFormulario();
        }
      });
    });

    formulario.addEventListener('submit', (evento) => {
      evento.preventDefault();
      estadoFormulario.textContent = '';

      if (validarFormulario()) {
        const nombreUsuario = campoNombre.value.trim();
        estadoFormulario.textContent = `¡Gracias, ${nombreUsuario}! Tu consulta técnica fue enviada. Te responderemos pronto.`;
        formulario.reset();
      }
    });
  }
});