const ctx = document.getElementById('costChart');

new Chart(ctx, {
    type: 'bar',

    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],

        datasets: [{
            label: 'Cloud Cost ($)',

            data: [200, 300, 250, 400, 350, 500],

            borderWidth: 1
        }]
    },

    options: {
        responsive: true
    }
});