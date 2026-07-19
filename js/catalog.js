(function () {
  var timeline = document.getElementById('timeline');
  var data = window.ARTISTS_DATA;

  if (!data || !data.artists || data.artists.length === 0) {
    timeline.innerHTML = '<div class="empty-state"><p>暂无画师数据</p></div>';
    return;
  }

  data.artists.forEach(function (artist) {
    var card = document.createElement('div');
    card.className = 'timeline-card';

    var bioText = Array.isArray(artist.bio) ? artist.bio.join(' ') : (artist.bio || '');
    var worksHtml = '';
    (artist.works || []).slice(0, 6).forEach(function (w) {
      worksHtml += '<img src="' + w.img + '" alt="' + w.title + '" loading="lazy" onerror="this.style.display=\'none\'">';
    });

    card.innerHTML =
      '<div class="card-inner" data-id="' + artist.id + '">' +
        '<div class="card-header">' +
          '<img class="card-avatar" src="' + artist.avatar + '" alt="' + artist.name + '" onerror="this.style.display=\'none\'">' +
          '<div>' +
            '<div class="card-name">' + artist.name + '</div>' +
            '<span class="card-tag">' + (artist.tag || '') + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="card-bio">' + bioText + '</div>' +
        '<div class="card-works">' + worksHtml + '</div>' +
        '<div class="card-footer">' +
          '<span class="card-link">查看画师主页</span>' +
        '</div>' +
      '</div>';

    card.querySelector('.card-inner').addEventListener('click', function () {
      window.location.href = 'artist.html?id=' + this.dataset.id;
    });

    timeline.appendChild(card);
  });
})();
