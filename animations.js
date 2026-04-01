function startFireworks() {
    console.log("starts");
    const container = document.querySelector('.fireworks');
    container.style.zIndex = 10;

    const fireworks = new Fireworks.default(container, {acceleration:1});
    fireworks.start();
    setTimeout(() => {
        fireworks.stop();
        container.style.zIndex = -1;
        container.innerHTML = "";
        console.log("ends");
    }, 8000);
}

