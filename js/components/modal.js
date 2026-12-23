// ===================================
// THE BLUEPRINT
// Modal Component
// ===================================

const BlueprintModal = {
  open(content) {
    const modal = document.getElementById("blueprint-modal");
    if (!modal) return;

    modal.innerHTML = `
      <div class="modal-overlay">
        <div class="modal-content">
          <button class="modal-close" aria-label="Close">&times;</button>
          ${content}
        </div>
      </div>
    `;

    modal.hidden = false;

    modal.querySelector(".modal-close").addEventListener("click", () => {
      this.close();
    });
  },

  close() {
    const modal = document.getElementById("blueprint-modal");
    if (!modal) return;

    modal.hidden = true;
    modal.innerHTML = "";
  }
};
