// ═══════════════════════════════════════════════════════════════
// HOMEPAGE.JS - Renders articles using system data
// ═══════════════════════════════════════════════════════════════

(function() {
    // Access system data
    var DRAMIQO = window.DRAMIQO;
    if (!DRAMIQO) {
        console.error('DRAMIQO system not found');
        return;
    }

    // ─────────────────────────────────────────────────────────────────
    // RENDER LATEST ARTICLES
    // ─────────────────────────────────────────────────────────────────
    function renderLatestArticles() {
        var container = document.getElementById('latest-articles');
        if (!container) return;

        var articles = DRAMIQO.getLatestArticles();
        var html = '';

        articles.forEach(function(article) {
            var views = DRAMIQO.getDisplayViews(article.param);
            var date = formatDate(article.publishDate);

            html += '<a class="article-card" href="?' + article.param + '">';
            html += '<img class="article-thumb" src="' + article.thumbnail + '" alt="' + escapeHtml(article.title) + '" loading="lazy">';
            html += '<div class="article-info">';
            html += '<h3 class="article-title">' + escapeHtml(article.title) + '</h3>';
            html += '<div class="article-meta">';
            html += '<span class="article-date">' + date + '</span>';
            html += '<span class="article-views">👁 ' + formatViews(views) + '</span>';
            html += '</div>';
            html += '</div>';
            html += '</a>';
        });

        container.innerHTML = html;
    }

    // ─────────────────────────────────────────────────────────────────
    // RENDER TRENDING ARTICLES
    // ─────────────────────────────────────────────────────────────────
    function renderTrendingArticles() {
        var container = document.getElementById('trending-articles');
        var noTrending = document.getElementById('no-trending');
        if (!container) return;

        var trending = DRAMIQO.getTrendingArticles();

        if (trending.length === 0) {
            container.style.display = 'none';
            if (noTrending) noTrending.style.display = 'block';
            return;
        }

        var html = '';
        var max = Math.min(trending.length, 5);

        for (var i = 0; i < max; i++) {
            var article = trending[i];
            var recentViews = DRAMIQO.getRecentViews(article.param);

            html += '<li class="trending-item" onclick="location.href=\'?' + article.param + '\'">';
            html += '<span class="trending-rank">' + (i + 1) + '</span>';
            html += '<div class="trending-info">';
            html += '<div class="trending-title">' + escapeHtml(article.title) + '</div>';
            html += '<div class="trending-views">🔥 ' + formatViews(recentViews) + ' this week</div>';
            html += '</div>';
            html += '</li>';
        }

        container.innerHTML = html;
        container.style.display = 'block';
        if (noTrending) noTrending.style.display = 'none';
    }

    // ─────────────────────────────────────────────────────────────────
    // UTILITY FUNCTIONS
    // ─────────────────────────────────────────────────────────────────
    function formatDate(dateStr) {
        var date = new Date(dateStr);
        var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return months[date.getMonth()] + ' ' + date.getDate() + ', ' + date.getFullYear();
    }

    function formatViews(views) {
        if (views >= 1000000) {
            return (views / 1000000).toFixed(1) + 'M';
        } else if (views >= 1000) {
            return (views / 1000).toFixed(1) + 'K';
        }
        return views.toString();
    }

    function escapeHtml(text) {
        var div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // ─────────────────────────────────────────────────────────────────
    // INITIALIZE
    // ─────────────────────────────────────────────────────────────────
    renderLatestArticles();
    renderTrendingArticles();

})();
