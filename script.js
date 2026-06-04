const MAX_CHARS = 250;
const textarea = document.getElementById("messageBox");
const charCount = document.getElementById("charCount");

textarea.addEventListener("input", function () {
  const currentLength = this.value.length;

  // Update counter display
  charCount.textContent = currentLength;

  // Calculate percentage of max capacity
  const percentage = (currentLength / MAX_CHARS) * 100;

  // Remove all styling classes
  charCount.classList.remove("warning", "danger");
  textarea.classList.remove("max-reached");

  // Apply styling based on percentage
  if (percentage >= 100) {
    // At maximum capacity
    charCount.classList.add("danger"); // Red text
    textarea.classList.add("max-reached"); // Red border
  } else if (percentage >= 70) {
    // Warning zone (70-99%)
    charCount.classList.add("warning"); // Orange text
  }
  // Below 70% - default styling (no classes added)
});
