// Step 1: Declare lunches as an empty array
let lunches = [];

// Step 2: Add lunch to the end
function addLunchToEnd(array, lunchItem) {
  array.push(lunchItem);
  console.log(lunchItem + " added to the end of the lunch menu.");
  return array;
}

//TACOS  at the end -> push()
addLunchToEnd(lunches, "Tacos"); 

// Step 3: Add lunch to the start
function addLunchToStart(array, lunchItem) {
  array.unshift(lunchItem);
  console.log(lunchItem + " added to the start of the lunch menu.");
  return array;
}
 //SUSHI at the beginning -> unshift
addLunchToStart(lunches, "Sushi");


// Step 4: Remove lunch from the end
function removeLastLunch(array) {
  if (array.length === 0) {
    console.log("No lunches to remove.");
    return array;
  }
  const removedItem = array.pop();
  console.log(removedItem + " removed from the end of the lunch menu.");
  return array;
}
// TOAST remove at the end -> pop()
removeLastLunch(["Stew", "Soup", "Toast"]); 

// Step 5: Remove lunch from the start
function removeFirstLunch(array) {
  if (array.length === 0) {
    console.log("No lunches to remove.");
    return array;
  }
  const removedItem = array.shift();
  console.log(removedItem + " removed from the start of the lunch menu.");
  return array;
}

// SALAD remove -> shift()
removeFirstLunch(["Salad", "Eggs", "Cheese"]); 


// Step 6: Get a random lunch
function getRandomLunch(array) {
  if (array.length === 0) {
    console.log("No lunches available.");
    return;
  }
  const randomIndex = Math.floor(Math.random() * array.length);
  const randomItem = array[randomIndex];
  console.log("Randomly selected lunch: " + randomItem);
}

getRandomLunch(["Pizza", "Burger", "Fries"]); 


// Step 7: Show the lunch menu
function showLunchMenu(array) {
  if (array.length === 0) {
    console.log("The menu is empty.");
    return;
  }
  console.log("Menu items: " + array.join(", "));
}


showLunchMenu(["Pizza", "Burger", "Fries", "Salad"]);

