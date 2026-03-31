const exercises = {
    1: [
        { name: 'Тяга верхнего блока широким хватом', scheme: '3×10' },
        { name: 'Тяга горизонтального блока к поясу', scheme: '3×10' },
        { name: 'Тяга гантели одной рукой', scheme: '3×10' },
        { name: 'Шраги', scheme: '3×10' },
        { name: 'Подъём на бицепс (гантели)', scheme: '3×8' },
        { name: 'Молотки', scheme: '3×8' },
        { name: 'Кисти', scheme: '2 подхода' }
    ],
    2: [
        { name: 'Жим ногами', scheme: '3×8' },
        { name: 'Сгибания ног в тренажёре', scheme: '3×10' },
        { name: 'Разгибания ног в тренажёре', scheme: '3×10' },
        { name: 'Гиперэкстензия с весом', scheme: '3×12' },
        { name: 'Подъём на носки', scheme: '4×12' },
        { name: 'Подъём ног в висе', scheme: '3×15' }
    ],
    3: [
        { name: 'Жим лёжа', scheme: '4×6' },
        { name: 'Жим в тренажёре для плеч', scheme: '3×8' },
        { name: 'Брусья', scheme: '3×10' },
        { name: 'Бабочка', scheme: '3×10' },
        { name: 'Махи гантелями в стороны', scheme: '3×10' },
        { name: 'Обратная бабочка', scheme: '3×10' },
        { name: 'Разгибания рук на блоке', scheme: '3×10' },
        { name: 'Кисти', scheme: '2 подхода' }
    ]
};

let currentDay = 1;

function loadData() {
    const data = JSON.parse(localStorage.getItem('gymProgress') || '{}');
    return data;
}

function saveData(data) {
    localStorage.setItem('gymProgress', JSON.stringify(data));
}

function renderTable(day) {
    const tableBody = document.getElementById('table-body');
    const data = loadData();
    const dayData = data[day] || {};
    tableBody.innerHTML = '';

    exercises[day].forEach((exercise, index) => {
        const row = document.createElement('tr');
        const exerciseCell = document.createElement('td');
        exerciseCell.innerHTML = `${exercise.name}<br><span class="exercise-scheme">${exercise.scheme}</span>`;
        row.appendChild(exerciseCell);

        const workingWeightCell = document.createElement('td');
        const workingWeightInput = document.createElement('input');
        workingWeightInput.type = 'text';
        workingWeightInput.value = dayData[index]?.working || '';
        workingWeightInput.addEventListener('input', () => {
            dayData[index] = dayData[index] || {};
            dayData[index].working = workingWeightInput.value;
            data[day] = dayData;
            saveData(data);
            updateProgress();
        });
        workingWeightCell.appendChild(workingWeightInput);
        row.appendChild(workingWeightCell);

        const maxWeightCell = document.createElement('td');
        const maxWeightInput = document.createElement('input');
        maxWeightInput.type = 'text';
        maxWeightInput.value = dayData[index]?.max || '';
        maxWeightInput.addEventListener('input', () => {
            dayData[index] = dayData[index] || {};
            dayData[index].max = maxWeightInput.value;
            data[day] = dayData;
            saveData(data);
        });
        maxWeightCell.appendChild(maxWeightInput);
        row.appendChild(maxWeightCell);

        tableBody.appendChild(row);
    });
    updateProgress();
}

function updateProgress() {
    const data = loadData();
    const dayData = data[currentDay] || {};
    const total = exercises[currentDay].length;
    let filled = 0;
    exercises[currentDay].forEach((_, index) => {
        if (dayData[index]?.working) filled++;
    });
    document.getElementById('progress-count').textContent = filled;
    document.getElementById('total-exercises').textContent = total;
}

function switchTab(day) {
    currentDay = day;
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    document.querySelector(`.tab[data-day="${day}"]`).classList.add('active');
    renderTable(day);
}

document.addEventListener('DOMContentLoaded', () => {
    renderTable(currentDay);

    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', () => {
            switchTab(parseInt(tab.dataset.day));
        });
    });

    document.getElementById('reset-day').addEventListener('click', () => {
        if (confirm('Вы уверены, что хотите сбросить данные текущего дня?')) {
            const data = loadData();
            delete data[currentDay];
            saveData(data);
            renderTable(currentDay);
        }
    });

    document.getElementById('reset-all').addEventListener('click', () => {
        if (confirm('Вы уверены, что хотите сбросить все данные?')) {
            localStorage.removeItem('gymProgress');
            renderTable(currentDay);
        }
    });
});