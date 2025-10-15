/*Tasks 
Task 1: Create the Profile. Write code to create a profile array containing the 
required elements. Fill the array with data for one fictional user profile. Remember 
to include all the elements (user name, age, subscription status, user’s location, 
user’s hobbies).*/

//create a profile array
let profileArray=["Selvi", 30, true, {city:"Newyork"},["reading", "Gardening","cooking"]];


/*Task 2: Access and Log Profile Details. Use console.log() to access and display 
the following: 
● The user’s name. 
● The second hobby from the hobbies array.*/
console.log("User Name:", profileArray[0]);
console.log("Second Hobby:", profileArray[4][1]);

/*Task 3: Modify the Profile. Make the following updates: 
● Update the user’s age to a new value. 
● Add a new hobby to the hobbies array.*/

profileArray[1]=35;
profileArray[4].push("Music");

/*Task 4: Display the Updated Profile. Log the entire updated profile to verify the 
changes.*/
console.log("Modified array:",profileArray);