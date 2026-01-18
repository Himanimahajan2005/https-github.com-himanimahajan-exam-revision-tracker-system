let subjects = [];
let completed = 0;
let score = 0;

// Calculate priority & suggested time
function calculatePriority(sub) {
  sub.suggestedHours = ((sub.weightage * sub.difficulty) / (sub.days + 1)).toFixed(1);
  return (sub.weightage * 2 + sub.difficulty * 1.5) / (sub.days + 1);
}

function addSubject() {
  let name = document.getElementById("subject").value;
  let days = +document.getElementById("days").value;
  let difficulty = +document.getElementById("difficulty").value;
  let weightage = +document.getElementById("weightage").value;

  if (!name || days < 0 || difficulty < 1 || weightage <= 0) {
    alert("Please fill all fields correctly!");
    return;
  }

  let subject = { name, days, difficulty, weightage, done: false };
  subject.priority = calculatePriority(subject);

  subjects.push(subject);
  updateTable();
}

function updateTable() {
  subjects.sort((a, b) => b.priority - a.priority);
  let table = document.getElementById("subjects-table");

  table.innerHTML = `
    <tr>
      <th>Subject</th>
      <th>Days Left</th>
      <th>Difficulty</th>
      <th>Weightage</th>
      <th>Suggested Hours</th>
      <th>Priority</th>
      <th>Status</th>
    </tr>`;

  subjects.forEach((s, i) => {
    table.innerHTML += `
      <tr>
        <td>${s.name}</td>
        <td>${s.days}</td>
        <td>${s.difficulty}</td>
        <td>${s.weightage}</td>
        <td>${s.suggestedHours}</td>
        <td>${s.priority.toFixed(2)}</td>
        <td>${s.done ? "✅ Done" : `<button onclick="markAsDone(${i})">Mark Done</button>`}</td>
      </tr>`;
  });
}

function markAsDone(index) {
  if (!subjects[index].done) {
    subjects[index].done = true;
    completed++;
    score += 10;
    updateProgress();
    updateLeaderboard();
  }
  updateTable();
}

function updateProgress() {
  let percent = (completed / subjects.length) * 100;
  document.getElementById("progress-bar").style.width = percent + "%";
  document.getElementById("progress-text").innerText = `Progress: ${percent.toFixed(1)}%`;

  if (percent === 100)
    document.getElementById("motivation").innerText = "🎉 Great job! You’re fully prepared!";
}

function updateLeaderboard() {
  let board = document.getElementById("leaderboard");
  board.innerHTML = `<li><strong>You</strong> — ${score} pts</li>`;
  updateBadges();
}

function updateBadges() {
  let badges = document.getElementById("badges");
  badges.innerHTML = "";

  if (score >= 10) badges.innerHTML += "🏅 Consistent Learner ";
  if (score >= 30) badges.innerHTML += "🎯 Focus Master ";
  if (score >= 50) badges.innerHTML += "👑 Revision Pro ";
}
