### **What You Can Debug**

#### **1. Current Values**

- See live values of all **signals** in your application.
- Example: Check if `firstName` and `lastName` signals are updating correctly when you click the update buttons.

#### **2. Dependency Graph**

- Understand how **computed signals** depend on primitive signals.
- Example: `fullName` depends on `firstName` and `lastName`. DevTools shows this relationship visually.

#### **3. Effects**

- Track **side effects** triggered by signal changes.
- Example: When `firstName` changes, your logging effect runs — DevTools shows the update path.

#### **4. Change Detection**

- Identify which **components** re-render when a signal changes.
- Helps in **performance tuning** by showing unnecessary re-renders.

---

### **How the Debugging Works**

1. **Run your app in dev mode** with:

   ```bash
   ng serve
   ```

2. **Open Angular DevTools** → **Signals tab**.
3. **Trigger actions**:

   - Type a name and click **Update**.
   - Observe the signal values updating in real-time.

4. **Trace dependencies**:

   - Click on `fullName` to see its dependency on `firstName` and `lastName`.

5. **Validate effects**:

   - If you added an effect (e.g., logging full name), you’ll see that the effect re-runs when dependent signals change.

---

### **Why Debugging Signals Is Useful**

- Detect **incorrect state updates** or mutations.
- Ensure **computed signals** derive values correctly.
- Optimize performance by catching **unnecessary recomputations** or **re-renders**.
- Speeds up **troubleshooting complex reactive flows** without adding manual console logs everywhere.
