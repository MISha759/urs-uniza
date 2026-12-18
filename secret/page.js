const gate = document.querySelector(".gate");
const form = gate.querySelector("form");
const input = form.querySelector("input");
const error = document.querySelector("#error");
const story = document.querySelector("article");

input.addEventListener("input", () => {
  error.textContent = "";
  input.removeAttribute("aria-invalid");
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (gate.inert) return;

  const code = input.value.trim().normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  if (code !== "kluc") {
    error.textContent = "Nesprávny kód. Skús ešte raz.";
    input.setAttribute("aria-invalid", "true");
    input.focus();
    input.select();
    return;
  }

  input.blur();
  input.value = "";
  gate.inert = true;
  gate.classList.add("leaving");
  await Promise.allSettled(gate.getAnimations().map(animation => animation.finished));
  gate.hidden = true;
  story.hidden = false;
  story.firstElementChild.scrollIntoView({ block: "center" });
  story.querySelector("p").focus({ preventScroll: true });

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.closest("section").classList.toggle("in-view", entry.isIntersecting);
    }
  }, { rootMargin: "-20% 0px -20% 0px" });
  story.querySelectorAll("p").forEach(sentence => observer.observe(sentence));
});
