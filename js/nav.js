// The site navbar. Edit the links here and every page picks them up.
// On a new page, put <script src="/js/nav.js"></script> where the navbar goes,
// without defer or async, so it is drawn before the content below it.
(function () {
    var links = [
        ['/', 'Home'],
        ['/projects/', 'Projects'],
        ['/guides/', 'Guides'],
        ['/pixel-archive/', 'Pixel Archive'],
        ['/timeline/', 'Timeline']
    ];
    var path = location.pathname.replace(/index\.html$/, '');

    var html = links.map(function (link) {
        var href = link[0];
        var here = href === '/' ? path === '/' : path.indexOf(href) === 0;
        var state = here ? ' class="active"' + (path === href ? ' aria-current="page"' : '') : '';
        return '<a href="' + href + '"' + state + '>' + link[1] + '</a>';
    }).join('');

    document.currentScript.insertAdjacentHTML(
        'beforebegin',
        '<nav class="site-nav" aria-label="Main navigation">' + html + '</nav>'
    );
})();
