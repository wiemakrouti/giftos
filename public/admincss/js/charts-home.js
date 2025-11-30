$(document).ready(function () {

    'use strict';

    // Chart.js v3+ default font color
    Chart.defaults.color = '#75787c';

    // -------------------------------
    // Line Chart
    // -------------------------------
    var legendState = $(window).outerWidth() >= 576;
    var LINECHART = $('#lineChart');
    if (LINECHART.length) {
        new Chart(LINECHART, {
            type: 'line',
            data: {
                labels: ["1","2","3","4","5","6","7","8","9"],
                datasets: [
                    {
                        label: "Page Visitors",
                        fill: true,
                        tension: 0.2,
                        backgroundColor: "transparent",
                        borderColor: '#864DD9',
                        pointBorderColor: '#864DD9',
                        pointHoverBackgroundColor: '#864DD9',
                        borderWidth: 2,
                        pointBackgroundColor: "#fff",
                        pointBorderWidth: 5,
                        pointHoverRadius: 5,
                        pointHoverBorderColor: "#fff",
                        pointHoverBorderWidth: 2,
                        data: [20, 27, 20, 35, 30, 40, 33, 25, 39]
                    },
                    {
                        label: "Page Views",
                        fill: true,
                        tension: 0.2,
                        backgroundColor: "transparent",
                        borderColor: "#EF8C99",
                        pointBorderColor: '#EF8C99',
                        pointHoverBackgroundColor: "#EF8C99",
                        borderWidth: 2,
                        pointBackgroundColor: "#fff",
                        pointBorderWidth: 5,
                        pointHoverRadius: 5,
                        pointHoverBorderColor: "#fff",
                        pointHoverBorderWidth: 2,
                        data: [25, 17, 28, 25, 33, 27, 30, 33, 27]
                    }
                ]
            },
            options: {
                scales: {
                    x: { display: true, grid: { display: false } },
                    y: { display: true, min: 10, max: 60, grid: { display: false } }
                },
                plugins: { legend: { display: legendState } }
            }
        });
    }

    // -------------------------------
    // Bar Chart Example 1
    // -------------------------------
    var BAR1 = $('#barChartExample1');
    if (BAR1.length) {
        new Chart(BAR1, {
            type: 'bar',
            data: {
                labels: ["January","February","March","April","May","June","July"],
                datasets: [
                    {
                        label: "Data Set 1",
                        backgroundColor: Array(7).fill("rgba(134, 77, 217, 0.57)"),
                        borderColor: Array(7).fill("rgba(134, 77, 217, 1)"),
                        borderWidth: 1,
                        data: [65, 59, 80, 81, 56, 55, 40]
                    },
                    {
                        label: "Data Set 2",
                        backgroundColor: Array(7).fill("rgba(75, 75, 75, 0.7)"),
                        borderColor: Array(7).fill("rgba(75, 75, 75, 0.7)"),
                        borderWidth: 1,
                        data: [35, 40, 60, 47, 88, 27, 30]
                    }
                ]
            },
            options: {
                scales: {
                    x: { display: false, grid: { color: '#eee' } },
                    y: { display: false, grid: { color: '#eee' } }
                }
            }
        });
    }

    // -------------------------------
    // Line Chart 1
    // -------------------------------
    var LINE1 = $('#lineChart1');
    if (LINE1.length) {
        new Chart(LINE1, {
            type: 'line',
            data: {
                labels: ["A","B","C","D","E","F","G","H","I","J","K","L","M","L","M","N","O","P","Q","R","S","T"],
                datasets: [
                    {
                        label: "Team Drills",
                        fill: true,
                        tension: 0.3,
                        backgroundColor: "transparent",
                        borderColor: '#EF8C99',
                        pointBackgroundColor: "#EF8C99",
                        borderWidth: 2,
                        data: [20,21,25,22,24,18,20,23,19,22,25,19,24,27,22,17,20,17,20,26,22]
                    },
                    {
                        label: "Team Drills",
                        fill: true,
                        tension: 0.3,
                        backgroundColor: "transparent",
                        borderColor: 'rgba(238, 139, 152, 0.24)',
                        pointBackgroundColor: "rgba(238, 139, 152, 0.24)",
                        borderWidth: 2,
                        data: [24,20,23,19,22,20,25,21,23,19,21,23,19,24,19,22,21,24,19,21,20]
                    }
                ]
            },
            options: {
                scales: {
                    x: { display: true, grid: { display: false } },
                    y: { display: false, min: 10, max: 40, ticks: { stepSize: 0.1 }, grid: { display: false } }
                },
                plugins: { legend: { display: true } }
            }
        });
    }

    // -------------------------------
    // Pie Charts helper
    // -------------------------------
    function InitPieChart(selector, values, colors) {
        var PIE = $(selector);
        if (PIE.length) {
            new Chart(PIE, {
                type: 'doughnut',
                data: {
                    labels: ["First","Second","Third","Fourth"],
                    datasets: [{
                        data: values,
                        borderWidth: [0,0,0,0],
                        backgroundColor: colors,
                        hoverBackgroundColor: colors
                    }]
                },
                options: { cutout: '90%', plugins: { legend: { display: false } } }
            });
        }
    }

    InitPieChart('#pieChartHome1', [300, 50, 100, 60], ['#6933b9',"#8553d1","#a372ec","#be9df1"]);
    InitPieChart('#pieChartHome2', [80, 70, 100, 60], ['#9528b9',"#b046d4","#c767e7","#e394fe"]);
    InitPieChart('#pieChartHome3', [120, 90, 77, 95], ['#da4d60',"#e96577","#f28695","#ffb6c1"]);

    // -------------------------------
    // Visit Pie Chart
    // -------------------------------
    var VISIT = $('#visitPieChart');
    if (VISIT.length) {
        new Chart(VISIT, {
            type: 'pie',
            data: {
                labels: ["A","B","C","D"],
                datasets: [{
                    data: [300, 50, 100, 80],
                    borderWidth: 0,
                    backgroundColor: ['#723ac3', "#864DD9", "#9762e6", "#a678eb"]
                }]
            },
            options: { plugins: { legend: { display: false } } }
        });
    }

});
