// Definimos variables globales
let activeTab = null; // Pestaña activa en el modal
let activeContent = null; // Contenido activo en el modal

// Datos de la aplicación
const data = {
    // Contenido de las secciones principales
    sections: {
        concepto: {
            title: "Concepto",
            content: `
                <h2>Lenguajes de Programación Web</h2>
                <p>Los lenguajes de programación para la web son herramientas informáticas diseñadas específicamente para crear y mantener sitios y aplicaciones web. Se dividen en dos grandes grupos:</p>
                
                <h3>Front-end</h3>
                <p>Se ocupan de la parte visual e interactiva que se ejecuta en el navegador. Ejemplos clásicos son HTML, CSS y JavaScript.</p>
                
                <h3>Back-end</h3>
                <p>Gestionan la lógica del servidor, el manejo de bases de datos y la seguridad. Entre ellos se encuentran PHP, Python, Ruby, Java y otros lenguajes que permiten desarrollar APIs y manejar procesos en el servidor.</p>
                
                <p>Estos lenguajes están orientados a facilitar el desarrollo de contenidos dinámicos e interactivos, adaptándose a las necesidades de diseño, rendimiento y escalabilidad de las aplicaciones en línea.</p>
                <img src="https://kinsta.com/wp-content/uploads/2021/03/the-most-popular-programming-languages-to-learn.png" alt="Lenguajes de Programación Web" style="width: 100%; height: auto;">
            `
        },
        caracteristicas: {
            title: "Características",
            content: `
                <h2>Características Principales</h2>
                
                <h3>Sintaxis enfocada en la web</h3>
                <p>Muchos de estos lenguajes presentan estructuras y funciones que facilitan la interacción con elementos web y el manejo de datos en formatos como JSON y XML.</p>
                
                <h3>Interpretación y/o compilación ágil</h3>
                <p>Algunos lenguajes, como JavaScript y PHP, son interpretados (se ejecutan "al vuelo"), lo que agiliza el proceso de desarrollo y testing.</p>
                
                <h3>Amplio soporte de librerías y frameworks</h3>
                <p>Cuentan con numerosos recursos (por ejemplo, React, Angular, Django, Laravel, etc.) que permiten estandarizar y acelerar el desarrollo de aplicaciones web.</p>
                
                <h3>Compatibilidad multiplataforma</h3>
                <p>Se diseñan para funcionar en diversos navegadores, sistemas operativos y dispositivos, facilitando la creación de sitios responsivos y adaptables.</p>
                <img src="https://crecenegocios.com/wp-content/uploads/2018/11/pagina-web-de-empresa.jpg" alt="Características de Lenguajes Web" style="width: 100%; height: auto;">
            `
        },
        similitudes: {
            title: "Similitudes y Diferencias",
            content: `
                <h2>Similitudes y Diferencias con Otros Lenguajes</h2>
                
                <h3>Similitudes</h3>
                <ul>
                    <li>Conceptos básicos compartidos: Estructuras de control, tipos de datos, funciones y paradigmas orientados a objetos.</li>
                    <li>Uso de estándares: Adherencia a estándares como ECMAScript para JavaScript.</li>
                </ul>
                
                <h3>Diferencias</h3>
                <h4>Enfoque de aplicación:</h4>
                <p>Los lenguajes de desarrollo web se centran en crear interfaces y funcionalidades para Internet, mientras que otros lenguajes se orientan hacia el desarrollo de software de escritorio, sistemas embebidos o aplicaciones móviles.</p>
                
                <h4>Herramientas y ecosistemas:</h4>
                <p>Los lenguajes web suelen estar acompañados de herramientas y entornos específicos que facilitan la creación de sitios interactivos y dinámicos.</p>
                
                <h4>Gestión y rendimiento:</h4>
                <p>La velocidad de desarrollo y la facilidad para implementar cambios son más importantes que la optimización extrema del rendimiento.</p>
                <img src="https://lanotaeconomica.com.co/wp-content/uploads/elementor/thumbs/web-3-4-scaled-q0sxokgezo0jj8amo52uhtwxu9m21jnu9c3jaq2n3w.jpg" alt="Similitudes y Diferencias" style="width: 100%; height: auto;">
            `
        },
        herramientas: {
            title: "Herramientas",
            content: `
                <h2>Herramientas Particulares</h2>
                
                <h3>Frameworks y bibliotecas</h3>
                <h4>Front-end:</h4>
                <p>React, Angular, Vue.js, jQuery, entre otros, que ayudan a crear interfaces dinámicas y responsivas.</p>
                
                <h4>Back-end:</h4>
                <p>Django (Python), Laravel (PHP), Ruby on Rails (Ruby), Express (Node.js), que proporcionan estructuras robustas para el desarrollo del lado del servidor.</p>
                
                <h3>Entornos de desarrollo integrado (IDEs)</h3>
                <p>Visual Studio Code, WebStorm y Sublime Text con asistentes, depuración integrada y soporte para múltiples lenguajes.</p>
                
                <h3>Sistemas de gestión de bases de datos</h3>
                <p>MySQL, PostgreSQL, MongoDB (NoSQL) para almacenar y recuperar datos de manera eficiente.</p>
                
                <h3>Herramientas de versionado</h3>
                <p>Git para el seguimiento del código y la colaboración en equipo.</p>
                
                <h3>Plataformas de despliegue</h3>
                <p>Servicios en la nube (AWS, Azure, Google Cloud) y soluciones de hosting especializado.</p>
                <img src="https://arrobisima.com/wp-content/uploads/2024/05/Herramientas-WEB.jpg" alt="Herramientas de Desarrollo Web" style="width: 100%; height: auto;">
            `
        },
        aplicaciones: {
            title: "Aplicaciones",
            content: `
                <h2>Aplicaciones Específicas</h2>
                
                <h3>Sitios web corporativos y personales</h3>
                <p>Desde simples páginas informativas hasta portales interactivos.</p>
                
                <h3>Aplicaciones web interactivas y móviles</h3>
                <p>Progressive Web Apps (PWA) que funcionan en cualquier dispositivo.</p>
                
                <h3>Comercio electrónico</h3>
                <p>Plataformas de ventas online, sistemas de pago y gestión de inventarios.</p>
                
                <h3>Redes sociales y foros</h3>
                <p>Espacios de interacción comunitaria en tiempo real.</p>
                
                <h3>APIs y servicios web</h3>
                <p>Sistemas de comunicación entre aplicaciones que permiten la integración de servicios externos.</p>
                
                <h3>Sistemas de gestión de contenidos (CMS)</h3>
                <p>Herramientas para crear y actualizar contenido de forma dinámica.</p>
                <img src="https://appmaster.io/api/_files/827qUF5EFuwimEFJ3Q5Xaf/download/" alt="Aplicaciones Web" style="width: 100%; height: auto;">
            `
        },
        seguridad: {
            title: "Seguridad",
            content: `
                <h2>Elementos de Seguridad</h2>
                
                <h3>Validación y saneamiento</h3>
                <p>Técnicas para evitar ataques como la inyección SQL y el Cross-Site Scripting (XSS).</p>
                
                <h3>Autenticación y autorización</h3>
                <p>Implementación de mecanismos seguros (OAuth, JWT) para control de acceso.</p>
                
                <h3>Cifrado de datos</h3>
                <p>Uso de HTTPS, SSL/TLS y cifrado en bases de datos para proteger la información.</p>
                
                <h3>Frameworks seguros</h3>
                <p>Uso de frameworks con protecciones contra vulnerabilidades comunes.</p>
                
                <h3>Actualizaciones y auditoría</h3>
                <p>Pruebas de penetración, análisis de código y mantenimiento de mejores prácticas.</p>
                <img src="https://www.comunicare.es/wp-content/uploads/2021/08/consejos-seguridad-web.png" alt="Seguridad en Desarrollo Web" style="width: 100%; height: auto;">
            `
        }
    },
    // Contenido de los lenguajes específicos
    languages: {
        "html-css": {
            title: "HTML y CSS",
            sections: {
                concepto: `
                    <h3>HTML (HyperText Markup Language)</h3>
                    <p>Es un lenguaje de marcado diseñado para estructurar y presentar contenido en la web. Define la estructura de las páginas mediante etiquetas predefinidas.</p>
                    
                    <h3>CSS (Cascading Style Sheets)</h3>
                    <p>Es un lenguaje de estilo que define la apariencia y el formato de los documentos HTML, permitiendo personalizar colores, fuentes, márgenes y efectos visuales.</p>
                `,
                caracteristicas: `
                    <h3>Características de HTML</h3>
                    <ul>
                        <li>Usa etiquetas predefinidas para definir semánticamente el contenido</li>
                        <li>Es independiente de plataforma, interpretándose en cualquier navegador</li>
                    </ul>
                    
                    <h3>Características de CSS</h3>
                    <ul>
                        <li>Separa el diseño de la estructura</li>
                        <li>Permite crear diseños responsivos mediante media queries</li>
                    </ul>
                `,
                similitudes: `
                    <h3>Similitudes y Diferencias</h3>
                    <p>Ambos se usan conjuntamente en el desarrollo web, separando estructura (HTML) y presentación (CSS).</p>
                    
                    <h4>Diferencias principales:</h4>
                    <ul>
                        <li>HTML define la semántica y estructura básica</li>
                        <li>CSS se encarga del estilo y la presentación visual</li>
                    </ul>
                `,
                herramientas: `
                    <h3>Herramientas y Frameworks</h3>
                    <ul>
                        <li>Editores: Visual Studio Code, Sublime Text, Atom</li>
                        <li>Frameworks CSS: Bootstrap, Tailwind CSS, Foundation</li>
                        <li>Herramientas de desarrollo integradas en navegadores</li>
                    </ul>
                `,
                aplicaciones: `
                    <h3>Aplicaciones Específicas</h3>
                    <ul>
                        <li>Creación de páginas web estáticas y dinámicas</li>
                        <li>Implementación de interfaces de usuario atractivas</li>
                        <li>Desarrollo de sitios web responsivos</li>
                    </ul>
                `,
                seguridad: `
                    <h3>Elementos de Seguridad</h3>
                    <p>La seguridad depende principalmente de su uso junto con lenguajes del servidor.</p>
                    <ul>
                        <li>Prevención de inyección de código malicioso</li>
                        <li>Implementación de políticas de seguridad de contenido</li>
                        <li>Validación de entrada de datos</li>
                    </ul>
                    <img src="https://crehana-blog.imgix.net/media/filer_public/76/e0/76e09e74-c3bc-436e-8dd1-218d70842551/blog.jpg" alt="HTML y CSS" style="width: 100%; height: auto;">
                `
            }
        },
        "javascript": {
            title: "JavaScript",
            sections: {
                concepto: `
                    <h3>JavaScript</h3>
                    <p>Lenguaje de scripting de alto nivel y dinámico, esencial para la interactividad web. Con Node.js, también se usa en el back-end para aplicaciones escalables.</p>
                `,
                caracteristicas: `
                    <h3>Características Principales</h3>
                    <ul>
                        <li>Versatilidad: Uso en front-end y back-end</li>
                        <li>Sintaxis flexible inspirada en C y Java</li>
                        <li>Actualizaciones constantes (ECMAScript)</li>
                        <li>Paradigma multiparadigma</li>
                    </ul>
                `,
                similitudes: `
                    <h3>Similitudes y Diferencias</h3>
                    <p>Comparte sintaxis con lenguajes de scripting para desarrollo rápido.</p>
                    <h4>Diferencias:</h4>
                    <ul>
                        <li>Enfocado en manipulación del DOM</li>
                        <li>Naturaleza interpretada y basada en eventos</li>
                    </ul>
                `,
                herramientas: `
                    <h3>Herramientas y Frameworks</h3>
                    <ul>
                        <li>Front-end: React, Angular, Vue.js</li>
                        <li>Back-end: Node.js, Express</li>
                        <li>Herramientas: Chrome DevTools, ESLint</li>
                    </ul>
                `,
                aplicaciones: `
                    <h3>Aplicaciones Específicas</h3>
                    <ul>
                        <li>Páginas web interactivas</li>
                        <li>Aplicaciones de una sola página (SPA)</li>
                        <li>Sistemas en tiempo real</li>
                        <li>APIs RESTful con Node.js</li>
                    </ul>
                `,
                seguridad: `
                    <h3>Elementos de Seguridad</h3>
                    <ul>
                        <li>Validación de entradas contra XSS y CSRF</li>
                        <li>Uso de frameworks con seguridad integrada</li>
                        <li>Gestión de dependencias y actualizaciones</li>
                    </ul>
                    <img src="https://blog.interfell.com/hubfs/JavaScript%20un%20lenguaje%20de%20programaci%C3%B3n.jpg" alt="JavaScript" style="width: 100%; height: auto;">
                `
            }
        },
        "php": {
            title: "PHP",
            sections: {
                concepto: `
                    <h3>PHP (Hypertext Preprocessor)</h3>
                    <p>Lenguaje de scripting del lado del servidor diseñado para desarrollo web, con integración directa con HTML.</p>
                `,
                caracteristicas: `
                    <h3>Características Principales</h3>
                    <ul>
                        <li>Integración nativa con HTML</li>
                        <li>Sintaxis sencilla similar a C</li>
                        <li>Soporte nativo para bases de datos</li>
                        <li>Amplio ecosistema de frameworks</li>
                    </ul>
                `,
                similitudes: `
                    <h3>Similitudes y Diferencias</h3>
                    <p>Comparte capacidades de contenido dinámico con otros lenguajes web.</p>
                    <p>Se especializa en desarrollo web con integración HTML directa.</p>
                `,
                herramientas: `
                    <h3>Herramientas y Frameworks</h3>
                    <ul>
                        <li>Frameworks: Laravel, Symfony, CodeIgniter</li>
                        <li>CMS: WordPress, Drupal, Joomla</li>
                        <li>IDEs: PhpStorm, VS Code</li>
                    </ul>
                `,
                aplicaciones: `
                    <h3>Aplicaciones Específicas</h3>
                    <ul>
                        <li>Sitios web dinámicos</li>
                        <li>Comercio electrónico</li>
                        <li>Sistemas de gestión de contenido</li>
                        <li>APIs</li>
                    </ul>
                `,
                seguridad: `
                    <h3>Elementos de Seguridad</h3>
                    <ul>
                        <li>Prevención de inyecciones SQL y XSS</li>
                        <li>Gestión segura de sesiones</li>
                        <li>Actualizaciones de seguridad constantes</li>
                    </ul>
                    <img src="https://www.phpconference.com.ar/wp-content/uploads/2021/02/lenguaje-de-programacion-php-1.jpg" alt="PHP" style="width: 100%; height: auto;">
                `
            }
        },
        "python": {
            title: "Python",
            sections: {
                concepto: `
                    <h3>Python</h3>
                    <p>Lenguaje de alto nivel, interpretado y orientado a objetos, conocido por su legibilidad y uso en desarrollo web mediante frameworks como Django y Flask.</p>
                `,
                caracteristicas: `
                    <h3>Características Principales</h3>
                    <ul>
                        <li>Sintaxis legible y concisa</li>
                        <li>Soporte multiparadigma</li>
                        <li>Gran comunidad y recursos</li>
                        <li>Desarrollo rápido de aplicaciones</li>
                    </ul>
                `,
                similitudes: `
                    <h3>Similitudes y Diferencias</h3>
                    <p>Comparte facilidad de desarrollo con PHP y Ruby.</p>
                    <h4>Diferencias:</h4>
                    <ul>
                        <li>Uso extensivo en ciencia de datos</li>
                        <li>Aplicaciones más allá del desarrollo web</li>
                    </ul>
                `,
                herramientas: `
                    <h3>Herramientas y Frameworks</h3>
                    <ul>
                        <li>Web Frameworks: Django, Flask</li>
                        <li>Gestión de paquetes: pip, virtualenv</li>
                        <li>IDEs: PyCharm, VS Code</li>
                    </ul>
                `,
                aplicaciones: `
                    <h3>Aplicaciones Específicas</h3>
                    <ul>
                        <li>Aplicaciones web escalables</li>
                        <li>APIs RESTful</li>
                        <li>Microservicios</li>
                        <li>Integración con IA y análisis de datos</li>
                    </ul>
                `,
                seguridad: `
                    <h3>Elementos de Seguridad</h3>
                    <ul>
                        <li>Protecciones integradas en frameworks</li>
                        <li>Análisis estático de código</li>
                        <li>Actualizaciones de seguridad regulares</li>
                    </ul>
                    <img src="https://db0dce98.rocketcdn.me/es/files/2024/06/Python-Variables-1024x585.jpg" alt="Python" style="width: 100%; height: auto;">
                `
            }
        },
        "ruby": {
            title: "Ruby",
            sections: {
                concepto: `
                    <h3>Ruby</h3>
                    <p>Lenguaje dinámico y orientado a objetos, popular en desarrollo web gracias a Ruby on Rails, enfocado en productividad y principio DRY.</p>
                `,
                caracteristicas: `
                    <h3>Características Principales</h3>
                    <ul>
                        <li>Sintaxis elegante y natural</li>
                        <li>Todo es un objeto</li>
                        <li>Enfoque en productividad</li>
                        <li>Convenciones sobre configuración</li>
                    </ul>
                `,
                similitudes: `
                    <h3>Similitudes y Diferencias</h3>
                    <p>Comparte con Python facilidad de escritura y productividad.</p>
                    <h4>Diferencias:</h4>
                    <ul>
                        <li>Enfoque en desarrollo web rápido</li>
                        <li>Curva de aprendizaje particular</li>
                    </ul>
                `,
                herramientas: `
                    <h3>Herramientas y Frameworks</h3>
                    <ul>
                        <li>Ruby on Rails</li>
                        <li>Sinatra para microservicios</li>
                        <li>RubyMine y VS Code</li>
                    </ul>
                `,
                aplicaciones: `
                    <h3>Aplicaciones Específicas</h3>
                    <ul>
                        <li>Aplicaciones web</li>
                        <li>Comercio electrónico</li>
                        <li>APIs y backend</li>
                        <li>Startups y prototipos rápidos</li>
                    </ul>
                `,
                seguridad: `
                    <h3>Elementos de Seguridad</h3>
                    <ul>
                        <li>Protecciones Rails contra SQL injection y XSS</li>
                        <li>Pruebas integradas</li>
                        <li>Actualizaciones de seguridad</li>
                    </ul>
                    <img src="https://us.v-cdn.net/6036147/uploads/AL2R89TZCICN/a-beginner-27s-guide-to-computer-language-ruby-281-29.jpg" alt="Ruby" style="width: 100%; height: auto;">
                `
            }
        },
        "java": {
            title: "Java",
            sections: {
                concepto: `
                    <h3>Java</h3>
                    <p>Lenguaje de propósito general orientado a objetos, usado en desarrollo web empresarial con Spring Framework y Java EE.</p>
                `,
                caracteristicas: `
                    <h3>Características Principales</h3>
                    <ul>
                        <li>Portabilidad multiplataforma</li>
                        <li>Robustez y escalabilidad</li>
                        <li>Orientación a objetos sólida</li>
                        <li>Gestión de memoria automática</li>
                    </ul>
                `,
                similitudes: `
                    <h3>Similitudes y Diferencias</h3>
                    <p>Comparte con C# enfoque empresarial y orientación a objetos.</p>
                    <h4>Diferencias:</h4>
                    <ul>
                        <li>Sintaxis más verbosa</li>
                        <li>Enfoque en rendimiento empresarial</li>
                    </ul>
                `,
                herramientas: `
                    <h3>Herramientas y Frameworks</h3>
                    <ul>
                        <li>Java EE y Spring Framework</li>
                        <li>IDEs: IntelliJ IDEA, Eclipse</li>
                        <li>Maven y Gradle</li>
                    </ul>
                `,
                aplicaciones: `
                    <h3>Aplicaciones Específicas</h3>
                    <ul>
                        <li>Aplicaciones empresariales</li>
                        <li>Sistemas de gestión</li>
                        <li>APIs RESTful</li>
                        <li>Aplicaciones escalables</li>
                    </ul>
                `,
                seguridad: `
                    <h3>Elementos de Seguridad</h3>
                    <ul>
                        <li>Servicios de autenticación integrados</li>
                        <li>Gestión de memoria segura</li>
                        <li>Herramientas de análisis y pruebas</li>
                    </ul>
                    <img src="https://appmaster.io/api/_files/hRaLG2N4DVjRZJQzCpN2zJ/download/" alt="Java" style="width: 100%; height: auto;">
                `
            }
        },
        "csharp": {
            title: "C#",
            sections: {
                concepto: `
                    <h3>C#</h3>
                    <p>Lenguaje moderno y orientado a objetos de Microsoft, usado con ASP.NET para desarrollo web seguro y escalable.</p>
                `,
                caracteristicas: `
                    <h3>Características Principales</h3>
                    <ul>
                        <li>Sintaxis moderna y tipado fuerte</li>
                        <li>Integración con .NET</li>
                        <li>Soporte multiparadigma</li>
                        <li>Desarrollo web robusto</li>
                    </ul>
                `,
                similitudes: `
                    <h3>Similitudes y Diferencias</h3>
                    <p>Comparte con Java robustez y orientación empresarial.</p>
                    <h4>Diferencias:</h4>
                    <ul>
                        <li>Integración con ecosistema Microsoft</li>
                        <li>Experiencia de desarrollo Windows-first</li>
                    </ul>
                `,
                herramientas: `
                    <h3>Herramientas y Frameworks</h3>
                    <ul>
                        <li>ASP.NET y .NET Core</li>
                        <li>Entity Framework</li>
                        <li>Visual Studio y VS Code</li>
                    </ul>
                `,
                aplicaciones: `
                    <h3>Aplicaciones Específicas</h3>
                    <ul>
                        <li>Sitios web corporativos</li>
                        <li>Aplicaciones empresariales</li>
                        <li>Comercio electrónico</li>
                        <li>Aplicaciones móviles con Xamarin</li>
                    </ul>
                `,
                seguridad: `
                    <h3>Elementos de Seguridad</h3>
                    <ul>
                        <li>Autenticación ASP.NET Identity</li>
                        <li>Gestión automática de recursos</li>
                        <li>Herramientas de análisis Microsoft</li>
                    </ul>
                    <img src="https://blog.facialix.com/wp-content/uploads/2024/06/microsoft-curso-gratis-csharp.jpg" alt="C#" style="width: 100%; height: auto;">
                `
            }
        }
    }
};

// Función para mostrar el modal con contenido
// Esta función se encarga de mostrar el modal con el contenido específico y configurar las pestañas si son necesarias
function showModal(content, title, tabs = null) {
    // Obtenemos elementos del DOM
    const modal = document.getElementById('modal');
    const overlay = document.getElementById('overlay');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const modalTabs = document.getElementById('modal-tabs');
    
    // Actualizamos título y contenido
    modalTitle.textContent = title;
    
    // Si hay pestañas, las mostramos
    if (tabs) {
        modalTabs.innerHTML = '';
        modalTabs.style.display = 'flex';
        
        // Creamos cada pestaña
        Object.keys(tabs).forEach((tabKey, index) => {
            const tab = document.createElement('div');
            tab.className = 'tab';
            tab.textContent = tabKey.charAt(0).toUpperCase() + tabKey.slice(1);
            tab.dataset.tab = tabKey;
            
            // Activamos la primera pestaña por defecto
            if (index === 0) {
                tab.classList.add('active');
                activeTab = tabKey;
                activeContent = tabs[tabKey];
                modalBody.innerHTML = tabs[tabKey];
            }
            
            // Añadimos evento de clic a la pestaña
            tab.addEventListener('click', () => {
                // Desactivamos todas las pestañas
                document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
                // Activamos la pestaña actual
                tab.classList.add('active');
                activeTab = tabKey;
                activeContent = tabs[tabKey];
                // Actualizamos el contenido
                modalBody.innerHTML = tabs[tabKey];
                
                // Animamos la transición del contenido
                modalBody.style.opacity = '0';
                setTimeout(() => {
                    modalBody.style.opacity = '1';
                }, 50);
            });
            
            modalTabs.appendChild(tab);
        });
        
        // Contenido inicial (primera pestaña)
        modalBody.innerHTML = tabs[Object.keys(tabs)[0]];
    } else {
        // Si no hay pestañas, mostramos solo el contenido
        modalTabs.style.display = 'none';
        modalBody.innerHTML = content;
        activeTab = null;
        activeContent = content;
    }
    
    // Mostrar modal y overlay con animación
    modal.style.display = 'block';
    overlay.classList.add('active');
    
    // Añadimos animación de entrada
    modal.style.opacity = '0';
    modal.style.transform = 'translate(-50%, -48%) scale(0.96)';
    
    setTimeout(() => {
        modal.style.opacity = '1';
        modal.style.transform = 'translate(-50%, -50%) scale(1)';
    }, 10);
    
    // Bloqueamos el scroll del body
    document.body.style.overflow = 'hidden';
}

// Función para cerrar el modal
// Esta función se encarga de cerrar el modal con una animación suave
function closeModal() {
    const modal = document.getElementById('modal');
    const overlay = document.getElementById('overlay');
    
    // Animación de salida
    modal.style.opacity = '0';
    modal.style.transform = 'translate(-50%, -48%) scale(0.96)';
    overlay.classList.remove('active');
    
    // Ocultamos el modal después de la animación
    setTimeout(() => {
        modal.style.display = 'none';
        // Restauramos el scroll
        document.body.style.overflow = '';
    }, 300);
}

// Función para cambiar el tema (claro/oscuro)
// Esta función alterna entre el tema claro y oscuro
function toggleTheme() {
    // Verificamos si ya hay un tema establecido
    const isDarkMode = document.documentElement.getAttribute('data-theme') === 'dark';
    
    // Alternamos el tema
    if (isDarkMode) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
}

// Función para desplazarse suavemente a una sección
// Esta función implementa un desplazamiento suave hacia una sección específica
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    const navHeight = document.querySelector('.main-nav').offsetHeight;
    
    // Calculamos la posición de destino
    const targetPosition = section.getBoundingClientRect().top + window.pageYOffset - navHeight;
    
    // Desplazamiento suave
    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
    });
}

// Función para mostrar/ocultar el botón de volver arriba
// Esta función controla la visibilidad del botón "volver arriba" según el desplazamiento
function toggleBackToTopButton() {
    const button = document.getElementById('back-to-top');
    
    // Mostramos el botón después de desplazar 300px
    if (window.scrollY > 300) {
        button.classList.add('visible');
    } else {
        button.classList.remove('visible');
    }
}

// Función para mostrar/ocultar el menú móvil
// Esta función controla la visibilidad del menú en dispositivos móviles
function toggleMobileMenu() {
    const nav = document.querySelector('.main-nav');
    const overlay = document.getElementById('overlay');
    
    // Alternamos la clase active para mostrar/ocultar el menú
    nav.classList.toggle('active');
    
    // Mostramos/ocultamos el overlay
    if (nav.classList.contains('active')) {
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    } else {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Inicialización cuando el DOM está listo
document.addEventListener('DOMContentLoaded', () => {
    // Cargamos el tema guardado
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
    
    // Eventos para tarjetas de secciones
    document.querySelectorAll('.card[data-section]').forEach(card => {
        card.addEventListener('click', () => {
            const section = data.sections[card.dataset.section];
            showModal(section.content, section.title);
        });
    });

    // Eventos para tarjetas de lenguajes
    document.querySelectorAll('.card[data-language]').forEach(card => {
        card.addEventListener('click', () => {
            const language = data.languages[card.dataset.language];
            showModal(null, language.title, language.sections);
        });
    });

    // Evento para el botón de cierre del modal
    document.querySelector('.close').addEventListener('click', closeModal);
    
    // Cierre del modal al hacer clic en el overlay
    document.getElementById('overlay').addEventListener('click', (e) => {
        // Solo cerramos si el clic fue directamente en el overlay, no en sus hijos
        if (e.target === document.getElementById('overlay')) {
            closeModal();
        }
    });
    
    // Evento para cambiar el tema
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
    
    // Evento para el botón de menú móvil
    document.getElementById('mobile-menu-btn').addEventListener('click', toggleMobileMenu);
    
    // Evento para cerrar el menú móvil
    document.getElementById('nav-close').addEventListener('click', toggleMobileMenu);
    
    // Eventos para enlaces de navegación
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('href').substring(1);
            scrollToSection(sectionId);
            
            // Cerramos el menú móvil si está abierto
            const nav = document.querySelector('.main-nav');
            if (nav.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });
    
    // Evento para el botón de volver arriba
    document.getElementById('back-to-top').addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Evento de desplazamiento para mostrar/ocultar el botón de volver arriba
    window.addEventListener('scroll', toggleBackToTopButton);
    
    // Inicializamos el estado del botón de volver arriba
    toggleBackToTopButton();
    
    // Prevenir que las pulsaciones sobre los botones de las tarjetas
    // propaguen el evento de clic a la tarjeta
    document.querySelectorAll('.card-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            // Simulamos el clic en la tarjeta padre
            const card = btn.closest('.card');
            card.click();
        });
    });
    
    // Añadimos evento para tecla Escape para cerrar modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && document.getElementById('modal').style.display === 'block') {
            closeModal();
        }
    });
});