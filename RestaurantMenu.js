
// التنقل بين صفحات الموقع

function showPage(pageId) {

    // إخفاء جميع الصفحات
    const pages = document.querySelectorAll('.page');

    pages.forEach(page => {
        page.classList.remove('active-page');
    });

    // إظهار الصفحة المطلوبة
    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add('active-page');
    }

    // تحديث القائمة العلوية
    const links = document.querySelectorAll('nav a');

    links.forEach(link => {
        link.classList.remove('active');

        if (link.dataset.page === pageId) {
            link.classList.add('active');
        }
    });

    // العودة إلى أعلى الصفحة
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ربط أزرار القائمة بالتنقل
document.querySelectorAll('nav a').forEach(link => {

    link.addEventListener('click', function(event) {

        event.preventDefault();

        const pageId = this.dataset.page;

        showPage(pageId);

    });

});

