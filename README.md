# Домашнє завдання 18. Колекції Map та Set

Реалізація класів `CalorieCalculator` (на базі `Map`) та `UniqueUsernames` (на базі `Set`) з валідацією вхідних даних та нормалізацією рядків.

## Структура проєкту

- `src/main.js` — реалізація класів та демонстрація їхньої роботи в консолі.

## Реалізований функціонал

### `CalorieCalculator`
- `addProduct(productName, calories)` — обрізає пробіли по краях назви, перевіряє непорожній рядок і скінченне число калорій `>= 0`. Повертає `true` при успіху та `false` при некоректних даних.
- `getProductCalories(productName)` — повертає кількість калорій (включно з `0`) або `'Product not found'`, якщо продукт не знайдено.
- `removeProduct(productName)` — видаляє продукт за нормалізованою назвою та повертає `true`/`false`.

### `UniqueUsernames`
- `addUser(username)` — видаляє крайові пробіли, відхиляє порожні рядки та дублікати. Повертає `true` лише при додаванні нового імені.
- `exists(username)` — перевіряє наявність нормалізованого імені в колекції.
- `count()` — повертає кількість унікальних користувачів (`Set.size`).

## Запуск

```bash
node src/main.js
```

## Очікуваний вивід у консоль

```text
Домашнє завдання 18
true
0
0
Product not found
true
false
false
false
true
false
Product not found
true
true
false
false
false
true
true
false
2
```