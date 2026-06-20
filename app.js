// Link HTML elements to JavaScript variables
const initialCapitalInput = document.getElementById('initialCapital');
const baseRateInput = document.getElementById('baseRate');
const baseRateVal = document.getElementById('baseRateVal');
const boosterRateInput = document.getElementById('boosterRate');
const boosterRateVal = document.getElementById('boosterRateVal');
const runBtn = document.getElementById('runSimBtn');
const endingValueText = document.getElementById('endingValue');
const ctx = document.getElementById('growthChart').getContext('2d');

let growthChart; 

// Track slider movements dynamically
baseRateInput.addEventListener('input', () => {
    baseRateVal.textContent = `${baseRateInput.value}%`;
});

boosterRateInput.addEventListener('input', () => {
    boosterRateVal.textContent = `${boosterRateInput.value}%`;
});

function runSimulation() {
    const initialCapital = parseFloat(initialCapitalInput.value) || 0;
    
    // Convert slider percentages directly to mathematical decimals
    // e.g., 0.10% becomes 0.001
    const baseDailyRate = parseFloat(baseRateInput.value) / 100; 
    const boosterRate = parseFloat(boosterRateInput.value) / 100;

    const simulationTimelineDays = 30;
    let labels = [];
    let portfolioDataPoints = [];
    let currentPortfolioValue = initialCapital;

    // Establish Day 0 parameters
    labels.push("Day 0");
    portfolioDataPoints.push(currentPortfolioValue);

    // Advanced Compounding Engine Loop
    for (let day = 1; day <= simulationTimelineDays; day++) {
        let activeGrowthFactor = baseDailyRate;

        // Financial Trigger: Apply the booster rate bonus every 5th day 
        // This simulates targeted structural market surges or capital infusions
        if (day % 5 === 0) {
            activeGrowthFactor += boosterRate;
        }

        // Apply compound interest equation: Principal * (1 + Rate)
        currentPortfolioValue = currentPortfolioValue * (1 + activeGrowthFactor);
        
        labels.push(`Day ${day}`);
        portfolioDataPoints.push(Math.round(currentPortfolioValue));
    }

    // Format final valuation to Indian Standard Currency styling (e.g., 1,00,000)
    endingValueText.textContent = `₹${Math.round(currentPortfolioValue).toLocaleString('en-IN')}`;

    // Re-render Graph
    if (growthChart) {
        growthChart.destroy(); 
    }

    // Create custom gradient styling for an executive visual aesthetic
    const chartGradient = ctx.createLinearGradient(0, 0, 0, 300);
    chartGradient.addColorStop(0, 'rgba(49, 130, 206, 0.4)');
    chartGradient.addColorStop(1, 'rgba(49, 130, 206, 0.0)');

    growthChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Parag Parikh Flexi Cap Portfolio Path (Simulated)',
                data: portfolioDataPoints,
                borderColor: '#2b6cb0',
                borderWidth: 3,
                backgroundColor: chartGradient,
                fill: true,
                tension: 0.25,
                pointBackgroundColor: '#2b6cb0',
                pointRadius: 2,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: { color: '#4a5568', font: { weight: '600' } }
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: {
                    ticks: {
                        callback: function(value) {
                            return '₹' + value.toLocaleString('en-IN');
                        }
                    }
                }
            }
        }
    });
}

runBtn.addEventListener('click', runSimulation);
window.onload = runSimulation;