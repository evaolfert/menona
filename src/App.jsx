import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaInstagram, FaTiktok, FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import './App.css'

const photos = [
  // Imágenes 1-31
  { src: '/menona/imagen1.webp', title: 'Atardecer en la Ciudad', location: 'Buenos Aires, Argentina' },
  { src: '/menona/imagen2.webp', title: 'Mirada Profunda', location: 'Sesión de Estudio' },
  { src: '/menona/imagen3.webp', title: 'Líneas Modernas', location: 'Centro Financiero' },
  { src: '/menona/imagen4.webp', title: 'Verde Intenso', location: 'Parque Nacional' },
  { src: '/menona/imagen5.webp', title: 'Ritmo Urbano', location: 'Callejón del Centro' },
  { src: '/menona/imagen6.webp', title: 'Detalles Ocultos', location: 'Museo de Bellas Artes' },
  { src: '/menona/imagen7.webp', title: 'Horizonte Infinito', location: 'Mirador Natural' },
  { src: '/menona/imagen8.webp', title: 'Noche Estrellada', location: 'Campo Abierto' },
  { src: '/menona/imagen9.webp', title: 'Reflejos Nocturnos', location: 'Zona de Oficinas' },
  { src: '/menona/imagen10.webp', title: 'Arte en las Paredes', location: 'Barrio de Arte' },
  { src: '/menona/imagen11.webp', title: 'Ocaso Dorado', location: 'Costa Atlántica' },
  { src: '/menona/imagen12.webp', title: 'Simplicidad', location: 'Galería de Arte Moderno' },
  { src: '/menona/imagen13.webp', title: 'Vida Silvestre', location: 'Reserva Natural' },
  { src: '/menona/imagen14.webp', title: 'Historia en Piedra', location: 'Casco Histórico' },
  { src: '/menona/imagen15.webp', title: 'Silueta Urbana', location: 'Skyline de la Ciudad' },
  { src: '/menona/imagen16.webp', title: 'Naturaleza en Calma', location: 'Estudio de Arte' },
  { src: '/menona/imagen17.webp', title: 'Luces Nocturnas', location: 'Avenida Principal' },
  { src: '/menona/imagen18.webp', title: 'Texturas Urbanas', location: 'Distrito Industrial' },
  { src: '/menona/imagen19.webp', title: 'Menos es Más', location: 'Estudio Creativo' },
  { src: '/menona/imagen20.webp', title: 'Movimiento Perpetuo', location: 'Centro de la Ciudad' },
  { src: '/menona/imagen21.webp', title: 'Al Final del Camino', location: 'Mirador Natural' },
  { src: '/menona/imagen22.webp', title: 'Patrones Urbanos', location: 'Estructuras Urbanas' },
  { src: '/menona/imagen23.webp', title: 'Juego de Reflejos', location: 'Torres de Cristal' },
  { src: '/menona/imagen24.webp', title: 'Instantes Cotidianos', location: 'Vida de Ciudad' },
  { src: '/menona/imagen25.webp', title: 'Formas Perfectas', location: 'Arquitectura Contemporánea' },
  { src: '/menona/imagen26.webp', title: 'Contraluz Mágico', location: 'Atardecer Urbano' },
  { src: '/menona/imagen27.webp', title: 'Rincones Secretos', location: 'Callejón Escondido' },
  { src: '/menona/imagen28.webp', title: 'Nueva Perspectiva', location: 'Mirador Especial' },
  { src: '/menona/imagen29.webp', title: 'Líneas Puras', location: 'Diseño Urbano' },
  { src: '/menona/imagen30.webp', title: 'Esencia Urbana', location: 'Corazón de la Ciudad' },
  { src: '/menona/imagen31.webp', title: 'Panorama Urbano', location: 'Vista de la Ciudad' },
  
  // Videos
  { 
    src: '/menona/video1.mp4', 
    title: 'Metrópolis en Movimiento', 
    location: 'Ciudad dinámica',
    type: 'video'
  },
  { 
    src: '/menona/video2.mp4', 
    title: 'Naturaleza en Acción', 
    location: 'Entorno natural',
    type: 'video'
  },
  { 
    src: '/menona/video3.mp4', 
    title: 'Vida Urbana', 
    location: 'Ritmo de la ciudad',
    type: 'video'
  },
  { 
    src: '/menona/video4.mp4', 
    title: 'Paisajes en Movimiento', 
    location: 'Entorno natural',
    type: 'video'
  },
  { 
    src: '/menona/video5.mp4', 
    title: 'Arquitectura Dinámica', 
    location: 'Estructuras en movimiento',
    type: 'video'
  }
]

function App() {
  const [selectedMedia, setSelectedMedia] = useState(null);
  
  const handleMediaClick = (photo) => {
    setSelectedMedia(photo);
  };
  
  const closeMediaViewer = () => {
    setSelectedMedia(null);
  };
  // Animaciones
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut'
      }
    }
  }

  const fadeInUp = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 0.77, 0.47, 0.97]
      }
    }
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  }

  return (
    <div className="page">
      <motion.header 
        className="hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <nav className="nav">
          <span className="brand">La Menona Eva</span>
          <div className="nav-links">
            <a href="#gallery">Galería</a>
            <a href="#experience">Experiencia</a>
          </div>
        </nav>
        <div className="hero-content">
          <p className="hero-eyebrow">Colecciones Fotográficas Contemporáneas</p>
          <h1>La narrativa visual que transforma cada instante en arte.</h1>
          <p className="hero-text">
            Presenta tus mejores imágenes en una experiencia inmersiva diseñada para cautivar a tu audiencia.
            Elegancia minimalista, tipografía refinada y atmósferas que inspiran emociones profundas.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#gallery">Explorar colección</a>
            <div className="social-tooltip">
              <span>Sígueme en mis redes</span>
              <div className="social-links">
                <a href="https://www.instagram.com/la_menona95_/" target="_blank" rel="noopener noreferrer" className="social-icon instagram" aria-label="Instagram">
                  <FaInstagram />
                </a>
                <a href="https://www.tiktok.com/@eva.olfert?lang=es-419" target="_blank" rel="noopener noreferrer" className="social-icon tiktok" aria-label="TikTok">
                  <FaTiktok />
                </a>
                <a href="https://www.facebook.com/profile.php?id=61583333737440" target="_blank" rel="noopener noreferrer" className="social-icon facebook" aria-label="Facebook">
                  <FaFacebookF />
                </a>
                <a href="https://www.whatsapp.com/channel/0029VbBaotS2975KGGfitI0E" target="_blank" rel="noopener noreferrer" className="social-icon whatsapp" aria-label="WhatsApp">
                  <FaWhatsapp />
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      <motion.main
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.section 
          id="gallery" 
          className="gallery"
          variants={fadeInUp}
        >
          <div className="section-header" style={{ maxWidth: '100%' }}>
            <p>Selección Curada</p>
            <h2>Un recorrido visual que celebra la luz, el color y la emoción.</h2>
          </div>
          <div className="gallery-grid">
            {photos.map((photo) => (
              <article 
                key={photo.src} 
                className="photo-card"
                onClick={() => handleMediaClick(photo)}
              >
                {photo.type === 'video' ? (
                  <video autoPlay loop muted playsInline>
                    <source src={photo.src} type="video/mp4" />
                    Tu navegador no soporta el elemento de video.
                  </video>
                ) : (
                  <img src={photo.src} alt={photo.title} loading="lazy" />
                )}
                <div className="photo-overlay" />
                <div className="photo-info">
                  <span>{photo.location}</span>
                  <h3>{photo.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </motion.section>

        <motion.section 
          id="experience" 
          className="experience"
          variants={fadeInUp}
        >
          <div className="section-header">
            <p>Experiencia Excepcional</p>
            <h2>Diseñada para artistas, marcas y creativos que buscan crecer.</h2>
          </div>
          <motion.div 
            className="feature-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="feature-card">
              <h3>Presentación Cinematográfica</h3>
              <p>Transiciones suaves, profundidad visual y un ritmo contemplativo que mantiene a tu audiencia cautiva.</p>
            </div>
            <div className="feature-card">
              <h3>Detalles Cuidando el Lujo</h3>
              <p>Tipografía elegante, microinteracciones y un diseño que respira sofisticación en cada rincón.</p>
            </div>
            <div className="feature-card">
              <h3>Optimización Multiplataforma</h3>
              <p>Experiencia adaptativa impecable desde grandes pantallas hasta dispositivos móviles.</p>
            </div>
          </motion.div>
        </motion.section>
      </motion.main>

      <motion.footer 
        className="footer"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span>© {new Date().getFullYear()} Lumen Gallery. Todos los derechos reservados.</span>
        <div className="footer-links">
          <a href="#gallery">Colecciones</a>
          <a href="#experience">Experiencia</a>
        </div>
      </motion.footer>

      {/* Visor de Imagen/Video */}
      <AnimatePresence>
        {selectedMedia && (
        <div className="media-viewer" onClick={closeMediaViewer}>
          <div className="media-content" onClick={e => e.stopPropagation()}>
            <button 
              className="close-button"
              onClick={closeMediaViewer}
              aria-label="Cerrar visor"
            >
              &times;
            </button>
            
            {selectedMedia.type === 'video' ? (
              <video 
                controls 
                autoPlay 
                loop 
                muted 
                playsInline
                src={selectedMedia.src}
                className="enlarged-media"
              >
                Tu navegador no soporta el elemento de video.
              </video>
            ) : (
              <img 
                src={selectedMedia.src} 
                alt={selectedMedia.title} 
                className="enlarged-media"
                loading="lazy"
              />
            )}
            
            <div className="media-caption">
              <h3>{selectedMedia.title}</h3>
              <p>{selectedMedia.location}</p>
            </div>
          </div>
        </div>
      )}
      </AnimatePresence>
    </div>
  )
}

export default App
