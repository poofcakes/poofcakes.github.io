// Some old item images on the source sites no longer exist. Hide them instead of showing a broken icon.
document.addEventListener('error', function (e) {
  if (e.target && e.target.tagName === 'IMG' && e.target.closest('.forum-guide')) e.target.style.display = 'none';
}, true);
