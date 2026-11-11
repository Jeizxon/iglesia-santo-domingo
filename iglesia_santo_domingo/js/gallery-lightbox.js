/**
 * ============================================================================
 * GALERÍA Y MODAL LIGHTBOX ACCESIBLE — IGLESIA DE SANTO DOMINGO DE TUNJA
 * Archivo: js/gallery-lightbox.js
 * Propósito: Ampliación y cierre accesible de fotografías mediante <dialog>,
 *            restauración de foco al elemento disparador y filtrado por
 *            categoría documental con soporte de estado vacío.
 * ============================================================================
 */

(function () {
  "use strict";

  function initGalleryAndLightbox() {
    var modal = document.getElementById("galeria-lightbox");
    var triggers = document.querySelectorAll("[data-lightbox-trigger]");
    var closeBtn = document.querySelector("[data-lightbox-close]");
    var modalImg = document.getElementById("lightbox-imagen");
    var modalTitle = document.getElementById("lightbox-titulo");
    var modalDesc = document.getElementById("lightbox-descripcion");
    var modalCredit = document.getElementById("lightbox-credito");
    var modalCounter = document.getElementById("lightbox-contador");
    var lastFocusedTrigger = null;

    if (modal && triggers.length > 0) {
      triggers.forEach(function (trigger, index) {
        trigger.addEventListener("click", function () {
          lastFocusedTrigger = trigger;

          var src = trigger.getAttribute("data-full-src") || "";
          var alt = trigger.getAttribute("data-alt") || "";
          var title = trigger.getAttribute("data-title") || "";
          var desc = trigger.getAttribute("data-desc") || "";
          var credit = trigger.getAttribute("data-credit") || "";

          if (modalImg) {
            modalImg.src = src;
            modalImg.alt = alt;
          }
          if (modalTitle) {
            modalTitle.textContent = title;
          }
          if (modalDesc) {
            modalDesc.textContent = desc;
          }
          if (modalCredit) {
            modalCredit.textContent = credit;
          }
          if (modalCounter) {
            modalCounter.textContent =
              "Lámina " + (index + 1) + " de " + triggers.length;
          }

          if (typeof modal.showModal === "function") {
            modal.showModal();
          } else {
            modal.setAttribute("open", "open");
          }

          if (closeBtn) {
            closeBtn.focus();
          }
        });
      });

      function closeLightbox() {
        if (typeof modal.close === "function" && modal.open) {
          modal.close();
        } else {
          modal.removeAttribute("open");
        }
        if (lastFocusedTrigger) {
          lastFocusedTrigger.focus();
        }
      }

      if (closeBtn) {
        closeBtn.addEventListener("click", closeLightbox);
      }

      /* Cierre al tocar o hacer clic sobre el telón de fondo (backdrop) */
      modal.addEventListener("click", function (event) {
        if (event.target === modal) {
          closeLightbox();
        }
      });

      /* Restaurar foco cuando se cierra con tecla Escape nativa de <dialog> */
      modal.addEventListener("close", function () {
        if (lastFocusedTrigger) {
          lastFocusedTrigger.focus();
        }
      });
    }

    /* Filtrado documental por categoría en Galería */
    var filterButtons = document.querySelectorAll("[data-gallery-filter]");
    var galleryCards = document.querySelectorAll("[data-gallery-category]");
    var emptyState = document.getElementById("galeria-estado-vacio");

    if (filterButtons.length > 0 && galleryCards.length > 0) {
      filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
          var category = button.getAttribute("data-gallery-filter");
          var visibleCount = 0;

          filterButtons.forEach(function (btn) {
            var isCurrent = btn === button;
            btn.setAttribute("aria-pressed", isCurrent ? "true" : "false");
          });

          galleryCards.forEach(function (card) {
            var cardCat = card.getAttribute("data-gallery-category");
            var matches = category === "todas" || cardCat === category;
            if (matches) {
              card.removeAttribute("hidden");
              visibleCount += 1;
            } else {
              card.setAttribute("hidden", "hidden");
            }
          });

          if (emptyState) {
            if (visibleCount === 0) {
              emptyState.removeAttribute("hidden");
            } else {
              emptyState.setAttribute("hidden", "hidden");
            }
          }
        });
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGalleryAndLightbox);
  } else {
    initGalleryAndLightbox();
  }
})();
