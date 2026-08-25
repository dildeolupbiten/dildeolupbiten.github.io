/* global Chart */

function createChart() {
    return new Chart("canvas", {
        type: "scatter",
        data: {
            labels: [],
            datasets: [
                {
                    label: "Case Group",
                    data: [],
                    borderColor: "red",
                    fill: false,
                    pointRadius: 0
                },
                {
                    label: "Expected Group",
                    data: [],
                    borderColor: "green",
                    fill: false,
                    pointRadius: 0
                }
            ]
        },
        options: {
            scales: {
                xAxes: [{
                    gridLines: {
                        display: true
                    },
                    ticks: {
                        display: true
                    }
                }],
                yAxes: [{
                    gridLines: {
                        display: true
                    },
                    ticks: {
                        display: true
                    }
                }]
            }
        }
    });
}