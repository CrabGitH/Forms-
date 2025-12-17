// Обробка форми текстових даних
document.getElementById('textForm').addEventListener('submit', function(e) {
    e.preventDefault(); // щоб форма не перезавантажувала сторінку
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    document.getElementById('output').innerHTML = `<p>Ім'я: ${name}, Email: ${email}</p>`;
});

// Обробка форми вибору
document.getElementById('selectForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const color = document.getElementById('color').value;
    document.getElementById('output').innerHTML = `<p>Вибраний колір: ${color}</p>`;
});

// Обробка форми з радіо-кнопками
document.getElementById('radioForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const fruit = document.querySelector('input[name="fruit"]:checked');
    if(fruit) {
        document.getElementById('output').innerHTML = `<p>Улюблений фрукт: ${fruit.value}</p>`;
    } else {
        document.getElementById('output').innerHTML = `<p>Фрукт не вибрано</p>`;
    }
});
