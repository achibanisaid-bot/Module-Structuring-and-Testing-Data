// This problem involves playing cards: https://en.wikipedia.org/wiki/Standard_52-card_deck

// You will need to implement a function getCardValue
// The function takes a single parameter, a string representing a playing card
// The function should return the numerical value of the card
// The first test and first case is written for you
// Complete the rest of the tests and cases
// Write one test at a time, and make it pass, build your solution up methodically
// Just make one change at a time -- don't rush -- programmers are deep and careful thinkers

function getCardValue(card) {
    // Extract the rank by removing the last character (the suit emoji)
    const rank = card.slice(0, -1);

    // 1. Handle Ace ("A")
    if (rank === "A") return 11;

    // 2. Handle Face Cards (J, Q, K) and 10 (worth 10 points each in blackjack)
    if (rank === "10" || rank === "J" || rank === "Q" || rank === "K") return 10;
    
    // 3. Handle Number Cards (2-9)
    const num = Number(rank);
    if (num >= 2 && num <= 9) {
        return num;
    }

    // 4. Throw an error for any invalid card rank
    throw new Error("Invalid card rank.");
}

// You need to write assertions for your function to check it works in different cases
// We're going to use this helper function to make our assertions easier to read
// If the actual output matches the target output, the test will pass
function assertEquals(actualOutput, targetOutput) {
  console.assert(
    actualOutput === targetOutput,
    `Expected ${actualOutput} to equal ${targetOutput}`
  );
}

// Acceptance criteria:

// Case 1: Handle Ace:
// Given a card string in the format "A♠" (representing a card in blackjack - the last character will always be an emoji for a suit, and all characters before will be a number 2-10, or one letter of J, Q, K, A),
// When the function getCardValue is called with this card string as input,
// Then it should return the numerical card value
const aceofSpades = getCardValue("A♠");
assertEquals(aceofSpades, 11);

// Case 2: Handle Number Cards (2-9):
// Given a card with a rank between "2" and "9",
// When the function is called with such a card,
// Then it should return the numeric value corresponding to the rank (e.g., "5" should return 5).
const fiveofHearts = getCardValue("5♥");
assertEquals(fiveofHearts, 5);

// Case 3: Handle Face Cards (J, Q, K) and 10:
// Given a card with a rank of "10," "J," "Q," or "K",
// When the function is called with such a card,
// Then it should return the value 10, as these cards are worth 10 points each in blackjack.
const kingOfClubs = getCardValue("K♣");
assertEquals(kingOfClubs, 10);
const tenOfDiamonds = getCardValue("10♦");
assertEquals(tenOfDiamonds, 10);

// Case 4: Handle Invalid Cards:
// Given a card with an invalid rank (neither a number nor a recognized face card),
// When the function is called with such a card,
// Then it should throw an error indicating "Invalid card rank."
try {
  getCardValue("X♠");
} catch (error) {
  assertEquals(error.message, "Invalid card rank.");
}