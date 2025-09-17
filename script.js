      function toggleMobileMenu() {
        const navMenu = document.querySelector(".nav-menu");
        navMenu.classList.toggle("active");
      }

      function scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        const headerHeight = document.querySelector(".header").offsetHeight;
        const sectionTop = section.offsetTop - headerHeight;

        window.scrollTo({
          top: sectionTop,
          behavior: "smooth",
        });

        document.querySelector(".nav-menu").classList.remove("active");
      }

      window.addEventListener("scroll", function () {
        const header = document.querySelector(".header");
        if (window.scrollY > 100) {
          header.style.background = "rgba(0, 0, 0, 0.95)";
        } else {
          header.style.background = "rgba(0, 0, 0, 0.9)";
        }
      });

      function openTicketModal(venue, date) {
        const modalBody = document.getElementById("modalBody");
        modalBody.innerHTML = `
                <h2>🎫 Замовлення квитка</h2>
                <p style="margin: 20px 0;"><strong>Концерт:</strong> ${venue}</p>
                <p style="margin: 20px 0;"><strong>Дата:</strong> ${date}</p>
                <p style="margin: 20px 0;">Для замовлення квитків зв'яжіться з нами:</p>
                <p style="margin: 20px 0;"><strong>📧 Email:</strong> booking@grimtagrim.ua</p>
                <p style="margin: 20px 0;"><strong>📞 Телефон:</strong> +38 (099) 123-45-67</p>
                <button class="cta-button" onclick="closeModal()" style="margin-top: 20px;">Зрозуміло</button>
            `;
        document.getElementById("modal").style.display = "block";
      }

      function openSocialModal(platform) {
        const modalBody = document.getElementById("modalBody");
        modalBody.innerHTML = `
                <h2>📱 ${platform}</h2>
                <p style="margin: 20px 0;">Слідкуйте за нами в ${platform} для останніх новин та закулісся!</p>
                <p style="margin: 20px 0;">🔗 @grimtagrim</p>
                <button class="cta-button" onclick="closeModal()" style="margin-top: 20px;">Закрити</button>
            `;
        document.getElementById("modal").style.display = "block";
      }

      function openMusicModal(platform) {
        const modalBody = document.getElementById("modalBody");
        modalBody.innerHTML = `
                <h2>🎵 ${platform}</h2>
                <p style="margin: 20px 0;">Слухайте наші треки на ${platform}!</p>
                <p style="margin: 20px 0;">🎧 Грим та Грім</p>
                <button class="cta-button" onclick="closeModal()" style="margin-top: 20px;">Закрити</button>
            `;
        document.getElementById("modal").style.display = "block";
      }

      function closeModal() {
        document.getElementById("modal").style.display = "none";
      }

      window.onclick = function (event) {
        const modal = document.getElementById("modal");
        if (event.target == modal) {
          closeModal();
        }
      };

      function validateField(fieldId, errorId, validationFn, errorMessage) {
        const field = document.getElementById(fieldId);
        const error = document.getElementById(errorId);

        if (!validationFn(field.value)) {
          error.textContent = errorMessage;
          error.style.display = "block";
          field.style.borderColor = "#e74c3c";
          return false;
        } else {
          error.style.display = "none";
          field.style.borderColor = "rgba(255,255,255,0.2)";
          return true;
        }
      }

      function validateName(name) {
        return name.trim().length >= 2;
      }

      function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
      }

      function validateMessage(message) {
        return message.trim().length >= 10;
      }

      // Real-time validation
      document.getElementById("name").addEventListener("blur", function () {
        validateField(
          "name",
          "nameError",
          validateName,
          "Ім'я має містити принаймні 2 символи"
        );
      });

      document.getElementById("email").addEventListener("blur", function () {
        validateField(
          "email",
          "emailError",
          validateEmail,
          "Будь ласка, введіть коректний email"
        );
      });

      document.getElementById("message").addEventListener("blur", function () {
        validateField(
          "message",
          "messageError",
          validateMessage,
          "Повідомлення має містити принаймні 10 символів"
        );
      });

      // Form 
      async function submitForm(event) {
        event.preventDefault();

        const submitBtn = document.getElementById("submitBtn");
        const form = document.getElementById("contactForm");
        const nameValid = validateField(
          "name",
          "nameError",
          validateName,
          "Ім'я має містити принаймні 2 символи"
        );
        const emailValid = validateField(
          "email",
          "emailError",
          validateEmail,
          "Будь ласка, введіть коректний email"
        );
        const messageValid = validateField(
          "message",
          "messageError",
          validateMessage,
          "Повідомлення має містити принаймні 10 символів"
        );

        if (!nameValid || !emailValid || !messageValid) {
          return;
        }

        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner"></span> Відправляється...';
        form.classList.add("loading");

        await new Promise((resolve) => setTimeout(resolve, 2000));

        const formData = new FormData(form);
        const params = new URLSearchParams();

        for (let [key, value] of formData.entries()) {
          params.append(key, value);
        }

        try {
          const url = `https://example.com/contact?${params.toString()}`;
          console.log("Form would be submitted to:", url);

          const modalBody = document.getElementById("modalBody");
          modalBody.innerHTML = `
                    <h2>✅ Дякуємо!</h2>
                    <p style="margin: 20px 0;">Ваше повідомлення успішно відправлено.</p>
                    <p style="margin: 20px 0;">Ми зв'яжемося з вами найближчим часом!</p>
                    <button class="cta-button" onclick="closeModal()" style="margin-top: 20px;">Закрити</button>
                `;
          document.getElementById("modal").style.display = "block";

          // Reset form
          form.reset();
        } catch (error) {
          const modalBody = document.getElementById("modalBody");
          modalBody.innerHTML = `
                    <h2>❌ Помилка</h2>
                    <p style="margin: 20px 0;">Виникла помилка при відправці повідомлення.</p>
                    <p style="margin: 20px 0;">Спробуйте ще раз або зв'яжіться з нами напряму.</p>
                    <button class="cta-button" onclick="closeModal()" style="margin-top: 20px;">Закрити</button>
                `;
          document.getElementById("modal").style.display = "block";
        } finally {
          submitBtn.disabled = false;
          submitBtn.innerHTML = "Відправити";
          form.classList.remove("loading");
        }
      }

      const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-in-up");
          }
        });
      }, observerOptions);

      document.addEventListener("DOMContentLoaded", function () {
        const animateElements = document.querySelectorAll(
          ".concerts, .band-members, .history, .contact"
        );
        animateElements.forEach((el) => observer.observe(el));

        const images = ["concerts", "band", "history"];
        images.forEach((img) => {
          const link = document.createElement("link");
          link.rel = "preload";
          link.as = "image";
          link.href = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect fill="%23333" width="400" height="300"/></svg>`;
          document.head.appendChild(link);
        });
      });

      window.addEventListener("load", function () {
        document.body.style.opacity = "1";
      });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          closeModal();
          document.querySelector(".nav-menu").classList.remove("active");
        }
      });

      if ("serviceWorker" in navigator) {
        window.addEventListener("load", function () {
          console.log("Service Worker supported");
        });
      }