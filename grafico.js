
const ctx = document.getElementById('Grafico1').getContext('2d');
const dadosDoGrafico = {
    labels: ['12:00', '13:00', '14:00', '16:00', '17:00'],
    datasets: [
        {
        label: 'Umidade',
        data: [80, 82, 80, 85, 80, 83],
        backgroundColor: 'blue',
        borderColor: 'blue',
        borderWidth: 1
    },

    {
        label: 'Temperatura',
        data: [30, 29, 28, 25, 22, 23],
        backgroundColor: 'red',
        borderColor: 'red',
        borderWidth: 1
    }
]
};
const Grafico1 = new Chart(ctx, {
    type: 'line',
    data: dadosDoGrafico,
    options: {
        responsive: false,
        scales: { y: { beginAtZero: true } }
    }
});

const ctx2 = document.getElementById('Grafico2').getContext('2d');
const dadosDoGrafico2 = {
    labels: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho'],
    datasets: [
        {
        label: 'Temperatura Média',
        data: [22, 24, 27, 23, 20, 18],
        backgroundColor: 'red',
        borderColor: 'red',
        borderWidth: 1
    },

    {
        label: 'Umidade Média',
        data: [90, 89, 93, 87, 88, 82],
        backgroundColor: 'blue',
        borderColor: 'blue',
        borderWidth: 1
    }
]
};
const Grafico2 = new Chart(ctx2, {
    type: 'bar',
    data: dadosDoGrafico2,
    options: {
        responsive: false,
        scales: { y: { beginAtZero: true } }
    }
});
