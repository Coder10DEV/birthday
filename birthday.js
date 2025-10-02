// Initialize votes from localStorage
let yesVotes = parseInt(localStorage.getItem('yesVotes')) || 0;
let noVotes = parseInt(localStorage.getItem('noVotes')) || 0;

// Track what this user voted (stored locally per tab)
let userVote = localStorage.getItem('userVote') || null;

// Function to update counts on page
function updateCounts() {
  document.getElementById('yesCount').textContent = yesVotes;
  document.getElementById('noCount').textContent = noVotes;
}

// Vote button
document.getElementById('voteBtn').addEventListener('click', () => {
  const vote = document.querySelector('input[name="vote"]:checked');

  if (!vote) { alert("Please select Yes or No!"); return; }

  // If user already voted, remove old vote
  if (userVote === "Yes") yesVotes--;
  if (userVote === "No") noVotes--;

  // Count new vote
  if (vote.value === "Yes") yesVotes++;
  else noVotes++;

  // Save vote
  userVote = vote.value;
  localStorage.setItem('userVote', userVote);
  localStorage.setItem('yesVotes', yesVotes);
  localStorage.setItem('noVotes', noVotes);

  updateCounts();
  vote.checked = false;
});

// Clear vote button
document.getElementById('clearBtn').addEventListener('click', () => {
  if (!userVote) { alert("You haven't voted yet!"); return; }

  // Remove user's previous vote
  if (userVote === "Yes") yesVotes--;
  if (userVote === "No") noVotes--;

  userVote = null;
  localStorage.removeItem('userVote');
  localStorage.setItem('yesVotes', yesVotes);
  localStorage.setItem('noVotes', noVotes);

  updateCounts();
});

// Update counts on load
updateCounts();

// Sync across tabs
window.addEventListener('storage', () => {
  yesVotes = parseInt(localStorage.getItem('yesVotes')) || 0;
  noVotes = parseInt(localStorage.getItem('noVotes')) || 0;
  updateCounts();
});

document.getElementById('localResetBtn').addEventListener('click', () => {
  // Remove user's previous vote from totals only if it exists
  if (userVote === "Yes") yesVotes--;
  if (userVote === "No") noVotes--;

  // Clear user's vote for this tab
  userVote = null;
  localStorage.removeItem('userVote');

  // Update totals in localStorage
  localStorage.setItem('yesVotes', yesVotes);
  localStorage.setItem('noVotes', noVotes);

  updateCounts();
  alert("Your vote has been reset for this tab.");
});

// Function to reset all votes (admin only)
function adminReset(code) {
  const secretCode = "CakeBirthDay"; // Your secret code

  if (code === secretCode) {
    localStorage.setItem('yesVotes', 0);
    localStorage.setItem('noVotes', 0);
    localStorage.removeItem('userVote'); // Clear local vote
    updateCounts(); // Update the display
    console.log("✅ All votes have been reset!");
  } else {
    console.log("❌ Wrong code!");
  }
}
