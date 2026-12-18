// =====================================================
// WAREHOUSE INVENTORY
// MAIN JAVASCRIPT
// =====================================================


// =====================================================
// SUPABASE CONNECTION
// =====================================================

const SUPABASE_URL = "https://pdimzqvbpkveamakzcqe.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_snnK5c2-d4BtTVr_-IiLkw_H-OgTKOT";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);


// =====================================================
// GLOBAL VARIABLES
// =====================================================

let masterItems = [];
let selectedItem = null;

let pendingInventory = [];
let currentSummaryData = [];
let currentOutboundAnalyticsData = [];
let currentInventoryData = [];
let currentUserRole = "admin";

const WAREHOUSE_LOCATIONS = ["WMECOM", "WMLAZ", "WMSHOP", "WMAIN", "WMBBD", "WMB2B", "WMPBBD", "OTHER"];


// =====================================================
// DOM ELEMENTS
// =====================================================

const loginSection = document.getElementById("loginSection");
const appSection = document.getElementById("appSection");

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");

const loginMessage = document.getElementById("loginMessage");
const userEmail = document.getElementById("userEmail");
const userRoleBadge = document.getElementById("userRoleBadge");

// Edit Inventory
const editInventoryModal = document.getElementById("editInventoryModal");
const editInventoryId = document.getElementById("editInventoryId");
const editItemCode = document.getElementById("editItemCode");
const editItemDescription = document.getElementById("editItemDescription");
const editWarehouse = document.getElementById("editWarehouse");
const editBin = document.getElementById("editBin");
const editExpiry = document.getElementById("editExpiry");
const editQuantity = document.getElementById("editQuantity");
const editInventoryMessage = document.getElementById("editInventoryMessage");
const saveEditInventoryBtn = document.getElementById("saveEditInventoryBtn");
const closeEditModalBtn = document.getElementById("closeEditModalBtn");
const editTransferQuantity = document.getElementById("editTransferQuantity");
const editTransferToWarehouse = document.getElementById("editTransferToWarehouse");
const editTransferToBin = document.getElementById("editTransferToBin");
const editTransferToBinSuggestions = document.getElementById("editTransferToBinSuggestions");
const editTransferBinHint = document.getElementById("editTransferBinHint");
const editTransferReference = document.getElementById("editTransferReference");
const editTransferStockBtn = document.getElementById("editTransferStockBtn");
const editTransferMessage = document.getElementById("editTransferMessage");


// Beginning Inventory
const itemSearch = document.getElementById("itemSearch");
const itemSuggestions = document.getElementById("itemSuggestions");

const itemCode = document.getElementById("itemCode");
const itemDescription = document.getElementById("itemDescription");
const category = document.getElementById("category");

const warehouse = document.getElementById("warehouse");

const binLocation = document.getElementById("binLocation");
const binSuggestions = document.getElementById("binSuggestions");

const expiryDate = document.getElementById("expiryDate");
const quantity = document.getElementById("quantity");
const batchNumber = document.getElementById("batchNumber");
const editBatchNumber = document.getElementById("editBatchNumber");

const addInventoryRowBtn =
    document.getElementById("addInventoryRowBtn");

const saveInventoryBtn =
    document.getElementById("saveInventoryBtn");

const clearFormBtn =
    document.getElementById("clearFormBtn");

const inventoryMessage =
    document.getElementById("inventoryMessage");

const pendingInventoryTableBody =
    document.getElementById("pendingInventoryTableBody");


// Masterlist
const masterlistFile =
    document.getElementById("masterlistFile");

const uploadMasterlistBtn =
    document.getElementById("uploadMasterlistBtn");

const masterlistMessage =
    document.getElementById("masterlistMessage");

const masterlistTableBody =
    document.getElementById("masterlistTableBody");
const masterlistSearch = document.getElementById("masterlistSearch");
const masterlistSearchCount = document.getElementById("masterlistSearchCount");


// Current Inventory
const inventoryTableBody =
    document.getElementById("inventoryTableBody");

const refreshInventoryBtn =
    document.getElementById("refreshInventoryBtn");

const downloadInventoryBtn =
    document.getElementById("downloadInventoryBtn");

const inventoryLocationFilter =
    document.getElementById("inventoryLocationFilter");

const inventorySearch =
    document.getElementById("inventorySearch");

const inventoryFilterMessage =
    document.getElementById("inventoryFilterMessage");

const resetInventoryBtn =
    document.getElementById("resetInventoryBtn");

// Product photos in Supabase Storage
const PRODUCT_PHOTO_BUCKET = "NCCI Product Pictures";
const PRODUCT_PHOTO_FOLDER = "NCCI Product Pictures";
const productPhotoModal = document.getElementById("productPhotoModal");
const productPhotoTitle = document.getElementById("productPhotoTitle");
const productPhotoCode = document.getElementById("productPhotoCode");
const productPhotoMessage = document.getElementById("productPhotoMessage");
const productPhotoImage = document.getElementById("productPhotoImage");
const closeProductPhotoBtn = document.getElementById("closeProductPhotoBtn");


// Summary
const summaryTableBody =
    document.getElementById("summaryTableBody");

const summaryWarehouse =
    document.getElementById("summaryWarehouse");

const refreshSummaryBtn =
    document.getElementById("refreshSummaryBtn");

const resetSummaryBtn =
    document.getElementById("resetSummaryBtn");
const downloadSummaryBtn = document.getElementById("downloadSummaryBtn");
const downloadAgingReportBtn = document.getElementById("downloadAgingReportBtn");


// Outbound Upload

const outboundFile =
    document.getElementById("outboundFile");

const previewOutboundBtn =
    document.getElementById("previewOutboundBtn");

const outboundTableBody =
    document.getElementById("outboundTableBody");

const processOutboundBtn =
    document.getElementById("processOutboundBtn");
    const cancelOutboundBtn =
    document.getElementById("cancelOutboundBtn");

const outboundMessage =
    document.getElementById("outboundMessage");

// Inbound Upload
const inboundFile = document.getElementById("inboundFile");
const previewInboundBtn = document.getElementById("previewInboundBtn");
const inboundTableBody = document.getElementById("inboundTableBody");
const processInboundBtn = document.getElementById("processInboundBtn");
const inboundMessage = document.getElementById("inboundMessage");
let pendingInbound = [];
let inboundUploadInitialized = false;
  

    let pendingOutbound = [];

    let outboundUploadInitialized = false;

// Stock Transfer
let transferInventory = [];
const transferFromWarehouse = document.getElementById("transferFromWarehouse");
const transferFromBin = document.getElementById("transferFromBin");
const transferFromBinSuggestions = document.getElementById("transferFromBinSuggestions");
const transferItemSearch = document.getElementById("transferItemSearch");
const transferItemSuggestions = document.getElementById("transferItemSuggestions");
const transferItemCode = document.getElementById("transferItemCode");
const transferItemDescription = document.getElementById("transferItemDescription");
const transferExpiry = document.getElementById("transferExpiry");
const transferBatchNumber = document.getElementById("transferBatchNumber");
const transferAvailable = document.getElementById("transferAvailable");
const transferToWarehouse = document.getElementById("transferToWarehouse");
const transferToBin = document.getElementById("transferToBin");
const transferToBinSuggestions = document.getElementById("transferToBinSuggestions");
const transferQuantity = document.getElementById("transferQuantity");
const transferReference = document.getElementById("transferReference");
const transferStockBtn = document.getElementById("transferStockBtn");
const transferMessage = document.getElementById("transferMessage");
const transferResult = document.getElementById("transferResult");


// =====================================================
// HYBRID PREMIUM THEME (LIGHT / DARK)
// =====================================================

function setupThemeToggle() {
    const root = document.documentElement;
    const button = document.getElementById("themeToggleBtn");
    if (!button) return;

    let savedTheme = "light";
    try {
        savedTheme = localStorage.getItem("warehouseTheme") || "light";
    } catch (error) {
        // The theme toggle still works if browser storage is unavailable.
    }

    function applyTheme(theme, save = false) {
        const dark = theme === "dark";
        root.setAttribute("data-theme", dark ? "dark" : "light");
        button.textContent = dark ? "☀️ Light Mode" : "🌙 Dark Mode";
        button.setAttribute("aria-pressed", String(dark));
        button.setAttribute("aria-label", dark ? "Switch to Light Mode" : "Switch to Dark Mode");

        if (save) {
            try {
                localStorage.setItem("warehouseTheme", dark ? "dark" : "light");
            } catch (error) {
                // Ignore storage restrictions; theme is applied for this session.
            }
        }
    }

    applyTheme(savedTheme === "dark" ? "dark" : "light");
    button.addEventListener("click", () => {
        const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(nextTheme, true);
    });
}


// =====================================================
// INITIALIZATION
// =====================================================

document.addEventListener("DOMContentLoaded", async () => {

    setupThemeToggle();
    setupMenu();
    setupProductPhotoViewer();

    setupLogin();

    setupMasterlist();

    setupBeginningInventory();

    setupBinSearch();

    setupSummary();
    setupWarehouseAnalytics();
    setupTransfer();
    fillTransferWarehouses();
    setupEditInventoryTransfer();

    await checkLogin();

});


// =====================================================
// USER ROLE
// =====================================================

async function loadUserRole(userId) {
    currentUserRole = "admin";

    try {
        const { data, error } = await supabaseClient
            .from("user_roles")
            .select("role")
            .eq("user_id", userId)
            .maybeSingle();

        if (!error && data && (data.role === "viewer" || data.role === "admin")) {
            currentUserRole = data.role;
        }
    } catch (error) {
        console.warn("Role lookup unavailable; defaulting to admin UI:", error);
    }

    if (userRoleBadge) {
        userRoleBadge.textContent = currentUserRole;
        userRoleBadge.classList.remove("hidden", "admin", "viewer");
        userRoleBadge.classList.add(currentUserRole);
    }
}

function isAdmin() {
    return currentUserRole === "admin";
}

function applyRolePermissions() {
    const adminElements = document.querySelectorAll(".admin-only");
    adminElements.forEach(el => el.classList.toggle("hidden", !isAdmin()));

    const adminMenuSections = [
    "inventorySection",
    "transferSection",
    "outboundSection"
];

    if (masterlistFile) masterlistFile.classList.toggle("hidden", !isAdmin());
    if (uploadMasterlistBtn) uploadMasterlistBtn.classList.toggle("hidden", !isAdmin());
    if (resetInventoryBtn) resetInventoryBtn.classList.toggle("hidden", !isAdmin());
    if (resetSummaryBtn) resetSummaryBtn.classList.toggle("hidden", !isAdmin());
}

// =====================================================
// MENU
// =====================================================

function setupMenu() {

    // Collapsible, overlay-style sidebar (Facebook-like).
    const appRoot = document.getElementById("appSection");
    const sidebarToggleBtn = document.getElementById("sidebarToggleBtn");
    const sidebarBackdrop = document.getElementById("sidebarBackdrop");
    const closeSidebar = () => {
        if (!appRoot) return;
        appRoot.classList.remove("sidebar-open");
        if (sidebarToggleBtn) {
            sidebarToggleBtn.setAttribute("aria-expanded", "false");
            sidebarToggleBtn.setAttribute("aria-label", "Open navigation menu");
            sidebarToggleBtn.textContent = "☰";
        }
    };
    if (sidebarToggleBtn && appRoot) {
        sidebarToggleBtn.addEventListener("click", () => {
            const willOpen = !appRoot.classList.contains("sidebar-open");
            appRoot.classList.toggle("sidebar-open", willOpen);
            sidebarToggleBtn.setAttribute("aria-expanded", String(willOpen));
            sidebarToggleBtn.setAttribute("aria-label", willOpen ? "Close navigation menu" : "Open navigation menu");
            sidebarToggleBtn.textContent = willOpen ? "✕" : "☰";
        });
    }
    if (sidebarBackdrop) sidebarBackdrop.addEventListener("click", closeSidebar);
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeSidebar();
    });

    const menuButtons =
        document.querySelectorAll(".menu-btn");

    const sections =
        document.querySelectorAll(".system-section");


    menuButtons.forEach(button => {

        button.addEventListener("click", async () => {

            const targetSection =
                button.dataset.section;
            if (appRoot) appRoot.classList.remove("sidebar-open");
            if (sidebarToggleBtn) {
                sidebarToggleBtn.setAttribute("aria-expanded", "false");
                sidebarToggleBtn.setAttribute("aria-label", "Open navigation menu");
                sidebarToggleBtn.textContent = "☰";
            }


            // Remove active
            menuButtons.forEach(btn => {
                btn.classList.remove("active");
            });


            // Hide sections
            sections.forEach(section => {
                section.classList.add("hidden");
            });


            // Activate selected button
            button.classList.add("active");


            // Show selected section
            const target =
                document.getElementById(targetSection);

            if (target) {
                target.classList.remove("hidden");
            }


            // Load data when opening sections

            if (targetSection === "masterlistSection") {
                await loadMasterlist();
            }


            if (targetSection === "currentStockSection") {
                await loadInventory();
            }

            if (targetSection === "outboundSection") {
                 setupOutboundUpload();
            }
            if (targetSection === "outboundRecordsSection") {
                await loadOutboundTransactionRecords();
            } 

            if (targetSection === "inboundSection") {
                setupInboundUpload();
            }

            if (targetSection === "summarySection") {
                await loadInventorySummary();
            }
            if (targetSection === "analyticsSection") {
                await loadInventory();
            }

            if (targetSection === "transferSection" && isAdmin()) {
                await prepareTransferSection();
            }

        
             });
        });
    }

// =====================================================
// BIN INPUT
// =====================================================

function setupBinInput(input, suggestionsBox, getWarehouseCode) {
    // function setupBinInput(input, suggestionsBox, getWarehouseCode) {
    if (!input || !suggestionsBox) return;

    input.addEventListener("input", () => {
        const typed = input.value.trim().toUpperCase();

        suggestionsBox.innerHTML = "";
        suggestionsBox.classList.add("hidden");

        if (!typed) return;

        const bins = getBinsForWarehouse(getWarehouseCode?.());
        const matches = bins.filter(bin => bin.toUpperCase().includes(typed)).slice(0, 20);

        if (matches.length === 0) return;

        matches.forEach(bin => {
            const option = document.createElement("div");
            option.textContent = bin;
            option.className = "suggestion-item";

            option.addEventListener("click", () => {
                input.value = bin;
                suggestionsBox.innerHTML = "";
                suggestionsBox.classList.add("hidden");

                input.dispatchEvent(new Event("change"));
            });

            suggestionsBox.appendChild(option);
        });

        suggestionsBox.classList.remove("hidden");
    });

    input.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            event.preventDefault();

            const typed = input.value.trim().toUpperCase();

            if (isValidBinForWarehouse(typed, getWarehouseCode?.())) {
                input.value = typed;
                suggestionsBox.innerHTML = "";
                suggestionsBox.classList.add("hidden");

                input.dispatchEvent(new Event("change"));
            }
        }

        if (event.key === "Escape") {
            suggestionsBox.innerHTML = "";
            suggestionsBox.classList.add("hidden");
        }
    });

    document.addEventListener("click", event => {
        if (
            event.target !== input &&
            !suggestionsBox.contains(event.target)
        ) {
            suggestionsBox.innerHTML = "";
            suggestionsBox.classList.add("hidden");
        }
    });
}

// =====================================================
// STOCK TRANSFER
// =====================================================

function fillTransferWarehouses() {
    [transferFromWarehouse, transferToWarehouse].forEach(select => {
        if (!select) return;
        select.innerHTML = '<option value="">Select Warehouse</option>';
        WAREHOUSE_LOCATIONS.forEach(w => {
            select.insertAdjacentHTML("beforeend", `<option value="${escapeHtml(w)}">${escapeHtml(w)}</option>`);
        })
    }); 
}

function setupTransfer() {
    if (!transferStockBtn) return;
    setupBinInput(transferFromBin, transferFromBinSuggestions, () => transferFromWarehouse.value);
    setupBinInput(transferToBin, transferToBinSuggestions, () => transferToWarehouse.value);
    transferFromWarehouse.addEventListener("change", refreshTransferSource);
    transferFromBin.addEventListener("change", refreshTransferSource);
    transferBatchNumber?.addEventListener("change", refreshTransferSource);
    transferItemSearch.addEventListener("input", () => showItemSuggestions(transferItemSearch, transferItemSuggestions, selectTransferItem));
    transferItemSearch.addEventListener("keydown", e => { if (e.key === "Enter") selectItemByText(e, transferItemSearch, selectTransferItem); });
    transferStockBtn.addEventListener("click", executeStockTransfer);
    document.getElementById("clearTransferBtn")?.addEventListener("click", clearTransferForm);
}

function selectTransferItem(item) {
    transferItemSearch.value = item.item_code || "";
    transferItemCode.value = item.item_code || "";
    transferItemDescription.value = item.item_description || "";
    hideSuggestions(transferItemSuggestions);
    refreshTransferSource();
}

async function prepareTransferSection() {
    if (!isAdmin()) return;
    await loadTransferInventory();
    refreshTransferSource();
}

async function loadTransferInventory() {
    const { data, error } = await supabaseClient.from("inventory").select(`id,warehouse_location,bin_location,expiry_date,batch_number,quantity,item_id,master_items(item_code,item_description,category)`).order("created_at", { ascending: false });
    if (error) { console.error("Transfer inventory load error:", error); transferInventory = []; return; }
    transferInventory = data || [];
}

function refreshTransferSource() {
    if (!transferFromWarehouse || !transferItemCode) return;
    const wh = transferFromWarehouse.value;
    const bin = transferFromBin.value.trim().toUpperCase();
    const code = transferItemCode.value.trim().toLowerCase();
    if (!wh || !code) { transferAvailable.textContent = "0"; transferExpiry.value = ""; if (transferBatchNumber) transferBatchNumber.innerHTML = '<option value="">Select Batch</option>'; return; }
    const rows = transferInventory.filter(r => (r.warehouse_location || "") === wh && (!bin || r.bin_location === bin) && ((r.master_items?.item_code || "").toLowerCase() === code));
    const expiries = [...new Set(rows.map(r => r.expiry_date).filter(Boolean))];
    transferExpiry.value = expiries.length === 1 ? expiries[0] : "";
    const batches = [...new Set(rows.filter(r => !transferExpiry.value || r.expiry_date === transferExpiry.value).map(r => String(r.batch_number || "")).sort())];
    if (transferBatchNumber) {
        const previousBatch = transferBatchNumber.value;
        transferBatchNumber.innerHTML = '<option value="">Select Batch</option>' +
            batches.map(batch => `<option value="${batch ? escapeHtml(batch) : "__NO_BATCH__"}">${escapeHtml(batch || "(No batch recorded)")}</option>`).join("");
        if (batches.includes(previousBatch) || (previousBatch === "__NO_BATCH__" && batches.includes(""))) {
            transferBatchNumber.value = previousBatch;
        } else if (batches.length === 1) {
            transferBatchNumber.value = batches[0] || "__NO_BATCH__";
        }
    }
    const chosenBatch = transferBatchNumber?.value === "__NO_BATCH__" ? "" : (transferBatchNumber?.value ?? "");
    const selectedRows = rows.filter(r => (!transferExpiry.value || r.expiry_date === transferExpiry.value) && String(r.batch_number || "") === chosenBatch);
    const total = selectedRows.reduce((sum, r) => sum + Number(r.quantity || 0), 0);
    transferAvailable.textContent = total.toLocaleString();
    if (expiries.length > 1) showMessage(transferMessage, "Multiple expiry dates exist for this item/source. Select the item/bin more specifically.", "error");
    else clearMessage(transferMessage);
}

async function executeStockTransfer() {
    if (!isAdmin()) return;
    clearMessage(transferMessage);
    transferResult.classList.add("hidden");
    const fromWh = transferFromWarehouse.value;
    const fromBin = transferFromBin.value.trim().toUpperCase();
    const toWh = transferToWarehouse.value;
    const toBin = transferToBin.value.trim().toUpperCase();
    const itemCodeValue = transferItemCode.value.trim();
    const qty = Number(transferQuantity.value);
    const ref = transferReference.value.trim();

    if (!fromWh || !fromBin || !toWh || !toBin || !itemCodeValue || !transferExpiry.value || !transferBatchNumber?.value || !ref || !qty || qty <= 0) { showMessage(transferMessage, "Please complete FROM, TO, Item, Expiry, Batch, Transfer Quantity, and Reference No.", "error"); return; }
    if (!isValidBinForWarehouse(fromBin, fromWh) || !isValidBinForWarehouse(toBin, toWh)) { showMessage(transferMessage, "Invalid Bin Location. Use the selected warehouse prefix, e.g. WMAIN-A-1-001.", "error"); return; }
    if (fromWh === toWh && fromBin === toBin) { showMessage(transferMessage, "FROM and TO cannot be the same warehouse/bin.", "error"); return; }

    const { data: { user } } = await supabaseClient.auth.getUser();
    if (!user) { showMessage(transferMessage, "Your session has expired. Please login again.", "error"); return; }

    transferStockBtn.disabled = true; transferStockBtn.textContent = "TRANSFERRING...";
    try {
        await loadTransferInventory();
        const sourceRows = transferInventory.filter(r => (r.warehouse_location || "") === fromWh && r.bin_location === fromBin && (r.master_items?.item_code || "").toLowerCase() === itemCodeValue.toLowerCase() && r.expiry_date === transferExpiry.value && String(r.batch_number || "") === (transferBatchNumber?.value === "__NO_BATCH__" ? "" : String(transferBatchNumber?.value || "")) && Number(r.quantity || 0) > 0);
        const available = sourceRows.reduce((sum, r) => sum + Number(r.quantity || 0), 0);
        if (available < qty) throw new Error(`Insufficient stock. Available: ${available.toLocaleString()}.`);
        let remaining = qty;
        for (const row of sourceRows) {
            if (remaining <= 0) break;
            const take = Math.min(Number(row.quantity || 0), remaining);
            const { error } = await supabaseClient.from("inventory").update({ quantity: Number(row.quantity || 0) - take }).eq("id", row.id);
            if (error) throw error;
            remaining -= take;
        }
        const destination = transferInventory.find(r => (r.warehouse_location || "") === toWh && r.bin_location === toBin && r.item_id === sourceRows[0].item_id && r.expiry_date === transferExpiry.value && String(r.batch_number || "") === String(sourceRows[0].batch_number || ""));
        if (destination) {
            const { error } = await supabaseClient.from("inventory").update({ quantity: Number(destination.quantity || 0) + qty }).eq("id", destination.id);
            if (error) throw error;
        } else {
            const { error } = await supabaseClient.from("inventory").insert({ item_id: sourceRows[0].item_id, warehouse_location: toWh, bin_location: toBin, expiry_date: transferExpiry.value, batch_number: sourceRows[0].batch_number || null, quantity: qty, created_by: user.id });
            if (error) throw error;
        }
        const { error: txError } = await supabaseClient.from("inventory_transactions").insert([
            { item_id: sourceRows[0].item_id, transaction_type: "TRANSFER_OUT", warehouse_location: fromWh, bin_location: fromBin, expiry_date: transferExpiry.value, batch_number: sourceRows[0].batch_number || null, quantity_change: -qty, reference_no: ref, created_by: user.id },
            { item_id: sourceRows[0].item_id, transaction_type: "TRANSFER_IN", warehouse_location: toWh, bin_location: toBin, expiry_date: transferExpiry.value, batch_number: sourceRows[0].batch_number || null, quantity_change: qty, reference_no: ref, created_by: user.id }
        ]);
        if (txError) throw txError;
        showMessage(transferMessage, "Stock transfer completed successfully.", "success");
        transferResult.textContent = `${qty.toLocaleString()} unit(s) transferred: ${fromWh} / ${fromBin} → ${toWh} / ${toBin} | Ref: ${ref}`;
        transferResult.classList.remove("hidden");
        await loadInventory(); await loadInventorySummary(); await loadTransferInventory(); refreshTransferSource();
        transferQuantity.value = "";
    } catch (error) {
        console.error("Stock transfer error:", error);
        showMessage(transferMessage, "Transfer failed: " + (error.message || "Unknown error"), "error");
    } finally {
        transferStockBtn.disabled = false; transferStockBtn.textContent = "🔄 TRANSFER STOCK";
    }
}

function clearTransferForm() {
    transferFromWarehouse.value = ""; transferFromBin.value = ""; transferItemSearch.value = ""; transferItemCode.value = ""; transferItemDescription.value = ""; transferExpiry.value = ""; if (transferBatchNumber) transferBatchNumber.innerHTML = '<option value="">Select Batch</option>'; transferAvailable.textContent = "0"; transferToWarehouse.value = ""; transferToBin.value = ""; transferQuantity.value = ""; transferReference.value = ""; clearMessage(transferMessage); transferResult.classList.add("hidden");
}

// =====================================================
// LOGIN
// =====================================================

function setupLogin() {

    if (!loginBtn) return;

    loginBtn.addEventListener("click", login);


    passwordInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {
            login();
        }

    });


    emailInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {
            passwordInput.focus();
        }

    });


    logoutBtn.addEventListener("click", logout);

}


async function login() {

    const email =
        emailInput.value.trim();

    const password =
        passwordInput.value;


    if (!email || !password) {

        showMessage(
            loginMessage,
            "Please enter email and password.",
            "error"
        );

        return;
    }


    loginBtn.disabled = true;

    loginBtn.textContent = "LOGGING IN...";


    const { data, error } =
        await supabaseClient.auth.signInWithPassword({
            email: email,
            password: password
        });


    loginBtn.disabled = false;

    loginBtn.textContent = "LOGIN";


    if (error) {

        showMessage(
            loginMessage,
            error.message,
            "error"
        );

        return;
    }


    if (data.user) {

        showApplication(data.user);

    }

}


async function logout() {
    // Immediately conceal the authenticated workspace before waiting for the network.
    document.body.classList.add("auth-logged-out");
    appSection.classList.add("hidden");
    appSection.style.display = "none";
    loginSection.classList.remove("hidden");
    loginSection.style.display = "block";
    try { await supabaseClient.auth.signOut(); }
    catch (error) { console.error("Logout error:", error); }
    userEmail.textContent = "Not logged in";
    const userArea = document.querySelector(".user-area");
    if (userArea) userArea.classList.add("logged-out");
    currentUserRole = "admin";
    currentInventoryData = []; currentSummaryData = []; currentOutboundAnalyticsData = []; masterItems = []; pendingInventory = [];
    if (userRoleBadge) { userRoleBadge.textContent = ""; userRoleBadge.classList.add("hidden"); userRoleBadge.classList.remove("admin", "viewer"); }
    emailInput.value = ""; passwordInput.value = "";
    document.querySelectorAll("#appSection input, #appSection select, #appSection textarea").forEach(el => { if (el.type !== "file") el.value = ""; });
    document.querySelectorAll("#appSection tbody").forEach(el => el.innerHTML = "");
}


async function checkLogin() {

    const {
        data: { session }
    } = await supabaseClient.auth.getSession();


    if (session && session.user) {

        showApplication(session.user);

    } else {
        document.body.classList.add("auth-logged-out");
        loginSection.classList.remove("hidden"); loginSection.style.display = "block";
        appSection.classList.add("hidden"); appSection.style.display = "none";
        const userArea = document.querySelector(".user-area"); if (userArea) userArea.classList.add("logged-out");
    }

}


async function showApplication(user) {

    document.body.classList.remove("auth-logged-out");
    const userArea = document.querySelector(".user-area");
    if (userArea) userArea.classList.remove("logged-out");
    loginSection.classList.add("hidden");
    loginSection.style.display = "none";
    appSection.classList.remove("hidden");
    appSection.style.display = "grid";

    userEmail.textContent =
        user.email || "Logged in";

    await loadUserRole(user.id);
    applyRolePermissions();


    loadMasterlist();
    loadInventory();

}


supabaseClient.auth.onAuthStateChange(
    (event, session) => {

        if (session && session.user) {

            showApplication(session.user);

        } else {

            document.body.classList.add("auth-logged-out");
            loginSection.classList.remove("hidden"); loginSection.style.display = "block";
            appSection.classList.add("hidden"); appSection.style.display = "none";
            const userArea = document.querySelector(".user-area"); if (userArea) userArea.classList.add("logged-out");
            currentInventoryData = []; currentSummaryData = []; currentOutboundAnalyticsData = []; masterItems = []; pendingInventory = [];
        }

    }
);


// =====================================================
// BEGINNING INVENTORY
// =====================================================

function setupBeginningInventory() {

    if (!itemSearch) return;


    // ITEM SEARCH
    itemSearch.addEventListener(
        "input",
        handleItemSearch
    );


    itemSearch.addEventListener(
        "keydown",
        handleItemSearchKeyboard
    );


    // ADD TO TABLE
    addInventoryRowBtn.addEventListener(
        "click",
        addInventoryToPendingTable
    );


    // SAVE ALL
    saveInventoryBtn.addEventListener(
        "click",
        saveAllInventory
    );


    // CLEAR
    clearFormBtn.addEventListener(
        "click",
        clearInventoryForm
    );


    // Warehouse keyboard convenience
    warehouse.addEventListener("change", () => {

        binLocation.focus();

    });

}


// =====================================================
// LOAD MASTERLIST FROM SUPABASE
// =====================================================

async function loadMasterlist() {

    try {

        let allItems = [];
        let from = 0;
        const batchSize = 1000;

        while (true) {

            const {
                data,
                error
            } = await supabaseClient
                .from("master_items")
                .select("*")
                .order("item_code", {
                    ascending: true
                })
                .range(
                    from,
                    from + batchSize - 1
                );

            if (error) {
                throw error;
            }

            if (!data || data.length === 0) {
                break;
            }

            allItems.push(...data);

            if (data.length < batchSize) {
                break;
            }

            from += batchSize;
        }

        masterItems = allItems;

        console.log(
            "TOTAL MASTERLIST LOADED:",
            masterItems.length
        );

        console.log(
            "TOTAL ITNES:",
            masterItems.filter(item =>
                String(item.item_code || "")
                    .toUpperCase()
                    .startsWith("ITNES")
            ).length
        );

        renderMasterlistTable();

    } catch (error) {

        console.error(
            "Masterlist load error:",
            error
        );

    }

}

// =====================================================
// MASTERLIST TABLE
// =====================================================

function renderMasterlistTable() {
    if (!masterlistTableBody) return;

    const search = String(masterlistSearch?.value || "").trim().toLowerCase();
    const filteredItems = !search ? masterItems : masterItems.filter(item => {
        const code = String(item.item_code || "").toLowerCase();
        const description = String(item.item_description || "").toLowerCase();
        const categoryValue = String(item.category || "").toLowerCase();
        return code.includes(search) || description.includes(search) || categoryValue.includes(search);
    });

    masterlistTableBody.innerHTML = "";
    if (!filteredItems.length) {
        masterlistTableBody.innerHTML = '<tr><td colspan="3" class="empty-state">No matching masterlist items found.</td></tr>';
    } else {
        const fragment = document.createDocumentFragment();
        filteredItems.forEach(item => {
            const row = document.createElement("tr");
            row.innerHTML = `<td>${escapeHtml(item.item_code || "")}</td><td>${escapeHtml(item.item_description || "")}</td><td>${escapeHtml(item.category || "")}</td>`;
            fragment.appendChild(row);
        });
        masterlistTableBody.appendChild(fragment);
    }

    if (masterlistSearchCount) {
        masterlistSearchCount.textContent = search
            ? `${filteredItems.length.toLocaleString()} matching item(s) out of ${masterItems.length.toLocaleString()} total.`
            : `${masterItems.length.toLocaleString()} item(s) loaded. Type to search by item code or description.`;
    }
}

// =====================================================
// ITEM SEARCH
// =====================================================

function handleItemSearch() {

    const search =
        itemSearch.value.trim().toLowerCase();


    itemSuggestions.innerHTML = "";


    if (!search) {

        itemSuggestions.style.display = "none";

        return;
    }


    const matches =
        masterItems
            .filter(item => {

                const code =
                    (item.item_code || "")
                    .toLowerCase();

                const description =
                    (item.item_description || "")
                    .toLowerCase();

                return (
                    code.includes(search) ||
                    description.includes(search)
                );

            })
            .slice(0, 15);


    if (matches.length === 0) {

        itemSuggestions.style.display = "none";

        return;
    }


    matches.forEach(item => {

        const div =
            document.createElement("div");

        div.className = "suggestion-item";


        div.innerHTML = `
            <strong>
                ${escapeHtml(item.item_code)}
            </strong>
            <br>
            <small>
                ${escapeHtml(
                    item.item_description || ""
                )}
            </small>
        `;


        div.addEventListener(
            "click",
            () => {

                selectItem(item);

            }
        );


        itemSuggestions.appendChild(div);

    });


    itemSuggestions.style.display = "block";

}


function handleItemSearchKeyboard(event) {

    if (event.key !== "Enter") {
        return;
    }


    const search =
        itemSearch.value.trim().toLowerCase();


    if (!search) return;


    const match =
        masterItems.find(item => {

            const code =
                (item.item_code || "")
                .toLowerCase();

            const description =
                (item.item_description || "")
                .toLowerCase();


            return (
                code === search ||
                description === search
            );

        });


    if (match) {

        event.preventDefault();

        selectItem(match);

        binLocation.focus();

    }

}


function selectItem(item) {

    selectedItem = item;


    itemCode.value =
        item.item_code || "";


    itemDescription.value =
        item.item_description || "";


    category.value =
        item.category || "";


    itemSearch.value =
        item.item_code || "";


    itemSuggestions.innerHTML = "";

    itemSuggestions.style.display = "none";


    binLocation.focus();

}


// =====================================================
// LOCATION-SPECIFIC BIN GENERATOR
// Format: WMAIN-A-1-001
// Each warehouse has its own bin namespace.
// =====================================================

function generateBinLocations(warehouseCode) {
    const wh = String(warehouseCode || "").trim().toUpperCase();
    if (!wh) return [];
    const bins = [];

    for (let rackLetter = 65; rackLetter <= 73; rackLetter++) {
        const letter = String.fromCharCode(rackLetter);
        for (let section = 1; section <= 5; section++) {
            for (let number = 1; number <= 999; number++) {
                bins.push(`${wh}-${letter}-${section}-${String(number).padStart(3, "0")}`);
            }
        }
        bins.push(`${wh}-${letter}-1-OVERFLOW`);
    }
    bins.push(`${wh}-RECEIVING`);
    return bins;
}

function getBinsForWarehouse(warehouseCode) {
    return generateBinLocations(warehouseCode);
}

function isValidBinForWarehouse(bin, warehouseCode) {
    const value = String(bin || "").trim().toUpperCase();
    const wh = String(warehouseCode || "").trim().toUpperCase();
    return !!wh && getBinsForWarehouse(wh).includes(value);
}

// =====================================================
// BIN SEARCH
// =====================================================

function setupBinSearch() {

    if (!binLocation) return;


    binLocation.addEventListener(
        "input",
        showBinSuggestions
    );


    binLocation.addEventListener(
        "keydown",
        handleBinKeyboard
    );


    // Close suggestion when clicking outside
    document.addEventListener(
        "click",
        event => {

            if (
                !event.target.closest(
                    "#binLocation"
                ) &&
                !event.target.closest(
                    "#binSuggestions"
                )
            ) {

                binSuggestions.innerHTML = "";

                binSuggestions.style.display =
                    "none";

            }

        }
    );

}


function showBinSuggestions() {

    let search =
        binLocation.value
            .trim()
            .toUpperCase();


    binSuggestions.innerHTML = "";


    if (!search) {

        binSuggestions.style.display =
            "none";

        return;
    }


    const matches =
        getBinsForWarehouse(warehouse.value)
            .filter(bin => bin.startsWith(search))
            .slice(0, 15);


    if (matches.length === 0) {

        binSuggestions.style.display =
            "none";

        return;
    }


    matches.forEach(bin => {

        const div =
            document.createElement("div");

        div.className =
            "suggestion-item";


        div.textContent = bin;


        div.addEventListener(
            "click",
            () => {

                selectBin(bin);

            }
        );


        binSuggestions.appendChild(div);

    });


    binSuggestions.style.display =
        "block";

}


function handleBinKeyboard(event) {

    if (event.key !== "Enter") {
        return;
    }


    const typed =
        binLocation.value
            .trim()
            .toUpperCase();


    if (!typed) return;


    // Exact match
    if (isValidBinForWarehouse(typed, warehouse.value)) {

        event.preventDefault();

        selectBin(typed);

        expiryDate.focus();

        return;
    }


    // If there is only one matching suggestion
    const matches =
        getBinsForWarehouse(warehouse.value).filter(bin => bin.startsWith(typed));


    if (matches.length === 1) {

        event.preventDefault();

        selectBin(matches[0]);

        expiryDate.focus();

        return;
    }


    showMessage(
        inventoryMessage,
        "Invalid Bin Location. Example: WMAIN-A-1-001 (select a warehouse first).",
        "error"
    );

}


function selectBin(bin) {

    binLocation.value = bin;

    binSuggestions.innerHTML = "";

    binSuggestions.style.display =
        "none";

}


function itemRequiresExpiry(item) {
    // The Masterlist category is authoritative. A machine description may contain
    // words such as "coffee machine"; that must NOT make the machine expiry-controlled.
    const category = String(item?.category || "").trim().toLowerCase();
    if (category) {
        return /coffee|\bcof\b|bundle|subscription/.test(category);
    }

    // Only fall back to the description when the Masterlist category is blank.
    const description = String(item?.item_description || item?.description || "").trim().toLowerCase();
    return /coffee|\bcof\b|bundle|subscription/.test(description);
}
function selectedItemRequiresExpiry() { return itemRequiresExpiry(selectedItem || { category: category?.value, item_description: itemDescription?.value }); }

// =====================================================
// ADD INVENTORY TO PENDING TABLE
// =====================================================

function addInventoryToPendingTable() {

    clearMessage(inventoryMessage);


    // Check warehouse
    if (!warehouse.value) {

        showMessage(
            inventoryMessage,
            "Please select a Warehouse Location.",
            "error"
        );

        warehouse.focus();

        return;
    }


    // Check item
    if (!selectedItem) {

        showMessage(
            inventoryMessage,
            "Please select an item from the Masterlist.",
            "error"
        );

        itemSearch.focus();

        return;
    }


    // Check bin
    const bin =
        binLocation.value
            .trim()
            .toUpperCase();


    if (!isValidBinForWarehouse(bin, warehouse.value)) {

        showMessage(
            inventoryMessage,
            "Invalid Bin Location. Example: WMAIN-A-1-001. Check the selected warehouse.",
            "error"
        );

        binLocation.focus();

        return;
    }


    // Expiry is required only for coffee, coffee bundle and coffee subscription items.
    if (selectedItemRequiresExpiry() && !expiryDate.value) {

        showMessage(
            inventoryMessage,
            "Please enter Expiry Date.",
            "error"
        );

        expiryDate.focus();

        return;
    }


    // Check quantity
    const qty =
        Number(quantity.value);


    if (
        !quantity.value ||
        isNaN(qty) ||
        qty <= 0
    ) {

        showMessage(
            inventoryMessage,
            "Please enter a valid quantity greater than 0.",
            "error"
        );

        quantity.focus();

        return;
    }


    // Create pending row
    const row = {

        item_id: selectedItem.id,

        item_code:
            selectedItem.item_code,

        item_description:
            selectedItem.item_description,

        category:
            selectedItem.category || "",

        warehouse_location:
            warehouse.value,

        bin_location:
            bin,

        expiry_date:
            expiryDate.value,

        quantity:
            qty,

        batch_number:
            String(batchNumber?.value || "").trim().toUpperCase()

    };


    pendingInventory.push(row);


    renderPendingInventory();

    clearItemFieldsOnly();


    showMessage(
        inventoryMessage,
        "Item added to the table.",
        "success"
    );


    // Focus search for next item
    itemSearch.focus();

}


// =====================================================
// RENDER PENDING INVENTORY
// =====================================================


function renderPendingInventory() {
    if (!pendingInventoryTableBody) return;

    pendingInventoryTableBody.innerHTML = "";

    pendingInventory.forEach((item, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHtml(item.item_code || "")}</td>
            <td>${escapeHtml(item.item_description || "")}</td>
            <td>
                <input type="text"
                    class="pending-edit-warehouse"
                    value="${escapeHtml(item.warehouse_location || "")}"
                    aria-label="Warehouse"
                    style="width:110px">
            </td>
            <td>
                <input type="text"
                    class="pending-edit-bin"
                    value="${escapeHtml(item.bin_location || "")}"
                    aria-label="Bin"
                    style="width:110px">
            </td>
            <td>
                <input type="text"
                    class="pending-edit-batch"
                    value="${escapeHtml(item.batch_number || "")}"
                    aria-label="Batch number"
                    placeholder="Batch No."
                    style="width:110px">
            </td>
            <td>
                <input type="date"
                    class="pending-edit-expiry"
                    value="${escapeHtml(item.expiry_date || "")}"
                    aria-label="Expiry date">
            </td>
            <td>
                <input type="number"
                    class="pending-edit-quantity"
                    value="${Number(item.quantity || 0)}"
                    min="1"
                    step="1"
                    aria-label="Quantity"
                    style="width:90px">
            </td>
            <td>
                <div class="action-buttons">
                    <button type="button"
                        class="primary-btn"
                        onclick="updatePendingInventory(${index})">
                        UPDATE
                    </button>
                    <button type="button"
                        class="secondary-btn"
                        onclick="removePendingInventory(${index})">
                        REMOVE
                    </button>
                </div>
            </td>
        `;

        pendingInventoryTableBody.appendChild(row);
    });
}



// =====================================================
// REMOVE PENDING ITEM
// =====================================================


function updatePendingInventory(index) {
    const row = pendingInventoryTableBody.querySelectorAll("tr")[index];

    if (!row || !pendingInventory[index]) return;

    const warehouseInput = row.querySelector(".pending-edit-warehouse");
    const binInput = row.querySelector(".pending-edit-bin");
    const batchInput = row.querySelector(".pending-edit-batch");
    const expiryInput = row.querySelector(".pending-edit-expiry");
    const quantityInput = row.querySelector(".pending-edit-quantity");

    const newWarehouse = warehouseInput.value.trim();
    const newBin = binInput.value.trim().toUpperCase();
    const newExpiry = expiryInput.value;
    const newQuantity = Number(quantityInput.value);

    if (!newWarehouse || !WAREHOUSE_LOCATIONS.includes(newWarehouse.toUpperCase())) {
        alert("Please select a valid Warehouse.");
        warehouseInput.focus();
        return;
    }

    if (!isValidBinForWarehouse(newBin, newWarehouse)) {
        alert("Invalid Bin Location. Please select a valid bin.");
        binInput.focus();
        return;
    }

    const pendingMaster = masterItems.find(item => String(item.id) === String(pendingInventory[index].item_id));
    if (itemRequiresExpiry(pendingMaster) && !newExpiry) {
        alert("Expiry Date is required for Coffee, Coffee Bundle and Coffee Subscription only.");
        expiryInput.focus();
        return;
    }

    if (!quantityInput.value || !Number.isFinite(newQuantity) ||
        !Number.isInteger(newQuantity) || newQuantity <= 0) {
        alert("Quantity must be a whole number greater than 0.");
        quantityInput.focus();
        return;
    }

    pendingInventory[index] = {
        ...pendingInventory[index],
        warehouse_location: newWarehouse.toUpperCase(),
        bin_location: newBin,
        batch_number: String(batchInput?.value || "").trim().toUpperCase(),
        expiry_date: newExpiry || null,
        quantity: newQuantity
    };

    renderPendingInventory();
    window.updatePendingInventory = updatePendingInventory;

    showMessage(
        inventoryMessage,
        "Pending item updated. Press SAVE ALL to save it to inventory.",
        "success"
    );
}

// =====================================================
// SAVE ALL INVENTORY
// =====================================================

async function saveAllInventory() {

    if (!isAdmin()) return;

    clearMessage(inventoryMessage);


    if (pendingInventory.length === 0) {

        showMessage(
            inventoryMessage,
            "There are no items to save.",
            "error"
        );

        return;
    }


    const {
        data: {
            user
        }
    } = await supabaseClient.auth.getUser();


    if (!user) {

        showMessage(
            inventoryMessage,
            "Your session has expired. Please login again.",
            "error"
        );

        return;
    }


    saveInventoryBtn.disabled = true;

    saveInventoryBtn.textContent =
        "SAVING...";


    try {

        // ---------------------------------------------
        // Prepare inventory records
        // ---------------------------------------------

        const inventoryRecords =
            pendingInventory.map(item => ({

                item_id:
                    item.item_id,

                warehouse_location:
                    item.warehouse_location,

                bin_location:
                    item.bin_location,

                expiry_date:
                    item.expiry_date || null,

                batch_number:
                    item.batch_number || null,

                quantity:
                    item.quantity,

                created_by:
                    user.id

            }));


        // ---------------------------------------------
        // Insert inventory
        // ---------------------------------------------

        const {
            data: insertedInventory,
            error: inventoryError
        } = await supabaseClient
            .from("inventory")
            .insert(inventoryRecords)
            .select();


        if (inventoryError) {

            throw inventoryError;

        }


        // ---------------------------------------------
        // Create transaction records
        // ---------------------------------------------

        const transactionRecords =
            pendingInventory.map(item => ({

                item_id:
                    item.item_id,

                transaction_type:
                    "BEGINNING",

                warehouse_location:
                    item.warehouse_location,

                bin_location:
                    item.bin_location,

                expiry_date:
                    item.expiry_date || null,

                batch_number:
                    item.batch_number || null,

                quantity_change:
                    item.quantity,

                reference_no:
                    "BEGINNING-INVENTORY",

                created_by:
                    user.id

            }));


        const {
            error: transactionError
        } = await supabaseClient
            .from("inventory_transactions")
            .insert(transactionRecords);


        if (transactionError) {

            throw transactionError;

        }


        // ---------------------------------------------
        // Success
        // ---------------------------------------------

        showMessage(
            inventoryMessage,
            `${pendingInventory.length} item(s) saved successfully!`,
            "success"
        );


        pendingInventory = [];

        renderPendingInventory();

        clearInventoryForm();


        await loadInventory();


        // Refresh summary if needed
        await loadInventorySummary();


    } catch (error) {

        console.error(
            "Save inventory error:",
            error
        );


        showMessage(
            inventoryMessage,
            "Error saving inventory: " +
            error.message,
            "error"
        );

    }


    saveInventoryBtn.disabled = false;

    saveInventoryBtn.textContent =
        "💾 SAVE ALL";

}


// =====================================================
// CLEAR ITEM FIELDS
// =====================================================

function clearItemFieldsOnly() {

    selectedItem = null;

    itemSearch.value = "";

    itemCode.value = "";

    itemDescription.value = "";

    category.value = "";

    binLocation.value = "";

    expiryDate.value = "";

    quantity.value = "";
    if (batchNumber) batchNumber.value = "";


    itemSuggestions.innerHTML = "";

    itemSuggestions.style.display =
        "none";

    binSuggestions.innerHTML = "";

    binSuggestions.style.display =
        "none";

}


// =====================================================
// CLEAR COMPLETE FORM
// =====================================================

function clearInventoryForm() {

    clearItemFieldsOnly();

    warehouse.value = "";

}


// =====================================================
// LOAD CURRENT INVENTORY
// =====================================================

async function loadInventory() {
    try {
        const allRows = [];
        const batchSize = 1000;
        let from = 0;

        while (true) {
            const { data, error } = await supabaseClient
                .from("inventory")
                .select(`
                    id,
                    warehouse_location,
                    bin_location,
                    expiry_date,
                    batch_number,
                    quantity,
                    item_id,
                    created_at,
                    master_items (
                        item_code,
                        item_description,
                        category
                    )
                `)
                .order("created_at", { ascending: false })
                .range(from, from + batchSize - 1);

            if (error) throw error;
            if (!data || data.length === 0) break;
            allRows.push(...data);
            if (data.length < batchSize) break;
            from += batchSize;
        }

        currentInventoryData = allRows;
        await loadOutboundAnalyticsData();
        updateDashboardCards(currentInventoryData);
        renderWarehouseAnalytics(currentInventoryData);
        populateInventoryLocationFilter(currentInventoryData);
        applyInventoryFilters();
        return true;
    } catch (error) {
        console.error("Inventory load error:", error);
        if (inventoryFilterMessage) {
            inventoryFilterMessage.textContent = "Unable to load inventory: " + (error.message || "Unknown error");
        }
        currentInventoryData = [];
        currentOutboundAnalyticsData = [];
        updateDashboardCards(currentInventoryData);
        renderWarehouseAnalytics(currentInventoryData);
        applyInventoryFilters();
        return false;
    }
}

// =====================================================
// DOWNLOAD CURRENT INVENTORY
// =====================================================

function downloadCurrentInventory() {

    if (!currentInventoryData.length) {
        alert("No current inventory data to download.");
        return;
    }

    const location = inventoryLocationFilter
        ? inventoryLocationFilter.value.trim().toLowerCase()
        : "";

    const search = inventorySearch
        ? inventorySearch.value.trim().toLowerCase()
        : "";

    const filtered = currentInventoryData.filter(row => {
        const item = row.master_items || {};
        const rowLocation = String(row.warehouse_location || "").toLowerCase();
        const code = String(item.item_code || "").toLowerCase();
        const description = String(item.item_description || "").toLowerCase();

        return (!location || rowLocation === location) &&
               (!search || code.includes(search) || description.includes(search));
    });

    if (!filtered.length) {
        alert("No inventory records match the current filters.");
        return;
    }

    const exportRows = filtered.map(row => {
        const item = row.master_items || {};
        return {
            "Item Code": item.item_code || "",
            "Description": item.item_description || "",
            "Category": item.category || "",
            "Warehouse": row.warehouse_location || "",
            "Bin": row.bin_location || "",
            "Expiry Date": row.expiry_date || "",
            "Batch Number": row.batch_number || "",
            "Quantity": Number(row.quantity || 0)
        };
    });

    const worksheet = XLSX.utils.json_to_sheet(exportRows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Current Inventory");

    const today = new Date().toISOString().slice(0, 10);
    XLSX.writeFile(workbook, `Current_Inventory_${today}.xlsx`);
}

window.downloadCurrentInventory = downloadCurrentInventory;

if (downloadInventoryBtn) {
    downloadInventoryBtn.addEventListener("click", downloadCurrentInventory);
}


// =====================================================
// CURRENT INVENTORY FILTERS
// =====================================================

function populateInventoryLocationFilter(data) {

    if (!inventoryLocationFilter) return;

    const currentValue = inventoryLocationFilter.value;

    const locations = [...new Set(
        data
            .map(row => (row.warehouse_location || "").trim())
            .filter(Boolean)
    )].sort((a, b) => a.localeCompare(b));

    inventoryLocationFilter.innerHTML =
        `<option value="">All Locations</option>` +
        locations.map(location =>
            `<option value="${escapeHtml(location)}">${escapeHtml(location)}</option>`
        ).join("");

    if (locations.includes(currentValue)) {
        inventoryLocationFilter.value = currentValue;
    }

}


function applyInventoryFilters() {

    const location =
        inventoryLocationFilter
            ? inventoryLocationFilter.value.trim().toLowerCase()
            : "";

    const search =
        inventorySearch
            ? inventorySearch.value.trim().toLowerCase()
            : "";

    const filtered = currentInventoryData.filter(row => {

        const item = row.master_items || {};

        const rowLocation =
            String(row.warehouse_location || "").toLowerCase();

        const code =
            String(item.item_code || "").toLowerCase();

        const description =
            String(item.item_description || "").toLowerCase();

        const matchesLocation =
            !location || rowLocation === location;

        const matchesSearch =
            !search ||
            code.includes(search) ||
            description.includes(search);

        return matchesLocation && matchesSearch;

    });

    renderInventoryTable(filtered);

    if (inventoryFilterMessage) {
        if (!currentInventoryData.length) {
            inventoryFilterMessage.textContent =
                "No inventory data found.";
        } else if (!filtered.length) {
            inventoryFilterMessage.textContent =
                "No inventory found for the selected filters.";
        } else {
            inventoryFilterMessage.textContent =
                `Showing ${filtered.length} inventory record${filtered.length === 1 ? "" : "s"}.`;
        }
    }

}


// =====================================================
// CURRENT INVENTORY TABLE
// =====================================================

function getExpiryStatus(expiryValue) {
    if (!expiryValue) {
        return { key: "no-expiry", label: "No Expiry", days: null };
    }

    // Parse date-only values as local dates to avoid timezone day shifts.
    const parts = String(expiryValue).split("-").map(Number);
    let expiry;
    if (parts.length === 3 && parts.every(Number.isFinite)) {
        expiry = new Date(parts[0], parts[1] - 1, parts[2]);
    } else {
        expiry = new Date(expiryValue);
    }

    if (Number.isNaN(expiry.getTime())) {
        return { key: "no-expiry", label: "Check Date", days: null };
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    expiry.setHours(0, 0, 0, 0);
    const days = Math.round((expiry.getTime() - today.getTime()) / 86400000);

    if (days < 0) return { key: "expired", label: "Expired", days };
    if (days <= 30) return { key: "expiring", label: days === 0 ? "Expires Today" : `Expires in ${days}d`, days };
    return { key: "good", label: "Good", days };
}

function renderExpiryBadge(expiryValue) {
    const status = getExpiryStatus(expiryValue);
    const dateText = formatDate(expiryValue) || "—";
    return `<span class="expiry-cell"><span>${escapeHtml(dateText)}</span><span class="expiry-badge expiry-${status.key}">${escapeHtml(status.label)}</span></span>`;
}

function updateDashboardCards(data) {
    const rows = Array.isArray(data) ? data : [];
    const uniqueItems = new Set();
    const warehouses = new Set();
    let totalQuantity = 0;
    let expiringSoon = 0;

    rows.forEach(row => {
        const item = row.master_items || {};
        const itemKey = String(item.item_code || row.item_id || "").trim();
        if (itemKey) uniqueItems.add(itemKey.toLowerCase());

        const warehouseName = String(row.warehouse_location || "").trim();
        if (warehouseName) warehouses.add(warehouseName);

        const quantityValue = Number(row.quantity || 0);
        if (Number.isFinite(quantityValue)) totalQuantity += quantityValue;

        const status = getExpiryStatus(row.expiry_date);
        if (status.key === "expiring") expiringSoon += 1;
    });

    const setText = (id, value) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    };

    setText("dashboardTotalItems", uniqueItems.size.toLocaleString());
    setText("dashboardTotalQuantity", totalQuantity.toLocaleString(undefined, { maximumFractionDigits: 2 }));
    setText("dashboardWarehouses", warehouses.size.toLocaleString());
    setText("dashboardExpiringSoon", expiringSoon.toLocaleString());
}

// =====================================================
// WAREHOUSE ANALYTICS
// =====================================================
function setupWarehouseAnalytics() {
    ["analyticsWarehouseFilter", "analyticsCategoryFilter", "analyticsExpiryFilter", "topItemsWarehouseFilter", "monthlyTopWarehouseFilter", "monthlyTopMonthFilter"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener("change", () => renderWarehouseAnalytics(currentInventoryData));
    });
    document.getElementById("refreshAnalyticsBtn")?.addEventListener("click", () => loadInventory());
}

function analyticsDaysToExpiry(value) {
    if (!value) return null;
    const d = new Date(`${String(value).slice(0,10)}T00:00:00`);
    if (Number.isNaN(d.getTime())) return null;
    const today = new Date(); today.setHours(0,0,0,0);
    return Math.ceil((d.getTime() - today.getTime()) / 86400000);
}
function analyticsEsc(value) {
    return String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}
function renderWarehouseAnalytics(sourceRows) {
    const rows = Array.isArray(sourceRows) ? sourceRows : [];
    const warehouseSelect = document.getElementById("analyticsWarehouseFilter");
    const categorySelect = document.getElementById("analyticsCategoryFilter");
    const topWarehouseSelect = document.getElementById("topItemsWarehouseFilter");
    if (!warehouseSelect || !categorySelect || !topWarehouseSelect) return;
    const warehouses = [...new Set(rows.map(r => r.warehouse_location).filter(Boolean))].sort();
    const categories = [...new Set(rows.map(r => r.master_items?.category).filter(Boolean))].sort();
    const refill = (el, values, firstLabel) => {
        const previous = el.value;
        el.innerHTML = `<option value="">${firstLabel}</option>` + values.map(v => `<option value="${analyticsEsc(v)}">${analyticsEsc(v)}</option>`).join("");
        if (values.includes(previous)) el.value = previous;
    };
    refill(warehouseSelect, warehouses, "All Warehouses");
    refill(topWarehouseSelect, warehouses, "All Warehouses");
    refill(categorySelect, categories, "All Categories");
    const wh = warehouseSelect.value, cat = categorySelect.value, expiryMode = document.getElementById("analyticsExpiryFilter")?.value || "all";
    let filtered = rows.filter(r => (!wh || r.warehouse_location === wh) && (!cat || r.master_items?.category === cat));
    if (expiryMode === "no-expiry") filtered = filtered.filter(r => !r.expiry_date);
    else if (expiryMode !== "all") filtered = filtered.filter(r => { const days = analyticsDaysToExpiry(r.expiry_date); if (days === null) return false; if (expiryMode === "expired") return days < 0; return days >= 0 && days <= Number(expiryMode); });
    drawWarehouseDonut(filtered);
    drawTopItems(filtered, topWarehouseSelect.value);
    drawExpiryWatchlist(filtered);
    drawCategoryStock(filtered);
    drawLowestStock(filtered);
    drawMonthlyOutbound(wh);
    drawStockRunway(filtered);
    drawMonthlyTopItems(wh);
}
function drawWarehouseDonut(rows) {
    const canvas = document.getElementById("warehouseDonutChart"), legend = document.getElementById("warehouseDonutLegend");
    if (!canvas || !legend) return;
    const totals = new Map(); rows.forEach(r => { const q = Number(r.quantity) || 0; if (q > 0) totals.set(r.warehouse_location || "Unassigned", (totals.get(r.warehouse_location || "Unassigned") || 0) + q); });
    const entries = [...totals.entries()].sort((a,b) => b[1]-a[1]); const total = entries.reduce((s,e)=>s+e[1],0);
    const ctx = canvas.getContext("2d"), dpr = window.devicePixelRatio || 1, w = Math.max(260, canvas.clientWidth || 320), h = 250;
    canvas.width = w*dpr; canvas.height = h*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,w,h);
    const colors = ["#3269e8","#16b8a6","#9274df","#e4a23b","#e46b83","#5b9cae","#8493a8","#b0a2e8"];
    if (!total) { ctx.beginPath(); ctx.arc(w/2, h/2, 76, 0, Math.PI*2); ctx.strokeStyle="#e7edf5"; ctx.lineWidth=28; ctx.stroke(); ctx.fillStyle="#718096"; ctx.font="13px sans-serif"; ctx.textAlign="center"; ctx.fillText("No stock data",w/2,h/2+5); legend.innerHTML='<span class="muted">No positive stock quantities for these filters.</span>'; return; }
    let angle=-Math.PI/2; entries.forEach(([name,value],i)=>{const sweep=value/total*Math.PI*2;ctx.beginPath();ctx.arc(w/2,h/2,78,angle,angle+sweep);ctx.strokeStyle=colors[i%colors.length];ctx.lineWidth=28;ctx.lineCap="butt";ctx.stroke();angle+=sweep;});
    ctx.fillStyle=getComputedStyle(document.body).getPropertyValue("--ink")||"#17243a";ctx.font="700 20px sans-serif";ctx.textAlign="center";ctx.fillText(total.toLocaleString(undefined,{maximumFractionDigits:2}),w/2,h/2+2);ctx.font="12px sans-serif";ctx.fillStyle="#718096";ctx.fillText("Total quantity",w/2,h/2+22);
    legend.innerHTML=entries.map(([name,value],i)=>`<div class="legend-row"><span class="legend-name"><i style="background:${colors[i%colors.length]}"></i>${analyticsEsc(name)}</span><strong>${(value/total*100).toFixed(1)}%</strong><small>${value.toLocaleString()}</small></div>`).join("");
}
function drawTopItems(rows, selectedWarehouse) {
    const root=document.getElementById("topItemsChart"); if(!root)return;
    const source=rows.filter(r=>!selectedWarehouse||r.warehouse_location===selectedWarehouse), sums=new Map();
    source.forEach(r=>{const code=r.master_items?.item_code||r.item_id||"Unknown";const entry=sums.get(code)||{code,description:r.master_items?.item_description||"",qty:0};entry.qty+=Math.max(0,Number(r.quantity)||0);sums.set(code,entry);});
    const top=[...sums.values()].sort((a,b)=>b.qty-a.qty).slice(0,10), max=top[0]?.qty||0;
    if(!top.length){root.innerHTML='<p class="muted">No item quantities match the selected filters.</p>';return;}
    root.innerHTML=top.map((it,i)=>`<div class="top-item-row"><div class="top-item-label"><span>${i+1}. ${analyticsEsc(it.code)}</span><strong>${it.qty.toLocaleString(undefined,{maximumFractionDigits:2})}</strong></div><div class="top-item-track"><span style="width:${max?it.qty/max*100:0}%"></span></div><small>${analyticsEsc(it.description)}</small></div>`).join("");
}
function drawCategoryStock(rows) {
    const root=document.getElementById("categoryStockChart");if(!root)return;
    const totals=new Map();rows.forEach(r=>{const name=r.master_items?.category||"Uncategorized",qty=Math.max(0,Number(r.quantity)||0);totals.set(name,(totals.get(name)||0)+qty);});
    const items=[...totals.entries()].sort((a,b)=>b[1]-a[1]),max=items[0]?.[1]||0;
    root.innerHTML=items.length?items.map(([name,qty])=>`<div class="category-stock-row"><div><span>${analyticsEsc(name)}</span><strong>${qty.toLocaleString(undefined,{maximumFractionDigits:2})}</strong></div><div class="top-item-track"><span style="width:${max?qty/max*100:0}%"></span></div></div>`).join(""):'<p class="muted">No category quantities found.</p>';
}
function drawLowestStock(rows) {
    const root=document.getElementById("lowestStockList");if(!root)return;
    const totals=new Map();rows.forEach(r=>{const code=r.master_items?.item_code||r.item_id||"Unknown",entry=totals.get(code)||{code,description:r.master_items?.item_description||"",qty:0};entry.qty+=Number(r.quantity)||0;totals.set(code,entry);});
    const lowest=[...totals.values()].filter(x=>x.qty>0).sort((a,b)=>a.qty-b.qty).slice(0,10);
    root.innerHTML=lowest.length?lowest.map((x,i)=>`<div class="lowest-stock-row"><span class="lowest-rank">${i+1}</span><div class="lowest-stock-name"><strong>${analyticsEsc(x.code)}</strong><small>${analyticsEsc(x.description)}</small></div><b>${x.qty.toLocaleString(undefined,{maximumFractionDigits:2})}</b></div>`).join(""):'<p class="muted">No positive stock quantities found.</p>';
}

async function loadOutboundAnalyticsData() {
    const since = new Date(); since.setMonth(since.getMonth()-5,1); since.setHours(0,0,0,0);
    try {
        const { data, error } = await supabaseClient.from("inventory_transactions").select("created_at,warehouse_location,quantity_change,transaction_type,item_id,master_items(item_code,item_description,category)").eq("transaction_type","OUTBOUND").gte("created_at",since.toISOString()).order("created_at",{ascending:true});
        if (error) throw error;
        currentOutboundAnalyticsData = Array.isArray(data) ? data : [];
        populateMonthlyTopFilters();
    } catch (error) {
        console.warn("Monthly outbound analytics unavailable:",error);
        currentOutboundAnalyticsData = [];
    }
}
function drawMonthlyOutbound(warehouseFilter) {
    const root=document.getElementById("monthlyOutboundChart"); if(!root)return;
    const now=new Date(), months=[];
    for(let i=5;i>=0;i--){const d=new Date(now.getFullYear(),now.getMonth()-i,1);months.push({key:`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`,label:d.toLocaleDateString(undefined,{month:"short"}),qty:0});}
    const lookup=new Map(months.map(m=>[m.key,m]));
    (currentOutboundAnalyticsData||[]).forEach(r=>{if(warehouseFilter&&r.warehouse_location!==warehouseFilter)return;const d=new Date(r.created_at);if(Number.isNaN(d.getTime()))return;const key=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;const m=lookup.get(key);if(m)m.qty+=Math.abs(Number(r.quantity_change)||0);});
    const max=Math.max(...months.map(m=>m.qty),0);
    if(!currentOutboundAnalyticsData.length){root.innerHTML='<p class="muted">No outbound transaction history is available for the last six months, or access to transaction history is restricted.</p>';return;}
    root.innerHTML=`<div class="outbound-bars">${months.map(m=>`<div class="outbound-bar-col"><strong>${m.qty.toLocaleString(undefined,{maximumFractionDigits:0})}</strong><div class="outbound-bar-track"><i style="height:${max?Math.max(3,m.qty/max*100):3}%"></i></div><span>${m.label}</span></div>`).join("")}</div>`;
}

function populateMonthlyTopFilters() {
    const wh=document.getElementById("monthlyTopWarehouseFilter"), mo=document.getElementById("monthlyTopMonthFilter");
    if(wh){const vals=[...new Set((currentOutboundAnalyticsData||[]).map(x=>x.warehouse_location).filter(Boolean))].sort();const prev=wh.value;wh.innerHTML='<option value="">All Warehouses</option>'+vals.map(v=>`<option value="${analyticsEsc(v)}">${analyticsEsc(v)}</option>`).join("");if(vals.includes(prev))wh.value=prev;}
    if(mo){const vals=[...new Set((currentOutboundAnalyticsData||[]).map(x=>{const d=new Date(x.created_at);return Number.isNaN(d.getTime())?"":`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`} ).filter(Boolean))].sort().reverse();const prev=mo.value;mo.innerHTML='<option value="">Latest available month</option>'+vals.map(v=>`<option value="${v}">${new Date(v+'-01T00:00:00').toLocaleDateString(undefined,{month:'long',year:'numeric'})}</option>`).join("");if(vals.includes(prev))mo.value=prev;}
}
function drawMonthlyTopItems(warehouseFilter) {
 const body=document.getElementById("monthlyTopItemsBody");if(!body)return;
 const wh=document.getElementById("monthlyTopWarehouseFilter")?.value||warehouseFilter||"";
 const month=document.getElementById("monthlyTopMonthFilter")?.value||"";
 const rows=currentOutboundAnalyticsData||[];const months=rows.map(r=>{const d=new Date(r.created_at);return Number.isNaN(d.getTime())?"":`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;}).filter(Boolean).sort().reverse();const chosen=month||months[0]||"";const sums=new Map();
 rows.forEach(r=>{const d=new Date(r.created_at),key=Number.isNaN(d.getTime())?"":`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;if(key!==chosen||(wh&&r.warehouse_location!==wh))return;const code=r.master_items?.item_code||r.item_id||"Unknown";const warehouse=r.warehouse_location||"—";const itemWarehouseKey=`${code}||${warehouse}`;const old=sums.get(itemWarehouseKey)||{code,desc:r.master_items?.item_description||"",warehouse,qty:0};old.qty+=Math.abs(Number(r.quantity_change)||0);sums.set(itemWarehouseKey,old);});
 const top=[...sums.values()].sort((a,b)=>b.qty-a.qty).slice(0,10);body.innerHTML=top.length?top.map((x,i)=>`<tr><td>${i+1}</td><td><strong>${analyticsEsc(x.code)}</strong><small>${analyticsEsc(x.desc)}</small></td><td>${analyticsEsc(x.warehouse)}</td><td><strong>${x.qty.toLocaleString()}</strong></td></tr>`).join(""):'<tr><td colspan="4" class="muted">No outbound records for the selected month/location.</td></tr>';
}
function drawStockRunway(rows) {
 const body=document.getElementById("stockRunwayBody");if(!body)return;
 const outbound=currentOutboundAnalyticsData||[];const grouped=new Map();
 rows.forEach(r=>{const q=Math.max(0,Number(r.quantity)||0);if(!q)return;const code=r.master_items?.item_code||r.item_id||"—",expiry=String(r.expiry_date||"").slice(0,10),batch=String(r.batch_number||""),key=`${code}||${r.warehouse_location||""}||${expiry}||${batch}`;const x=grouped.get(key)||{code,desc:r.master_items?.item_description||"",warehouse:r.warehouse_location||"—",qty:0,expiryDates:[],batch};x.qty+=q;if(expiry)x.expiryDates.push(expiry);grouped.set(key,x);});
 const output=[...grouped.values()].map(x=>{const relevant=outbound.filter(t=>(t.master_items?.item_code||String(t.item_id))===x.code&&t.warehouse_location===x.warehouse);const cutoff=new Date();cutoff.setDate(cutoff.getDate()-90);const recent=relevant.filter(t=>new Date(t.created_at)>=cutoff);const moved=recent.reduce((s,t)=>s+Math.abs(Number(t.quantity_change)||0),0);const avg=moved/90;const days=avg>0?Math.ceil(x.qty/avg):null;const runout=days===null?"—":new Date(Date.now()+days*86400000).toLocaleDateString();const exp=x.expiryDates.sort()[0]||"—";const remaining=exp==="—"?null:Math.max(1,Math.ceil((new Date(exp+'T00:00:00')-new Date(new Date().toDateString()))/86400000));const target=remaining===null?null:x.qty/remaining;return {...x,avg,runout,exp,target};}).sort((a,b)=>(a.target===null?-1:a.target)-(b.target===null?-1:b.target));
 body.innerHTML=output.length?output.slice(0,100).map(x=>`<tr><td><strong>${analyticsEsc(x.code)}</strong><small>${analyticsEsc(x.desc)} · ${analyticsEsc(x.warehouse)} · ${analyticsEsc(x.batch||"No batch")}</small></td><td>${x.qty.toLocaleString()}</td><td>${x.avg?x.avg.toFixed(2):'No history'}</td><td>${x.runout}</td><td>${x.exp}</td><td>${x.target===null?'—':x.target.toFixed(2)}</td><td>${x.target===null?'—':(x.target*30).toFixed(1)}</td></tr>`).join(""):'<tr><td colspan="7">No stock data for selected filters.</td></tr>';
}

function drawExpiryWatchlist(rows) {
    const body=document.getElementById("expiryWatchlistBody");if(!body)return;
    let expired=0,d30=0,d60=0,d90=0;const watch=[];
    rows.forEach(r=>{const q=Math.max(0,Number(r.quantity)||0),days=analyticsDaysToExpiry(r.expiry_date);if(days===null||q<=0)return;if(days<0){expired+=q;watch.push({...r,days});}else if(days<=30){d30+=q;watch.push({...r,days});}else if(days<=60){d60+=q;watch.push({...r,days});}else if(days<=90){d90+=q;watch.push({...r,days});}});
    const put=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v.toLocaleString(undefined,{maximumFractionDigits:2});};put("expiredQtyKpi",expired);put("expiring30Kpi",d30);put("expiring60Kpi",d60);put("expiring90Kpi",d90);
    watch.sort((a,b)=>a.days-b.days);const limited=watch.slice(0,100);
    body.innerHTML=limited.length?limited.map(r=>`<tr><td><strong>${analyticsEsc(r.master_items?.item_code||r.item_id||"—")}</strong><small>${analyticsEsc(r.master_items?.item_description||"")}</small></td><td>${analyticsEsc(r.warehouse_location||"—")}<small>${analyticsEsc(r.batch_number||"No batch")}</small></td><td>${analyticsEsc(String(r.expiry_date).slice(0,10))}</td><td><span class="expiry-days ${r.days<0?'is-expired':r.days<=30?'is-urgent':'is-warning'}">${r.days<0?`${Math.abs(r.days)} days overdue`:r.days===0?'Today':`${r.days} days`}</span></td><td><strong>${r.quantity.toLocaleString()}</strong></td></tr>`).join(""):'<tr><td colspan="5" class="muted">No expired or near-expiry stock found for the selected filters.</td></tr>';
}

// =====================================================
// PRODUCT PHOTO VIEWER (Supabase Storage)
// =====================================================

function setupProductPhotoViewer() {
    if (inventoryTableBody) {
        inventoryTableBody.addEventListener("click", event => {
            const button = event.target.closest("[data-product-photo-code]");
            if (!button) return;
            const code = button.getAttribute("data-product-photo-code") || "";
            openProductPhoto(code);
        });
    }
    closeProductPhotoBtn?.addEventListener("click", closeProductPhoto);
    productPhotoModal?.addEventListener("click", event => {
        if (event.target === productPhotoModal) closeProductPhoto();
    });
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && productPhotoModal && !productPhotoModal.classList.contains("hidden")) closeProductPhoto();
    });
}

async function openProductPhoto(itemCodeValue) {
    const code = String(itemCodeValue || "").trim();
    if (!code || !productPhotoModal || !productPhotoImage || !productPhotoMessage) return;

    productPhotoTitle.textContent = "🖼️ Product Photo";
    productPhotoCode.textContent = `Item Code: ${code}`;
    productPhotoMessage.textContent = "Loading product photo…";
    productPhotoMessage.className = "message";
    productPhotoImage.classList.add("hidden");
    productPhotoImage.removeAttribute("src");
    productPhotoModal.classList.remove("hidden");

    // Try the displayed item code first, then common O/0 confusion in codes.
    // Example: displayed PARO472 can still find the storage file PAR0472.jpg.
    // This affects photo lookup only; it does not modify inventory records.
    const codeCandidates = [...new Set([code, code.replace(/[oO]/g, "0")])];
    const extensions = ["jpg", "jpeg", "png", "webp"];
    let lastError = null;
    for (const candidateCode of codeCandidates) {
      for (const ext of extensions) {
        const path = `${PRODUCT_PHOTO_FOLDER}/${candidateCode}.${ext}`;
        try {
            // Bucket is configured as PUBLIC, so use its public URL.
            const { data } = supabaseClient.storage
                .from(PRODUCT_PHOTO_BUCKET)
                .getPublicUrl(path);
            const publicUrl = data?.publicUrl;
            if (!publicUrl) continue;

            const loaded = await new Promise(resolve => {
                const img = new Image();
                img.onload = () => resolve(true);
                img.onerror = () => resolve(false);
                img.src = publicUrl;
            });
            if (!loaded) continue;

            productPhotoImage.src = publicUrl;
            productPhotoImage.alt = `Product photo for ${candidateCode}`;
            productPhotoImage.classList.remove("hidden");
            productPhotoMessage.textContent = "";
            return;
        } catch (error) {
            lastError = error;
        }
      }
    }

    productPhotoMessage.textContent = lastError
        ? `Hindi ma-load ang picture para sa ${code}. I-check ang Storage access policy at kung ang file ay nasa ${PRODUCT_PHOTO_FOLDER}/${code}.jpg (o .jpeg/.png/.webp).`
        : `Walang nahanap na picture para sa ${code}. Tiyaking ang filename ay ${code}.jpg (o .jpeg/.png/.webp) sa folder na ${PRODUCT_PHOTO_FOLDER}.`;
    productPhotoMessage.classList.add("error");
}

function closeProductPhoto() {
    productPhotoModal?.classList.add("hidden");
    if (productPhotoImage) {
        productPhotoImage.removeAttribute("src");
        productPhotoImage.classList.add("hidden");
    }
}


// =====================================================
// CURRENT INVENTORY TABLE RENDERER
// =====================================================

function renderInventoryTable(data) {

    inventoryTableBody.innerHTML = "";

    // Automatic display sorting: Item Code A-Z, earliest expiry first
    // within each item code, then Bin Location A-Z for matching expiry.
    const sortedData = [...data].sort((a, b) => {
        const itemA = a.master_items || {};
        const itemB = b.master_items || {};

        const codeCompare = String(itemA.item_code || "").localeCompare(
            String(itemB.item_code || ""),
            undefined,
            { numeric: true, sensitivity: "base" }
        );
        if (codeCompare !== 0) return codeCompare;

        const expiryA = String(a.expiry_date || "");
        const expiryB = String(b.expiry_date || "");
        if (!expiryA && expiryB) return 1;
        if (expiryA && !expiryB) return -1;

        const expiryCompare = expiryA.localeCompare(expiryB);
        if (expiryCompare !== 0) return expiryCompare;

        return String(a.bin_location || "").localeCompare(
            String(b.bin_location || ""),
            undefined,
            { numeric: true, sensitivity: "base" }
        );
    });

    sortedData.forEach(row => {

        const item = row.master_items || {};

        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${escapeHtml(item.item_code || "")}</td>
            <td>${escapeHtml(item.item_description || "")}</td>
            <td>${escapeHtml(row.warehouse_location || "")}</td>
            <td>${escapeHtml(row.bin_location || "")}</td>
            <td>${renderExpiryBadge(row.expiry_date)}</td>
            <td>${escapeHtml(row.batch_number || "")}</td>
            <td>${Number(row.quantity || 0).toLocaleString()}</td>
            <td><button type="button" class="secondary-btn photo-view-btn" data-product-photo-code="${escapeHtml(item.item_code || "")}" ${item.item_code ? "" : "disabled"}>🖼️ View Photo</button></td>
            <td class="admin-only">
                ${isAdmin() ? `<div class="action-buttons">
                    <button type="button" class="edit-btn" onclick="openEditInventory('${row.id}')">✏️ Edit</button>
                    <button type="button" class="delete-btn" onclick="deleteInventory('${row.id}')">🗑️ Delete</button>
                </div>` : ""}
            </td>
        `;

        inventoryTableBody.appendChild(tr);

    });

}


// =====================================================
// EDIT / DELETE CURRENT INVENTORY
// =====================================================

function populateEditItemOptions(selectedItemId) {
    if (!editItemCode) return;

    editItemCode.innerHTML = masterItems.map(item =>
        `<option value="${escapeHtml(item.id)}">${escapeHtml(item.item_code || "")}</option>`
    ).join("");

    editItemCode.value = selectedItemId || "";
    updateEditItemDescription();
}

function updateEditItemDescription() {
    if (!editItemDescription || !editItemCode) return;
    const item = masterItems.find(x => String(x.id) === String(editItemCode.value));
    editItemDescription.value = item ? (item.item_description || "") : "";
}

function openEditInventory(id) {
    if (!isAdmin()) return;
    const row = currentInventoryData.find(x => String(x.id) === String(id));
    if (!row) return;

    populateEditItemOptions(row.item_id);
    editInventoryId.value = row.id;
    editWarehouse.value = row.warehouse_location || "";
    editBin.value = row.bin_location || "";
    editExpiry.value = row.expiry_date || "";
    if (editBatchNumber) editBatchNumber.value = row.batch_number || "";
    editQuantity.value = row.quantity ?? 0;
    if (editTransferQuantity) editTransferQuantity.value = "";
    if (editTransferToWarehouse) editTransferToWarehouse.value = "";
    if (editTransferToBin) editTransferToBin.value = "";
    if (editTransferReference) editTransferReference.value = "";
    if (editTransferBinHint) editTransferBinHint.textContent = "Choose a destination warehouse to get a suggested bin.";
    clearMessage(editInventoryMessage);
    clearMessage(editTransferMessage);
    editInventoryModal.classList.remove("hidden");
    const editCard = editInventoryModal.querySelector(".modal-card");
    if (editCard) editCard.scrollTop = 0;
    editInventoryModal.scrollTop = 0;
}

function setupEditInventoryTransfer() {
    if (!editTransferToWarehouse || !editTransferStockBtn) return;
    editTransferToWarehouse.innerHTML = '<option value="">Select destination</option>' +
        WAREHOUSE_LOCATIONS.map(code => `<option value="${escapeHtml(code)}">${escapeHtml(code)}</option>`).join("");
    setupBinInput(editTransferToBin, editTransferToBinSuggestions, () => editTransferToWarehouse.value);
    editTransferToWarehouse.addEventListener("change", () => {
        const destination = editTransferToWarehouse.value;
        const source = currentInventoryData.find(row => String(row.id) === String(editInventoryId.value));
        if (!destination) {
            editTransferToBin.value = "";
            editTransferBinHint.textContent = "Choose a destination warehouse to get a suggested bin.";
            return;
        }
        const existing = currentInventoryData.find(row => row.warehouse_location === destination && row.item_id === source?.item_id && (row.expiry_date || "") === (source?.expiry_date || "") && String(row.batch_number || "") === String(source?.batch_number || "") && Number(row.quantity || 0) >= 0);
        const suggested = existing?.bin_location || `${destination}-A-1-001`;
        editTransferToBin.value = suggested;
        editTransferBinHint.textContent = existing
            ? `Suggested: existing bin for this item (${suggested}). You may choose another valid ${destination} bin.`
            : `Suggested first bin for ${destination}: ${suggested}. You may choose another valid ${destination} bin.`;
    });
    editTransferStockBtn.addEventListener("click", transferEditedInventory);
}

async function transferEditedInventory() {
    if (!isAdmin()) return;
    clearMessage(editTransferMessage);
    const sourceId = editInventoryId.value;
    const destinationWarehouse = String(editTransferToWarehouse.value || "").trim().toUpperCase();
    const destinationBin = String(editTransferToBin.value || "").trim().toUpperCase();
    const transferQty = Number(editTransferQuantity.value);
    const reference = String(editTransferReference.value || "").trim() || `ST-${new Date().toISOString().replace(/[-:.TZ]/g, "").slice(0, 14)}`;
    const source = currentInventoryData.find(row => String(row.id) === String(sourceId));

    if (!source) { showMessage(editTransferMessage, "Source inventory record not found. Refresh Current Inventory and try again.", "error"); return; }
    if (!destinationWarehouse || !WAREHOUSE_LOCATIONS.includes(destinationWarehouse)) { showMessage(editTransferMessage, "Select a valid destination warehouse.", "error"); return; }
    if (!destinationBin || !isValidBinForWarehouse(destinationBin, destinationWarehouse)) { showMessage(editTransferMessage, `Enter a valid bin for ${destinationWarehouse}.`, "error"); return; }
    if (destinationWarehouse === source.warehouse_location && destinationBin === source.bin_location) { showMessage(editTransferMessage, "Destination cannot be the same warehouse and bin as the source.", "error"); return; }
    if (!Number.isFinite(transferQty) || transferQty <= 0) { showMessage(editTransferMessage, "Transfer quantity must be greater than zero.", "error"); return; }
    if (transferQty > Number(source.quantity || 0)) { showMessage(editTransferMessage, `Insufficient source stock. Available: ${Number(source.quantity || 0).toLocaleString()}.`, "error"); return; }

    const { data: { user }, error: userError } = await supabaseClient.auth.getUser();
    if (userError || !user) { showMessage(editTransferMessage, "Your session has expired. Please log in again.", "error"); return; }
    editTransferStockBtn.disabled = true;
    editTransferStockBtn.textContent = "TRANSFERRING...";
    try {
        // Refresh source/destination quantities immediately before writing.
        const { data: freshSource, error: sourceReadError } = await supabaseClient.from("inventory")
            .select("id,item_id,warehouse_location,bin_location,expiry_date,batch_number,quantity")
            .eq("id", source.id).maybeSingle();
        if (sourceReadError) throw sourceReadError;
        if (!freshSource) throw new Error("Source stock record no longer exists.");
        const freshQty = Number(freshSource.quantity || 0);
        if (transferQty > freshQty) throw new Error(`Stock changed. Current available quantity is ${freshQty.toLocaleString()}. Refresh and try again.`);

        const { data: updatedSource, error: sourceUpdateError } = await supabaseClient.from("inventory")
            .update({ quantity: freshQty - transferQty })
            .eq("id", freshSource.id).eq("quantity", freshQty)
            .select("id,quantity").maybeSingle();
        if (sourceUpdateError) throw sourceUpdateError;
        if (!updatedSource) throw new Error("Source stock changed during transfer. No destination stock was added; refresh and retry.");

        let destinationQuery = supabaseClient.from("inventory")
            .select("id,quantity")
            .eq("item_id", freshSource.item_id)
            .eq("warehouse_location", destinationWarehouse)
            .eq("bin_location", destinationBin);
        destinationQuery = freshSource.expiry_date
            ? destinationQuery.eq("expiry_date", freshSource.expiry_date)
            : destinationQuery.is("expiry_date", null);
        destinationQuery = freshSource.batch_number
            ? destinationQuery.eq("batch_number", freshSource.batch_number)
            : destinationQuery.is("batch_number", null);
        const { data: destinationRows, error: destinationReadError } = await destinationQuery.limit(1);
        if (destinationReadError) throw destinationReadError;
        const destination = (destinationRows || [])[0];
        if (destination) {
            const destinationQty = Number(destination.quantity || 0);
            const { data: updatedDestination, error: destinationUpdateError } = await supabaseClient.from("inventory")
                .update({ quantity: destinationQty + transferQty })
                .eq("id", destination.id).eq("quantity", destinationQty)
                .select("id").maybeSingle();
            if (destinationUpdateError) throw destinationUpdateError;
            if (!updatedDestination) throw new Error("Destination stock changed during transfer. Please verify both locations before retrying.");
        } else {
            const { error: destinationInsertError } = await supabaseClient.from("inventory").insert({
                item_id: freshSource.item_id,
                warehouse_location: destinationWarehouse,
                bin_location: destinationBin,
                expiry_date: freshSource.expiry_date || null,
                batch_number: freshSource.batch_number || null,
                quantity: transferQty,
                created_by: user.id
            });
            if (destinationInsertError) throw destinationInsertError;
        }

        const { error: transactionError } = await supabaseClient.from("inventory_transactions").insert([
            { item_id: freshSource.item_id, transaction_type: "TRANSFER_OUT", warehouse_location: freshSource.warehouse_location, bin_location: freshSource.bin_location, expiry_date: freshSource.expiry_date || null, batch_number: freshSource.batch_number || null, quantity_change: -transferQty, reference_no: reference, created_by: user.id },
            { item_id: freshSource.item_id, transaction_type: "TRANSFER_IN", warehouse_location: destinationWarehouse, bin_location: destinationBin, expiry_date: freshSource.expiry_date || null, batch_number: freshSource.batch_number || null, quantity_change: transferQty, reference_no: reference, created_by: user.id }
        ]);
        if (transactionError) throw transactionError;

        showMessage(editTransferMessage, `${transferQty.toLocaleString()} transferred: ${freshSource.warehouse_location} / ${freshSource.bin_location} → ${destinationWarehouse} / ${destinationBin}. Ref: ${reference}`, "success");
        editTransferQuantity.value = "";
        editTransferReference.value = "";
        await loadInventory();
        await loadInventorySummary();
        const refreshedSource = currentInventoryData.find(row => String(row.id) === String(sourceId));
        if (refreshedSource) editQuantity.value = refreshedSource.quantity;
    } catch (error) {
        console.error("Edit modal stock transfer error:", error);
        showMessage(editTransferMessage, `Transfer failed: ${error.message || "Unknown error"}. Verify source and destination quantities before retrying.`, "error");
        await loadInventory();
    } finally {
        editTransferStockBtn.disabled = false;
        editTransferStockBtn.textContent = "↗ TRANSFER STOCK";
    }
}

function closeEditInventory() {
    if (editInventoryModal) editInventoryModal.classList.add("hidden");
}

async function saveEditedInventory() {
    if (!isAdmin()) return;

    const id = editInventoryId.value;
    const itemId = editItemCode.value;
    const qty = Number(editQuantity.value);

    if (!id || !itemId || !editWarehouse.value || !isValidBinForWarehouse(editBin.value.trim().toUpperCase(), editWarehouse.value) || !editExpiry.value || !Number.isFinite(qty) || qty < 0) {
        showMessage(editInventoryMessage, "Please complete all fields with valid values.", "error");
        return;
    }

    saveEditInventoryBtn.disabled = true;
    saveEditInventoryBtn.textContent = "SAVING...";

    try {
        const { error } = await supabaseClient
            .from("inventory")
            .update({
                item_id: itemId,
                warehouse_location: editWarehouse.value.trim().toUpperCase(),
                bin_location: editBin.value.trim().toUpperCase(),
                expiry_date: editExpiry.value,
                batch_number: String(editBatchNumber?.value || "").trim().toUpperCase() || null,
                quantity: qty
            })
            .eq("id", id);

        if (error) throw error;

        closeEditInventory();
        await loadInventory();
        await loadInventorySummary();
        alert("Inventory updated successfully.");
    } catch (error) {
        console.error("Edit inventory error:", error);
        showMessage(editInventoryMessage, "Update failed: " + (error.message || "Unknown error"), "error");
    } finally {
        saveEditInventoryBtn.disabled = false;
        saveEditInventoryBtn.textContent = "💾 SAVE CHANGES";
    }
}

async function deleteInventory(id) {
    if (!isAdmin()) return;
    const row = currentInventoryData.find(x => String(x.id) === String(id));
    if (!row) return;

    const item = row.master_items || {};
    const confirmed = window.confirm(
        `Delete this inventory record?\n\n${item.item_code || "Item"} | ${row.warehouse_location || ""} | ${row.bin_location || ""} | Qty: ${row.quantity || 0}\n\nThis deletes the inventory record only. Transaction history is preserved.`
    );
    if (!confirmed) return;

    try {
        const { error } = await supabaseClient
            .from("inventory")
            .delete()
            .eq("id", id);

        if (error) throw error;

        await loadInventory();
        await loadInventorySummary();
        alert("Inventory record deleted successfully.");
    } catch (error) {
        console.error("Delete inventory error:", error);
        alert("Delete failed: " + (error.message || "Unknown error") + "\n\nCheck your Supabase DELETE/RLS policy.");
    }
}

window.openEditInventory = openEditInventory;
window.deleteInventory = deleteInventory;

if (editItemCode) editItemCode.addEventListener("change", updateEditItemDescription);
if (closeEditModalBtn) closeEditModalBtn.addEventListener("click", closeEditInventory);
if (saveEditInventoryBtn) saveEditInventoryBtn.addEventListener("click", saveEditedInventory);
if (editInventoryModal) {
    editInventoryModal.addEventListener("click", event => {
        if (event.target === editInventoryModal) closeEditInventory();
    });
}

// =====================================================
// REFRESH / FILTER / RESET CURRENT INVENTORY
// =====================================================

if (refreshInventoryBtn) {

    refreshInventoryBtn.addEventListener(
        "click",
        loadInventory
    );

}

if (inventoryLocationFilter) {

    inventoryLocationFilter.addEventListener(
        "change",
        applyInventoryFilters
    );

}

if (inventorySearch) {

    inventorySearch.addEventListener(
        "input",
        applyInventoryFilters
    );

}


async function resetInventoryData() {

    if (!isAdmin()) return;

    const confirmed = window.confirm(
        "RESET INVENTORY DATA?\n\n" +
        "This will permanently delete ALL inventory records and ALL inventory transaction records.\n\n" +
        "Your Masterlist will NOT be deleted.\n\n" +
        "Continue?"
    );

    if (!confirmed) return;

    const secondConfirm = window.prompt(
        'Type RESET to confirm deleting all inventory data:'
    );

    if (secondConfirm !== "RESET") {
        alert("Reset cancelled.");
        return;
    }

    if (resetInventoryBtn) {
        resetInventoryBtn.disabled = true;
        resetInventoryBtn.textContent = "⏳ RESETTING...";
    }

    try {

        // Delete transaction history first.
        const {
            error: transactionError
        } = await supabaseClient
            .from("inventory_transactions")
            .delete()
            .not("id", "is", null);

        if (transactionError) {
            throw transactionError;
        }

        // Then delete all inventory rows.
        const {
            error: inventoryError
        } = await supabaseClient
            .from("inventory")
            .delete()
            .not("id", "is", null);

        if (inventoryError) {
            throw inventoryError;
        }

        currentInventoryData = [];

        if (inventorySearch) inventorySearch.value = "";
        if (inventoryLocationFilter) {
            inventoryLocationFilter.innerHTML =
                '<option value="">All Locations</option>';
            inventoryLocationFilter.value = "";
        }

        renderInventoryTable([]);

        if (inventoryFilterMessage) {
            inventoryFilterMessage.textContent =
                "Inventory has been reset. Masterlist was preserved.";
        }

        await loadInventorySummary();

        alert("Inventory reset successfully.");

    } catch (error) {

        console.error("Inventory reset error:", error);

        alert(
            "Reset failed: " +
            (error.message || "Unknown error") +
            "\n\nCheck your Supabase DELETE/RLS policies."
        );

    } finally {

        if (resetInventoryBtn) {
            resetInventoryBtn.disabled = false;
            resetInventoryBtn.textContent = "🗑️ RESET INVENTORY";
        }

    }

}

if (resetInventoryBtn) {

    resetInventoryBtn.addEventListener(
        "click",
        resetInventoryData
    );

}

// The Summary is calculated directly from the inventory table.
// Therefore resetting the Summary also resets the underlying inventory
// and transaction history, then reloads the empty Summary.
if (resetSummaryBtn) {

    resetSummaryBtn.addEventListener(
        "click",
        resetInventoryData
    );

}


// =====================================================
// INVENTORY SUMMARY
//
// GROUP BY:
// Warehouse
// Item
// Expiry Date
//
// BIN IS NOT INCLUDED
// =====================================================

function setupSummary() {

    if (!refreshSummaryBtn) return;


    refreshSummaryBtn.addEventListener(
        "click",
        loadInventorySummary
    );

    if (downloadSummaryBtn) {
        downloadSummaryBtn.addEventListener("click", downloadInventorySummary);
    }
    if (downloadAgingReportBtn) {
        downloadAgingReportBtn.addEventListener("click", downloadCoffeeAgingReport);
    }


    if (summaryWarehouse) {
        summaryWarehouse.addEventListener(
            "change",
            loadInventorySummary
        );
    }

}

// =====================================================
// LOAD SUMMARY
// =====================================================

async function loadInventorySummary() {

    if (!summaryTableBody) return;


    summaryTableBody.innerHTML = `
        <tr>
            <td colspan="7">
                Loading summary...
            </td>
        </tr>
    `;


    let query =
        supabaseClient
            .from("inventory")
            .select(`
                warehouse_location,
                expiry_date,
                batch_number,
                quantity,
                item_id,
                master_items (
                    item_code,
                    item_description,
                    category
                )
            `);


    if (
        summaryWarehouse &&
        summaryWarehouse.value
    ) {

        query =
            query.eq(
                "warehouse_location",
                summaryWarehouse.value
            );

    }


    const {
        data,
        error
    } = await query;


    if (error) {

        console.error(
            "Summary error:",
            error
        );


        summaryTableBody.innerHTML = `
            <tr>
                <td colspan="7">
                    Error loading summary:
                    ${escapeHtml(error.message)}
                </td>
            </tr>
        `;

        return;
    }


    const grouped =
        groupInventoryForSummary(data || []);

    currentSummaryData = grouped;
    renderSummaryTable(grouped);

}


function downloadInventorySummary() {
    if (!summaryTableBody) return;
    const warehouseValue = summaryWarehouse?.value || "";
    const rows = [];
    currentSummaryData = currentSummaryData || [];
    const summaryRows = currentSummaryData;
    if (!summaryRows.length) {
        alert("No Inventory Summary data to download. Please refresh the summary first.");
        return;
    }
    const exportRows = summaryRows.map(row => ({
        "Warehouse": row.warehouse || "",
        "Item Code": row.item_code || "",
        "Description": row.item_description || "",
        "Category": row.category || "",
        "Expiry Date": row.expiry_date || "",
        "Batch Number": row.batch_number || "",
        "Total Quantity": Number(row.quantity || 0)
    }));
    const worksheet = XLSX.utils.json_to_sheet(exportRows);
    worksheet["!cols"] = [{wch:14},{wch:18},{wch:48},{wch:18},{wch:15},{wch:20},{wch:16}];
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Inventory Summary");
    const today = new Date().toISOString().slice(0, 10);
    XLSX.writeFile(workbook, `Inventory_Summary${warehouseValue ? "_" + warehouseValue : ""}_${today}.xlsx`);
}


// =====================================================
// COFFEE AGING REPORT EXPORT
// Consolidates batches with the same warehouse, item and exact expiry date.
// =====================================================
async function downloadCoffeeAgingReport() {
    if (typeof XLSX === "undefined") {
        alert("Excel export library is not available. Please refresh the page and try again.");
        return;
    }

    // Always export from live Current Inventory records, not a previously loaded
    // summary snapshot. This prevents old monthly/carryover rows from being reused.
    let liveQuery = supabaseClient.from("inventory").select(`
        warehouse_location, expiry_date, batch_number, quantity,
        item_id, master_items(item_code,item_description,category)
    `);
    if (summaryWarehouse?.value) liveQuery = liveQuery.eq("warehouse_location", summaryWarehouse.value);
    const { data: liveInventory, error: liveError } = await liveQuery;
    if (liveError) {
        console.error("Coffee Aging Report live inventory error:", liveError);
        alert(`Unable to load the latest Current Inventory: ${liveError.message}`);
        return;
    }
    const liveSummary = groupInventoryForSummary(liveInventory || []);
    const isCoffee = row => {
        const category = String(row.category || "").toLowerCase();
        const code = String(row.item_code || "").toUpperCase();
        return category.includes("coffee") || /^COF/.test(code) || category.includes("coffee bundle") || category.includes("coffee subscription");
    };
    const today = new Date(); today.setHours(0,0,0,0);
    const coffeeRows = liveSummary.filter(row => {
        if (!isCoffee(row) || Number(row.quantity || 0) <= 0 || !row.expiry_date) return false;
        const expiry = new Date(`${String(row.expiry_date).slice(0,10)}T00:00:00`);
        return !Number.isNaN(expiry.getTime()) && expiry >= today; // future/current expiry only; exclude expired carryover
    });
    if (!coffeeRows.length) {
        alert("No current Coffee stock with a valid, non-expired expiry date was found for the selected warehouse.");
        return;
    }

    // Deliberately ignore batch number: same item + exact expiry + location are consolidated.
    const consolidated = new Map();
    coffeeRows.forEach(row => {
        const warehouse = row.warehouse || "";
        const itemCode = row.item_code || "";
        const expiry = row.expiry_date || "NO EXPIRY";
        const key = `${warehouse}||${itemCode}||${expiry}`;
        if (!consolidated.has(key)) consolidated.set(key, {
            warehouse, item_code: itemCode, item_description: row.item_description || "",
            expiry_date: expiry, quantity: 0
        });
        consolidated.get(key).quantity += Number(row.quantity || 0);
    });
    const records = [...consolidated.values()];
    const expiryDates = [...new Set(records.map(r => r.expiry_date).filter(d => d !== "NO EXPIRY"))].sort();
    const dateDiff = value => {
        if (!value || value === "NO EXPIRY") return null;
        const d = new Date(`${value}T00:00:00`);
        return Number.isNaN(d.getTime()) ? null : Math.ceil((d - today) / 86400000);
    };
    const monthLabel = value => {
        if (value === "NO EXPIRY") return "NO EXPIRY";
        const d = new Date(`${value}T00:00:00`);
        return d.toLocaleDateString("en-US", {month:"short", year:"numeric"}).toUpperCase();
    };
    const months = expiryDates.map(monthLabel);
    const headerRows = [
        ["", "", "COFFEE INVENTORY AGING REPORT", ...months, "GRAND TOTAL"],
        ["", "", `AS OF ${today.toLocaleDateString("en-GB")}`, ...expiryDates.map(d => d), ""],
        ["", "", "EXPIRY DATE", ...expiryDates.map(d => d), ""],
        ["", "", "SL IN DAYS", ...expiryDates.map(d => dateDiff(d) ?? "—"), ""],
        ["", "", "SL IN MONTHS", ...expiryDates.map(d => dateDiff(d) === null ? "—" : Math.floor(dateDiff(d)/30.4375)), ""]
    ];
    const dataRows = [];
    const warehouses = [...new Set(records.map(r => r.warehouse))].sort();
    let grand = new Array(expiryDates.length).fill(0);
    let grandTotal = 0;
    warehouses.forEach(wh => {
        dataRows.push([wh, "", wh, ...new Array(expiryDates.length).fill(""), ""]);
        const whRows = records.filter(r => r.warehouse === wh);
        const itemCodes = [...new Set(whRows.map(r => r.item_code))].sort();
        const whTotals = new Array(expiryDates.length).fill(0);
        itemCodes.forEach(code => {
            const itemRows = whRows.filter(r => r.item_code === code);
            const description = itemRows[0]?.item_description || "";
            const values = expiryDates.map(exp => itemRows.filter(r => r.expiry_date === exp).reduce((sum,r)=>sum+r.quantity,0));
            const total = values.reduce((a,b)=>a+b,0);
            values.forEach((v,i)=>{whTotals[i]+=v;grand[i]+=v;});
            grandTotal += total;
            dataRows.push([wh, code, description, ...values.map(v=>v || "-"), total]);
        });
        dataRows.push([wh, "", `TOTAL ${wh}`, ...whTotals.map(v=>v || "-"), whTotals.reduce((a,b)=>a+b,0)]);
    });
    dataRows.unshift(["", "", "GRAND TOTAL (ALL SELECTED LOCATIONS)", ...grand.map(v=>v || "-"), grandTotal]);
    const aoa = [...headerRows, ["", "", "WAREHOUSE", ...expiryDates.map(()=>""), ""], ["WH", "ITEM CODE", "ITEM DESCRIPTION", ...expiryDates.map((_,i)=>`EXPIRY ${i+1}`), "TOTAL QTY"], ...dataRows];
    const ws = XLSX.utils.aoa_to_sheet(aoa);
    const lastCol = aoa[0].length - 1;
    ws["!cols"] = [{wch:13},{wch:17},{wch:48}, ...expiryDates.map(()=>({wch:14})), {wch:17}];
    ws["!freeze"] = {xSplit:3, ySplit:7};
    ws["!autofilter"] = {ref: XLSX.utils.encode_range({s:{r:6,c:0},e:{r:6+dataRows.length,c:lastCol}})};
    ws["!merges"] = [
        {s:{r:0,c:2},e:{r:0,c:lastCol}},
        {s:{r:1,c:2},e:{r:1,c:2}}
    ];
    const border = {top:{style:"thin",color:{rgb:"808080"}},bottom:{style:"thin",color:{rgb:"808080"}},left:{style:"thin",color:{rgb:"808080"}},right:{style:"thin",color:{rgb:"808080"}}};
    const styleCell = (r,c,style) => { const cell=ws[XLSX.utils.encode_cell({r,c})]; if(cell) cell.s={...style,border}; };
    for(let c=0;c<=lastCol;c++) {
        styleCell(0,c,{font:{bold:true,color:{rgb:"FFFFFF"},sz:15},fill:{fgColor:{rgb:"17365D"}},alignment:{horizontal:"center",vertical:"center"}});
        for(let r=1;r<=4;r++) styleCell(r,c,{font:{bold:true,color:{rgb:"1F1F1F"}},fill:{fgColor:{rgb:r===2?"17365D":"D9EAF7"}},alignment:{horizontal:"center",vertical:"center"}});
        styleCell(6,c,{font:{bold:true,color:{rgb:"FFFFFF"}},fill:{fgColor:{rgb:"17365D"}},alignment:{horizontal:"center",vertical:"center",wrapText:true}});
    }
    // Grand total and warehouse subtotal rows; highlight rows with a single warehouse label and no item code.
    for(let r=7;r<aoa.length;r++) {
        const row=aoa[r];
        const isGrand = row[2] === "GRAND TOTAL (ALL SELECTED LOCATIONS)";
        const isBand = !row[1] && row[0] && row[2] && row[2] !== row[0];
        for(let c=0;c<=lastCol;c++) {
            if(isGrand) styleCell(r,c,{font:{bold:true},fill:{fgColor:{rgb:"F4B183"}}});
            else if(isBand) styleCell(r,c,{font:{bold:true},fill:{fgColor:{rgb:"FFF2CC"}}});
            else if(r%2===0) styleCell(r,c,{fill:{fgColor:{rgb:"F7FAFD"}}});
        }
    }
    ws["!rows"] = [{hpt:28},{hpt:22},{hpt:22},{hpt:20},{hpt:20},{hpt:6},{hpt:24}];
    const wb = XLSX.utils.book_new();

    // Separate, management-friendly dashboard worksheet (built from the same
    // consolidated item + warehouse + exact-expiry records as the aging report).
    const locationTotals = new Map();
    const expiryBuckets = [
        {label:"0–30 DAYS", min:0, max:30},
        {label:"31–60 DAYS", min:31, max:60},
        {label:"61–90 DAYS", min:61, max:90},
        {label:"91+ DAYS", min:91, max:Infinity}
    ];
    const bucketTotals = Object.fromEntries(expiryBuckets.map(b=>[b.label,0]));
    records.forEach(r => {
        locationTotals.set(r.warehouse, (locationTotals.get(r.warehouse)||0) + r.quantity);
        const days = dateDiff(r.expiry_date);
        if (days !== null) {
            const bucket = expiryBuckets.find(b=>days>=b.min && days<=b.max);
            if (bucket) bucketTotals[bucket.label] += r.quantity;
        }
    });
    const totalCoffeeQty = records.reduce((sum,r)=>sum+r.quantity,0);
    const maxLocationQty = Math.max(1,...locationTotals.values());
    const dashboard = [
        ["NCCI | COFFEE AGING & STOCK POSITION DASHBOARD"],
        [`REPORT DATE: ${today.toLocaleDateString("en-GB")}`],
        [],
        ["TOTAL COFFEE STOCK", totalCoffeeQty, "LOCATIONS", locationTotals.size, "ITEM / EXPIRY GROUPS", records.length],
        [],
        ["STOCK POSITION BY LOCATION"],
        ["WAREHOUSE","TOTAL QTY","% OF TOTAL","VISUAL STOCK BAR"]
    ];
    [...locationTotals.entries()].sort((a,b)=>b[1]-a[1]).forEach(([wh,qty])=>{
        const pct = totalCoffeeQty ? qty/totalCoffeeQty : 0;
        const blocks = "█".repeat(Math.max(1,Math.round(qty/maxLocationQty*28)));
        dashboard.push([wh,qty,pct,blocks]);
    });
    dashboard.push([], ["EXPIRY EXPOSURE"], ["EXPIRY STATUS","QUANTITY","% OF EXPIRING / TOTAL STOCK"]);
    expiryBuckets.forEach(b=>dashboard.push([b.label,bucketTotals[b.label],totalCoffeeQty?bucketTotals[b.label]/totalCoffeeQty:0]));
    dashboard.push([], ["READ ME"], ["Stock is consolidated by warehouse + item code + exact expiry date. Batch number is intentionally ignored for this report."], ["Percentages are based on the selected Inventory Summary data. Use the DETAILS sheet for filtering and row-level review."]);
    const dash = XLSX.utils.aoa_to_sheet(dashboard);
    dash["!cols"] = [{wch:30},{wch:18},{wch:24},{wch:34},{wch:20},{wch:20}];
    dash["!merges"] = [{s:{r:0,c:0},e:{r:0,c:5}},{s:{r:1,c:0},e:{r:1,c:5}},{s:{r:5,c:0},e:{r:5,c:3}},{s:{r:locationTotals.size+8,c:0},e:{r:locationTotals.size+8,c:2}}];
    const setDashStyle=(r,c,style)=>{const cell=dash[XLSX.utils.encode_cell({r,c})];if(cell)cell.s=style;};
    for(let c=0;c<6;c++) setDashStyle(0,c,{font:{bold:true,color:{rgb:"FFFFFF"},sz:18},fill:{fgColor:{rgb:"17365D"}},alignment:{horizontal:"center",vertical:"center"}});
    for(let c=0;c<6;c++) setDashStyle(1,c,{font:{italic:true,color:{rgb:"44546A"}},fill:{fgColor:{rgb:"D9EAF7"}}});
    for(let c=0;c<6;c++) setDashStyle(3,c,{font:{bold:true,color:{rgb:"FFFFFF"}},fill:{fgColor:{rgb:"4472C4"}},alignment:{horizontal:"center",vertical:"center",wrapText:true}});
    for(const r of [5,locationTotals.size+8]) for(let c=0;c<4;c++) setDashStyle(r,c,{font:{bold:true,color:{rgb:"FFFFFF"},sz:12},fill:{fgColor:{rgb:"17365D"}}});
    for(let c=0;c<4;c++) setDashStyle(6,c,{font:{bold:true,color:{rgb:"FFFFFF"}},fill:{fgColor:{rgb:"5B9BD5"}},alignment:{horizontal:"center",wrapText:true}});
    const expiryHeaderRow=locationTotals.size+9;
    for(let c=0;c<3;c++) setDashStyle(expiryHeaderRow,c,{font:{bold:true,color:{rgb:"FFFFFF"}},fill:{fgColor:{rgb:"5B9BD5"}},alignment:{horizontal:"center",wrapText:true}});
    for(let i=0;i<locationTotals.size;i++) {
        const r=7+i;
        setDashStyle(r,1,{numFmt:"#,##0",font:{bold:true,color:{rgb:"1F1F1F"}}});
        setDashStyle(r,2,{numFmt:"0.0%",font:{bold:true,color:{rgb:"1F1F1F"}}});
        setDashStyle(r,3,{font:{bold:true,color:{rgb:"4472C4"},name:"Consolas"}});
    }
    for(let i=0;i<expiryBuckets.length;i++) {
        const r=expiryHeaderRow+1+i;
        setDashStyle(r,1,{numFmt:"#,##0",font:{bold:true}});
        setDashStyle(r,2,{numFmt:"0.0%"});
        if(i<2) for(let c=0;c<3;c++) setDashStyle(r,c,{fill:{fgColor:{rgb:"FCE4D6"}},font:{bold:true,color:{rgb:"C00000"}}});
    }
    dash["!freeze"]={xSplit:0,ySplit:6};
    XLSX.utils.book_append_sheet(wb, dash, "DASHBOARD");
    XLSX.utils.book_append_sheet(wb, ws, "COFFEE AGING REPORT");
    const summary = [["WAREHOUSE","ITEM CODE","DESCRIPTION","EXPIRY DATE","SL IN DAYS","SL IN MONTHS","CONSOLIDATED QTY"]];
    records.sort((a,b)=>a.warehouse.localeCompare(b.warehouse)||a.item_code.localeCompare(b.item_code)||a.expiry_date.localeCompare(b.expiry_date)).forEach(r=>summary.push([r.warehouse,r.item_code,r.item_description,r.expiry_date,dateDiff(r.expiry_date) ?? "",dateDiff(r.expiry_date)===null?"":Math.floor(dateDiff(r.expiry_date)/30.4375),r.quantity]));
    const ws2=XLSX.utils.aoa_to_sheet(summary); ws2["!cols"]=[{wch:14},{wch:18},{wch:48},{wch:16},{wch:14},{wch:15},{wch:20}]; ws2["!autofilter"]={ref:`A1:G${summary.length}`}; ws2["!freeze"]={xSplit:0,ySplit:1};
    for(let c=0;c<7;c++) { const cell=ws2[XLSX.utils.encode_cell({r:0,c})]; if(cell) cell.s={font:{bold:true,color:{rgb:"FFFFFF"}},fill:{fgColor:{rgb:"17365D"}},alignment:{horizontal:"center"}}; }
    XLSX.utils.book_append_sheet(wb, ws2, "DETAILS");

    // Current, non-expired coffee stock expiring within the next 90 days only.
    const alertRows = records
        .map(r => ({ ...r, days: dateDiff(r.expiry_date) }))
        .filter(r => r.days !== null && r.days >= 0 && r.days <= 90 && Number(r.quantity || 0) > 0)
        .sort((a,b) => a.days - b.days || a.warehouse.localeCompare(b.warehouse) || a.item_code.localeCompare(b.item_code));
    const alertAoa = [
        ["NCCI | COFFEE EXPIRY ACTION LIST"],
        [`REPORT DATE: ${today.toLocaleDateString("en-GB")} | PRIORITY: CURRENT STOCK EXPIRING TODAY THROUGH NEXT 90 DAYS`],
        [],
        ["PRIORITY","WAREHOUSE","ITEM CODE","DESCRIPTION","EXPIRY DATE","DAYS TO EXPIRY","AVAILABLE QTY","RECOMMENDED ACTION"]
    ];
    alertRows.forEach(r => {
        const priority = r.days <= 30 ? "URGENT | 0-30 DAYS" : r.days <= 60 ? "HIGH | 31-60 DAYS" : "MONITOR | 61-90 DAYS";
        const action = r.days <= 30 ? "Prioritize dispatch; review daily" : r.days <= 60 ? "Plan accelerated outbound" : "Monitor weekly and plan allocation";
        alertAoa.push([priority,r.warehouse,r.item_code,r.item_description,r.expiry_date,r.days,r.quantity,action]);
    });
    if (!alertRows.length) alertAoa.push(["NO CURRENT COFFEE STOCK EXPIRING WITHIN THE NEXT 90 DAYS"]);
    const alertWs = XLSX.utils.aoa_to_sheet(alertAoa);
    alertWs["!cols"] = [{wch:22},{wch:14},{wch:18},{wch:48},{wch:16},{wch:17},{wch:18},{wch:42}];
    alertWs["!merges"] = [{s:{r:0,c:0},e:{r:0,c:7}},{s:{r:1,c:0},e:{r:1,c:7}}];
    alertWs["!freeze"] = {xSplit:0,ySplit:4};
    if (alertRows.length) alertWs["!autofilter"] = {ref:`A4:H${alertRows.length+4}`};
    const navy = {font:{bold:true,color:{rgb:"FFFFFF"}},fill:{fgColor:{rgb:"17365D"}},alignment:{horizontal:"center",vertical:"center",wrapText:true}};
    for (let c=0;c<8;c++) {
        const titleCell=alertWs[XLSX.utils.encode_cell({r:0,c})]; if(titleCell) titleCell.s={...navy,font:{...navy.font,sz:17}};
        const subCell=alertWs[XLSX.utils.encode_cell({r:1,c})]; if(subCell) subCell.s={font:{italic:true,color:{rgb:"44546A"}},fill:{fgColor:{rgb:"D9EAF7"}}};
        const headCell=alertWs[XLSX.utils.encode_cell({r:3,c})]; if(headCell) headCell.s={...navy,fill:{fgColor:{rgb:"4472C4"}}};
    }
    alertRows.forEach((r,i)=>{
        const rowIndex=i+4;
        const fill = r.days <= 30 ? "F4CCCC" : r.days <= 60 ? "FCE4D6" : "FFF2CC";
        const fontColor = "7F6000";
        for(let c=0;c<8;c++) {
            const cell=alertWs[XLSX.utils.encode_cell({r:rowIndex,c})];
            if(cell) cell.s={fill:{fgColor:{rgb:fill}},font:{color:{rgb:fontColor},bold:c===0},alignment:{vertical:"center",wrapText:c===3||c===7}};
        }
        const qtyCell=alertWs[XLSX.utils.encode_cell({r:rowIndex,c:6})]; if(qtyCell) qtyCell.s={...qtyCell.s,numFmt:"#,##0"};
    });
    XLSX.utils.book_append_sheet(wb, alertWs, "EXPIRY ALERTS");

    const stamp = new Date().toISOString().slice(0,10);
    XLSX.writeFile(wb, `Coffee_Aging_Report_${stamp}.xlsx`);
}

// =====================================================
// GROUP INVENTORY
// =====================================================

function groupInventoryForSummary(data) {

    const groups = {};


    data.forEach(row => {

        const item =
            row.master_items || {};


        const warehouseValue =
            row.warehouse_location || "";


        const itemCode =
            item.item_code || "";


        const expiry =
            row.expiry_date || "";

        const batch =
            row.batch_number || "";

        const key =
            `${warehouseValue}||${itemCode}||${expiry}||${batch}`;


        if (!groups[key]) {

            groups[key] = {

                warehouse:
                    warehouseValue,

                item_code:
                    itemCode,

                item_description:
                    item.item_description || "",

                category:
                    item.category || "",

                expiry_date:
                    expiry,

                batch_number:
                    batch,

                quantity: 0

            };

        }


        groups[key].quantity +=
            Number(row.quantity || 0);

    });


    return Object.values(groups);

}


// =====================================================
// RENDER SUMMARY TABLE
// =====================================================

function renderSummaryTable(data) {

    summaryTableBody.innerHTML = "";


    if (data.length === 0) {

        summaryTableBody.innerHTML = `
            <tr>
                <td colspan="7">
                    No inventory found.
                </td>
            </tr>
        `;

        return;
    }


    // Sort
    data.sort((a, b) => {

        if (a.warehouse !== b.warehouse) {

            return a.warehouse.localeCompare(
                b.warehouse
            );

        }


        if (a.item_code !== b.item_code) {

            return a.item_code.localeCompare(
                b.item_code
            );

        }


        if (!a.expiry_date && b.expiry_date) return 1;
        if (a.expiry_date && !b.expiry_date) return -1;
        return String(a.expiry_date || "").localeCompare(
            String(b.expiry_date || "")
        );

    });


    data.forEach(row => {

        const tr =
            document.createElement("tr");


        tr.innerHTML = `
            <td>
                ${escapeHtml(
                    row.warehouse
                )}
            </td>

            <td>
                ${escapeHtml(
                    row.item_code
                )}
            </td>

            <td>
                ${escapeHtml(
                    row.item_description
                )}
            </td>

            <td>
                ${escapeHtml(
                    row.category
                )}
            </td>

            <td>
                ${renderExpiryBadge(row.expiry_date)}
            </td>

            <td>${escapeHtml(row.batch_number || "")}</td>

            <td>
                <strong>
                    ${Number(
                        row.quantity
                    ).toLocaleString()}
                </strong>
            </td>
        `;


        summaryTableBody.appendChild(tr);

    });

}


// =====================================================
// MASTERLIST EXCEL UPLOAD
// =====================================================

function setupMasterlist() {
    if (uploadMasterlistBtn) {
        uploadMasterlistBtn.addEventListener("click", uploadMasterlist);
    }

    if (masterlistSearch) {
        masterlistSearch.addEventListener("input", renderMasterlistTable);
    }
}


async function uploadMasterlist() {

    if (!isAdmin()) return;

    clearMessage(masterlistMessage);


    const file =
        masterlistFile.files[0];


    if (!file) {

        showMessage(
            masterlistMessage,
            "Please select an Excel file first.",
            "error"
        );

        return;
    }


    uploadMasterlistBtn.disabled = true;

    uploadMasterlistBtn.textContent =
        "UPLOADING...";


    try {

        const arrayBuffer =
            await file.arrayBuffer();


        const workbook =
            XLSX.read(
                arrayBuffer,
                {
                    type: "array"
                }
            );


        const firstSheetName =
            workbook.SheetNames[0];


        const worksheet =
            workbook.Sheets[firstSheetName];


        const rows =
            XLSX.utils.sheet_to_json(
                worksheet,
                {
                    defval: ""
                }
            );


        if (!rows.length) {

            throw new Error(
                "The Excel file is empty."
            );

        }


        const records =
            prepareMasterlistRecords(rows);


        if (!records.length) {

            throw new Error(
                "No valid masterlist records found."
            );

        }


        // Upsert in batches
        const batchSize = 500;


        for (
            let i = 0;
            i < records.length;
            i += batchSize
        ) {

            const batch =
                records.slice(
                    i,
                    i + batchSize
                );


            const {
                error
            } = await supabaseClient
                .from("master_items")
                .upsert(
                    batch,
                    {
                        onConflict: "item_code"
                    }
                );


            if (error) {

                throw error;

            }

        }


        showMessage(
            masterlistMessage,
            `${records.length} item(s) uploaded successfully!`,
            "success"
        );


        await loadMasterlist();


    } catch (error) {

        console.error(
            "Masterlist upload error:",
            error
        );


        showMessage(
            masterlistMessage,
            "Upload failed: " +
            error.message,
            "error"
        );

    }


    uploadMasterlistBtn.disabled = false;

    uploadMasterlistBtn.textContent =
        "📥 UPLOAD MASTERLIST";

}


// =====================================================
// PREPARE MASTERLIST
// =====================================================

function prepareMasterlistRecords(rows) {

    const records = [];


    rows.forEach(row => {

        const code =
            getColumnValue(
                row,
                [
                    "Item Code",
                    "ItemCode",
                    "item_code",
                    "ITEM CODE",
                    "Code"
                ]
            );


        const description =
            getColumnValue(
                row,
                [
                    "Item Description",
                    "Description",
                    "item_description",
                    "ITEM DESCRIPTION"
                ]
            );


        const categoryValue =
            getColumnValue(
                row,
                [
                    "Category",
                    "category",
                    "CATEGORY"
                ]
            );


        if (!code || !description) {
            return;
        }


        records.push({

            item_code:
                String(code).trim(),

            item_description:
                String(description).trim(),

            category:
                categoryValue
                    ? String(categoryValue).trim()
                    : null

        });

    });


    return records;

}


// =====================================================
// GET EXCEL COLUMN VALUE
// =====================================================

function getColumnValue(row, possibleNames) {

    for (const name of possibleNames) {

        if (
            Object.prototype.hasOwnProperty.call(
                row,
                name
            )
        ) {

            return row[name];

        }

    }


    return "";

}


// =====================================================
// HELPERS
// =====================================================

function showMessage(
    element,
    message,
    type
) {

    if (!element) return;


    element.textContent =
        message;


    element.className =
        "message " + type;

}


function clearMessage(element) {

    if (!element) return;


    element.textContent = "";

    element.className = "message";

}


function escapeHtml(value) {

    if (value === null ||
        value === undefined) {

        return "";

    }


    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


function formatDate(dateValue) {

    if (!dateValue) {
        return "";
    }


    const date =
        new Date(dateValue);


    if (isNaN(date.getTime())) {
        return dateValue;
    }


    return date.toLocaleDateString(
        "en-US",
        {
            month: "2-digit",
            day: "2-digit",
            year: "numeric"
        }
    );

}

// =====================================================
// OUTBOUND UPLOAD
// =====================================================

function normalizeOutboundDate(value) {

    if (
        value === null ||
        value === undefined ||
        value === ""
    ) {
        return "";
    }

    // JavaScript Date
    if (
        value instanceof Date &&
        !isNaN(value.getTime())
    ) {
        const year = value.getFullYear();
        const month =
            String(value.getMonth() + 1).padStart(2, "0");
        const day =
            String(value.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    // Excel serial date
    if (typeof value === "number") {

        const excelEpoch =
            new Date(Date.UTC(1899, 11, 30));

        const date =
            new Date(
                excelEpoch.getTime() +
                value * 86400000
            );

        if (!isNaN(date.getTime())) {

            const year =
                date.getUTCFullYear();

            const month =
                String(
                    date.getUTCMonth() + 1
                ).padStart(2, "0");

            const day =
                String(
                    date.getUTCDate()
                ).padStart(2, "0");

            return `${year}-${month}-${day}`;
        }
    }

    const text =
        String(value).trim();

    if (!text) {
        return "";
    }

    // YYYY-MM-DD
    if (
        /^\d{4}-\d{1,2}-\d{1,2}$/.test(text)
    ) {

        const parts =
            text.split("-");

        return `${parts[0]}-${String(parts[1]).padStart(2, "0")}-${String(parts[2]).padStart(2, "0")}`;
    }

    // MM/DD/YYYY
    if (
        /^\d{1,2}\/\d{1,2}\/\d{4}$/.test(text)
    ) {

        const parts =
            text.split("/");

        return `${parts[2]}-${String(parts[0]).padStart(2, "0")}-${String(parts[1]).padStart(2, "0")}`;
    }

    // MM-DD-YYYY
    if (
        /^\d{1,2}-\d{1,2}-\d{4}$/.test(text)
    ) {

        const parts =
            text.split("-");

        return `${parts[2]}-${String(parts[0]).padStart(2, "0")}-${String(parts[1]).padStart(2, "0")}`;
    }

    const parsed =
        new Date(text);

    if (!isNaN(parsed.getTime())) {

        const year =
            parsed.getFullYear();

        const month =
            String(
                parsed.getMonth() + 1
            ).padStart(2, "0");

        const day =
            String(
                parsed.getDate()
            ).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    return "";
}


// =====================================================
// GET OUTBOUND COLUMN
// =====================================================

function getOutboundColumn(row, names) {

    if (!row) {
        return "";
    }

    for (const name of names) {

        if (
            Object.prototype.hasOwnProperty.call(
                row,
                name
            )
        ) {
            return row[name];
        }
    }

    // Case-insensitive fallback
    const rowKeys =
        Object.keys(row);

    for (const name of names) {

        const foundKey =
            rowKeys.find(
                key =>
                    String(key)
                        .trim()
                        .toLowerCase() ===
                    String(name)
                        .trim()
                        .toLowerCase()
            );

        if (foundKey !== undefined) {
            return row[foundKey];
        }
    }

    return "";
}


// =====================================================
// SHOW OUTBOUND MESSAGE
// =====================================================

function showOutboundMessage(
    message,
    type = ""
) {

    if (!outboundMessage) {
        return;
    }

    outboundMessage.textContent =
        message || "";

    outboundMessage.className =
        "message";

    if (type) {
        outboundMessage.classList.add(type);
    }
}


// =====================================================
// VALIDATE OUTBOUND ROW
// =====================================================

function validateOutboundRow(row) {

    if (!row) return "Invalid row.";
    if (!row.itemCode) return "Missing Item Code.";
    if (!row.warehouse) return "Missing Warehouse.";
    if (!WAREHOUSE_LOCATIONS.includes(String(row.warehouse).trim().toUpperCase())) return `Unknown Warehouse Location: ${row.warehouse}. Use one of: ${WAREHOUSE_LOCATIONS.join(", ")}.`;
    const outboundMaster = (masterItems || []).find(item => String(item.item_code || "").trim().toUpperCase() === String(row.itemCode).trim().toUpperCase());
    // Expiry is selected automatically from stock using FEFO; the upload does not need an expiry column.

    if (
        row.quantity === "" ||
        row.quantity === null ||
        row.quantity === undefined ||
        !Number.isFinite(Number(row.quantity)) ||
        Number(row.quantity) <= 0
    ) return "Quantity must be greater than zero.";

    if (Array.isArray(masterItems)) {
        const itemExists = masterItems.some(item =>
            String(item.item_code || "").trim().toUpperCase() ===
            String(row.itemCode).trim().toUpperCase()
        );
        if (!itemExists) return "Item Code not found in Masterlist.";
    }

    return "";
}


// =====================================================
// OUTBOUND TABLE HEADER
// =====================================================

function setupOutboundTableHeader() {
    if (!outboundTableBody) return;
    const table = outboundTableBody.closest("table");
    const thead = table?.querySelector("thead");
    if (!thead) return;
    thead.innerHTML = `
        <tr>
            <th>Item Code</th>
            <th>Warehouse</th>
            <th>Stock Allocation</th>
            <th>Quantity</th>
            <th>Reference / SO / DR (Optional)</th>
            <th>Action</th>
        </tr>
    `;
}


// =====================================================
// INBOUND UPLOAD
// Required Excel columns: Item Code, Warehouse, Bin, Quantity. Expiry Date is required for coffee categories only; Batch Number is optional.
// =====================================================
function showInboundMessage(message, type = "") {
    if (!inboundMessage) return;
    inboundMessage.textContent = message || "";
    inboundMessage.className = "message";
    if (type) inboundMessage.classList.add(type);
}

function validateInboundRow(row) {
    if (!row.itemCode) return "Item Code is required.";
    if (!masterItems.some(item => String(item.item_code || "").trim().toUpperCase() === row.itemCode)) {
        return `Item Code ${row.itemCode} was not found in Masterlist.`;
    }
    if (!row.warehouse) return "Warehouse is required.";
    if (!WAREHOUSE_LOCATIONS.includes(row.warehouse)) return `Unknown warehouse: ${row.warehouse}.`;
    if (!row.bin) return "Bin is required.";
    if (!isValidBinForWarehouse(row.bin, row.warehouse)) return `Invalid Bin ${row.bin}. Expected format: ${row.warehouse}-A-1-001.`;
    const inboundMaster = masterItems.find(item => String(item.item_code || "").trim().toUpperCase() === row.itemCode);
    if (itemRequiresExpiry(inboundMaster) && (!row.expiryDate || !/^\d{4}-\d{2}-\d{2}$/.test(row.expiryDate) || Number.isNaN(new Date(row.expiryDate + "T00:00:00").getTime()))) return "A valid Expiry Date is required for coffee items only.";
    if (row.quantity === "" || !Number.isFinite(Number(row.quantity)) || Number(row.quantity) <= 0) return "Quantity must be a number greater than 0.";
    return "";
}

function renderInboundPreview() {
    if (!inboundTableBody) return;
    inboundTableBody.innerHTML = "";
    if (!pendingInbound.length) {
        inboundTableBody.innerHTML = '<tr><td colspan="6" class="empty-state">No inbound data loaded.</td></tr>';
        return;
    }
    pendingInbound.forEach((row, index) => {
        const validation = validateInboundRow(row);
        const tr = document.createElement("tr");
        tr.innerHTML = `<td>${escapeHtml(row.itemCode)}</td><td>${escapeHtml(row.warehouse)}</td><td>${escapeHtml(row.bin)}</td><td>${escapeHtml(row.expiryDate)}</td><td>${escapeHtml(row.batchNumber || "")}</td><td>${Number(row.quantity || 0).toLocaleString()}</td>`;
        if (validation) tr.title = `Excel row ${index + 2}: ${validation}`;
        inboundTableBody.appendChild(tr);
    });
}

function setupInboundUpload() {
    if (inboundUploadInitialized) return;
    if (!inboundFile || !previewInboundBtn || !inboundTableBody || !processInboundBtn) {
        console.warn("Inbound Upload elements not found. Check inbound HTML IDs.");
        return;
    }
    inboundUploadInitialized = true;
    renderInboundPreview();

    previewInboundBtn.addEventListener("click", async () => {
        if (!isAdmin()) {
            showInboundMessage("Only admin users can process inbound transactions.", "error");
            return;
        }
        const file = inboundFile.files && inboundFile.files[0];
        if (!file) {
            showInboundMessage("Please select an Excel file first.", "error");
            return;
        }
        try {
            showInboundMessage("Reading inbound file...", "info");
            const workbook = XLSX.read(await file.arrayBuffer(), { type: "array", cellDates: true });
            if (!workbook.SheetNames || !workbook.SheetNames.length) throw new Error("No worksheet found.");
            const rows = XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]], { defval: "", raw: true });
            if (!rows.length) {
                pendingInbound = [];
                renderInboundPreview();
                showInboundMessage("The Excel file is empty.", "error");
                return;
            }
            pendingInbound = rows.map(row => {
                const code = String(getOutboundColumn(row, ["Item Code", "ItemCode", "item_code", "ITEM CODE", "Code"]) || "").trim().toUpperCase();
                const wh = String(getOutboundColumn(row, ["Warehouse", "Warehouse Location", "warehouse_location", "LOCATION"]) || "").trim().toUpperCase();
                const bin = String(getOutboundColumn(row, ["Bin", "Bin Location", "bin_location", "BIN"]) || "").trim().toUpperCase();
                const expiry = normalizeOutboundDate(getOutboundColumn(row, ["Expiry Date", "Expiry", "expiry_date", "EXPIRY DATE"]));
                const batch = String(getOutboundColumn(row, ["Batch Number", "Batch No", "batch_number", "BATCH"]) || "").trim().toUpperCase();
                const q = getOutboundColumn(row, ["Quantity", "Qty", "QTY", "quantity"]);
                return { itemCode: code, warehouse: wh, bin, expiryDate: expiry, batchNumber: batch, quantity: q === "" ? "" : Number(q) };
            });
            renderInboundPreview();
            const invalid = pendingInbound.map((row, i) => ({ rowNumber: i + 2, error: validateInboundRow(row) })).filter(x => x.error);
            if (invalid.length) showInboundMessage(`Preview loaded: ${pendingInbound.length} row(s). First issue at Excel row ${invalid[0].rowNumber}: ${invalid[0].error}`, "error");
            else showInboundMessage(`Preview successful: ${pendingInbound.length} row(s). No stock has been changed.`, "success");
        } catch (error) {
            console.error("Inbound preview error:", error);
            pendingInbound = [];
            renderInboundPreview();
            showInboundMessage("Unable to read inbound file: " + (error.message || "Unknown error"), "error");
        }
    });
    processInboundBtn.addEventListener("click", processInbound);
}

async function processInbound() {
    if (!isAdmin()) {
        showInboundMessage("Only admin users can process inbound transactions.", "error");
        return;
    }
    if (!pendingInbound.length) {
        showInboundMessage("Please upload and preview an inbound Excel file first.", "error");
        return;
    }
    const invalid = pendingInbound.map((row, i) => ({ rowNumber: i + 2, error: validateInboundRow(row) })).filter(x => x.error);
    if (invalid.length) {
        showInboundMessage(`Cannot process. Excel row ${invalid[0].rowNumber}: ${invalid[0].error}`, "error");
        return;
    }
    const { data: { user }, error: userError } = await supabaseClient.auth.getUser();
    if (userError || !user) {
        showInboundMessage("Your session has expired. Please login again.", "error");
        return;
    }
    processInboundBtn.disabled = true;
    const oldLabel = processInboundBtn.textContent;
    processInboundBtn.textContent = "PROCESSING...";
    try {
        showInboundMessage("Processing inbound and updating inventory...", "info");
        const { data: inventoryRows, error: inventoryError } = await supabaseClient
            .from("inventory")
            .select("id,item_id,warehouse_location,bin_location,expiry_date,batch_number,quantity");
        if (inventoryError) throw inventoryError;
        const existingRows = inventoryRows || [];
        const planned = new Map();
        const masterByCode = new Map(masterItems.map(item => [String(item.item_code || "").trim().toUpperCase(), item]));
        const keyFor = (itemId, wh, bin, expiry, batch) => `${itemId}||${wh}||${bin}||${expiry}||${batch || ""}`;
        existingRows.forEach(row => {
            const key = keyFor(row.item_id, String(row.warehouse_location || "").trim().toUpperCase(), String(row.bin_location || "").trim().toUpperCase(), normalizeOutboundDate(row.expiry_date), row.batch_number || "");
            if (!planned.has(key)) planned.set(key, { existingId: row.id, item_id: row.item_id, warehouse_location: row.warehouse_location, bin_location: row.bin_location, expiry_date: normalizeOutboundDate(row.expiry_date), batch_number: row.batch_number || "", quantity: Number(row.quantity || 0), isNew: false });
            else planned.get(key).quantity += Number(row.quantity || 0);
        });
        const inboundTotals = new Map();
        pendingInbound.forEach(row => {
            const item = masterByCode.get(row.itemCode);
            const key = keyFor(item.id, row.warehouse, row.bin, row.expiryDate, row.batchNumber);
            if (!inboundTotals.has(key)) inboundTotals.set(key, { item, row, quantity: 0 });
            inboundTotals.get(key).quantity += Number(row.quantity);
            if (!planned.has(key)) planned.set(key, { item_id: item.id, warehouse_location: row.warehouse, bin_location: row.bin, expiry_date: row.expiryDate || null, batch_number: row.batchNumber || "", quantity: 0, isNew: true });
            planned.get(key).quantity += Number(row.quantity);
        });
        // Save stock records first; log every inbound row afterward.
        for (const [key, incoming] of inboundTotals) {
            const target = planned.get(key);
            if (target.isNew) {
                const { data, error } = await supabaseClient.from("inventory").insert({ item_id: target.item_id, warehouse_location: target.warehouse_location, bin_location: target.bin_location, expiry_date: target.expiry_date || null, batch_number: target.batch_number || null, quantity: incoming.quantity, created_by: user.id }).select("id").single();
                if (error) throw error;
                target.existingId = data.id;
                target.isNew = false;
            } else {
                // Existing record(s) with the exact key are consolidated into one record to avoid lost quantity.
                const matches = existingRows.filter(r => String(r.item_id) === String(target.item_id) && String(r.warehouse_location || "").trim().toUpperCase() === String(target.warehouse_location || "").trim().toUpperCase() && String(r.bin_location || "").trim().toUpperCase() === String(target.bin_location || "").trim().toUpperCase() && normalizeOutboundDate(r.expiry_date) === target.expiry_date && String(r.batch_number || "") === String(target.batch_number || ""));
                const primary = matches[0];
                const otherIds = matches.slice(1).map(r => r.id);
                if (primary) {
                    const newQty = matches.reduce((sum, r) => sum + Number(r.quantity || 0), 0) + incoming.quantity;
                    const { error } = await supabaseClient.from("inventory").update({ quantity: newQty }).eq("id", primary.id);
                    if (error) throw error;
                    for (const id of otherIds) {
                        const { error: deleteError } = await supabaseClient.from("inventory").delete().eq("id", id);
                        if (deleteError) throw deleteError;
                    }
                } else {
                    const { error } = await supabaseClient.from("inventory").insert({ item_id: target.item_id, warehouse_location: target.warehouse_location, bin_location: target.bin_location, expiry_date: target.expiry_date || null, batch_number: target.batch_number || null, quantity: incoming.quantity, created_by: user.id });
                    if (error) throw error;
                }
            }
        }
        const transactionRows = pendingInbound.map(row => ({ item_id: masterByCode.get(row.itemCode).id, transaction_type: "INBOUND", warehouse_location: row.warehouse, bin_location: row.bin, expiry_date: row.expiryDate || null, batch_number: row.batchNumber || null, quantity_change: Number(row.quantity), reference_no: "INBOUND-UPLOAD", created_by: user.id }));
        const { error: txError } = await supabaseClient.from("inventory_transactions").insert(transactionRows);
        if (txError) throw txError;
        const count = pendingInbound.length;
        pendingInbound = [];
        inboundFile.value = "";
        renderInboundPreview();
        await loadInventory();
        await loadInventorySummary();
        showInboundMessage(`Inbound processed successfully. ${count} row(s) added to inventory.`, "success");
    } catch (error) {
        console.error("Process inbound error:", error);
        showInboundMessage("Inbound processing failed: " + (error.message || "Unknown error") + ". Please check Current Inventory before retrying, as some rows may already have been saved.", "error");
    } finally {
        processInboundBtn.disabled = false;
        processInboundBtn.textContent = oldLabel;
    }
}


// =====================================================
// SETUP OUTBOUND UPLOAD
// =====================================================

function setupOutboundUpload() {
    if (outboundUploadInitialized) return;

    if (
        !outboundFile ||
        !previewOutboundBtn
    ) {

        console.warn(
            "Outbound Upload elements not found."
        );

        return;
    }

    outboundUploadInitialized = true;
    setupOutboundTableHeader();

    // =================================================
    // PREVIEW
    // =================================================

    previewOutboundBtn.addEventListener(
        "click",
        async function () {

            if (!isAdmin()) {

                showOutboundMessage(
                    "Only admin users can process outbound transactions.",
                    "error"
                );

                return;
            }

            const file =
                outboundFile.files[0];

            if (!file) {

                showOutboundMessage(
                    "Please select an Excel file first.",
                    "error"
                );

                return;
            }

            try {

                showOutboundMessage(
                    "Reading outbound file...",
                    "info"
                );

                const arrayBuffer =
                    await file.arrayBuffer();

                const workbook =
                    XLSX.read(
                        arrayBuffer,
                        {
                            type: "array",
                            cellDates: false
                        }
                    );

                if (
                    !workbook.SheetNames ||
                    workbook.SheetNames.length === 0
                ) {

                    throw new Error(
                        "No worksheet found."
                    );
                }

                const firstSheet =
                    workbook.Sheets[
                        workbook.SheetNames[0]
                    ];

                const rows =
                    XLSX.utils.sheet_to_json(
                        firstSheet,
                        {
                            defval: "",
                            raw: true
                        }
                    );

                if (!rows.length) {

                    showOutboundMessage(
                        "The Excel file is empty.",
                        "error"
                    );

                    pendingOutbound = [];

                    renderOutboundPreview();

                    return;
                }


                // =========================================
                // CONVERT EXCEL ROWS
                // =========================================

                pendingOutbound =
                    rows.map(row => {

                        const itemCode =
                            String(
                                getOutboundColumn(
                                    row,
                                    [
                                        "Item Code",
                                        "ItemCode",
                                        "item_code",
                                        "ITEM CODE",
                                        "Code"
                                    ]
                                ) || ""
                            )
                            .trim()
                            .toUpperCase();


                        const warehouse =
                            String(
                                getOutboundColumn(
                                    row,
                                    [
                                        "Warehouse",
                                        "Warehouse Location",
                                        "warehouse_location",
                                        "LOCATION"
                                    ]
                                ) || ""
                            )
                            .trim()
                            .toUpperCase();


                        const expiryDate =
                            normalizeOutboundDate(
                                getOutboundColumn(
                                    row,
                                    [
                                        "Expiry Date",
                                        "Expiry",
                                        "expiry_date",
                                        "EXPIRY DATE"
                                    ]
                                )
                            );


                        const quantityValue =
                            getOutboundColumn(
                                row,
                                [
                                    "Quantity",
                                    "Qty",
                                    "QTY",
                                    "quantity"
                                ]
                            );

                        const quantity =
                            quantityValue === ""
                                ? ""
                                : Number(
                                    quantityValue
                                );
                        const referenceNo = String(getOutboundColumn(row, ["SO Number", "SO No", "SO#", "DR Number", "DR No", "DR#", "Reference", "Reference.", "Reference No", "Reference Number", "reference_no"]) || "").trim();
return {
                            itemCode,
                            warehouse,
                            expiryDate,
                            quantity,
                            referenceNo
                        };
                    });


                // =========================================
                // SHOW PREVIEW
                // =========================================

                renderOutboundPreview();


                const invalidRows =
                    pendingOutbound
                        .map(
                            (row, index) => ({
                                rowNumber:
                                    index + 2,

                                error:
                                    validateOutboundRow(
                                        row
                                    )
                            })
                        )
                        .filter(
                            row =>
                                row.error
                        );


                if (
                    invalidRows.length > 0
                ) {

                    showOutboundMessage(
                        `${pendingOutbound.length} row(s) loaded. ${invalidRows.length} row(s) need correction before processing.`,
                        "error"
                    );

                } else {

                    showOutboundMessage(
                        `${pendingOutbound.length} row(s) loaded. Please review before processing.`,
                        "success"
                    );
                }

            } catch (error) {

                console.error(
                    "Outbound preview error:",
                    error
                );

                showOutboundMessage(
                    "Unable to read outbound file: " +
                    (
                        error.message ||
                        "Unknown error"
                    ),
                    "error"
                );
            }
        }
    );


    // =================================================
    // PROCESS BUTTON
    // =================================================

    if (processOutboundBtn) {

        processOutboundBtn.addEventListener(
            "click",
            processOutbound
        );
    }


    // =================================================
    // CANCEL BUTTON
    // =================================================

    if (cancelOutboundBtn) {

        cancelOutboundBtn.addEventListener(
            "click",
            cancelOutboundUpload
        );
    }
}


// =====================================================
// RENDER OUTBOUND PREVIEW
// =====================================================

function renderOutboundPreview() {
    if (!outboundTableBody) return;
    outboundTableBody.innerHTML = "";

    if (!pendingOutbound || pendingOutbound.length === 0) {
        outboundTableBody.innerHTML = `<tr><td colspan="6" class="empty-state">No outbound data loaded.</td></tr>`;
        return;
    }

    pendingOutbound.forEach((row, index) => {
        const validation = validateOutboundRow(row);
        const tr = document.createElement("tr");
        if (validation) tr.classList.add("invalid-row");
        tr.innerHTML = `
            <td><input type="text" value="${escapeHtml(row.itemCode || "")}" data-field="itemCode" data-index="${index}" class="outbound-edit-input"></td>
            <td><input type="text" value="${escapeHtml(row.warehouse || "")}" data-field="warehouse" data-index="${index}" class="outbound-edit-input"></td>
            <td><span class="muted">Automatic: FEFO (Coffee), then lowest bin</span></td>
            <td><input type="number" min="0" step="0.01" value="${Number.isFinite(Number(row.quantity)) ? row.quantity : ""}" data-field="quantity" data-index="${index}" class="outbound-edit-input"></td>
            <td><input type="text" value="${escapeHtml(row.referenceNo || "")}" placeholder="Optional Reference / SO / DR" data-field="referenceNo" data-index="${index}" class="outbound-edit-input"></td>
            <td><button type="button" class="outbound-remove-btn" data-remove-index="${index}">🗑 Remove</button></td>
        `;
        outboundTableBody.appendChild(tr);
    });
    setupOutboundEditing();
}


// =====================================================
// OUTBOUND EDITING
// =====================================================

function setupOutboundEditing() {

    if (!outboundTableBody) {
        return;
    }

    const inputs =
        outboundTableBody.querySelectorAll(
            ".outbound-edit-input"
        );


    inputs.forEach(input => {

        input.addEventListener(
            "input",
            function () {

                const index =
                    Number(
                        this.dataset.index
                    );

                const field =
                    this.dataset.field;

                if (
                    !pendingOutbound[index] ||
                    !field
                ) {
                    return;
                }

                let value =
                    this.value;


                if (
                    field === "itemCode" ||
                    field === "warehouse"
                ) {

                    value =
                        value
                            .trim()
                            .toUpperCase();
                }


                if (
                    field === "expiryDate"
                ) {

                    value =
                        normalizeOutboundDate(
                            value
                        );
                }


                if (
                    field === "quantity"
                ) {

                    value =
                        value === ""
                            ? ""
                            : Number(value);
                }


                pendingOutbound[index][field] =
                    value;

                refreshOutboundRowStatus(
                    index
                );
            }
        );
    });


    const removeButtons =
        outboundTableBody.querySelectorAll(
            ".outbound-remove-btn"
        );


    removeButtons.forEach(button => {

        button.addEventListener(
            "click",
            function () {

                const index =
                    Number(
                        this.dataset.removeIndex
                    );

                removeOutboundRow(index);
            }
        );
    });
}


// =====================================================
// REFRESH ROW VALIDATION
// =====================================================

function refreshOutboundRowStatus(
    index
) {

    if (!outboundTableBody) {
        return;
    }

    const rows =
        outboundTableBody.querySelectorAll(
            "tr"
        );

    const row =
        rows[index];

    if (!row) {
        return;
    }

    const validation =
        validateOutboundRow(
            pendingOutbound[index]
        );

    if (validation === "") {

        row.classList.remove(
            "invalid-row"
        );

        row.title = "";

    } else {

        row.classList.add(
            "invalid-row"
        );

        row.title = validation;
    }
}


// =====================================================
// REMOVE OUTBOUND ROW
// =====================================================

function removeOutboundRow(index) {

    if (
        !pendingOutbound ||
        !pendingOutbound[index]
    ) {
        return;
    }

    pendingOutbound.splice(
        index,
        1
    );

    renderOutboundPreview();

    showOutboundMessage(
        pendingOutbound.length
            ? `${pendingOutbound.length} outbound row(s) remaining.`
            : "All outbound rows were removed.",
        "info"
    );
}


// =====================================================
// CANCEL OUTBOUND UPLOAD
// =====================================================

function cancelOutboundUpload() {

    pendingOutbound = [];

    if (outboundFile) {
        outboundFile.value = "";
    }

    if (outboundTableBody) {

        outboundTableBody.innerHTML = `
            <tr>
                <td
                    colspan="5"
                    class="empty-state"
                >
                    No outbound data loaded.
                </td>
            </tr>
        `;
    }

    showOutboundMessage(
        "Outbound upload cancelled. No inventory was changed.",
        "info"
    );
}


// =====================================================
// PROCESS OUTBOUND
// =====================================================

async function processOutbound() {
    if (!isAdmin()) {
        showOutboundMessage("Only admin users can process outbound transactions.", "error");
        return;
    }
    if (!Array.isArray(pendingOutbound) || pendingOutbound.length === 0) {
        showOutboundMessage("Please upload and preview an outbound Excel file first.", "error");
        return;
    }

    const invalidRows = pendingOutbound.map((row, index) => ({ rowNumber: index + 2, error: validateOutboundRow(row) })).filter(row => row.error);
    if (invalidRows.length) {
        const first = invalidRows[0];
        showOutboundMessage(`Cannot process. Excel row ${first.rowNumber}: ${first.error}`, "error");
        return;
    }

    showOutboundMessage("Validating total stock and bin allocation...", "info");
    const inventoryLoaded = await loadInventory();
    if (inventoryLoaded !== true) {
        showOutboundMessage("Unable to load current inventory. Nothing was processed.", "error");
        return;
    }

    try {
        const { data: { user }, error: userError } = await supabaseClient.auth.getUser();
        if (userError) throw userError;
        if (!user) throw new Error("Your session has expired. Please login again.");

        // Group demand by Item Code + Warehouse + optional external reference. Excel Bin and Expiry columns are intentionally not required: the system selects stock automatically. Coffee uses FEFO (earliest expiry first), then lowest bin; non-coffee uses lowest bin.
        const keyFor = (itemCode, warehouse, referenceNo = "") =>
            `${String(itemCode || "").trim().toUpperCase()}||${String(warehouse || "").trim().toUpperCase()}||${String(referenceNo || "").trim().toUpperCase()}`;

        const demandMap = new Map();
        for (const row of pendingOutbound) {
            const baseKey = keyFor(row.itemCode, row.warehouse);
            const key = `${baseKey}||${String(row.referenceNo || "").trim().toUpperCase()}`;
            const existing = demandMap.get(key) || { itemCode: row.itemCode, warehouse: row.warehouse, referenceNo: row.referenceNo || "", baseKey, quantity: 0 };
            existing.quantity += Number(row.quantity);
            demandMap.set(key, existing);
        }

        const inventoryGroups = new Map();
        for (const inv of currentInventoryData) {
            const itemCode = String(inv.master_items?.item_code || "").trim().toUpperCase();
            const warehouse = String(inv.warehouse_location || "").trim().toUpperCase();
            const key = keyFor(itemCode, warehouse);
            if (!inventoryGroups.has(key)) inventoryGroups.set(key, []);
            inventoryGroups.get(key).push(inv);
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const masterByCode = new Map((masterItems || []).map(item => [String(item.item_code || "").trim().toUpperCase(), item]));
        const eligibleRowsByKey = new Map();

        // Validate the complete requested quantity before any database write.
        for (const [key, demand] of demandMap) {
            const master = masterByCode.get(String(demand.itemCode).trim().toUpperCase());
            const requiresExpiry = itemRequiresExpiry(master);
            const eligible = (inventoryGroups.get(demand.baseKey) || []).filter(inv => {
                const qty = Number(inv.quantity || 0);
                if (!Number.isFinite(qty) || qty <= 0) return false;
                if (!requiresExpiry) return true;
                if (!inv.expiry_date) return false;
                const expiry = new Date(String(inv.expiry_date).slice(0, 10) + "T00:00:00");
                return !Number.isNaN(expiry.getTime()) && expiry >= today;
            });
            const available = eligible.reduce((sum, inv) => sum + Number(inv.quantity || 0), 0);
            if (demand.quantity > available) {
                const reason = requiresExpiry ? "eligible unexpired stock" : "available stock";
                showOutboundMessage(`Insufficient ${reason} for ${demand.itemCode} / ${demand.warehouse}. Required: ${demand.quantity}, Available: ${available}. Nothing was processed.`, "error");
                return;
            }
            eligibleRowsByKey.set(key, eligible);
        }

        // Do not use Excel Bin or Expiry as allocation instructions. Select actual inventory rows automatically: Coffee FEFO (earliest expiry first), then lowest bin; non-coffee lowest bin first.
        const simulatedQty = new Map();
        const allocationPlan = [];
        for (const [key, demand] of demandMap) {
            const master = masterByCode.get(String(demand.itemCode).trim().toUpperCase());
            const requiresExpiry = itemRequiresExpiry(master);
            const matches = (eligibleRowsByKey.get(key) || []).slice().sort((a, b) => {
                if (requiresExpiry) {
                    const ea = String(a.expiry_date || "9999-12-31").slice(0, 10);
                    const eb = String(b.expiry_date || "9999-12-31").slice(0, 10);
                    const expiryOrder = ea.localeCompare(eb);
                    if (expiryOrder) return expiryOrder;
                }
                return String(a.bin_location || "").trim().toUpperCase().localeCompare(String(b.bin_location || "").trim().toUpperCase(), undefined, { numeric: true, sensitivity: "base" }) || String(a.id).localeCompare(String(b.id), undefined, { numeric: true });
            });
            let remaining = Number(demand.quantity);
            for (const inv of matches) {
                if (remaining <= 0) break;
                const available = simulatedQty.has(inv.id) ? simulatedQty.get(inv.id) : Number(inv.quantity || 0);
                if (available <= 0) continue;
                const deduct = Math.min(remaining, available);
                allocationPlan.push({ inventoryRow: inv, deduct, itemCode: demand.itemCode, warehouse: demand.warehouse, referenceNo: demand.referenceNo || "" });
                simulatedQty.set(inv.id, available - deduct);
                remaining -= deduct;
            }
            if (remaining > 0) throw new Error(`Unable to allocate complete quantity for ${demand.itemCode} / ${demand.warehouse}. Nothing was processed.`);
        }

        showOutboundMessage(`Stock validated. Processing ${allocationPlan.length} bin allocation(s)...`, "info");
        const outboundRunRef = `OUT-${new Date().toISOString().replace(/[-:.TZ]/g, "").slice(0, 14)}`;
        const appliedQty = new Map();
        for (const allocation of allocationPlan) {
            const inv = allocation.inventoryRow;
            const previousApplied = appliedQty.get(inv.id) || 0;
            const newQuantity = Number(inv.quantity || 0) - previousApplied - allocation.deduct;
            if (newQuantity < 0) throw new Error(`Safety check stopped a negative quantity for ${allocation.itemCode} / ${inv.bin_location}.`);

            const expectedCurrentQty = Number(inv.quantity || 0) - previousApplied;
            const { data: updatedInventory, error: updateError } = await supabaseClient
                .from("inventory").update({ quantity: newQuantity })
                .eq("id", inv.id).eq("quantity", expectedCurrentQty)
                .select("id,quantity").maybeSingle();
            if (updateError) throw updateError;
            if (!updatedInventory) throw new Error(`Could not deduct ${allocation.itemCode} from ${inv.warehouse_location} / ${inv.bin_location}. The row was not updated (stock changed or permission denied). No further outbound rows were processed; verify inventory before retrying.`);
            appliedQty.set(inv.id, previousApplied + allocation.deduct);

            // Keep one OUTBOUND audit row per bin deduction, including the actual bin used.
            const { error: transactionError } = await supabaseClient.from("inventory_transactions").insert({
                item_id: inv.item_id,
                transaction_type: "OUTBOUND",
                warehouse_location: inv.warehouse_location,
                bin_location: inv.bin_location,
                expiry_date: inv.expiry_date,
                batch_number: inv.batch_number || null,
                quantity_change: -allocation.deduct,
                reference_no: allocation.referenceNo || outboundRunRef,
                created_by: user.id
            });
            if (transactionError) throw transactionError;
        }

        pendingOutbound = [];
        if (outboundFile) outboundFile.value = "";
        if (outboundTableBody) outboundTableBody.innerHTML = `<tr><td colspan="6" class="empty-state">No outbound data loaded.</td></tr>`;
        showOutboundMessage("Outbound processed successfully. Coffee stock was allocated FEFO (earliest valid expiry first), then lowest bin. Other categories used lowest bin first. Actual expiry, batch and bin were recorded per allocation.", "success");
        await loadInventory();
        await loadInventorySummary();
    } catch (error) {
        console.error("Outbound processing error:", error);
        showOutboundMessage(`Outbound processing failed: ${error.message || "Unknown error"}. If processing began before the error, check Current Inventory and Transaction History before retrying.`, "error");
    }
}

// =====================================================
// SEPARATE OUTBOUND TRANSACTION RECORDS
// =====================================================
let outboundTransactionRecords = [];
async function loadOutboundTransactionRecords() {
    const body = document.getElementById("outboundRecordsBody");
    const message = document.getElementById("outboundRecordsMessage");
    if (!body) return;
    body.innerHTML = '<tr><td colspan="10" class="empty-state">Loading outbound records...</td></tr>';
    try {
        const { data, error } = await supabaseClient
            .from("inventory_transactions")
            .select("created_at,reference_no,item_id,warehouse_location,bin_location,expiry_date,batch_number,quantity_change,created_by,master_items(item_code,item_description)")
            .eq("transaction_type", "OUTBOUND")
            .order("created_at", { ascending: false })
            .limit(5000);
        if (error) throw error;
        outboundTransactionRecords = data || [];
        renderOutboundTransactionRecords();
        if (message) message.textContent = `${outboundTransactionRecords.length} outbound allocation record(s) loaded. Showing up to 5,000 most recent records.`;
    } catch (error) {
        console.error("Outbound records load error:", error);
        body.innerHTML = `<tr><td colspan="10" class="empty-state">Unable to load outbound records: ${escapeHtml(error.message || "Unknown error")}</td></tr>`;
        if (message) message.textContent = "Check inventory_transactions SELECT access / Supabase RLS policy.";
    }
}
function renderOutboundTransactionRecords() {
    const body = document.getElementById("outboundRecordsBody");
    const search = String(document.getElementById("outboundRecordsSearch")?.value || "").trim().toLowerCase();
    if (!body) return;
    const rows = outboundTransactionRecords.filter(row => {
        const item = row.master_items || {};
        const haystack = [row.reference_no, item.item_code, item.item_description, row.warehouse_location, row.bin_location, row.batch_number, row.created_by].join(" ").toLowerCase();
        return !search || haystack.includes(search);
    });
    if (!rows.length) { body.innerHTML = '<tr><td colspan="10" class="empty-state">No matching outbound records found.</td></tr>'; return; }
    body.innerHTML = rows.map(row => {
        const item = row.master_items || {};
        const date = row.created_at ? new Date(row.created_at).toLocaleString() : "—";
        const qty = Math.abs(Number(row.quantity_change || 0));
        return `<tr><td>${escapeHtml(date)}</td><td>${escapeHtml(row.reference_no || "—")}</td><td>${escapeHtml(item.item_code || "—")}</td><td>${escapeHtml(item.item_description || "—")}</td><td>${escapeHtml(row.warehouse_location || "—")}</td><td>${escapeHtml(row.bin_location || "—")}</td><td>${escapeHtml(row.expiry_date || "—")}</td><td>${escapeHtml(row.batch_number || "—")}</td><td>${Number.isFinite(qty) ? qty.toLocaleString() : "—"}</td><td>${escapeHtml(row.created_by || "—")}</td></tr>`;
    }).join("");
}
(function setupOutboundRecordsControls() {
    const refresh = document.getElementById("refreshOutboundRecordsBtn");
    const search = document.getElementById("outboundRecordsSearch");
    if (refresh) refresh.addEventListener("click", loadOutboundTransactionRecords);
    if (search) search.addEventListener("input", renderOutboundTransactionRecords);
})();

/* =====================================================
   WAREHOUSE INVENTORY — DARK MODE TOGGLE
===================================================== */

(function () {
    function initThemeToggle() {
        const root = document.documentElement;
        const userArea = document.querySelector(".user-area");

        if (!userArea) {
            console.warn(
                "Dark Mode: Hindi nakita ang .user-area sa HTML."
            );
            return;
        }

        // Iwasang gumawa ng duplicate button.
        if (document.getElementById("themeToggleBtn")) {
            return;
        }

        const button = document.createElement("button");
        button.id = "themeToggleBtn";
        button.type = "button";
        button.className = "theme-toggle-btn";
        button.setAttribute("aria-pressed", "false");

        function getSavedTheme() {
            try {
                return localStorage.getItem("warehouseTheme");
            } catch (error) {
                return null;
            }
        }

        function applyTheme(theme) {
            const isDark = theme === "dark";

            root.setAttribute(
                "data-theme",
                isDark ? "dark" : "light"
            );

            button.textContent = isDark
                ? "☀️ Light Mode"
                : "🌙 Dark Mode";

            button.setAttribute(
                "aria-pressed",
                String(isDark)
            );

            button.setAttribute(
                "aria-label",
                isDark
                    ? "Switch to Light Mode"
                    : "Switch to Dark Mode"
            );
        }

        const savedTheme = getSavedTheme();

        applyTheme(
            savedTheme === "dark" ? "dark" : "light"
        );

        button.addEventListener("click", function () {
            const currentlyDark =
                root.getAttribute("data-theme") === "dark";

            const nextTheme = currentlyDark
                ? "light"
                : "dark";

            applyTheme(nextTheme);

            try {
                localStorage.setItem(
                    "warehouseTheme",
                    nextTheme
                );
            } catch (error) {
                // Theme still works for this page session.
            }
        });

        // Ilagay ang toggle bago ang logout button.
        const logoutButton = userArea.querySelector(
            ".logout-btn"
        );

        if (logoutButton) {
            userArea.insertBefore(button, logoutButton);
        } else {
            userArea.appendChild(button);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initThemeToggle
        );
    } else {
        initThemeToggle();
    }
})();
