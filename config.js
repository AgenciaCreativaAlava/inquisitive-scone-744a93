// ARCHIVO PARA CAMBIAR LA PÁGINA SIN TOCAR EL CÓDIGO
// Para cambiar una foto: reemplaza el archivo en la carpeta images con otro del MISMO NOMBRE.
// Para agregar una: pon la imagen en images y suma una línea aquí.

window.ALAVA_CONFIG = {

  // Portadas del carrusel (tamaño ideal: 2000 x 760 px). Con 2 o más, el carrusel se mueve solo.
  segundosPorPortada: 5,
  
  portadas: [
    {
      src: "images/portada-1.jpg",
      mobileSrc: "images/portada1-mobile.png",
      alt: "Tu marca, con orden y estilo. Logos, flyers y diseño para arquitectura e inmobiliarias. Pucallpa, WhatsApp 994 359 578"
    },
    {
      src: "images/portada-2.jpg",
      mobileSrc: "images/portada2-mobile.png",
      alt: "Portada de Agencia Creativa Alava"
    },
    {
      src: "images/portada-3.jpg",
      mobileSrc: "images/portada3-mobile.png",
      alt: "Productos personalizados para empresas y eventos"
    }
  ],


  // Galería de trabajos
  galeria: [
    { src: "images/experiencia-alava.jpg", alt: "Vive la experiencia Alava, con la mascota zorro de la agencia" },
    { src: "images/apoyo-arquitectura.jpg", alt: "Apoyo académico en arquitectura: escalímetro y desglosamiento de planos para corte láser" },
    { src: "images/panetones.jpg", alt: "Bolsas de panetón personalizadas con cerrado térmico" },
    { src: "images/paneles.jpg", alt: "Instalación profesional de paneles publicitarios" },
    { src: "images/activaciones.jpg", alt: "Activaciones de marca con módulo y banderas publicitarias" },
    { src: "images/sublimado-polos.jpg", alt: "Sublimado de polos personalizados" },
    { src: "images/roll-screen-evento.jpg", alt: "Roll screen para tu marca" },
    { src: "images/modulos.jpg", alt: "Módulos publicitarios para venta y exhibición" },
    { src: "images/roll-screen.jpg", alt: "Roll screen publicitario full color" },
    { src: "images/parante.jpg", alt: "Parante publicitario full color" },
    { src: "images/activacion-completa.jpg", alt: "Activación completa con carpa, módulo, banners y material gráfico" }
  ],

  // Videos (pon el video y su imagen de portada en la carpeta videos). "ancho: true" es para videos horizontales.
  videos: [
    { src: "videos/zorro-presenta.mp4", poster: "videos/zorro-presenta.jpg", titulo: "Marco en A para tu negocio" },
    { src: "videos/bolsas.mp4", poster: "videos/bolsas.jpg", titulo: "Bolsas de panetón con cerrado hermético" },
    { src: "videos/negror.mp4", poster: "videos/negror.jpg", titulo: "Instalación de publicidad" },
    { src: "videos/ropa-deportiva.mp4", poster: "videos/ropa-deportiva.jpg", titulo: "Ropa deportiva sublimada" },
    { src: "videos/gordis-chefs.mp4", poster: "videos/gordis-chefs.jpg", titulo: "Diseño 3D de local: Gordis Chef", ancho: true }
  ],

  // Equipo (foto, nombre y cargo)
  equipo: [
    { foto: "images/equipo-samuel.jpg", nombre: "Samuel Alava", cargo: "Gerente General" },
    { foto: "images/equipo-andrea.jpg", nombre: "Kate Asencios", cargo: "Administración" }
  ],

  // Pagos: llena el número y el nombre del titular. El QR es opcional (ej: "images/yape-qr.png").
  // Si dejas numero y qr vacíos, esa opción no se muestra en la página.
  pagos: [
    { app: "Yape", numero: "", titular: "", qr: "" },
    { app: "Plin", numero: "", titular: "", qr: "" }
  ]
};
// Nueva publicación después de conectar GitHub
// Reintento después de hacer público el repositorio
