module.exports.ac1 = `
const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

// Function to ask the trivia question
function AskQuestion() {
  //personalize the message with their name
  readline.question('What does BC stand for? (type "exit" to quit): ', input => {

    if (input.toLowerCase() === 'exit') {
      console.log("Thanks for playing. Goodbye!");
      readline.close();
      return;
    }

    // You can add further processing of the input here if needed
  });
}

// Function to ask the user for their name
function AskName() {
  readline.question('What is your name? (type "exit" to exit): ', input => {
      // If the user types "exit", end the program
      if (input.toLowerCase() === 'exit') {
        console.log("Goodbye!");
        readline.close(); // Close the input stream
        return;
      }

      // You can add further processing of the input here if needed
    }
  );
}

//Help complete the design of the function here
function StartGame(){
  //write comments to write out the game logic.
  //What function should be called here first?
}

// Start the game
StartGame();


// function StoreQuestion() {
//   readline.question('What is the trivia question? (type "exit" to quit): ', input => {

//     if (input.toLowerCase() === 'exit') {
//       console.log("Thanks for playing. Goodbye!");
//       readline.close();
//       return;
//     }

//     // You can add further processing of the input here if needed
//   });
// }

// function StoreAnswer() {
//   readline.question('What is the answer? (type "exit" to quit): ', input => {

//     if (input.toLowerCase() === 'exit') {
//       console.log("Thanks for playing. Goodbye!");
//       readline.close();
//       return;
//     }

//     // You can add further processing of the input here if needed
//   });
// }
`