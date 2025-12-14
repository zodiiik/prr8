const langLinks = document.querySelectorAll('.lang-wrapper a');

langLinks.forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        langLinks.forEach(l => l.classList.remove('is-active'));
        event.target.classList.add('is-active');
    });
});
