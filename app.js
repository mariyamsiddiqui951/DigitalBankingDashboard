// High Fidelity Dummy Data Matrix
const transactionsData = [
    { id: 1, merchant: "Apple Store", category: "Technology", amount: -1299.00, date: "Today, 2:45 PM", icon: "laptop", color: "text-accentPurple" },
    { id: 2, merchant: "Salary Bonus", category: "Corporate", amount: 4250.00, date: "Yesterday", icon: "arrow-down-left", color: "text-accentGreen" },
    { id: 3, merchant: "Whole Foods", category: "Groceries", amount: -142.30, date: "Jun 18, 2026", icon: "shopping-bag", color: "text-accentBlue" },
    { id: 4, merchant: "Netflix Inc", category: "Entertainment", amount: -19.99, date: "Jun 15, 2026", icon: "tv", color: "text-accentPurple" },
    { id: 5, merchant: "Uber Rides", category: "Transport", amount: -34.50, date: "Jun 14, 2026", icon: "car", color: "text-amber-400" }
];

let selectedRecipientName = "";
let transferAmount = "0";

// Handle Initialization Setup
document.addEventListener("DOMContentLoaded", () => {
    lucide.createIcons();
    renderTransactions();
});

// Tab/Screen Switching Management Interface
function switchTab(screenId) {
    // Hide all dynamic screens completely
    document.querySelectorAll('.app-screen').forEach(screen => {
        screen.classList.add('hidden');
    });
    
    // Unhide target choice container
    const targetScreen = document.getElementById(`screen-${screenId}`);
    if (targetScreen) targetScreen.classList.remove('hidden');

    // Manage bottom active structural highlights
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    const activeNav = document.getElementById(`nav-${screenId}`);
    if (activeNav) activeNav.classList.add('active');
}

// Generate high fidelity visual layout transaction feeds dynamically
function renderTransactions() {
    const homeList = document.getElementById('home-transactions-list');
    const fullList = document.getElementById('full-transactions-list');
    
    if (!homeList || !fullList) return;

    let homeHtml = "";
    let fullHtml = "";

    transactionsData.forEach((tx, idx) => {
        const isPositive = tx.amount > 0;
        const displayAmt = (isPositive ? "+" : "") + tx.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
        const amtClass = isPositive ? "text-accentGreen" : "text-gray-200";

        const template = `
            <div class="flex justify-between items-center p-3.5 bg-cardBg border border-white/5 rounded-2xl glassmorphism transition active:bg-slate-800/50 cursor-pointer">
                <div class="flex items-center space-x-3.5">
                    <div class="w-9 h-9 rounded-xl bg-slate-900/80 flex items-center justify-center ${tx.color}">
                        <i data-lucide="${tx.icon}" class="w-4 h-4"></i>
                    </div>
                    <div>
                        <h4 class="text-xs font-semibold text-gray-200">${tx.merchant}</h4>
                        <p class="text-[10px] text-gray-400 mt-0.5">${tx.date} • ${tx.category}</p>
                    </div>
                </div>
                <span class="text-xs font-bold ${amtClass}">${displayAmt}</span>
            </div>
        `;

        if (idx < 3) homeHtml += template;
        fullHtml += template;
    });

    homeList.innerHTML = homeHtml;
    fullList.innerHTML = fullHtml;
    
    // Re-trigger icon constructor processing
    lucide.createIcons();
}

// Open Overlay Send Flow Control
function openTransferModal() {
    const modal = document.getElementById('transfer-modal');
    modal.classList.remove('hidden');
    // Frame slide setup delay logic trigger
    setTimeout(() => {
        modal.classList.remove('translate-y-full');
    }, 10);
}

function closeTransferModal() {
    const modal = document.getElementById('transfer-modal');
    modal.classList.add('translate-y-full');
    setTimeout(() => {
        modal.classList.add('hidden');
        // Clear variables back to default safe conditions
        document.getElementById('modal-step-input').classList.remove('hidden');
        document.getElementById('modal-step-success').classList.add('hidden');
        transferAmount = "0";
        updatePinpadDisplay();
    }, 300);
}

// Transfer UI workflow processes
function selectRecipient(name) {
    selectedRecipientName = name;
    document.getElementById('target-name').innerText = `Sending to ${name}`;
}

function pressKey(key) {
    if (key === 'del') {
        transferAmount = transferAmount.slice(0, -1);
        if (transferAmount === "" || transferAmount === "-") transferAmount = "0";
    } else {
        if (transferAmount === "0" && key !== '.') {
            transferAmount = key;
        } else {
            // Prevent double decimal issues
            if (key === '.' && transferAmount.includes('.')) return;
            transferAmount += key;
        }
    }
    updatePinpadDisplay();
}

function updatePinpadDisplay() {
    document.getElementById('transfer-amount-display').innerText = transferAmount;
}

function executeTransfer() {
    if (transferAmount === "0" || selectedRecipientName === "") {
        alert("Please ensure valid recipient contact selection and amount values are verified.");
        return;
    }
    
    // Inject freshly minted record layout updates to data array state
    transactionsData.unshift({
        id: Date.now(),
        merchant: selectedRecipientName,
        category: "Transfer out",
        amount: -parseFloat(transferAmount),
        date: "Just now",
        icon: "arrow-up-right",
        color: "text-accentBlue"
    });

    // Toggle process steps sequence layouts interface windows
    document.getElementById('modal-step-input').classList.add('hidden');
    document.getElementById('modal-step-success').classList.remove('hidden');
    
    // Refresh interfaces layout views
    renderTransactions();
}

// Toggle Freeze Configuration States UI indicator values visually
function toggleFreeze() {
    const btn = document.getElementById('btn-freeze');
    const isFrozen = btn.classList.contains('bg-amber-500/20');
    
    if (!isFrozen) {
        btn.classList.remove('bg-cardBg');
        btn.classList.add('bg-amber-500/20', 'border-amber-500/30');
        btn.querySelector('span').innerText = "Card Frozen";
    } else {
        btn.classList.add('bg-cardBg');
        btn.classList.remove('bg-amber-500/20', 'border-amber-500/30');
        btn.querySelector('span').innerText = "Freeze Card";
    }
}