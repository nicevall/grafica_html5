# Sistema de Partículas Interactivo con HTML5 Canvas

## Descripción del Proyecto

Este proyecto implementa un sistema de partículas interactivo desarrollado completamente con JavaScript Vanilla, sin el uso de bibliotecas externas. La aplicación demuestra los fundamentos de la programación gráfica bidimensional mediante el elemento Canvas de HTML5, incorporando física básica, detección de colisiones y respuesta dinámica a eventos del usuario.

La implementación fue diseñada con el objetivo de demostrar la manipulación directa del contexto de renderizado 2D del Canvas, aplicando principios matemáticos y físicos para crear una experiencia visual fluida e interactiva. El sistema genera cincuenta partículas que reaccionan en tiempo real a la posición del cursor del usuario, permitiendo observar comportamientos emergentes basados en cálculos vectoriales y trigonométricos.

## Estructura de la Implementación

El proyecto está construido siguiendo el paradigma de programación orientada a objetos, separando las responsabilidades en dos clases principales que encapsulan la lógica del sistema.

La clase Particula representa cada elemento individual del sistema. Cada instancia mantiene su propio estado interno, incluyendo posición en coordenadas cartesianas (x, y), velocidad descompuesta en componentes vectoriales (velocidadX, velocidadY), radio que determina el tamaño visual, color generado mediante el modelo HSL para garantizar variedad cromática, y propiedades físicas como masa y fricción que influyen en el comportamiento dinámico.

La clase SistemaParticulas gestiona el conjunto completo de partículas y coordina todos los aspectos de la renderización y animación. Esta clase se encarga de la inicialización del contexto Canvas, la creación y almacenamiento del array de partículas, la gestión del bucle de animación mediante requestAnimationFrame, el manejo de eventos del usuario (movimiento del mouse y redimensionamiento de ventana), y la actualización y renderizado de todos los elementos en cada frame.

## Sistema de Física Implementado

Para lograr un movimiento realista y visualmente coherente, se implementó un sistema de física simplificado que simula comportamientos del mundo real. Cada partícula se mueve según su vector de velocidad, que se actualiza en cada frame considerando las fuerzas externas aplicadas.

El sistema incorpora fricción del aire mediante un coeficiente de 0.99 que se aplica multiplicativamente a las velocidades en cada iteración, simulando la resistencia natural que experimentarían objetos en movimiento. Este factor de fricción garantiza que las partículas eventualmente se detengan si no se les aplican fuerzas adicionales.

La detección de colisiones con los bordes del Canvas se implementa verificando si la posición de cada partícula excede los límites del área de renderizado. Cuando se detecta una colisión, la velocidad correspondiente se invierte y se reduce en un 20%, simulando pérdida de energía en el impacto. Este comportamiento genera rebotes realistas que gradualmente pierden intensidad.

La limitación de velocidad máxima previene comportamientos erráticos cuando se aplican fuerzas intensas. Si la magnitud del vector de velocidad excede el umbral establecido, el vector se normaliza y se escala al valor máximo permitido, manteniendo la dirección del movimiento pero controlando su intensidad.

## Cálculos Matemáticos para la Interacción

El sistema de interacción con el cursor se basa en cálculos vectoriales y trigonométricos que determinan cómo cada partícula responde a la posición del mouse. Este mecanismo constituye el núcleo de la funcionalidad interactiva del proyecto.

La distancia entre cada partícula y el cursor se calcula aplicando el Teorema de Pitágoras. Primero se obtienen las diferencias en cada eje (dx = mouseX - particula.x, dy = mouseY - particula.y), y posteriormente se calcula la distancia euclidiana mediante la fórmula: distancia = √(dx² + dy²). Este cálculo se realiza para cada partícula en cada frame de animación.

El radio de influencia define un área circular de 150 píxeles alrededor del cursor donde las partículas experimentan fuerzas. Solo las partículas cuya distancia al cursor es menor que este radio son afectadas, optimizando el rendimiento al evitar cálculos innecesarios.

Para determinar la dirección de la fuerza, se calcula el ángulo entre la partícula y el cursor utilizando la función atan2(dy, dx), que retorna el ángulo en radianes. A partir de este ángulo, se obtienen los componentes del vector unitario mediante cos(angulo) y sin(angulo), proporcionando la dirección normalizada del vector.

La magnitud de la fuerza aplicada es inversamente proporcional a la distancia, calculada como: fuerza = (radioInfluencia - distancia) / radioInfluencia. Esta formulación garantiza que las partículas más cercanas al cursor experimenten fuerzas más intensas, mientras que aquellas en el límite del radio de influencia reciban fuerzas mínimas.

El sistema implementa dos modos de interacción complementarios. En modo repulsión, las partículas se alejan del cursor aplicando la fuerza en dirección opuesta al vector calculado. En modo atracción, las partículas se acercan al cursor aplicando la fuerza en la misma dirección del vector. Esta inversión se logra simplemente cambiando el signo de los componentes de fuerza antes de añadirlos a la velocidad.

## Sistema de Renderizado

El renderizado visual se realiza completamente mediante la API nativa del contexto 2D del Canvas, sin utilizar abstracciones adicionales. En cada frame, el canvas se limpia completamente y se redibuja desde cero, lo cual es la aproximación estándar para animaciones basadas en Canvas.

El fondo de la escena utiliza un gradiente lineal generado mediante createLinearGradient, que transiciona de un tono gris oscuro a un azul marino profundo. Este gradiente proporciona profundidad visual y contrasta efectivamente con las partículas de colores vibrantes.

Cada partícula se renderiza como un círculo mediante el método arc() del contexto 2D. El proceso incluye la creación de un nuevo path, el dibujo del arco completo (de 0 a 2π radianes), el relleno con el color asignado a la partícula, y la aplicación de un borde semi-transparente blanco que mejora la definición visual.

Los colores de las partículas se generan aleatoriamente utilizando el modelo HSL (Hue, Saturation, Lightness). El tono (Hue) varía en todo el espectro cromático (0-360 grados), la saturación se mantiene alta (50-100%) para colores vibrantes, y la luminosidad se ajusta moderadamente (50-70%) para garantizar visibilidad contra el fondo oscuro.

Cuando el cursor está activo sobre el canvas, se renderiza un círculo indicador semi-transparente que visualiza el área de influencia del mouse. Este indicador cambia de color según el modo activo: azul para atracción y rojo para repulsión, proporcionando retroalimentación visual inmediata del estado del sistema.

## Bucle de Animación y Optimización

El bucle de animación está implementado mediante requestAnimationFrame, que es el mecanismo estándar para animaciones en navegadores web modernos. Este método sincroniza las actualizaciones visuales con la tasa de refresco del monitor, garantizando animaciones fluidas y eficientes energéticamente.

El patrón típico del bucle incluye: limpieza completa del canvas, actualización del estado de todas las partículas aplicando física e interacciones, renderizado de todos los elementos visuales, y solicitud del siguiente frame mediante requestAnimationFrame. Este ciclo se repite continuamente mientras la aplicación está activa.

La optimización del rendimiento se logra mediante varias estrategias. Solo se calculan interacciones para partículas dentro del radio de influencia del cursor, evitando cálculos innecesarios. Las operaciones matemáticas se mantienen simples y directas, aprovechando funciones nativas de JavaScript. El canvas se configura considerando el devicePixelRatio para pantallas de alta densidad, garantizando renderizado nítido sin sobrecarga computacional.

## Adaptación Responsiva

El sistema implementa adaptación automática a diferentes tamaños de ventana mediante el evento resize. Cuando el usuario redimensiona la ventana del navegador, el canvas se recalcula para coincidir con el nuevo tamaño del contenedor, manteniendo la calidad visual.

La función de ajuste de tamaño obtiene las dimensiones reales del canvas en la página mediante getBoundingClientRect, establece la resolución interna multiplicando por devicePixelRatio para pantallas Retina, escala el contexto de renderizado apropiadamente, y actualiza los límites de todas las partículas existentes para que continúen rebotando correctamente en los nuevos bordes.

## Interfaz de Usuario

Además del canvas interactivo, el proyecto incluye controles que permiten modificar el comportamiento del sistema en tiempo de ejecución. El botón de alternancia de modo cambia entre repulsión y atracción, actualizando su texto para reflejar el estado actual. El botón de reinicio regenera todas las partículas en nuevas posiciones aleatorias, permitiendo explorar diferentes configuraciones iniciales. El contador de partículas muestra constantemente el número de elementos activos en el sistema.

La interfaz está diseñada con CSS3 moderno, incorporando un degradado de fondo que crea profundidad visual, botones con transiciones suaves y efectos hover que mejoran la retroalimentación táctil, y un panel de instrucciones que orienta al usuario sobre las funcionalidades disponibles.

## Tecnologías y Estándares Web

El proyecto fue desarrollado utilizando exclusivamente tecnologías web estándar, sin dependencias de bibliotecas de terceros. HTML5 proporciona la estructura del documento y el elemento Canvas. JavaScript ES6 o superior implementa toda la lógica, utilizando características modernas como clases, arrow functions, template literals y desestructuración. CSS3 maneja el diseño visual mediante Flexbox, gradientes, transiciones y transformaciones.

Esta aproximación garantiza compatibilidad amplia con navegadores modernos y permite comprender los fundamentos de la programación gráfica sin abstracciones que oculten los detalles de implementación.

## Estructura del Repositorio

El proyecto contiene cuatro archivos principales que conforman la aplicación completa.

El archivo index.html proporciona la estructura HTML base, incluyendo el elemento canvas, los controles de interfaz y las referencias a los archivos de estilos y scripts.

El archivo style.css define todos los estilos visuales, incluyendo el diseño responsivo, los gradientes de fondo, los estilos de los botones y controles, y las reglas de adaptación para diferentes tamaños de pantalla.

El archivo script.js contiene toda la lógica de programación, incluyendo la definición de las clases Particula y SistemaParticulas, la implementación del sistema de física, los cálculos de interacción con el cursor, el bucle de animación y los manejadores de eventos.

Este documento README.md ofrece la documentación completa del proyecto, explicando la arquitectura, los algoritmos implementados y las decisiones de diseño.

## Instrucciones de Ejecución

Para ejecutar el proyecto, se debe descargar o clonar el repositorio completo en la máquina local. No se requiere instalación de dependencias ni configuración de servidor, ya que el proyecto funciona completamente del lado del cliente.

Basta con abrir el archivo index.html en cualquier navegador web moderno compatible con HTML5 Canvas (Chrome, Firefox, Safari, Edge en sus versiones recientes). La aplicación se cargará automáticamente y el sistema de partículas comenzará a ejecutarse inmediatamente.

Para interactuar con el sistema, se debe mover el cursor sobre el área del canvas para observar cómo las partículas responden. El botón de modo permite alternar entre comportamiento de repulsión y atracción, y el botón de reinicio permite regenerar las partículas en nuevas posiciones.

## Conceptos Técnicos Demostrados

Este proyecto ilustra diversos conceptos fundamentales de la programación gráfica y el desarrollo web interactivo.

Se demuestra el uso directo de la API Canvas 2D, incluyendo la obtención del contexto de renderizado, el dibujo de primitivas geométricas (círculos mediante arc), la aplicación de estilos de relleno y trazo, y la gestión del ciclo de limpieza y renderizado.

La implementación ejemplifica programación orientada a objetos en JavaScript, con clases que encapsulan estado y comportamiento, separación de responsabilidades entre diferentes componentes del sistema, y uso apropiado de propiedades y métodos de instancia.

Se aplican cálculos vectoriales y trigonométricos para simular física básica, incluyendo la descomposición de velocidades en componentes cartesianos, la aplicación del Teorema de Pitágoras para cálculo de distancias, el uso de funciones trigonométricas para determinar direcciones, y la normalización de vectores para controlar magnitudes.

El bucle de animación demuestra las mejores prácticas para animaciones web, utilizando requestAnimationFrame para sincronización óptima con el refresco del navegador, manteniendo una arquitectura clara que separa actualización de lógica y renderizado visual.

La gestión de eventos del DOM incluye el manejo del evento mousemove para tracking del cursor, el evento mouseleave para desactivar interacciones cuando el cursor sale del canvas, el evento resize para adaptar dinámicamente el tamaño del canvas, y eventos click para los controles de interfaz.

## Cumplimiento de Requisitos Académicos

Este proyecto fue desarrollado como parte de la práctica académica "Programación Gráfica y Eventos de Usuario en HTML5 Canvas" y cumple rigurosamente con todos los requisitos establecidos.

El sistema genera exactamente cincuenta partículas, superando el mínimo requerido. Cada partícula es un objeto con propiedades individuales: posición (x, y), velocidad (velocidadX, velocidadY), tamaño (radio), color, masa y fricción.

Se implementó programación orientada a objetos mediante clases ES6, con la clase Particula representando elementos individuales y la clase SistemaParticulas coordinando el conjunto completo.

El bucle de animación utiliza exclusivamente requestAnimationFrame, cumpliendo con la restricción de no usar setInterval para garantizar rendimiento óptimo.

El canvas es completamente responsivo, adaptándose automáticamente al evento resize de la ventana y recalculando todos los parámetros necesarios para mantener la funcionalidad correcta.

La interactividad está implementada mediante un sistema dual de repulsión y atracción, donde las partículas responden dinámicamente a la posición del cursor del usuario, modificando su velocidad basándose en cálculos de distancia y dirección.

El código está extensamente documentado con comentarios que explican cada sección importante, detallando la lógica matemática de los cálculos vectoriales, la implementación del sistema de física, y el funcionamiento del bucle de animación.

No se utilizaron bibliotecas externas de ningún tipo. La totalidad del código está escrita en JavaScript Vanilla puro, demostrando comprensión directa de las APIs nativas del navegador.

## Consideraciones Finales

Este proyecto demuestra la capacidad de crear experiencias visuales interactivas sofisticadas utilizando únicamente las tecnologías web estándar, sin dependencias de frameworks o bibliotecas de terceros. La implementación evidencia comprensión de conceptos fundamentales de programación gráfica, física computacional básica, y manejo eficiente de eventos del usuario en aplicaciones web modernas.
