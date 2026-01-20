const stories = {
  scary: {
    title: "The Whispering Shadow",
    text: "At midnight, Anya heard her name whispered from the empty hallway. When she turned, the shadow smiled back."
  },
  funny: {
    title: "The Banana Hero",
    text: "Raju slipped on a banana peel, accidentally saved the city, and became famous for falling daily."
  },
  adventure: {
    title: "The Lost Map",
    text: "A torn map led Aryan through jungles and rivers, revealing courage stronger than treasure."
  }
};

const buttons = document.querySelectorAll(".story-btn");
const titleEl = document.getElementById("story-title");
const textEl = document.getElementById("story-text");

// 🔹 Typewriter effect
function typeWriter(text) {
  textEl.textContent = "";
  let index = 0;

  const interval = setInterval(() => {
    textEl.textContent += text[index];
    index++;
    if (index === text.length) clearInterval(interval);
  }, 30);
}

// 🔹 Button click logic
buttons.forEach(button => {
  button.addEventListener("click", () => {

    // Remove active class from all
    buttons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const type = button.dataset.type;

    // Update title instantly
    titleEl.textContent = stories[type].title;

    // Type story text
    typeWriter(stories[type].text);
  });
});
