// Homepage extras: the talking Poofhead and the falling petals.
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

    // One petal as pixels: 1 = body, 2 = highlight.
    var shape = ['01100', '12210', '12211', '01111', '00110'];
    var colors = [['#f6a9c0', '#ffd9e4'], ['#ee8fae', '#fbc4d5'], ['#ffc2d2', '#ffedf2']];
    var petals = [];
    var width, height, frame, last;

    function makePetal(y) {
        return {
            x: Math.random() * width,
            y: y,
            size: Math.random() < 0.4 ? 4 : 3,
            fall: 18 + Math.random() * 22,  // px per second
            drift: 6 + Math.random() * 14,
            sway: 10 + Math.random() * 25,
            phase: Math.random() * 6.28,
            color: colors[Math.floor(Math.random() * colors.length)]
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
        petals.forEach(function (p, i) {
            p.y += p.fall * dt;
            p.x += p.drift * dt;
            p.phase += dt;
            if (p.y > height + 20 || p.x > width + 40) {
                p = petals[i] = makePetal(-20);
            }
            var x = Math.round(p.x + Math.sin(p.phase) * p.sway);
            var y = Math.round(p.y);
            var flip = Math.sin(p.phase * 1.7) < 0;
            shape.forEach(function (row, r) {
                for (var c = 0; c < row.length; c++) {
                    var v = row[flip ? row.length - 1 - c : c];
                    if (v === '0') continue;
                    ctx.fillStyle = p.color[v - 1];
                    ctx.fillRect(x + c * p.size, y + r * p.size, p.size, p.size);
                }
            });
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
