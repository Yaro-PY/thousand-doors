const startBtn = document.getElementById('start-button');
if (startBtn) {
    startBtn.addEventListener('click', () => {
        window.location.href = 'choices.html';
    });
}

function sortTableByColumn(table, columnIndex, asc = true) {
    const dir = asc ? 1 : -1;
    const tbody = table.tBodies[0];
    const rows = Array.from(tbody.querySelectorAll('tr'));

    rows.sort((a, b) => {
        let aText = a.children[columnIndex].textContent.trim();
        let bText = b.children[columnIndex].textContent.trim();

        const aNum = parseFloat(aText.replace(/[^\d\.-]/g, ''));
        const bNum = parseFloat(bText.replace(/[^\d\.-]/g, ''));

        if (!isNaN(aNum) && !isNaN(bNum)) {
            return (aNum - bNum) * dir;
        } else {
            return aText.localeCompare(bText) * dir;
        }
    });

    rows.forEach((row) => tbody.appendChild(row));
}

function initBusinessTableSorting() {
    const table = document.querySelector('.stats table');
    if (!table) return;

    const headers = table.querySelectorAll('th');
    headers.forEach((header, idx) => {
        header.style.cursor = 'pointer';
        header.addEventListener('click', () => {
            const isAsc = header.classList.contains('asc');
            sortTableByColumn(table, idx, !isAsc);

            headers.forEach((h) => h.classList.remove('asc', 'desc'));
            header.classList.toggle('asc', !isAsc);
            header.classList.toggle('desc', isAsc);
        });
    });
}

document.addEventListener('DOMContentLoaded', initBusinessTableSorting);

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
    <span class="close-btn">&times;</span>
    <img class="modal-img" src="" alt="preview">
  `;
    document.body.appendChild(modal);

    document.querySelectorAll('.gallery-item img').forEach((img) => {
        img.addEventListener('click', () => {
            modal.querySelector('.modal-img').src = img.src;
            modal.querySelector('.modal-img').alt = img.alt;
            modal.classList.add('active');
        });
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.classList.contains('close-btn')) {
            modal.classList.remove('active');
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('open-survey');
    const modal = document.getElementById('survey-modal');
    const closeBtn = document.getElementById('close-survey');

    if (!openBtn || !modal || !closeBtn) return;

    openBtn.addEventListener('click', () => {
        modal.classList.add('active');
    });
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('survey-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
        const name = this.name.value.trim();
        const age = this.age.value.trim();
        const email = this.email.value.trim();

        if (name.length < 2) {
            alert('Ім’я має містити не менше ніж 2 символи.');
            e.preventDefault();
            return;
        }

        if (!/^[1-9]\d?$/.test(age)) {
            alert('Вік має бути числом від 1 до 99.');
            e.preventDefault();
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            alert('Введіть коректний e‑mail.');
            e.preventDefault();
        }
    });
});
