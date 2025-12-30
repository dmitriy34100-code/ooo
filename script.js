function checkName() {
    // Получаем значение из поля ввода, убираем лишние пробелы и приводим к нижнему регистру
    const name = document.getElementById('nameInput').value.trim().toLowerCase();
    const resultElement = document.getElementById('result');
    
    let message = "";

    if (name === "марина") {
        message = "Вы Марина"; // В вашем ТЗ не было указано фразы для Марины, добавил стандартную
    } 
    else if (name === "алексей") {
        message = "Ты гомолодрила";
    } 
    else if (name === "вероника") {
        message = "Вы дурочка";
    } 
    else if (name === "митя") {
        message = "Вы очень хороший человек";
    } 
    else if (name === "александр" || name === "антон") {
        message = "Вы нормальный человек";
    } 
    else if (name === "") {
        message = "Пожалуйста, введите имя";
    } 
    else {
        // Для всех остальных имен
        message = "Вы нормальный человек";
    }

    // Выводим результат на экран
    resultElement.textContent = message;
}
