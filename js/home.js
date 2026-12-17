// Site extras: falling sakura, and the talking Poofhead on the homepage.
// In December (or with ?xmas in the address) the petals and ticker icons turn Christmassy.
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

    var xmas = new Date().getMonth() === 11 || /[?&]xmas\b/.test(location.search);
    var xmasFiles = ['tree.png', 'candy-cane.gif', 'gift.gif', 'stocking.png', 'wreath.gif', 'gingerbread.gif', 'santa.png', 'holly.gif'];
    var sprites = (xmas ? xmasFiles.map(function (n) { return '/deco/xmas/' + n; }) : ['/deco/sakura-flower.png']).map(function (src) {
        var img = new Image();
        img.src = src;
        return img;
    });

    if (xmas) {
        // Ticker icons: swap the hearts, strawberries and bows for Christmas pixels.
        document.querySelectorAll('.ticker img').forEach(function (img, i) {
            img.src = '/deco/xmas/' + xmasFiles[(i * 3) % xmasFiles.length];
            img.width = img.height = 20; // the sprites are 20px, so they stay whole-pixel sharp
        });
    }
    var dpr = Math.max(1, Math.round(window.devicePixelRatio || 1));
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
            phase: Math.random() * 6.28,
            sprite: sprites[Math.floor(Math.random() * sprites.length)]
        };
    }

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        var count = width < 600 ? 12 : 26;
        petals = [];
        for (var i = 0; i < count; i++) petals.push(makePetal(Math.random() * height));
    }

    function draw(time) {
        var dt = last ? Math.min((time - last) / 1000, 0.05) : 0;
        last = time;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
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
            if (p.sprite.naturalWidth) {
                // Whole device pixels only, so pixel art stays sharp on retina screens.
                ctx.drawImage(p.sprite, Math.round(x * dpr), Math.round(y * dpr), p.sprite.naturalWidth * p.scale * dpr, p.sprite.naturalHeight * p.scale * dpr);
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
            height = window.innerHeight;
            canvas.height = height * dpr;
            return;
        }
        lastWidth = window.innerWidth;
        resize();
    });
    still.addEventListener('change', update);
})();
