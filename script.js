document.addEventListener('DOMContentLoaded', function() {
    // Initialize FlipBook
    const flipbook = new FlipBook('#flipbook', {
        pdf: './sample.pdf', // Make sure this matches your PDF filename
        template: {
            html: {
                controls: [
                    'zoomIn', 'zoomOut', 'fullscreen', 'download', 'share', 'currentPage', 'totalPages', 'next', 'prev'
                ]
            }
        },
        properties: {
            width: 922,
            height: 600
        }
    });

    // Custom navigation using your control bar
    document.getElementById('next-page-btn').onclick =
    document.getElementById('next-page-arrow').onclick = function() {
        flipbook.nextPage();
    };
    document.getElementById('prev-page-btn').onclick =
    document.getElementById('prev-page-arrow').onclick = function() {
        flipbook.prevPage();
    };
    document.getElementById('zoom-in-btn').onclick = function() {
        flipbook.zoomIn();
    };
    document.getElementById('zoom-out-btn').onclick = function() {
        flipbook.zoomOut();
    };
    document.getElementById('fullscreen-btn').onclick = function() {
        flipbook.fullscreen();
    };

    // Update page info
    flipbook.on('page', function(data) {
        document.getElementById('current-page-input').value = data.page + 1;
        document.getElementById('total-pages').textContent = data.pages;
    });

    // Go to page from input
    document.getElementById('current-page-input').onchange = function() {
        var page = parseInt(this.value, 10) - 1;
        flipbook.goToPage(page);
    };
});