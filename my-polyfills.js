const items = ["mango", "onion", "potato", "pineapple", "guava", "chilli", "grapes", "garlic", "watermelon", "banana", "orange", "apple"];

// myMap polyfills function
Array.prototype.myMap = function(cb){
    if(typeof cb !== 'function') throw new Error("please give a callback function");

    const result = [];
    for(let i=0; i<this.length; i++){
        result.push(cb(this[i], i, this));
    }
    return result;
}

const formattedItem = items.myMap((item)=>{
    return item.at(0).toUpperCase() + item.substring(1)
})
console.log("After applying myMap",formattedItem);




// myFilter polyfills function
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

const filteredItems = items.myFilter((item, idx, arr)=>{
    return item.startsWith('g');
})
console.log("After applying myFilter",filteredItems);




// myReduce polyfills function
Array.prototype.myReduce = function(cb, initialValue){
    if(typeof cb !== 'function') throw new Error("please give a callback function");

    let current =  typeof initialValue !== 'undefined' ? 0 : 1;
    let accumulator = initialValue ?? this[0];

    for(let i=current; i<this.length; i++){
        accumulator = cb(accumulator, this[i], i, this);
    }
    return accumulator;
}


const reducedItem = items.myReduce((totalItem, item)=>{
    if(item.startsWith('p')){
        totalItem.push(item)
    }
    return totalItem;
}, []);
console.log("After applying myReduce",reducedItem)




// myForEach polyfills function
Array.prototype.myForEach = function(cb){
    if(typeof cb !== 'function') throw new Error("please give a callback function");

    for(let i=0; i<this.length; i++){
        cb(this[i], i, this)
    }
}

console.log("After applying myForEach")
items.myForEach((item)=>{
    console.log(item);
})