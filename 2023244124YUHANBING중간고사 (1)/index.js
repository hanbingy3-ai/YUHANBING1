function renderProjects(projects) {
  const list = document.querySelector('#project-list');

  projects.forEach(project => {
    const li = document.createElement('li');
    if (project.featured) {
      li.classList.add('featured');
    }

    li.innerHTML = `
      <a href="project.html?id=${project.id}">
        <img src="${project.thumbnail}" alt="${project.title}">
        <div class="card-overlay">
          <h3>${project.title}</h3>
        </div>
      </a>
    `;
    list.appendChild(li);
  });
}

fetch('projects.json')
  .then(res => res.json())
  .then(data => renderProjects(data))
  .catch(err => console.error('데이터 불러오기 실패:', err));
