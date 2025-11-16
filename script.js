
function createElectricLines() {
    const container = document.querySelector('.electric-lines');
    for (let i = 0; i < 10; i++) {
        const line = document.createElement('div');
        line.classList.add('electric-line');
        line.style.top = Math.random() * 100 + '%';
        line.style.animationDelay = Math.random() * 2 + 's';
        line.style.width = Math.random() * 200 + 100 + 'px';
        container.appendChild(line);
    }
}


window.onload = createElectricLines;