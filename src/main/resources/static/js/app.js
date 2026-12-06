
const API = '/api/v1/hall-bookings';

let bookings = [];
let activeRows = [];
const $ = (id) => document.getElementById(id);

const modal = new bootstrap.Modal($('bookingModal'));
const toast = new bootstrap.Toast($('appToast'), { delay: 3500 });
const deleteConfirmModal = new bootstrap.Modal($('deleteConfirmModal'));

let pendingDeleteId = null;


// ========================================
// CUSTOMER NAME VALIDATION
// ========================================

const customerNameInput = $('customerName');

customerNameInput.addEventListener('input', function () {

    // Allow only uppercase letters, lowercase letters and spaces
    this.value = this.value.replace(/[^a-zA-Z ]/g, '');

    // Remove spaces at the beginning
    this.value = this.value.replace(/^\s+/, '');

    // Prevent multiple consecutive spaces
    this.value = this.value.replace(/ {2,}/g, ' ');

});

// Remove trailing spaces when leaving the field
customerNameInput.addEventListener('blur', function () {
    this.value = this.value.trim();
});


// ========================================
// DATE AND HELPER FUNCTIONS
// ========================================

function localISODate(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');

    return `${y}-${m}-${d}`;
}

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c]));
}

function money(value) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 2
    }).format(Number(value || 0));
}

function showToast(message, title = 'BanqEasy') {
    $('toastTitle').textContent = title;
    $('toastMessage').textContent = message;
    toast.show();
}

function showAlert(message, type = 'danger') {
    $('alertArea').innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            <i class="bi ${type === 'success' ? 'bi-check-circle' : 'bi-exclamation-triangle'} me-2"></i>
            ${escapeHtml(message)}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>`;
}


// ========================================
// API REQUEST
// ========================================

async function apiRequest(url, options = {}) {

    const response = await fetch(url, {
        ...options,
        headers: {
            ...(options.body ? { 'Content-Type': 'application/json' } : {}),
            ...(options.headers || {})
        }
    });

    if (!response.ok) {

        let message = `Request failed (${response.status})`;

        try {
            const data = await response.json();
            const details = data.message || data.error || data.errors || data;

            message = typeof details === 'string'
                ? details
                : (details && typeof details === 'object'
                    ? Object.values(details).join(', ')
                    : message);

        } catch (_) {
            try {
                message = await response.text() || message;
            } catch (_) {}
        }

        throw new Error(message);
    }

    if (response.status === 204) return null;

    return response.json();
}


// ========================================
// LOAD BOOKINGS
// ========================================

async function loadBookings() {

    $('bookingTableBody').innerHTML = `
        <tr>
            <td colspan="8" class="text-center py-5 text-muted">
                <span class="spinner-border spinner-border-sm me-2"></span>
                Loading bookings...
            </td>
        </tr>`;

    try {

        bookings = await apiRequest(API);

        updateStats();
        renderTable();

        $('lastUpdated').textContent =
            `Updated ${new Date().toLocaleTimeString()}`;

    } catch (error) {

        $('bookingTableBody').innerHTML = `
            <tr>
                <td colspan="8" class="empty-state">
                    <i class="bi bi-cloud-slash"></i>
                    Could not load bookings. ${escapeHtml(error.message)}
                    <br>
                    <small>Check that Spring Boot and MySQL are running.</small>
                </td>
            </tr>`;

        updateStats();

        showAlert(
            `Unable to connect to the booking API: ${error.message}`
        );
    }
}


// ========================================
// UPDATE DASHBOARD STATISTICS
// ========================================

function updateStats() {

    $('totalCount').textContent = bookings.length;

    $('confirmedCount').textContent =
        bookings.filter(b =>
            String(b.bookingStatus).toUpperCase() === 'CONFIRMED'
        ).length;

    $('pendingCount').textContent =
        bookings.filter(b =>
            String(b.bookingStatus).toUpperCase() === 'PENDING'
        ).length;

    $('cancelledCount').textContent =
        bookings.filter(b =>
            String(b.bookingStatus).toUpperCase() === 'CANCELLED'
        ).length;
}


// ========================================
// DISPLAY BOOKING TABLE
// ========================================

function renderTable(rows = bookings) {

    activeRows = rows;

    $('resultsCount').textContent =
        `${rows.length} booking${rows.length === 1 ? '' : 's'}`;

    if (!rows.length) {

        $('bookingTableBody').innerHTML = `
            <tr>
                <td colspan="8" class="empty-state">
                    <i class="bi bi-calendar2-x"></i>
                    No bookings found for this view.
                </td>
            </tr>`;

        return;
    }

    $('bookingTableBody').innerHTML = rows.map(b => {

        const status = String(b.bookingStatus || '').toUpperCase();

        const badge = status === 'CONFIRMED'
            ? 'status-confirmed'
            : status === 'PENDING'
                ? 'status-pending'
                : 'status-cancelled';

        return `
            <tr>
                <td>
                    <span class="booking-id">#${escapeHtml(b.bookingId)}</span>
                </td>

                <td>
                    <span class="customer-cell">${escapeHtml(b.customerName)}</span>
                </td>

                <td>
                    <span class="hall-cell">${escapeHtml(b.hallName)}</span>
                </td>

                <td>${escapeHtml(b.eventDate)}</td>

                <td>${Number(b.hallCapacity).toLocaleString('en-IN')} guests</td>

                <td>
                    <span class="rent-cell">${money(b.rentAmount)}</span>
                </td>

                <td>
                    <span class="status-badge ${badge}">
                        ${escapeHtml(status)}
                    </span>
                </td>

                <td class="text-end">

                    <button class="action-btn"
                        title="Edit booking"
                        aria-label="Edit booking ${escapeHtml(b.bookingId)}"
                        data-action="edit"
                        data-id="${escapeHtml(b.bookingId)}">

                        <i class="bi bi-pencil"></i>
                    </button>

                    <button class="action-btn delete"
                        title="Cancel booking"
                        aria-label="Cancel booking ${escapeHtml(b.bookingId)}"
                        data-action="delete"
                        data-id="${escapeHtml(b.bookingId)}">

                        <i class="bi bi-trash3"></i>
                    </button>

                </td>
            </tr>`;

    }).join('');
}


// ========================================
// SEARCH AND FILTER
// ========================================

function applyLocalFilters() {

    const query = $('searchInput').value.trim().toLowerCase();
    const status = $('tableStatusFilter').value;

    renderTable(
        bookings.filter(b =>
            (!status || String(b.bookingStatus).toUpperCase() === status) &&
            (
                !query ||
                String(b.customerName).toLowerCase().includes(query) ||
                String(b.hallName).toLowerCase().includes(query)
            )
        )
    );
}


// ========================================
// CREATE NEW BOOKING
// ========================================

function openCreateModal() {

    $('bookingForm').reset();

    $('bookingForm').classList.remove('was-validated');

    $('bookingId').value = '';

    $('modalTitle').textContent = 'Create new booking';

    $('eventDate').min =
        localISODate(new Date(Date.now() + 86400000));

    $('bookingStatus').value = 'CONFIRMED';

    modal.show();
}


// ========================================
// EDIT EXISTING BOOKING
// ========================================

async function openEditModal(id) {

    try {

        const b = await apiRequest(`${API}/${id}`);

        $('bookingForm').reset();

        $('bookingForm').classList.remove('was-validated');

        $('bookingId').value = b.bookingId;

        $('customerName').value = b.customerName;

        // Get the hall dropdown
        const hallSelect = $('hallName');

        // Check whether existing hall is available
        const existingOption = Array.from(hallSelect.options)
            .find(option => option.value === b.hallName);

        // Add existing hall if it is not already available
        if (!existingOption && b.hallName) {

            const option = document.createElement('option');

            option.value = b.hallName;
            option.textContent = b.hallName;

            hallSelect.appendChild(option);
        }

        // Select the existing hall
        hallSelect.value = b.hallName;

        $('eventDate').min =
            localISODate(new Date(Date.now() + 86400000));

        $('eventDate').value = b.eventDate;

        $('hallCapacity').value = b.hallCapacity;

        $('rentAmount').value = b.rentAmount;

        $('bookingStatus').value = b.bookingStatus;

        $('modalTitle').textContent =
            `Edit booking #${b.bookingId}`;

        modal.show();

    } catch (error) {

        showToast(error.message, 'Unable to open booking');
    }
}


// ========================================
// FORM VALIDATION
// ========================================

function validateForm() {

    const form = $('bookingForm');

    // Customer name validation
    const name = $('customerName').value;

    const namePattern = /^[A-Za-z]+(?: [A-Za-z]+)*$/;

    $('customerName').setCustomValidity(
        namePattern.test(name)
            ? ''
            : 'Customer name must contain only letters and single spaces.'
    );

    // Event date validation
    $('eventDate').setCustomValidity(
        $('eventDate').value &&
        $('eventDate').value <= localISODate()
            ? 'Event date must be in the future'
            : ''
    );

    // Hall capacity validation
    $('hallCapacity').setCustomValidity(
        Number($('hallCapacity').value) > 50
            ? ''
            : 'Hall capacity must be greater than 50'
    );

    // Rent validation
    $('rentAmount').setCustomValidity(
        Number($('rentAmount').value) > 0
            ? ''
            : 'Rent amount must be greater than zero'
    );

    form.classList.add('was-validated');

    return form.checkValidity();
}


// ========================================
// SAVE OR UPDATE BOOKING
// ========================================

$('bookingForm').addEventListener('submit', async e => {

    e.preventDefault();

    if (!validateForm()) return;

    const id = $('bookingId').value;

    const payload = {

        customerName: $('customerName').value.trim(),

        hallName: $('hallName').value.trim(),

        eventDate: $('eventDate').value,

        hallCapacity: Number($('hallCapacity').value),

        rentAmount: Number($('rentAmount').value),

        bookingStatus: $('bookingStatus').value
    };

    const button = $('saveBookingBtn');

    button.disabled = true;

    button.innerHTML = `
        <span class="spinner-border spinner-border-sm me-2"></span>
        Saving...`;

    try {

        await apiRequest(
            id ? `${API}/${id}` : API,
            {
                method: id ? 'PUT' : 'POST',
                body: JSON.stringify(payload)
            }
        );

        modal.hide();

        showAlert(
            id
                ? 'Booking updated successfully.'
                : 'New booking created successfully.',
            'success'
        );

        await loadBookings();

    } catch (error) {

        showToast(error.message, 'Could not save booking');

    } finally {

        button.disabled = false;

        button.innerHTML =
            '<i class="bi bi-check2 me-1"></i>Save booking';
    }
});


// ========================================
// EDIT AND DELETE BUTTONS
// ========================================

$('bookingTableBody').addEventListener('click', async e => {

    const button = e.target.closest('button[data-action]');

    if (!button) return;

    const id = button.dataset.id;

    if (button.dataset.action === 'edit') {
        return openEditModal(id);
    }

    const booking = bookings.find(
        b => String(b.bookingId) === String(id)
    );

    pendingDeleteId = id;

    $('deleteConfirmMessage').textContent =
        `Delete booking #${id} for ${booking?.customerName || 'this customer'}?`;

    deleteConfirmModal.show();
});


// ========================================
// CONFIRM DELETE BOOKING
// ========================================

$('confirmDeleteBtn').addEventListener('click', async () => {

    if (pendingDeleteId === null) return;

    const id = pendingDeleteId;

    const button = $('confirmDeleteBtn');

    button.disabled = true;

    button.innerHTML = `
        <span class="spinner-border spinner-border-sm me-2"></span>
        Deleting...`;

    try {

        await apiRequest(`${API}/${id}`, {
            method: 'DELETE'
        });

        deleteConfirmModal.hide();

        showAlert(
            `Booking #${id} deleted successfully.`,
            'success'
        );

        await loadBookings();

    } catch (error) {

        showToast(error.message, 'Could not delete booking');

    } finally {

        pendingDeleteId = null;

        button.disabled = false;

        button.innerHTML =
            '<i class="bi bi-trash3 me-1"></i>Delete booking';
    }
});

$('deleteConfirmModal').addEventListener(
    'hidden.bs.modal',
    () => {
        pendingDeleteId = null;
    }
);


// ========================================
// BOOKING REPORTS
// ========================================

async function runReport(url, label) {

    try {

        const rows = await apiRequest(url);

        renderTable(rows);

        $('reportResult').hidden = false;

        $('reportResult').textContent =
            `${label}: ${rows.length} booking${rows.length === 1 ? '' : 's'} found. The booking directory now displays these results.`;

        $('bookingTableBody').scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });

    } catch (error) {

        showToast(error.message, 'Report failed');
    }
}


// Date range report
$('dateReportBtn').addEventListener('click', () => {

    const start = $('reportStart').value;
    const end = $('reportEnd').value;

    if (!start || !end || end < start) {

        showToast(
            'Choose a valid start and end date.',
            'Invalid date range'
        );

        return;
    }

    runReport(
        `${API}/reports/dates?start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}`,
        'Date range report'
    );
});


// Capacity report
$('capacityReportBtn').addEventListener('click', () => {

    const value = Number($('minCapacityInput').value);

    if (!Number.isInteger(value) || value <= 50) {

        showToast(
            'Minimum capacity must be an integer greater than 50.',
            'Invalid capacity'
        );

        return;
    }

    runReport(
        `${API}/reports/capacity?minCapacity=${value}`,
        'Capacity report'
    );
});


// Status report
$('statusReportBtn').addEventListener('click', () => {

    runReport(
        `${API}/reports/status?status=${encodeURIComponent($('reportStatus').value)}`,
        'Status report'
    );
});


// Show all bookings
$('allBookingsBtn').addEventListener('click', () => {

    $('searchInput').value = '';

    $('tableStatusFilter').value = '';

    $('reportResult').hidden = true;

    renderTable(bookings);
});


// ========================================
// EVENT LISTENERS
// ========================================

$('searchInput').addEventListener('input', applyLocalFilters);

$('tableStatusFilter').addEventListener('change', applyLocalFilters);

$('newBookingBtn').addEventListener('click', openCreateModal);

$('refreshBtn').addEventListener('click', loadBookings);


// ========================================
// INITIALIZE APPLICATION
// ========================================

$('todayLabel').textContent =
    new Intl.DateTimeFormat('en-IN', {
        weekday: 'short',
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    }).format(new Date());

$('eventDate').min =
    localISODate(new Date(Date.now() + 86400000));

loadBookings();
