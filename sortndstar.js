function sortAndStar(arr){
let sorted = arr.sort();
let merged = sorted[0];
return  merged.split("").join("****")
}

console.log(sortAndStar(["Milk","apple","powder","ball"]))