// ===================================
// THE BLUEPRINT
// Application Router
// ===================================

const BlueprintRouter = {
  currentPage: "dashboard",

  navigate(page) {
    this.currentPage = page;
    console.log("Navigating to:", page);
  }
};
