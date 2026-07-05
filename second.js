const numNodes = 15; // Количество "суставов" нашей линии
const nodes = [];
const path = document.getElementById('path'); // Твой SVG <path>

const stiffness = 0.41; // Жесткость пружины (от 0 до 1)
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

// Инициализируем массив точек
for (let i = 0; i < numNodes; i++) {
    nodes.push({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
}


document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function updatePhysics() {
    // 1. Голова следует за мышью
    nodes[0].x = mouseX;
    nodes[0].y = mouseY;

    // 2. Остальные тянутся по цепочке
    for (let i = 1; i < numNodes; i++) {
        const dx = nodes[i - 1].x - nodes[i].x;
        const dy = nodes[i - 1].y - nodes[i].y;

        // Узел сдвигается на долю расстояния до предыдущего узла
        nodes[i].x += dx * stiffness;
        nodes[i].y += dy * stiffness;
    }
}

function drawCurve() {
    // Начинаем рисовать с первого узла
    let d = `M ${nodes[0].x} ${nodes[0].y}`;

    // Проходим до предпоследнего узла
    for (let i = 1; i < numNodes - 1; i++) {
        // Находим середину между текущим узлом и следующим
        const midX = (nodes[i].x + nodes[i + 1].x) / 2;
        const midY = (nodes[i].y + nodes[i + 1].y) / 2;

        // Рисуем кривую Безье: Q (контрольная_точка) (конечная_точка)
        d += ` Q ${nodes[i].x} ${nodes[i].y}, ${midX} ${midY}`;
    }

    // Замыкаем линию на самом последнем узле прямым отрезком
    const lastNode = nodes[numNodes - 1];
    d += ` L ${lastNode.x} ${lastNode.y}`;

    // Применяем результат
    path.setAttribute('d', d);
}

function animate() {
    updatePhysics(); // Расчет координат
    drawCurve();     // Сборка и отрисовка SVG
    requestAnimationFrame(animate);
}

// Поехали!
animate();