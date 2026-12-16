// Site extras: falling sakura, and the talking Poofhead on the homepage.
(function () {
    // Edit these to change what Poofhead says: [text, emote file, fallback emoji].
    var lines = [
        ['Hi, welcome in!', 'Happie', '😊'],
        ['Come say hi on Discord.', 'Cozy', '🙂'],
        ['Something broken? Tell me!', 'NervousSweating', '😅'],
        ['I make bead sprites too.', 'HeartHug', '🥰'],
        ['Thanks for the pats.', 'Enjoy', '😌']
    ];
    var button = document.querySelector('.greeter-mascot');
    var bubble = document.querySelector('.greeter-bubble');
    var current = 0;

    if (button && bubble) {
        button.addEventListener('click', function () {
            current = (current + 1) % lines.length;
            var line = lines[current];
            var emote = new Image(22, 22);
            emote.src = '/emotes/BlobCat_' + line[1] + '.png';
            emote.alt = line[2];
            emote.className = 'emote';
            bubble.replaceChildren(line[0] + ' ', emote);

            button.classList.remove('is-hopping');
            void button.offsetWidth; // restart the hop animation
            button.classList.add('is-hopping');
        });
    }

    var still = window.matchMedia('(prefers-reduced-motion: reduce)');
    var canvas = document.createElement('canvas');
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.className = 'petals';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);

    var flower = new Image();
    flower.src = '/pixels/sakura-flower.png';
    var petals = [];
    var width, height, frame, last;

    function makePetal(y) {
        return {
            x: Math.random() * width,
            y: y,
            scale: Math.random() < 0.3 ? 1 : 2,
            fall: 18 + Math.random() * 22,  // px per second
            drift: 6 + Math.random() * 14,
            sway: 10 + Math.random() * 25,
            phase: Math.random() * 6.28
        };
    }

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        var count = width < 600 ? 12 : 26;
        petals = [];
        for (var i = 0; i < count; i++) petals.push(makePetal(Math.random() * height));
    }

    function draw(time) {
        var dt = last ? Math.min((time - last) / 1000, 0.05) : 0;
        last = time;
        ctx.clearRect(0, 0, width, height);
        ctx.imageSmoothingEnabled = false; // resizing the canvas turns this back on
        petals.forEach(function (p, i) {
            p.y += p.fall * dt;
            p.x += p.drift * dt;
            p.phase += dt;
            if (p.y > height + 20 || p.x > width + 40) {
                p = petals[i] = makePetal(-20);
            }
            var x = Math.round(p.x + Math.sin(p.phase) * p.sway);
            var y = Math.round(p.y);
            if (flower.naturalWidth) {
                ctx.drawImage(flower, x, y, flower.naturalWidth * p.scale, flower.naturalHeight * p.scale);
            }
        });
        frame = requestAnimationFrame(draw);
    }

    function update() {
        cancelAnimationFrame(frame);
        last = 0;
        canvas.hidden = still.matches;
        if (!still.matches) frame = requestAnimationFrame(draw);
    }

    resize();
    update();
    var lastWidth = width;
    window.addEventListener('resize', function () {
        // Phone toolbars change the height while scrolling: only reshuffle on width changes.
        if (window.innerWidth === lastWidth) {
            height = canvas.height = window.innerHeight;
            return;
        }
        lastWidth = window.innerWidth;
        resize();
    });
    still.addEventListener('change', update);
})();
