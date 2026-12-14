const $ = id => document.getElementById(id);

function el(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text || "";
  return node;
}

async function post(url, options) {
  const response = await fetch(url, { method: "POST", ...options });
  const data = await response.json().catch(() => ({ error: "Server error (PDF must be under 5 MB)." }));
  if (!response.ok) throw new Error(data.error);
  return data;
}

$("form").addEventListener("submit", async event => {
  event.preventDefault();
  const button = event.target.querySelector("button");
  button.disabled = true;
  $("status").textContent = "Analyzing...";
  $("result").hidden = true;
  try {
    const data = await post("/analyze", { body: new FormData(event.target) });
    $("score").textContent = data.score;
    $("bar").value = data.score;
    $("summary").textContent = data.summary;
    for (const key of ["matched_skills", "missing_skills", "tips"]) {
      $(key).replaceChildren(...data[key].map(item => el("li", item)));
    }
    $("questions").replaceChildren(...data.questions.map(questionBlock));
    $("result").hidden = false;
    $("status").textContent = "";
  } catch (error) {
    $("status").textContent = error.message;
  }
  button.disabled = false;
});

function questionBlock(question, index) {
  const block = el("div");
  const answer = el("textarea");
  answer.rows = 3;
  answer.placeholder = "Type your answer";
  const button = el("button", "Get feedback");
  const output = el("p");
  output.className = "feedback";
  button.addEventListener("click", async () => {
    button.disabled = true;
    output.textContent = "Checking...";
    try {
      const data = await post("/feedback", {
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, answer: answer.value })
      });
      output.textContent = `Rating: ${data.rating}/10\n${data.feedback}\n\nBetter answer: ${data.better_answer}`;
    } catch (error) {
      output.textContent = error.message;
    }
    button.disabled = false;
  });
  block.append(el("h3", `${index + 1}. ${question}`), answer, button, output);
  return block;
}
