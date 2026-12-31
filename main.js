console.log("Домашнє завдання 18");

class CalorieCalculator {
  #products = new Map();

  /*
   * addProduct(productName, calories):
   * непорожню назву обрізати по краях, калорії – скінченне число >= 0.
   * true після збереження, false для некоректного вводу.
   */
  addProduct(productName, calories) {
    if (
      typeof productName === "string" &&
      productName.trim().length > 0 &&
      typeof calories === "number" &&
      Number.isFinite(calories) &&
      calories >= 0
    ) {
      this.#products.set(productName.trim(), calories);
      return true;
    } else {
      return false;
    }
  }

  /*
   * Повернути калорійність збереженого продукту, зокрема 0.
   * Для відсутнього ключа повернути 'Product not found'.
   */
  getProductCalories(productName) {
    if (typeof productName !== "string") {
      return false;
    }
    if (!this.#products.has(productName)) {
      return "Product not found";
    }
    console.log(this.#products.get(productName));
  }

  removeProduct(productName) {
    return productName.delete();
  }
}

class UniqueUsernames {
  #usernames = new Set();

  /*
   * Ім'я обрізати по краях; порожнє ім'я відхилити.
   * Повернути true лише для нового імені.
   */
  addUser(username) {
    if (typeof username !== "string") {
      return false;
    }
    let username_trim = username.trim();
    if (username_trim.length > 0 && this.#usernames.has(username_trim)) {
      return false;
    }
    this.#usernames.get(username);
    return true;
  }

  exists(username) {
    if (typeof username !== "string") {
      return false;
    }

    return this.#usernames.has(username.trim());
  }

  count() {
    return this.#usernames.size;
  }
}

/*
 * Додати приклади: addProduct із 0 повертає true, getProductCalories
 * для цього ключа повертає 0; відсутній ключ повертає рядок помилки.
 * Також показати повторне ім'я, порожнє ім'я та некоректну калорійність.
 */
/*
 * Перевірка CalorieCalculator
 */
const calorieCalculator = new CalorieCalculator();

console.log(calorieCalculator.addProduct("  Water  ", 0));      // true (0 калорій дозволено, пробіли обрізано)
console.log(calorieCalculator.getProductCalories("Water"));     // 0
console.log(calorieCalculator.getProductCalories("  Water "));  // 0
console.log(calorieCalculator.getProductCalories("Pizza"));     // 'Product not found'

console.log(calorieCalculator.addProduct("Apple", 52));         // true
console.log(calorieCalculator.addProduct("   ", 100));          // false (порожня назва)
console.log(calorieCalculator.addProduct("Banana", -10));       // false (некоректна калорійність)
console.log(calorieCalculator.addProduct("Bread", NaN));        // false (некоректна калорійність)

console.log(calorieCalculator.removeProduct("  Apple  "));      // true
console.log(calorieCalculator.removeProduct("Apple"));          // false (вже видалено)
console.log(calorieCalculator.getProductCalories("Apple"));     // 'Product not found'

/*
 * Перевірка UniqueUsernames
 */
const uniqueUsernames = new UniqueUsernames();

console.log(uniqueUsernames.addUser("  john_doe  "));           // true
console.log(uniqueUsernames.addUser("jane_doe"));               // true
console.log(uniqueUsernames.addUser("john_doe"));               // false (повторне ім'я)
console.log(uniqueUsernames.addUser("   john_doe   "));         // false (повторне ім'я з пробілами)
console.log(uniqueUsernames.addUser("   "));                    // false (порожнє ім'я)

console.log(uniqueUsernames.exists("john_doe"));                // true
console.log(uniqueUsernames.exists("  jane_doe "));             // true
console.log(uniqueUsernames.exists("unknown"));                 // false
console.log(uniqueUsernames.count());                           // 2