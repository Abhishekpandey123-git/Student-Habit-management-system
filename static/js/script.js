document.addEventListener('DOMContentLoaded', function() {
    const ctx = document.getElementById('habitChart').getContext('2d');
    
    // Access the data from the bridge we built in HTML
    const todayPerformance = flaskData.successRate;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Today'],
            datasets: [{
                label: 'Efficiency %',
                // Using current survey data for 'Today'
                data: [65, 72, 80, 45, 90, 55, todayPerformance], 
                backgroundColor: '#6c5ce7',
                borderRadius: 8,
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { 
                    beginAtZero: true, 
                    max: 100,
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    ticks: { color: 'white' }
                },
                x: { 
                    grid: { display: false },
                    ticks: { color: 'white' }
                }
            },
            plugins: {
                legend: { labels: { color: 'white' } }
            }
        }
    });
});