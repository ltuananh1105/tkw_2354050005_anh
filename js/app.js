import { loadData, luuVaoMay, restoreData } from "./store.js";
import { initTheme } from "./theme.js";

const state = {
    records: [],
    query: "",
    category: "all",
    status: "all",
    sort: "date-desc",
    loading: true,
    error: null
};

const NHAN_TRANG_THAI = {
    pending: "Đang chờ",
    completed: "Hoàn thành",
    cancelled: "Đã huỷ"
};

const el = {};

function buildRow(record) {
    const row = el.template.content.firstElementChild.cloneNode(true);
    row.dataset.id = record.id;

    row.querySelector("[data-cell='id']").textContent = record.id;
    row.querySelector("[data-cell='trader']").textContent = record.trader;
    row.querySelector("[data-cell='category']").textContent = record.category;
    row.querySelector("[data-cell='weight']").textContent = record.weight;
    row.querySelector("[data-cell='amount']").textContent = record.amount;
    row.querySelector("[data-cell='date']").textContent = record.date;

    const oTrangThai = row.querySelector("[data-cell='status']");
    oTrangThai.textContent = NHAN_TRANG_THAI[record.status] ?? record.status;
    oTrangThai.dataset.status = record.status;

    const nutXoa = row.querySelector("[data-action='delete']");
    nutXoa.setAttribute("aria-label", `Xoá phiếu ${record.id} của ${record.trader}`);
    nutXoa.addEventListener("click", () => xoaPhieu(record.id));

    return row;
}

function xoaPhieu(id) {
    state.records = state.records.filter(r => r.id !== id);
    luuVaoMay(state.records);
    render();
}

function render() {
    const list = visibleRecords();
    el.loading.hidden = !state.loading;
    el.error.hidden = state.loading || !state.error;
    el.empty.hidden = state.loading || Boolean(state.error) || list.length > 0;
    el.table.hidden = state.loading || Boolean(state.error) || list.length === 0;

    el.tbody.replaceChildren(...list.map(buildRow));
    if (el.statCount) {
        el.statCount.textContent = `Hiển thị ${list.length} giao dịch`;
    }
    if (el.errorMessage) {
        el.errorMessage.textContent = state.error ?? "";
    }
}

function visibleRecords() {
    // const q = state.query.trim().toLowerCase();
    return state.records;
}

async function khoiTDong() {
    state.loading = true;
    state.error = null;
    render();
    try {
        state.records = await loadData();
    }
    catch (err) {
        state.error = `Không tải được dữ liệu: ${err.message}`;
    }
    finally {
        state.loading = false;
        render();
    }
}

function traPhanTu() {
    el.tbody = document.getElementById("records-body");
    el.table = document.getElementById("state-data") || document.getElementById("records-table");
    el.loading = document.getElementById("state-loading");
    el.error = document.getElementById("state-error");
    el.empty = document.getElementById("state-empty");
    el.errorMessage = document.getElementById("error-message");
    el.statCount = document.getElementById("result-summary");
    el.template = document.getElementById("row-template");
}

export function initApp() {
    initTheme();
    traPhanTu();
    khoiTDong();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
} else {
    initApp();
}
