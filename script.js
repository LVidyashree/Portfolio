const navLinks = document.querySelectorAll("header nav a");
const logoLink = document.querySelector('.logo');
const sections = document.querySelectorAll("section");
const activePage = () => {
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    sections.forEach(section => {
        section.classList.remove("active");
    });
};
navLinks.forEach((link, idx) => {
    link.addEventListener("click", (e) => {
            e.preventDefault();
            activePage();

            link.classList.add('active');
            sections[idx].classList.add("active");  
    });
});
logoLink.addEventListener('click', (e) => {
        e.preventDefault();
        activePage();
        navLinks[0].classList.add('active');
        sections[0].classList.add("active");
});
const resumeBtns = document.querySelectorAll('.resume-btn');
resumeBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
        const resumeDetails = document.querySelectorAll('.resume-detail');
        resumeBtns.forEach(btn => {
            btn.classList.remove('active');
        });
        btn.classList.add('active');
        resumeDetails.forEach(detail => {
            detail.classList.remove('active');
        });
        resumeDetails[idx].classList.add('active');
    });
});