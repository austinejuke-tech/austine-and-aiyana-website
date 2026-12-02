// 1. Live "Try It Yourself" Code Runner for Lessons
function runLiveCode(editorId, previewId) {
  const code = document.getElementById(editorId).value;
  const previewFrame = document.getElementById(previewId);
  previewFrame.innerHTML = code;
}

// 2. Copy Code Button
function copyCode(editorId, btnElement) {
  const textarea = document.getElementById(editorId);
  navigator.clipboard.writeText(textarea.value).then(() => {
    const originalText = btnElement.innerText;
    btnElement.innerText = "Copied! ✓";
    btnElement.style.backgroundColor = "#22c55e";
    btnElement.style.color = "#ffffff";
    setTimeout(() => {
      btnElement.innerText = originalText;
      btnElement.style.backgroundColor = "";
      btnElement.style.color = "";
    }, 1500);
  });
}

// 3. Sidebar Lesson Progress Tracker (Saves in Browser)
document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop();
  if (currentPage.startsWith("lesson") && currentPage.endsWith(".html")) {
    let completed = JSON.parse(localStorage.getItem("completedLessons")) || [];
    if (!completed.includes(currentPage)) {
      completed.push(currentPage);
      localStorage.setItem("completedLessons", JSON.stringify(completed));
    }
  }

  const completed = JSON.parse(localStorage.getItem("completedLessons")) || [];
  const sidebarLinks = document.querySelectorAll(".sidebar ul li a");
  sidebarLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (completed.includes(href)) {
      link.innerHTML += ' <span style="float:right; color:#22c55e; font-weight:bold;">✓</span>';
    }
  });
});

// 4. Interactive Practice Exercise Checker
let solvedExercises = new Set();

function checkExercise(exNum) {
  const userInput = document.getElementById(`ex${exNum}-input`).value.trim();
  const feedback = document.getElementById(`ex${exNum}-feedback`);
  const preview = document.getElementById(`ex${exNum}-preview`);
  const lowerInput = userInput.toLowerCase();

  // Render user's live HTML output
  preview.innerHTML = userInput;

  let isCorrect = false;
  let hint = "";

  if (exNum === 1) {
    isCorrect = lowerInput.includes("<h1>") && lowerInput.includes("</h1>") && lowerInput.includes("<p>") && lowerInput.includes("</p>");
    hint = "Make sure you include both an opening & closing <h1> tag and <p> tag.";
  } else if (exNum === 2) {
    isCorrect = (lowerInput.includes("<em>") || lowerInput.includes("<i>")) && (lowerInput.includes("<strong>") || lowerInput.includes("<b>"));
    hint = "Use <em> (or <i>) for italic and <strong> (or <b>) for bold text.";
  } else if (exNum === 3) {
    isCorrect = lowerInput.includes("<p") && lowerInput.includes("title=") && lowerInput.includes("</p>");
    hint = 'Add title="Great job!" inside the opening <p> tag.';
  } else if (exNum === 4) {
    isCorrect = lowerInput.includes("<q>") && lowerInput.includes("</q>");
    hint = "Wrap your short quote inside <q> and </q> tags.";
  } else if (exNum === 5) {
    isCorrect = lowerInput.includes("<a") && lowerInput.includes('href="index.html"') && lowerInput.includes("</a>");
    hint = 'Use <a href="index.html">Return to Home Page</a>.';
  }

  if (isCorrect) {
    feedback.innerHTML = "✅ <strong>Awesome job!</strong> Your HTML code works properly.";
    feedback.style.color = "#15803d";
    feedback.style.backgroundColor = "#dcfce7";
    solvedExercises.add(exNum);
  } else {
    feedback.innerHTML = `❌ <strong>Almost there!</strong> ${hint}`;
    feedback.style.color = "#b91c1c";
    feedback.style.backgroundColor = "#fee2e2";
  }

  feedback.style.padding = "10px 14px";
  feedback.style.borderRadius = "6px";
  feedback.style.marginTop = "10px";

  const scoreCounter = document.getElementById("score-counter");
  if (scoreCounter) {
    scoreCounter.innerText = `Score: ${solvedExercises.size} / 5 Completed`;
  }
}
