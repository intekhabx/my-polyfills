# JavaScript Array Polyfills (my-polyfills)

This project contains custom implementations (polyfills) of commonly used JavaScript array methods:

* `myMap`
* `myFilter`
* `myReduce`
* `myForEach`

These methods replicate the behavior of JavaScript’s built-in array methods (`map`, `filter`, `reduce`, `forEach`) and help understand how they work internally.

The goal of this project is to strengthen core JavaScript concepts like **prototypes, callbacks, iteration, and higher-order functions**.

---

# 📂 Project Example

The polyfills are applied on the following array:

```javascript
const items = ["mango", "onion","potato", "pineapple", "guava", "chilli", "grapes", "garlic", "watermelon", "banana", "orange", "apple"];
```

---

# 🚀 Implemented Polyfills

## 1️⃣ myMap

Creates a **new array** by applying a callback function to every element.

### Implementation

```javascript
Array.prototype.myMap = function(cb){
    if(typeof cb !== 'function') throw new Error("please give a callback function");

    const result = [];
    for(let i=0; i<this.length; i++){
        result.push(cb(this[i], i, this));
    }
    return result;
}
```

### Example

```javascript
const formattedItem = items.myMap((item)=>{
    return item.at(0).toUpperCase() + item.substring(1)
})
```

### Output

```
['Mango', 'Onion',
'Potato', 'Pineapple',
'Guava', 'Chilli',
'Grapes', 'Garlic',
'Watermelon', 'Banana',
'Orange', 'Apple']
```

---

# 2️⃣ myFilter

Creates a **new array with elements that satisfy a condition**.

### Implementation

```javascript
Array.prototype.myFilter = function(cb){
    if(typeof cb !== 'function') throw new Error("please give a callback function");

    const result = [];
    for(let i=0; i<this.length; i++){
        if(cb(this[i],i, this)) {
            result.push(this[i])
        }
    }
    return result;
}
```

### Example

```javascript
const filteredItems = items.myFilter((item)=>{
    return item.startsWith('g');
})
```

### Output

```
['guava', 'grapes', 'garlic']
```

---

# 3️⃣ myReduce

Executes a reducer function on each element of the array to produce **a single accumulated value**.

### Implementation

```javascript
Array.prototype.myReduce = function(cb, initialValue){
    if(typeof cb !== 'function') throw new Error("please give a callback function");

    let current = typeof initialValue !== 'undefined' ? 0 : 1;
    let accumulator = initialValue ?? this[0];

    for(let i=current; i<this.length; i++){
        accumulator = cb(accumulator, this[i], i, this);
    }
    return accumulator;
}
```

### Example

```javascript
const reducedItem = items.myReduce((totalItem, item)=>{
    if(item.startsWith('p')){
        totalItem.push(item)
    }
    return totalItem;
}, []);
```

### Output

```
['potato', 'pineapple']
```

---

# 4️⃣ myForEach

Executes a callback function **once for each element** of the array.

### Implementation

```javascript
Array.prototype.myForEach = function(cb){
    if(typeof cb !== 'function') throw new Error("please give a callback function");

    for(let i=0; i<this.length; i++){
        cb(this[i], i, this)
    }
}
```

### Example

```javascript
items.myForEach((item)=>{
    console.log(item);
})
```

### Output

```
mango
onion
potato
pineapple
guava
chilli
grapes
garlic
watermelon
banana
orange
apple
```

---

# 🧠 Concepts Practiced

* JavaScript **Array Prototype**
* **Higher Order Functions**
* **Callback Functions**
* **Array Iteration**
* **Custom Utility Methods**
* **Functional Programming Basics**

---

# ⚠️ Note

These implementations are simplified versions created for **learning purposes**.
Native JavaScript implementations handle additional edge cases and optimizations.

---

# 🛠 Tech Stack

* JavaScript (ES6)

---

# 🎯 Learning Outcome

By building these polyfills, I gain a deeper understanding of:

* How JavaScript array methods work internally
* Callback execution patterns
* Prototype extension
* Functional programming patterns

---

⭐ If you found this project helpful, feel free to **star the repository**.