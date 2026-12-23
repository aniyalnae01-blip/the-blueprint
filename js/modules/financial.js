// ===================================
// THE BLUEPRINT
// Financial Freedom Module
// ===================================

const FinancialModule = {
  transactions: [],
  savingsGoals: [],
  monthlyBudget: {},

  addTransaction({
    type,
    amount,
    category,
    description = "",
    date = new Date().toISOString().slice(0, 10)
  }) {
    if (!["income", "expense"].includes(type)) {
      throw new Error("Transaction must be income or expense.");
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error("Enter a valid amount.");
    }

    const transaction = {
      id: crypto.randomUUID(),
      type,
      amount,
      category,
      description,
      date
    };

    this.transactions.push(transaction);
    return transaction;
  },

  addSavingsGoal(name, targetAmount) {
    const goal = {
      id: crypto.randomUUID(),
      name,
      targetAmount,
      savedAmount: 0
    };

    this.savingsGoals.push(goal);
    return goal;
  },

  addSavings(id, amount) {
    const goal = this.savingsGoals.find(item => item.id === id);

    if (goal && Number.isFinite(amount) && amount > 0) {
      goal.savedAmount += amount;
    }
  },

  getBalance() {
    return this.transactions.reduce((total, item) => {
      return total + (
        item.type === "income" ? item.amount : -item.amount
      );
    }, 0);
  },

  getSavingsProgress(id) {
    const goal = this.savingsGoals.find(item => item.id === id);

    if (!goal || goal.targetAmount <= 0) return 0;

    return Math.min(
      100,
      Math.round((goal.savedAmount / goal.targetAmount) * 100)
    );
  }
};
