document.addEventListener('DOMContentLoaded', () => {
    // === NAVEGACIÓN (TABS) ===
    const navItems = document.querySelectorAll('.nav-item');
    const views = document.querySelectorAll('.view');
    let chartRendered = false;

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remover 'active' de todos los nav-items y vistas
            navItems.forEach(nav => nav.classList.remove('active'));
            views.forEach(view => view.classList.remove('active'));

            // Agregar 'active' al seleccionado
            item.classList.add('active');
            const targetId = item.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');

            // Renderizar gráfico solo si se entra a la vista "Tasas" por primera vez
            if (targetId === 'view-tasas' && !chartRendered) {
                renderChart();
                chartRendered = true;
            }
        });
    });

    // === GRÁFICO (CHART.JS) ===
    function renderChart() {
        const ctx = document.getElementById('tnaChart').getContext('2d');
        
        // Datos actuales (Abril 2026)
        const labels = ['Ualá', 'Naranja X', 'Belo', 'Personal', 'Mercado P.'];
        const data = [29.0, 27.0, 25.0, 24.0, 21.5];

        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'TNA (%)',
                    data: data,
                    backgroundColor: [
                        'rgba(0, 255, 204, 0.8)', // Ualá (Primary neon)
                        'rgba(255, 107, 0, 0.8)', // Naranja X
                        'rgba(148, 163, 184, 0.8)', // Belo
                        'rgba(0, 184, 255, 0.8)', // Personal Pay
                        'rgba(0, 158, 227, 0.8)'  // Mercado Pago
                    ],
                    borderColor: [
                        '#00ffcc',
                        '#ff6b00',
                        '#94a3b8',
                        '#00b8ff',
                        '#009ee3'
                    ],
                    borderWidth: 1,
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false // Ocultamos leyenda porque los labels ya están abajo
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.raw + '% TNA';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 15, // Empezar en 15 para exagerar la diferencia visualmente
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: '#a0aabf'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#a0aabf'
                        }
                    }
                }
            }
        });
    }

    // === CALCULADORA ===
    const btnCalc = document.getElementById('btn-calc');
    const inputCapital = document.getElementById('calc-capital');
    const selectBilletera = document.getElementById('calc-billetera');
    const calcResults = document.getElementById('calc-results');
    const resDiario = document.getElementById('res-diario');
    const resMensual = document.getElementById('res-mensual');

    btnCalc.addEventListener('click', () => {
        const capital = parseFloat(inputCapital.value);
        const tna = parseFloat(selectBilletera.value);

        if (isNaN(capital) || capital <= 0) {
            alert('Che, poné un monto válido.');
            return;
        }

        // Fórmulas financieras (simplificadas para uso diario)
        // Ganancia diaria simple = Capital * (TNA / 100) / 365
        const gananciaDiaria = capital * (tna / 100) / 365;

        // Ganancia mensual con interés compuesto diario (TEA aproximada mensual)
        // Monto Final = Capital * (1 + (TNA/100)/365) ^ 30
        const tasaDiariaDecimal = (tna / 100) / 365;
        const montoFinalMensual = capital * Math.pow(1 + tasaDiariaDecimal, 30);
        const gananciaMensual = montoFinalMensual - capital;

        // Formatear a pesos
        const formatArs = (num) => {
            return new Intl.NumberFormat('es-AR', {
                style: 'currency',
                currency: 'ARS',
                minimumFractionDigits: 2
            }).format(num);
        };

        resDiario.textContent = formatArs(gananciaDiaria);
        resMensual.textContent = formatArs(gananciaMensual);

        calcResults.classList.remove('hidden');
    });
});
