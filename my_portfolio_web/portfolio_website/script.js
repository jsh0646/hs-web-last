document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('projectModal');
    const openModalBtn = document.getElementById('openModalBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const projectForm = document.getElementById('projectForm');
    const projectList = document.getElementById('projectList');

    // 모달 열기
    openModalBtn.addEventListener('click', () => {
        modal.classList.add('show');
    });

    // 모달 닫기
    closeModalBtn.addEventListener('click', () => {
        modal.classList.remove('show');
    });

    // 모달 바깥 영역 클릭 시 닫기
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });

    // 새 프로젝트 카드 추가 처리
    projectForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const courseName = document.getElementById('courseName').value.trim();
        const projectTitle = document.getElementById('projectTitle').value.trim();
        const projectPeriod = document.getElementById('projectPeriod').value.trim();
        const projectDesc = document.getElementById('projectDesc').value.trim();
        const projectTech = document.getElementById('projectTech').value.trim();

        // 기술 태그 HTML 생성
        const techArray = projectTech.split(',').map(item => item.trim()).filter(Boolean);
        const techTagsHTML = techArray.map(tech => `<span>${escapeHTML(tech)}</span>`).join('');

        // 새 프로젝트 카드 요소 생성
        const article = document.createElement('article');
        article.className = 'project-card';
        article.innerHTML = `
            <div class="project-tag">${escapeHTML(courseName)}</div>
            <h3>${escapeHTML(projectTitle)}</h3>
            <p class="project-period">${escapeHTML(projectPeriod)}</p>
            <p class="project-summary">${escapeHTML(projectDesc)}</p>
            <div class="tech-tags">${techTagsHTML}</div>
        `;

        // 목록 맨 앞에 추가
        projectList.prepend(article);

        // 폼 초기화 및 모달 닫기
        projectForm.reset();
        modal.classList.remove('show');
    });

    // XSS 방지를 위한 간단한 이스케이프 함수
    function escapeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }
});
