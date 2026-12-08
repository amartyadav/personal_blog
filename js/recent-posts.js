// Recent posts across every blog section, newest first.
//
// Fills any <ol data-recent-posts="3"> on the page from /posts.json, which
// util/generate-rss.js writes (npm run build) from all posts in all sections.
// Whatever is inside the <ol> already stays as the fallback if the fetch fails.
(function () {
    const SECTIONS = {
        tech: 'tech',
        life: 'life & literature',
        general: 'society & general',
    };

    const escapeHtml = s => String(s ?? '').replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);

    function render(list, posts) {
        const count = parseInt(list.dataset.recentPosts, 10) || 3;
        list.innerHTML = posts.slice(0, count).map(p => `
            <li>
                <time datetime="${escapeHtml(p.date)}">${escapeHtml(p.date)}</time>
                <div>
                    <a href="${escapeHtml(p.url)}">${escapeHtml(p.title)}</a>
                    <a class="recent-section" href="/blogs.html#${escapeHtml(p.section)}">${escapeHtml(SECTIONS[p.section] || p.section)}</a>
                </div>
            </li>`).join('');
    }

    async function init() {
        const lists = document.querySelectorAll('[data-recent-posts]');
        if (!lists.length) return;
        try {
            const res = await fetch('/posts.json');
            if (!res.ok) throw new Error(res.status);
            const posts = (await res.json()).sort((a, b) => b.date.localeCompare(a.date));
            lists.forEach(list => render(list, posts));
        } catch (e) {
            // Leave the fallback markup in place.
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
