// scripts.js - separated JS for index.html

// --- DATA STORE ---
const servicesData = {
    'info': {
        title: 'Informática y Mantenimiento',
        desc: 'Aseguramos la longevidad y el óptimo funcionamiento de sus equipos informáticos.',
        features: ['Soporte Técnico Especializado', 'Mantenimiento Preventivo', 'Mantenimiento Correctivo', 'Resolución de incidencias'],
        images: ['maint1.jpg', 'maint2.png', 'maint3.jpg']
    },
    'domotica': {
        title: 'Domótica Inteligente',
        desc: 'Instalación y configuración de soluciones inteligentes para hogares y empresas.',
        features: ['Control de Iluminación', 'Sistemas de Seguridad', 'Eficiencia Energética', 'Automatización de Rutinas'],
        images: ['dom1.jpg', 'dom2.jpg', 'dom3.png']
    },
    'web': {
        title: 'Servicios Web',
        desc: 'Creación, mantenimiento y soporte de su presencia digital completa.',
        features: ['Diseño Web', 'Alojamiento', 'Optimización', 'Gestión de Contenidos'],
        images: ['web2.jpg', 'web3.jpg', 'web4.jpg']
    },
    'venta': {
        title: 'Venta de Componentes',
        desc: 'Suministro y venta de hardware, periféricos y software con asesoramiento experto.',
        features: ['Hardware de Calidad', 'Periféricos', 'Software Licenciado', 'Asesoramiento Personalizado'],
        images: ['venta1.png', 'venta2.png', 'venta3.png']
    }
};

function updateService(key) {
    const data = servicesData[key];
    const contentDiv = document.getElementById('service-content');

    const mediaHtml = data.images.map((src, idx) => `
        <div class="image-placeholder">
            <img src="${src}" alt="${data.title} ${idx+1}" onerror="this.style.display='none'">
        </div>
    `).join('');

    contentDiv.innerHTML = `
        <h3 class="font-semibold text-lg mb-2">${data.title}</h3>
        <p class="text-stone-500 mb-4">${data.desc}</p>
        <ul class="mb-4 list-disc list-inside">
            ${data.features.map(f => `<li>${f}</li>`).join('')}
        </ul>
        <div class="service-media-grid">
            ${mediaHtml}
        </div>
    `;
}

// Inicializa con el primer servicio
updateService('info');




const solutionsMap = {
    'slow': {
        title: 'Optimización de Rendimiento',
        desc: 'Realizaremos un mantenimiento correctivo y preventivo para que su dispositivo vuelva a volar.',
        service: 'Mantenimiento Informático',
        icon: '🚀'
    },
    'data': {
        title: 'Recuperación Crítica',
        desc: '¡No entre en pánico! Nuestro servicio especializado extraerá sus datos de discos dañados.',
        service: 'Recuperación de Datos',
        icon: '💾'
    },
    'web': {
        title: 'Despegue Digital',
        desc: 'Diseñaremos y alojaremos una web profesional para atraer más clientes.',
        service: 'Servicios Web',
        icon: '🌍'
    },
    'home': {
        title: 'Hogar Conectado',
        desc: 'Instalaremos sistemas de automatización para controlar su hogar desde la palma de su mano.',
        service: 'Domótica',
        icon: '📱'
    },
    'parts': {
        title: 'Upgrade de Hardware',
        desc: 'Le asesoraremos sobre los mejores componentes para actualizar su equipo al mejor precio.',
        service: 'Venta de Componentes',
        icon: '🔧'
    }
};

// --- INTERACTION LOGIC ---

function updateService(key) {
    // Update UI State
    document.querySelectorAll('.service-card').forEach(btn => {
        btn.classList.remove('active', 'border-teal-500', 'bg-teal-50');
        btn.classList.add('border-stone-200');
    });
    const activeBtn = document.getElementById(`btn-${key}`);
    if (activeBtn) {
        activeBtn.classList.add('active', 'border-teal-500', 'bg-teal-50');
        activeBtn.classList.remove('border-stone-200');
    }

    // Render Content
    const data = servicesData[key];
    const contentDiv = document.getElementById('service-content');

    // Fade out, switch, fade in
    contentDiv.style.opacity = '0';
    contentDiv.style.transform = 'translateY(6px)';

    setTimeout(() => {
        const mediaHtml = (data.images || []).map((src, idx) => {
            return `
                <div class="image-placeholder" style="min-height:120px;">
                    <img src="${src}" alt="${data.title} ${idx+1}" class="image-thumb" onerror="this.style.display='none'; this.parentNode.classList.add('image-placeholder');">
                    <div class="placeholder-text" style="position:absolute;pointer-events:none;">Foto ${idx+1}</div>
                </div>
            `;
        }).join('');

        contentDiv.innerHTML = `
            <div class="relative z-10">
                <div class="flex items-center gap-4 mb-6">
                    <span class="text-5xl bg-stone-100 p-4 rounded-xl shadow-sm">${data.icon}</span>
                    <div>
                        <h3 class="text-2xl font-bold text-stone-900">${data.title}</h3>
                        <div class="h-1 w-20 bg-teal-500 mt-2 rounded-full"></div>
                    </div>
                </div>

                <!-- media grid (placeholders) -->
                <div class="service-media-grid mb-6">
                    ${mediaHtml || `
                        <div class="image-placeholder">Imagen 1</div>
                        <div class="image-placeholder">Imagen 2</div>
                        <div class="image-placeholder">Imagen 3</div>
                    `}
                </div>

                <p class="text-lg text-stone-600 mb-8 leading-relaxed">${data.desc}</p>
                <h4 class="font-bold text-stone-800 mb-4 uppercase text-sm tracking-wide">Incluye:</h4>
                <ul class="grid sm:grid-cols-2 gap-3">
                    ${data.features.map(f => `
                        <li class="flex items-center gap-2 text-stone-600 bg-stone-50 p-2 rounded border border-stone-100">
                            <span class="text-teal-500 font-bold">✓</span> ${f}
                        </li>
                    `).join('')}
                </ul>
            </div>
        `;
        contentDiv.style.opacity = '1';
        contentDiv.style.transform = 'translateY(0)';
    }, 280);
}

function showSolution() {
    const val = document.getElementById('problemSelector').value;
    const sol = solutionsMap[val];
    const container = document.getElementById('solutionDisplay');

    if (sol) {
        container.classList.remove('hidden');
        void container.offsetWidth;
        container.style.opacity = '1';

        document.getElementById('solTitle').innerText = sol.title;
        document.getElementById('solDesc').innerText = sol.desc;
        document.getElementById('solService').innerText = sol.service;
        document.getElementById('solIcon').innerText = sol.icon;
    }
}

function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// --- CHARTS INITIALIZATION ---

document.addEventListener('DOMContentLoaded', () => {
    updateService('info');

    const ctx = document.getElementById('impactChart').getContext('2d');
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Rendimiento (Vuele)', 'Economía (No Duela)', 'Seguridad', 'Innovación', 'Soporte'],
            datasets: [{
                label: 'Nivel con Castinnova',
                data: [95, 90, 85, 80, 95],
                backgroundColor: 'rgba(20, 184, 166, 0.2)',
                borderColor: 'rgba(20, 184, 166, 1)',
                pointBackgroundColor: '#fff',
                pointBorderColor: '#0f766e',
                borderWidth: 2
            }]
        },
        options: {
            maintainAspectRatio: false,
            responsive: true,
            scales: {
                r: {
                    angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    pointLabels: {
                        color: '#d6d3d1',
                        font: { size: 12, family: "'Inter', sans-serif" }
                    },
                    ticks: { display: false, backdropColor: 'transparent' },
                    suggestedMin: 0,
                    suggestedMax: 100
                }
            },
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(28, 25, 23, 0.9)',
                    titleColor: '#ccfbf1',
                    bodyColor: '#fff',
                    padding: 10,
                    displayColors: false
                }
            }
        }
    });
});

function updateService(key) {
    const data = servicesData[key];
    const contentDiv = document.getElementById('service-content');

    if (!data) {
        contentDiv.innerHTML = "<p>Servicio no encontrado.</p>";
        return;
    }

    const mediaHtml = data.images.map((src, idx) => `
        <div class="image-placeholder">
            <img src="${src}" alt="${data.title} ${idx+1}" onerror="this.style.display='none'">
        </div>
    `).join('');

    contentDiv.innerHTML = `
        <h3 class="font-semibold text-lg mb-2">${data.title}</h3>
        <p class="text-stone-500 mb-4">${data.desc}</p>
        <ul class="mb-4 list-disc list-inside">
            ${data.features.map(f => `<li>${f}</li>`).join('')}
        </ul>
        <div class="service-media-grid">
            ${mediaHtml}
        </div>
    `;
}
