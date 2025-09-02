let flashcards = [
  { question: "What is the capital of France?", answer: "Paris" },
  { question: "What is 5 + 7?", answer: "12" },
  { question: "Who developed the theory of relativity?", answer: "Albert Einstein" }
];

let currentIndex = 0;
let showingAnswer = false;

// Display the current flashcard
function displayCard() {
  const card = flashcards[currentIndex];
  document.getElementById("flashcard-text").textContent = showingAnswer ? card.answer : card.question;
}

// Show Answer
function showAnswer() {
  showingAnswer = !showingAnswer;
  displayCard();
}

// Next Card
function nextCard() {
  if (flashcards.length === 0) return;
  currentIndex = (currentIndex + 1) % flashcards.length;
  showingAnswer = false;
  displayCard();
}

// Previous Card
function prevCard() {
  if (flashcards.length === 0) return;
  currentIndex = (currentIndex - 1 + flashcards.length) % flashcards.length;
  showingAnswer = false;
  displayCard();
}

// Add Flashcard
function addCard(event) {
  event.preventDefault();
  const q = document.getElementById("question").value;
  const a = document.getElementById("answer").value;

  flashcards.push({ question: q, answer: a });
  document.getElementById("question").value = "";
  document.getElementById("answer").value = "";
  updateFlashcardList();
  alert("Flashcard added!");
}

// Update Flashcard List (for editing/deleting)
function updateFlashcardList() {
  const list = document.getElementById("flashcard-list");
  list.innerHTML = "";

  flashcards.forEach((card, index) => {
    const li = document.createElement("li");
    li.textContent = $(car.question) - $(card.answer);
    
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.onclick = () => {
      flashcards.splice(index, 1);
      updateFlashcardList();
      if (currentIndex >= flashcards.length) currentIndex = 0;
      displayCard();
    };
    li.appendChild(delBtn);
    list.appendChild(li);
  });
}

// Initialize
updateFlashcardList();
displayCard();