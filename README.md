# MDIA1620 Class

## Level 1

1. **Clone the activity repository:**
  ```bash
  git clone "https://github.com/HenryBcit/mdia1620-class6-activity-pt1.git"
  ```
2. **Run the prepare file:**
  ```bash
  node prepare.js
  ```
3. **Find `init.js`:**
  - Use `cd` and `ls` repeatedly until you reach the deepest folder.
  - Use `ls` to confirm `init.js` is present.
4. **Run the chat:**
  ```bash
  node init.js
  ```

# Level 2: BOOLEAN GAME LOGIC

## Instructions for Game

1. **Start by making a variable to store the name**:
  - create a variable for the name
  - the first function to call is AskName() inside StartGame()
  - if the name is empty tell them to try again.
  - otherwise, store the name and call the AskQuestion() function and ask the question

2. **Write conditions to check truthy or falsey values for the answer input**
  - create a personalized question with the stored name
  - make a variable for the answer
  - if the input is equivalent to the answer, log `you've won!`
  - if there is no input, log `write something!`
  - otherwise keep prompting them to `try again...`

3. **Write game over condition**
  - make a variable to store the number of tries
  - increase the number of tries everytime the answer is incorrect
  - when the amount of tries exceeds 5, log `game over` and end the game

4. **Write your own CheckAnswer function**
  - take the logic from step 3 and put it into your own CheckAnswer(input) function so that it becomes organized
  - you will need to pass the input as an argument to the CheckAnswer(input) function

# Level 3: Taking the amount of tries to the next level
  - Make the amount of tries condition to `game over` when it exceeds 10
  - Make a status log based on the amount of tries
    - if the amount of tries is bigger smaller or equal to 2, then log `keep trying`
    - if the amount of tries is bigger than 2, then log `you are close to losing!`
    - if the amount of tries is bigger or equal to 5, then log `oh no!! almost gameover!`
  - Uncomment the StoreQuestion() and StoreAnswer() function, and try to make the game store a custom question and answer
    - if the input is empty log `make sure you write a question and answer for the game before it starts`# mdia1620-class-8-activity
# mdia1620-class-8-activity
