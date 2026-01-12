console.log('ruler loaded');

window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.ruler-target').forEach(target => {

    const h = document.createElement('span');
    const v = document.createElement('span');
    h.className = 'ruler-line horizontal';
    v.className = 'ruler-line vertical';
    target.appendChild(h);
    target.appendChild(v);

    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;
    let visible = false;
    let hideTimer = null;

    const rect0 = target.getBoundingClientRect();
    targetX = currentX = rect0.width / 2;
    targetY = currentY = rect0.height / 2;

    function animate(){
      const k = 0.14;
      currentX += (targetX - currentX) * k;
      currentY += (targetY - currentY) * k;

      h.style.top  = `${currentY}px`;
      v.style.left = `${currentX}px`;

      const op = visible ? '1' : '0';
      h.style.opacity = op;
      v.style.opacity = op;

      requestAnimationFrame(animate);
    }
    animate();

    target.addEventListener('mousemove', e => {
      const rect = target.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;

      visible = true;
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        visible = false;
      }, 2000); // ✅ 2 秒消失
    });

    target.addEventListener('mouseleave', () => {
      visible = false;
      clearTimeout(hideTimer);
    });

  });
});
