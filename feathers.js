const leafCount = 15; 
const featherImg = "https://raw.githubusercontent.com/irisjhonresti-gif/blogger-effects/main/f105c445c510a6bb06edb780a8874ce8.jpg"; 

function createFeather() {
    const feather = document.createElement('img');
    feather.src = featherImg;
    feather.style.position = 'fixed';
    feather.style.top = '-50px';
    feather.style.left = Math.random() * window.innerWidth + 'px';
    feather.style.width = (Math.random() * 20 + 15) + 'px'; 
    feather.style.opacity = Math.random();
    feather.style.pointerEvents = 'none'; 
    feather.style.zIndex = '9999';
    document.body.appendChild(feather);

    let angle = 0;
    let pos = -50;
    const speed = Math.random() * 1.5 + 0.5;

    function fall() {
        pos += speed;
        angle += 0.02;
        feather.style.top = pos + 'px';
        feather.style.left = (parseFloat(feather.style.left) + Math.sin(angle)) + 'px';

        if (pos < window.innerHeight) {
            requestAnimationFrame(fall);
        } else {
            feather.remove();
            createFeather(); 
        }
    }
    fall();
}

for (let i = 0; i < leafCount; i++) {
    setTimeout(createFeather, Math.random() * 5000);
}
