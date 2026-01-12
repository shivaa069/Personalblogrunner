// ═══════════════════════════════════════════════════════════════
// DRAMA1.JS - Article-specific behavior only
// ═══════════════════════════════════════════════════════════════

(function() {
    // ─────────────────────────────────────────────────────────────────
    // SHARE FUNCTIONALITY
    // ─────────────────────────────────────────────────────────────────
    var pageUrl = window.location.href;
    var pageTitle = document.querySelector('.article-h1')?.textContent || 'Check out this article';

    // Twitter Share
    var twitterBtn = document.getElementById('share-twitter');
    if (twitterBtn) {
        twitterBtn.addEventListener('click', function() {
            var url = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(pageTitle) + '&url=' + encodeURIComponent(pageUrl);
            window.open(url, '_blank', 'width=600,height=400');
        });
    }

    // Facebook Share
    var facebookBtn = document.getElementById('share-facebook');
    if (facebookBtn) {
        facebookBtn.addEventListener('click', function() {
            var url = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(pageUrl);
            window.open(url, '_blank', 'width=600,height=400');
        });
    }

    // Copy Link
    var copyBtn = document.getElementById('share-copy');
    if (copyBtn) {
        copyBtn.addEventListener('click', function() {
            navigator.clipboard.writeText(pageUrl).then(function() {
                var originalText = copyBtn.textContent;
                copyBtn.textContent = 'Copied!';
                setTimeout(function() {
                    copyBtn.textContent = originalText;
                }, 2000);
            }).catch(function() {
                // Fallback for older browsers
                var textarea = document.createElement('textarea');
                textarea.value = pageUrl;
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
                
                var originalText = copyBtn.textContent;
                copyBtn.textContent = 'Copied!';
                setTimeout(function() {
                    copyBtn.textContent = originalText;
                }, 2000);
            });
        });
    }

    // ─────────────────────────────────────────────────────────────────
    // READING PROGRESS (Optional Enhancement)
    // ─────────────────────────────────────────────────────────────────
    // This is article-specific UI behavior, not system logic

})();
