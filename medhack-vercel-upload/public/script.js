const pages = [...document.querySelectorAll(".page")];
const pageCounter = document.querySelector("#pageCounter");
const pageTitle = document.querySelector("#pageTitle");
const thumbnailStrip = document.querySelector(".thumbnail-strip");
const nextButtons = [...document.querySelectorAll("[data-next]")];
const prevButtons = [...document.querySelectorAll("[data-prev]")];
const modal = document.querySelector("#registerModal");

let currentPage = 0;
let isTurning = false;

function buildThumbnails() {
  pages.forEach((page, index) => {
    const button = document.createElement("button");
    const image = page.querySelector("img");

    button.className = "thumb";
    button.type = "button";
    button.setAttribute("aria-label", `Open page ${index + 1}: ${page.dataset.title}`);
    button.innerHTML = `<img src="${image.src}" alt="" /><span>${String(index + 1).padStart(2, "0")}</span>`;
    button.addEventListener("click", () => goToPage(index));
    thumbnailStrip.append(button);
  });
}

function updateReader(previousPage = currentPage, direction = "none") {
  pages.forEach((page, index) => {
    page.classList.remove("current", "next", "prev", "turning-forward", "turning-back");
    page.setAttribute("aria-hidden", "true");

    if (index === currentPage) {
      page.classList.add("current");
      page.setAttribute("aria-hidden", "false");
    } else if (index === currentPage + 1) {
      page.classList.add("next");
    } else if (index === currentPage - 1) {
      page.classList.add("prev");
    }
  });

  if (direction === "forward" && pages[previousPage]) {
    pages[previousPage].classList.add("turning-forward");
  }

  if (direction === "back" && pages[previousPage]) {
    pages[previousPage].classList.add("turning-back");
  }

  pageCounter.textContent = `Page ${currentPage + 1} / ${pages.length}`;
  pageTitle.textContent = pages[currentPage].dataset.title;

  nextButtons.forEach((button) => {
    button.disabled = currentPage === pages.length - 1;
  });
  prevButtons.forEach((button) => {
    button.disabled = currentPage === 0;
  });

  document.querySelectorAll(".thumb").forEach((thumb, index) => {
    thumb.classList.toggle("active", index === currentPage);
    thumb.setAttribute("aria-current", index === currentPage ? "page" : "false");
  });

  window.setTimeout(() => {
    pages.forEach((page) => page.classList.remove("turning-forward", "turning-back"));
    isTurning = false;
  }, 740);
}

function goToPage(index) {
  if (isTurning || index === currentPage || index < 0 || index >= pages.length) {
    return;
  }

  isTurning = true;
  const previousPage = currentPage;
  const direction = index > currentPage ? "forward" : "back";
  currentPage = index;
  updateReader(previousPage, direction);
}

function nextPage() {
  goToPage(currentPage + 1);
}

function prevPage() {
  goToPage(currentPage - 1);
}

nextButtons.forEach((button) => button.addEventListener("click", nextPage));
prevButtons.forEach((button) => button.addEventListener("click", prevPage));

document.addEventListener("keydown", (event) => {
  if (modal.open) {
    return;
  }

  if (event.key === "ArrowRight" || event.key === " ") {
    event.preventDefault();
    nextPage();
  }

  if (event.key === "ArrowLeft") {
    event.preventDefault();
    prevPage();
  }
});

document.querySelectorAll("button").forEach((button) => {
  button.addEventListener("pointerenter", () => button.classList.add("is-hovered"));
  button.addEventListener("pointerleave", () => button.classList.remove("is-hovered"));
});

document.querySelectorAll("[data-open-register]").forEach((button) => {
  button.addEventListener("click", () => {
    if (typeof modal.showModal === "function") {
      modal.showModal();
      return;
    }

    window.location.hash = "top";
  });
});

modal.addEventListener("click", (event) => {
  const modalBox = modal.querySelector("form").getBoundingClientRect();
  const clickedOutside =
    event.clientX < modalBox.left ||
    event.clientX > modalBox.right ||
    event.clientY < modalBox.top ||
    event.clientY > modalBox.bottom;

  if (clickedOutside) {
    modal.close();
  }
});

buildThumbnails();
updateReader();
