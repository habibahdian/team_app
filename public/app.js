const button = document.getElementById("send");
const message = document.getElementById("message");
const output = document.getElementById("output");

button.addEventListener("click", async () => {
  output.textContent = "Thinking...";
  try {
    const response = await fetch("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: message.value })
    });
    const data = await response.json();
    output.textContent = data.text || data.error || "No response.";
  } catch (error) {
    output.textContent = "Network error. Confirm the Express server is running at http://localhost:3000.";
  }
});
