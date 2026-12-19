
const canvas = document.getElementById("garden");
const ctx = canvas.getContext("2d");

let w, h, time = 0;

function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();

const particles = Array.from({length: 100}, () => ({
    x: Math.random(),
    y: Math.random(),
    speed: 0.0003 + Math.random() * 0.001,
    size: Math.random() * 2 + 1
}));

function flower(cx, cy) {
    for (let i = 0; i < 18; i++) {
        const angle = i * Math.PI * 2 / 18;
        const sway = Math.sin(time + i) * 0.08;
        const a = angle + sway;
        const length = 90 + Math.sin(i * 3) * 25;

        const endX = cx + Math.cos(a) * length;
        const endY = cy + Math.sin(a) * length;
        const controlX = cx + Math.cos(a) * length * 0.5
            - Math.sin(a) * 35;
        const controlY = cy + Math.sin(a) * length * 0.5
            + Math.cos(a) * 35;

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.quadraticCurveTo(
            controlX, controlY, endX, endY
        );

        ctx.strokeStyle = "#ff334f";
        ctx.lineWidth = 3;
        ctx.shadowColor = "#ff001e";
        ctx.shadowBlur = 22;
        ctx.stroke();
    }

    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.arc(cx, cy, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#ffc078";
    ctx.fill();
}

function animate() {
    time += 0.015;

    const water = h * 0.72;

    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#03030d");
    bg.addColorStop(1, "#101021");

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Partikel
    particles.forEach(p => {
        p.y -= p.speed;

        if (p.y < 0) p.y = 1;

        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "#ff9380";
        ctx.shadowColor = "red";
        ctx.shadowBlur = 12;
        ctx.fill();
    });

    ctx.shadowBlur = 0;

    const cx = w / 2;
    const cy = h * 0.40;

    // Batang
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx, water);
    ctx.strokeStyle = "#437c53";
    ctx.lineWidth = 5;
    ctx.stroke();

    flower(cx, cy);

    // Pantulan sederhana
    ctx.save();
    ctx.globalAlpha = 0.18;
    ctx.translate(0, water * 2);
    ctx.scale(1, -1);
    flower(cx, cy);
    ctx.restore();

    // Air
    ctx.fillStyle = "rgba(15, 25, 45, 0.65)";
    ctx.fillRect(0, water, w, h - water);

    for (let i = 0; i < 18; i++) {
        const x = (i * 80 + time * 20) % w;
        const y = water + 25 + i * 9;

        ctx.beginPath();
        ctx.ellipse(
            x, y, 20 + Math.sin(time + i) * 8, 2,
            0, 0, Math.PI * 2
        );
        ctx.strokeStyle = "rgba(130, 90, 110, 0.4)";
        ctx.stroke();
    }

    requestAnimationFrame(animate);
}

animate();
