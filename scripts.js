document.addEventListener("DOMContentLoaded", () => {
  // --- Завдання 1: Текст, що самодрукується (Головна сторінка) ---
  const typingTextElement = document.getElementById("typing-text");
  if (typingTextElement) {
    const text =
      "Вітаємо! У святкові дні ми працюємо за зміненим графіком. Будь ласка, уточнюйте години роботи у наших консультантів.";
    let index = 0;

    function type() {
      if (index < text.length) {
        typingTextElement.textContent += text.charAt(index);
        index++;
        setTimeout(type, 50); // Швидкість друкування
      }
    }
    type();
  }

  // --- Завдання 2: Карусель зображень (Сторінка послуг) ---
  const carousel = document.querySelector(".carousel");
  if (carousel) {
    const slider = document.querySelector(".carousel-slider");
    const items = document.querySelectorAll(".carousel-item");
    const prevBtn = document.querySelector(".carousel-prev");
    const nextBtn = document.querySelector(".carousel-next");
    let currentIndex = 0;
    const totalItems = items.length;

    function updateCarousel() {
      const offset = -currentIndex * 100;
      slider.style.transform = `translateX(${offset}%)`;
    }

    nextBtn.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % totalItems;
      updateCarousel();
    });

    prevBtn.addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + totalItems) % totalItems;
      updateCarousel();
    });
  }

  // --- Завдання 3: Модальне вікно при фокусуванні (Сторінка послуг) ---
  const serviceItems = document.querySelectorAll(".service-item");
  const modal = document.getElementById("service-modal");
  const closeModal = document.querySelector(".modal-close");

  if (modal && serviceItems.length > 0) {
    let focusTimer;

    serviceItems.forEach((item) => {
      item.addEventListener("mouseenter", () => {
        focusTimer = setTimeout(() => {
          modal.style.display = "flex"; // Показуємо модальне вікно
        }, 40000); // 40 секунд
      });

      item.addEventListener("mouseleave", () => {
        clearTimeout(focusTimer); // Скасовуємо таймер, якщо курсор пішов
      });
    });

    closeModal.addEventListener("click", () => {
      modal.style.display = "none";
    });

    // Закриття модального вікна при кліку поза ним
    window.addEventListener("click", (event) => {
      if (event.target === modal) {
        modal.style.display = "none";
      }
    });
  }

  // --- Завдання 4: Підказка (Tooltip) для поля "Детально" (Сторінка зворотного зв'язку) ---
  const detailsTextarea = document.getElementById("details");
  const tooltip = document.getElementById("details-tooltip");

  if (detailsTextarea && tooltip) {
    detailsTextarea.addEventListener("mouseover", () => {
      tooltip.style.visibility = "visible";
      tooltip.style.opacity = "1";
    });

    detailsTextarea.addEventListener("mouseout", () => {
      tooltip.style.visibility = "hidden";
      tooltip.style.opacity = "0";
    });
  }

  // --- Завдання 5: Зміна теми залежно від часу (Головна сторінка) ---
  const currentHour = new Date().getHours();
  // Перевіряємо, чи є ми на головній сторінці, щоб не застосовувати на інших
  if (document.body.classList.contains("home-page")) {
    if (currentHour < 6 || currentHour >= 21) {
      document.body.classList.add("night-theme");
    }
  }
});