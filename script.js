/**
 * Sistema de Partículas Interactivo con HTML5 Canvas
 * Implementa repulsión y atracción de partículas al cursor del usuario
 * Desarrollado con JavaScript Vanilla (sin librerías externas)
 */

// ============================================
// CLASE PARTICULA
// ============================================
class Particula {
    /**
     * Constructor de la partícula
     * @param {number} x - Posición inicial en el eje X
     * @param {number} y - Posición inicial en el eje Y
     * @param {number} canvasWidth - Ancho del canvas para límites
     * @param {number} canvasHeight - Alto del canvas para límites
     */
    constructor(x, y, canvasWidth, canvasHeight) {
        // Posición de la partícula
        this.x = x;
        this.y = y;
        
        // Velocidad aleatoria entre -2 y 2 píxeles por frame
        // Math.random() genera valores entre 0 y 1
        // (Math.random() - 0.5) genera valores entre -0.5 y 0.5
        // Multiplicar por 4 da un rango de -2 a 2
        this.velocidadX = (Math.random() - 0.5) * 4;
        this.velocidadY = (Math.random() - 0.5) * 4;
        
        // Radio de la partícula (entre 3 y 8 píxeles)
        this.radio = Math.random() * 5 + 3;
        
        // Color aleatorio usando HSL (Hue, Saturation, Lightness)
        // Hue: 0-360 grados en el círculo cromático
        // Saturation: 50-100% para colores vibrantes
        // Lightness: 50-70% para colores visibles
        this.color = `hsl(${Math.random() * 360}, ${50 + Math.random() * 50}%, ${50 + Math.random() * 20}%)`;
        
        // Límites del canvas para detección de colisiones con bordes
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
        
        // Masa de la partícula (proporcional al radio)
        // Se usa para cálculos de física más realistas
        this.masa = this.radio * 0.5;
        
        // Factor de fricción para simular resistencia del aire
        this.friccion = 0.99;
    }
    
    /**
     * Actualiza la posición de la partícula
     * Aplica la velocidad actual y verifica colisiones con los bordes
     */
    actualizar() {
        // Aplicar velocidad a la posición
        this.x += this.velocidadX;
        this.y += this.velocidadY;
        
        // Aplicar fricción para simular resistencia del aire
        // Esto hace que las partículas eventualmente se detengan si no hay fuerzas
        this.velocidadX *= this.friccion;
        this.velocidadY *= this.friccion;
        
        // Detección de colisión con el borde derecho del canvas
        // Si la partícula toca o supera el borde, rebota invirtiendo su velocidad
        if (this.x + this.radio > this.canvasWidth) {
            this.x = this.canvasWidth - this.radio; // Reposicionar dentro del canvas
            this.velocidadX = -this.velocidadX * 0.8; // Invertir velocidad con pérdida de energía (80%)
        }
        
        // Detección de colisión con el borde izquierdo
        if (this.x - this.radio < 0) {
            this.x = this.radio;
            this.velocidadX = -this.velocidadX * 0.8;
        }
        
        // Detección de colisión con el borde inferior
        if (this.y + this.radio > this.canvasHeight) {
            this.y = this.canvasHeight - this.radio;
            this.velocidadY = -this.velocidadY * 0.8;
        }
        
        // Detección de colisión con el borde superior
        if (this.y - this.radio < 0) {
            this.y = this.radio;
            this.velocidadY = -this.velocidadY * 0.8;
        }
    }
    
    /**
     * Calcula la interacción con el mouse (repulsión o atracción)
     * @param {number} mouseX - Posición X del cursor
     * @param {number} mouseY - Posición Y del cursor
     * @param {boolean} modoAtraccion - true para atracción, false para repulsión
     */
    interactuarConMouse(mouseX, mouseY, modoAtraccion) {
        // Calcular la distancia entre la partícula y el cursor usando el Teorema de Pitágoras
        // Distancia = √((x2-x1)² + (y2-y1)²)
        const dx = mouseX - this.x; // Diferencia en X
        const dy = mouseY - this.y; // Diferencia en Y
        const distancia = Math.sqrt(dx * dx + dy * dy);
        
        // Radio de influencia del mouse (150 píxeles)
        // Solo afecta partículas dentro de este radio
        const radioInfluencia = 150;
        
        // Si la partícula está dentro del radio de influencia
        if (distancia < radioInfluencia && distancia > 0) {
            // Calcular el ángulo entre la partícula y el mouse
            // atan2 devuelve el ángulo en radianes
            const angulo = Math.atan2(dy, dx);
            
            // Calcular la fuerza basada en la distancia
            // Mientras más cerca esté el mouse, mayor es la fuerza
            // Se normaliza dividiendo por la distancia
            const fuerza = (radioInfluencia - distancia) / radioInfluencia;
            
            // Multiplicador de fuerza (ajusta la intensidad de la interacción)
            const intensidad = 0.5;
            
            if (modoAtraccion) {
                // MODO ATRACCIÓN: Las partículas se mueven HACIA el mouse
                // cos(angulo) y sin(angulo) dan la dirección del vector
                this.velocidadX += Math.cos(angulo) * fuerza * intensidad;
                this.velocidadY += Math.sin(angulo) * fuerza * intensidad;
            } else {
                // MODO REPULSIÓN: Las partículas se alejan del mouse
                // Usamos el ángulo negativo para invertir la dirección
                this.velocidadX -= Math.cos(angulo) * fuerza * intensidad;
                this.velocidadY -= Math.sin(angulo) * fuerza * intensidad;
            }
            
            // Limitar la velocidad máxima para evitar movimientos extremos
            const velocidadMaxima = 8;
            const velocidadActual = Math.sqrt(this.velocidadX ** 2 + this.velocidadY ** 2);
            
            if (velocidadActual > velocidadMaxima) {
                // Normalizar el vector de velocidad y multiplicar por la velocidad máxima
                this.velocidadX = (this.velocidadX / velocidadActual) * velocidadMaxima;
                this.velocidadY = (this.velocidadY / velocidadActual) * velocidadMaxima;
            }
        }
    }
    
    /**
     * Dibuja la partícula en el canvas
     * @param {CanvasRenderingContext2D} ctx - Contexto de renderizado 2D
     */
    dibujar(ctx) {
        // Configurar el estilo de relleno con el color de la partícula
        ctx.fillStyle = this.color;
        
        // Iniciar un nuevo trazo (path)
        ctx.beginPath();
        
        // Dibujar un círculo usando arc()
        // arc(x, y, radio, anguloInicio, anguloFin)
        // 0 a 2π (Math.PI * 2) dibuja un círculo completo
        ctx.arc(this.x, this.y, this.radio, 0, Math.PI * 2);
        
        // Rellenar el círculo con el color especificado
        ctx.fill();
        
        // Añadir un borde suave para mejor visualización
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 1;
        ctx.stroke();
    }
}

// ============================================
// CLASE SISTEMA DE PARTICULAS
// ============================================
class SistemaParticulas {
    /**
     * Constructor del sistema de partículas
     * @param {HTMLCanvasElement} canvas - Elemento canvas del DOM
     */
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        
        // Array que contendrá todas las partículas
        this.particulas = [];
        
        // Número de partículas a generar (requisito mínimo: 50)
        this.numeroParticulas = 50;
        
        // Posición del mouse
        this.mouse = {
            x: null,
            y: null,
            activo: false
        };
        
        // Modo de interacción (true = atracción, false = repulsión)
        this.modoAtraccion = false;
        
        // ID de la animación para poder cancelarla si es necesario
        this.animacionID = null;
        
        // Configurar el tamaño del canvas
        this.ajustarTamanoCanvas();
        
        // Generar las partículas iniciales
        this.inicializarParticulas();
        
        // Configurar event listeners
        this.configurarEventos();
        
        // Iniciar el loop de animación
        this.animar();
    }
    
    /**
     * Ajusta el tamaño del canvas a su tamaño real en pantalla
     * Esto es crucial para evitar distorsión y mantener la calidad
     */
    ajustarTamanoCanvas() {
        // Obtener el tamaño real del canvas en la página
        const rect = this.canvas.getBoundingClientRect();
        
        // Ajustar la resolución interna del canvas
        // Multiplicar por devicePixelRatio para pantallas de alta densidad (Retina, etc.)
        this.canvas.width = rect.width * window.devicePixelRatio;
        this.canvas.height = rect.height * window.devicePixelRatio;
        
        // Escalar el contexto para que coincida con el pixel ratio
        this.ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        
        // Guardar las dimensiones lógicas (sin pixel ratio)
        this.width = rect.width;
        this.height = rect.height;
    }
    
    /**
     * Crea todas las partículas en posiciones aleatorias
     */
    inicializarParticulas() {
        // Limpiar el array de partículas
        this.particulas = [];
        
        // Generar el número especificado de partículas
        for (let i = 0; i < this.numeroParticulas; i++) {
            // Posición aleatoria dentro del canvas
            const x = Math.random() * this.width;
            const y = Math.random() * this.height;
            
            // Crear nueva partícula y añadirla al array
            this.particulas.push(new Particula(x, y, this.width, this.height));
        }
        
        // Actualizar el contador en la interfaz
        document.getElementById('particleCount').textContent = `Partículas: ${this.numeroParticulas}`;
    }
    
    /**
     * Configura todos los event listeners necesarios
     */
    configurarEventos() {
        // Evento mousemove: Actualizar la posición del mouse
        this.canvas.addEventListener('mousemove', (evento) => {
            // getBoundingClientRect() devuelve la posición del canvas en la página
            const rect = this.canvas.getBoundingClientRect();
            
            // Calcular la posición del mouse relativa al canvas
            this.mouse.x = evento.clientX - rect.left;
            this.mouse.y = evento.clientY - rect.top;
            this.mouse.activo = true;
        });
        
        // Evento mouseleave: Desactivar la interacción cuando el mouse sale
        this.canvas.addEventListener('mouseleave', () => {
            this.mouse.activo = false;
        });
        
        // Evento resize: Ajustar el canvas cuando cambia el tamaño de la ventana
        window.addEventListener('resize', () => {
            this.ajustarTamanoCanvas();
            // Actualizar los límites de todas las partículas existentes
            this.particulas.forEach(particula => {
                particula.canvasWidth = this.width;
                particula.canvasHeight = this.height;
            });
        });
        
        // Botón para cambiar entre repulsión y atracción
        document.getElementById('toggleMode').addEventListener('click', () => {
            this.modoAtraccion = !this.modoAtraccion;
            const boton = document.getElementById('toggleMode');
            boton.textContent = this.modoAtraccion ? 'Modo: Atracción' : 'Modo: Repulsión';
        });
        
        // Botón para reiniciar las partículas
        document.getElementById('reset').addEventListener('click', () => {
            this.inicializarParticulas();
        });
    }
    
    /**
     * Loop principal de animación
     * Usa requestAnimationFrame para una animación suave a 60 FPS
     */
    animar() {
        // Limpiar el canvas completamente en cada frame
        // clearRect(x, y, ancho, alto) borra el área especificada
        this.ctx.clearRect(0, 0, this.width, this.height);
        
        // Dibujar un fondo con gradiente para mejor visualización
        const gradiente = this.ctx.createLinearGradient(0, 0, 0, this.height);
        gradiente.addColorStop(0, '#0a0a0a');
        gradiente.addColorStop(1, '#1a1a2e');
        this.ctx.fillStyle = gradiente;
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        // Actualizar y dibujar cada partícula
        this.particulas.forEach(particula => {
            // Si el mouse está activo, aplicar interacción
            if (this.mouse.activo) {
                particula.interactuarConMouse(this.mouse.x, this.mouse.y, this.modoAtraccion);
            }
            
            // Actualizar la física de la partícula
            particula.actualizar();
            
            // Dibujar la partícula en el canvas
            particula.dibujar(this.ctx);
        });
        
        // Dibujar círculo indicador del área de influencia del mouse
        if (this.mouse.activo) {
            this.ctx.strokeStyle = this.modoAtraccion ? 
                'rgba(100, 200, 255, 0.3)' : 
                'rgba(255, 100, 100, 0.3)';
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.arc(this.mouse.x, this.mouse.y, 150, 0, Math.PI * 2);
            this.ctx.stroke();
        }
        
        // requestAnimationFrame llama a esta función antes del siguiente repaint
        // Esto garantiza 60 FPS y sincronización con el refresco del navegador
        this.animacionID = requestAnimationFrame(() => this.animar());
    }
    
    /**
     * Detiene la animación (útil para pausar o destruir el sistema)
     */
    detener() {
        if (this.animacionID) {
            cancelAnimationFrame(this.animacionID);
        }
    }
}

// ============================================
// INICIALIZACIÓN
// ============================================

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
    // Obtener referencia al elemento canvas
    const canvas = document.getElementById('canvas');
    
    // Crear e iniciar el sistema de partículas
    const sistema = new SistemaParticulas(canvas);
    
    // Mensaje en consola para verificación
    console.log('Sistema de partículas iniciado correctamente');
    console.log(`Total de partículas: ${sistema.numeroParticulas}`);
});
