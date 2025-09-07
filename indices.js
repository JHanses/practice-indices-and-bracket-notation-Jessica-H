/* Task 1: Create a multi-dimensional array with nine books and/or movies of your
choice. */

let movies = [

["Top Gun", "Pride and Prejudice", "Supertroopers"], 
["It", "Trainspotting", "Jurassic Park"], 
["Inception", "The Conjuring", "Star Trek"]
];


/* Task 2: Access and log all the elements in the array using bracket notation with
numbers. */

for (let i = 0; i <movies.length; i++) { 
  // i is the outer loop; it iterates each row in the movies array.
  // movies.length gives the total number of rows there are.

  for(let j = 0; j < movies[i].length; j++) { 
    // j is the inner loop; it iterates over each movie inside a current row.

    console.log(movies[i][j]);  // logs each movie title.
  } // closes inner loop
} // closes outer loop

/* Task 3: Access and log all the elements in the array using bracket notation with
variables as indices. Use the variables row and item.*/

for (let row = 0; row < movies.length; row++) {
  // row is the outer loop; it iterates over each row in the movies array.
	
  for(let item = 0; item < movies[row].length; item++) {
    // item is the inner loop; it iterates over each movie in the current row.

    console.log(movies[row][item]); // logs each movie title.
  } // closes inner loop
} // closes outer loop

// Task 4: Write a loop that prints all the items on the second shelf. //

for (let item = 0; item < movies[1].length; item++) {
  console.log(movies[1][item]);
}