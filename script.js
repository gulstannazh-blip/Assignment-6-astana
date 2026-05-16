
const events = [
    { id: 1, title: "Фестиваль тюльпанов", category: "culture", date: "2026-05-15", price: "Бесплатно" },
    { id: 2, title: "Марафон Astana Run", category: "sport", date: "2026-05-20", price: "2000 ₸" },
    { id: 3, title: "Лекция по Data Science в AITU", category: "education", date: "2026-05-22", price: "Бесплатно" },
    { id: 4, title: "Выставка современного искусства", category: "culture", date: "2026-06-01", price: "1500 ₸" },
    { id: 5, title: "Турнир по шахматам", category: "sport", date: "2026-06-05", price: "500 ₸" }
];
function displayEvents(data) {
    const container = document.getElementById('eventsContainer');
    container.innerHTML = ''; // Очищаем контейнер перед отрисовкой

    // Цикл для обработки каждого объекта в массиве
    data.forEach(event => {
        const card = document.createElement('div');
        card.className = 'card';
        
        // Динамическое изменение контента (DOM Manipulation)
        card.innerHTML = `
            <h3>${event.title}</h3>
            <p><strong>Категория:</strong> ${event.category}</p>
            <p><strong>Дата:</strong> ${event.date}</p>
            <p><strong>Цена:</strong> ${event.price}</p>
            <button onclick="saveEvent(${event.id})">В избранное</button>
        `;
        container.appendChild(card);
    });
}
// Поиск по названию (событие 'keyup')
document.getElementById('searchInput').addEventListener('keyup', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = events.filter(event => 
        event.title.toLowerCase().includes(term)
    );
    displayEvents(filtered);
});

// Фильтр по категории (событие 'change')
document.getElementById('categoryFilter').addEventListener('change', (e) => {
    const category = e.target.value;
    
    // Решение на основе выбора (If-Else)
    if (category === 'all') {
        displayEvents(events);
    } else {
        const filtered = events.filter(event => event.category === category);
        displayEvents(filtered);
    }
});
function saveEvent(id) {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    
    if (!favorites.includes(id)) {
        favorites.push(id);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        alert('Событие добавлено в избранное!');
    } else {
        alert('Уже в избранном');
    }
}

// Инициализация страницы
displayEvents(events);