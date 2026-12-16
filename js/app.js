// =====================================
// YR OFFICE DESK
// MAIN APPLICATION
// =====================================


// 1. DISPLAY CURRENT DATE

function displayDate() {

    const dateElement = document.getElementById("current-date");

    const today = new Date();

    dateElement.textContent = today.toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

}

displayDate();


// 2. PAGE CONTENT

const pages = {

    // ---------------------------------
    // DASHBOARD
    // ---------------------------------

    dashboard: `

    <div class="welcome-section">

        <div>
            <h1>Good day!</h1>
            <p>Here's what's happening in your office today.</p>
        </div>

        <button class="primary-button" data-dashboard-page="operations">
            + New Operation
        </button>

    </div>


    <div class="statistics-grid">

        <div class="stat-card">
            <span>Daily Operations</span>
            <h2 id="dash-operations">0</h2>
            <small>Recorded today</small>
        </div>

        <div class="stat-card">
            <span>Visitors</span>
            <h2 id="dash-visitors">0</h2>
            <small>Received today</small>
        </div>

        <div class="stat-card">
            <span>Today's Revenue</span>
            <h2 id="dash-revenue">$0.00</h2>
            <small id="dash-revenue-cdf">CDF 0.00</small>
        </div>

        <div class="stat-card">
            <span>Products Sold</span>
            <h2 id="dash-products">0</h2>
            <small>Units sold today</small>
        </div>

    </div>


    <div class="dashboard-grid">

        <div class="content-card">

            <h3>Recent Operations</h3>

            <div id="recent-operations">

                <div class="empty-state">
                    <div>▤</div>
                    <h4>No operations yet</h4>
                    <p>Your office activities will appear here.</p>
                </div>

            </div>

        </div>


        <div class="content-card">

            <h3>Quick Actions</h3>

            <div class="quick-actions">

                <button data-dashboard-page="journal">
                    + Record Operation
                </button>

                <button data-dashboard-page="volunteers">
                    + Volunteer Attendance
                </button>

                <button data-dashboard-page="learners">
                    + Learner Attendance
                </button>

                <button data-dashboard-page="products">
                    + Register Product
                </button>

                <button data-dashboard-page="sales">
                    + Register Sale
                </button>

            </div>

        </div>

    </div>

`,


     // ---------------------------------
    // DAILY JOURNAL - VISITORS REGISTER
    // ---------------------------------

    journal: `

        <div class="welcome-section">

            <div>
                <h1>Visitors Register</h1>

                <p>
                    Record and manage people visiting the office.
                </p>
            </div>

        </div>


        <!-- VISITOR REGISTRATION FORM -->

        <div class="content-card">

            <h3>Register a Visitor</h3>

            <form id="visitor-form">

                <div class="form-grid">

                    <div class="form-group">

                        <label for="visitor-name">
                            Visitor's Full Name
                        </label>

                        <input
                            type="text"
                            id="visitor-name"
                            placeholder="Enter visitor's name"
                            required
                        >

                    </div>


                    <div class="form-group">

                        <label for="visitor-phone">
                            Phone Number
                        </label>

                        <input
                            type="tel"
                            id="visitor-phone"
                            placeholder="Enter phone number"
                        >

                    </div>


                    <div class="form-group">

                        <label for="visit-date">
                            Date
                        </label>

                        <input
                            type="date"
                            id="visit-date"
                            required
                        >

                    </div>


                    <div class="form-group">

                        <label for="arrival-time">
                            Arrival Time
                        </label>

                        <input
                            type="time"
                            id="arrival-time"
                            required
                        >

                    </div>


                    <div class="form-group">

                        <label for="departure-time">
                            Departure Time
                        </label>

                        <input
                            type="time"
                            id="departure-time"
                        >

                    </div>


                    <div class="form-group">

                        <label for="person-visited">
                            Person They Came to See
                        </label>

                        <input
                            type="text"
                            id="person-visited"
                            placeholder="Enter person's name"
                        >

                    </div>


                    <div class="form-group">

                        <label for="visit-purpose">
                            Purpose of Visit
                        </label>

                        <input
                            type="text"
                            id="visit-purpose"
                            placeholder="Why did the visitor come?"
                            required
                        >

                    </div>


                    <div class="form-group">

                        <label for="follow-up">
                            Follow-up Required?
                        </label>

                        <select id="follow-up">

                            <option value="No">No</option>

                            <option value="Yes">Yes</option>

                        </select>

                    </div>

                </div>


                <div class="form-group">

                    <label for="discussion">
                        Discussion / Action Taken
                    </label>

                    <textarea
                        id="discussion"
                        rows="4"
                        placeholder="What was discussed or done?"
                    ></textarea>

                </div>


                <div class="form-group">

                    <label for="visitor-remarks">
                        Additional Remarks
                    </label>

                    <textarea
                        id="visitor-remarks"
                        rows="3"
                        placeholder="Additional information..."
                    ></textarea>

                </div>


                <button type="submit" class="primary-button">
                    + Register Visitor
                </button>

            </form>

        </div>


        <!-- VISITORS RECORDS -->

        <div class="content-card">

        <h3>Visitors Records</h3>
    
        <div class="table-container">
    
            <table class="data-table">
    
                <thead>
    
                    <tr>
                        <th>Date</th>
                        <th>Visitor</th>
                        <th>Phone</th>
                        <th>Arrival</th>
                        <th>Departure</th>
                        <th>Purpose</th>
                        <th>Person Visited</th>
                        <th>Action</th>
                    </tr>
    
                </thead>
    
                <tbody id="visitor-records-body">
    
                </tbody>
    
            </table>
    
            <div id="visitor-empty-message" class="empty-state">
    
                <div>▤</div>
    
                <h4>No visitors registered yet</h4>
    
                <p>
                    Registered visitors will appear here.
                </p>
    
            </div>
    
        </div>
    
    </div>
    

    `,

    operations: `

    <div class="welcome-section">
        <div>
            <h1>Operations Register</h1>
            <p>Record activities, tasks and operations.</p>
        </div>
    </div>

    <div class="content-card">

        <h3 id="operation-form-title">Record New Operation</h3>

        <form id="operation-form">

            <div class="form-row">

                <div class="form-group">
                    <label>Date</label>
                    <input type="date" id="operation-date" required>
                </div>

                <div class="form-group">
                    <label>Operation</label>
                    <input type="text" id="operation-name"
                        placeholder="What did you do?" required>
                </div>

            </div>

            <div class="form-row">

                <div class="form-group">
                    <label>Category</label>
                    <select id="operation-category" required>
                        <option value="">Select category</option>
                        <option value="Organizational">Organizational</option>
                        <option value="Personal">Personal</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                <div class="form-group">
                    <label>Location</label>
                    <input type="text" id="operation-location">
                </div>

            </div>

            <div class="form-group">
                <label>Person Involved (Optional)</label>
                <input type="text" id="operation-person">
            </div>

            <div class="form-group">
                <label>Description</label>
                <textarea id="operation-description"
                    rows="3" placeholder="Describe the activity..."></textarea>
            </div>

            <div class="form-row">

                <div class="form-group">
                    <label>Amount Spent (Optional)</label>
                    <input type="number" id="operation-amount"
                        min="0" step="0.01" value="0">
                </div>

                <div class="form-group">
                    <label>Currency</label>
                    <select id="operation-currency">
                        <option value="USD">USD</option>
                        <option value="CDF">CDF</option>
                    </select>
                </div>

            </div>

            <div class="form-group">
                <label>Remarks</label>
                <textarea id="operation-remarks" rows="2"></textarea>
            </div>

            <button type="submit" id="save-operation-button">
                Save Operation
            </button>

            <button type="button" id="cancel-operation"
                style="display:none;">
                Cancel Editing
            </button>

        </form>

    </div>


    <div class="content-card">

        <h3>Recorded Operations</h3>

        <div class="form-row">

            <div class="form-group">
                <label>Search</label>
                <input type="text" id="operation-search"
                    placeholder="Search operations...">
            </div>

            <div class="form-group">
                <label>Filter by Date</label>
                <input type="date" id="operation-date-filter">
            </div>

        </div>

        <div class="table-container">

            <table>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Operation</th>
                        <th>Category</th>
                        <th>Location</th>
                        <th>Amount</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody id="operations-table-body"></tbody>

            </table>

        </div>

    </div>

`,


    // ---------------------------------
    // VOLUNTEERS ATTENDANCE
    // ---------------------------------

    volunteers: `
    <div class="page-heading">
        <h2>Volunteers Attendance</h2>
        <p>Record and manage daily volunteer attendance.</p>
    </div>

    <div class="filter-container">
    <input
        type="text"
        id="volunteer-search"
        placeholder="Search by volunteer name..."
    >

    <input
        type="date"
        id="volunteer-date-filter"
    >
</div>

<!-- VOLUNTEER SEARCH RESULTS -->

<div class="content-card" id="volunteer-search-results" style="display: none;">

    <h3>Search Results</h3>

    <div class="table-container">

        <table class="data-table">

            <thead>
                <tr>
                    <th>Date</th>
                    <th>Volunteer</th>
                    <th>Arrival</th>
                    <th>Departure</th>
                    <th>Services</th>
                    <th>Action</th>
                </tr>
            </thead>

            <tbody id="volunteer-search-results-body"></tbody>

        </table>

        <div id="volunteer-search-empty" class="empty-state" style="display: none;">
            <h4>No matching records found</h4>
            <p>Try another name or date.</p>
        </div>

    </div>

</div>

    <div class="content-card">

        <h3>Register Volunteers Attendance</h3>

        <form id="attendance-form">

            <div class="form-grid">

                <div class="form-group">
                    <label>Volunteer Name</label>
                    <input type="text" id="volunteer-name"
                        placeholder="Enter volunteer name" required>
                </div>

                <div class="form-group">
                    <label>Date</label>
                    <input type="date" id="attendance-date" required>
                </div>

                <div class="form-group">
                    <label>Arrival Time</label>
                    <input type="time" id="attendance-arrival" required>
                </div>

                <div class="form-group">
                    <label>Departure Time</label>
                    <input type="time" id="attendance-departure">
                </div>

            </div>

            <div class="form-group">
                <label>Type of Work / Services</label>

                <div class="checkbox-group">

                    <label class="checkbox-option">
                        <input type="checkbox" name="volunteer-services" value="Massage">
                        Massage
                    </label>

                    <label class="checkbox-option">
                        <input type="checkbox" name="volunteer-services" value="Makeup">
                        Makeup
                    </label>

                    <label class="checkbox-option">
                        <input type="checkbox" name="volunteer-services" value="Hairstyling">
                        Hairstyling
                    </label>

                    <label class="checkbox-option">
                        <input type="checkbox" name="volunteer-services" value="Manicure & Pedicure">
                        Manicure & Pedicure
                    </label>

                    <label class="checkbox-option">
                        <input type="checkbox" name="volunteer-services" value="Other">
                        Other
                    </label>

                </div>
            </div>

            <button type="submit" class="primary-button">
                + Register Attendance
            </button>

        </form>

    </div>

    <div class="content-card">

        <h3>Attendance Records</h3>

        <div class="table-container">

            <table class="data-table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Volunteer</th>
                        <th>Arrival</th>
                        <th>Departure</th>
                        <th>Services</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody id="attendance-records-body"></tbody>
            </table>

            <div id="attendance-empty-message" class="empty-state">
                <div>▤</div>
                <h4>No attendance records yet</h4>
                <p>Registered attendance records will appear here.</p>
            </div>

        </div>

    </div>
`,

    // ---------------------------------
    // LEARNERS
    // ---------------------------------

learners: `

    <div class="page-heading">
        <h2>Learners Attendance</h2>
        <p>Record and manage the attendance of people receiving training.</p>
    </div>

    <div class="filter-container">
    <input
        type="text"
        id="learner-search"
        placeholder="Search by learner name..."
    >

    <input
        type="date"
        id="learner-date-filter"
    >
</div>

<!-- LEARNER SEARCH RESULTS -->

<div class="content-card" id="learner-search-results" style="display: none;">

    <h3>Search Results</h3>

    <div class="table-container">

        <table class="data-table">

            <thead>
                <tr>
                    <th>Date</th>
                    <th>Learner</th>
                    <th>Arrival</th>
                    <th>Departure</th>
                    <th>Skills</th>
                    <th>Action</th>
                </tr>
            </thead>

            <tbody id="learner-search-results-body"></tbody>

        </table>

        <div id="learner-search-empty" class="empty-state" style="display: none;">
            <h4>No matching records found</h4>
            <p>Try another name or date.</p>
        </div>

    </div>

</div>

    <div class="content-card">

        <h3>Register Learner Attendance</h3>

        <form id="learner-attendance-form">

            <div class="form-grid">

                <div class="form-group">
                    <label>Learner Name</label>
                    <input type="text" id="learner-name"
                        placeholder="Enter learner name" required>
                </div>

                <div class="form-group">
                    <label>Date</label>
                    <input type="date" id="learner-date" required>
                </div>

                <div class="form-group">
                    <label>Arrival Time</label>
                    <input type="time" id="learner-arrival" required>
                </div>

                <div class="form-group">
                    <label>Departure Time</label>
                    <input type="time" id="learner-departure">
                </div>


                <div class="form-group">
<label>Skills Being Learned</label>

<div class="checkbox-group">

    <label class="checkbox-option">
        <input type="checkbox" name="learner-skills" value="Massage">
        Massage
    </label>

    <label class="checkbox-option">
        <input type="checkbox" name="learner-skills" value="Makeup">
        Makeup
    </label>

    <label class="checkbox-option">
        <input type="checkbox" name="learner-skills" value="Hairstyling">
        Hairstyling
    </label>

    <label class="checkbox-option">
        <input type="checkbox" name="learner-skills" value="Manicure & Pedicure">
        Manicure & Pedicure
    </label>

    <label class="checkbox-option">
        <input type="checkbox" name="learner-skills" value="Other">
        Other
    </label>

</div>
</div>

               

            </div>

            <button type="submit" class="primary-button">
                + Register Learner Attendance
            </button>

        </form>

    </div>

    <div class="content-card">

        <h3>Learners Attendance Records</h3>

        <div class="table-container">

            <table class="data-table">

                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Learner</th>
                        <th>Arrival</th>
                        <th>Departure</th>
                        <th>Skill</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody id="learner-records-body"></tbody>

            </table>

            <div id="learner-empty-message" class="empty-state">
                <div>▤</div>
                <h4>No learner records yet</h4>
                <p>Registered learner attendance will appear here.</p>
            </div>

        </div>

    </div>

`,

    // ---------------------------------
    // SERVICES
    // ---------------------------------

    services: `
    <div class="page-section">

        <h2>Record a Service</h2>

        <form id="service-form">

            <div class="form-group">
                <label for="service-date">Date</label>
                <input type="date" id="service-date" required>
            </div>

            <div class="form-group">
                <label for="service-type">Service</label>
                <select id="service-type" required>
                    <option value="">Select service</option>
                    <option value="Massage">Massage</option>
                    <option value="Makeup">Makeup</option>
                    <option value="Hairstyling">Hairstyling</option>
                    <option value="Manicure & Pedicure">Manicure & Pedicure</option>
                    <option value="Other">Other</option>
                </select>
            </div>

            <div class="form-group">
                <label for="service-worker">Worker</label>
                <select id="service-worker" required>
                    <option value="">Select worker</option>
                </select>
            </div>

            <div class="form-group">
                <label for="service-amount">Total Amount Charged</label>
                <input type="number" id="service-amount"
                    min="0" step="0.01" required>
            </div>

            <div class="form-group">
              <label for="service-currency">Currency</label>
                  <select id="service-currency" required>
                         <option value="USD">USD - US Dollar ($)</option>
                         <option value="CDF">CDF - Congolese Franc (FC)</option>
                </select>
            </div>

            <h3>Income Distribution</h3>

            <div class="form-group">
                <label for="worker-percentage">Worker Share (%)</label>
                <input type="number" id="worker-percentage"
                    value="50" min="0" max="100" step="0.01" required>
            </div>

            <div class="form-group">
                <label for="office-percentage">Organization Share (%)</label>
                <input type="number" id="office-percentage"
                    value="40" min="0" max="100" step="0.01" required>
            </div>

            <div class="form-group">
                <label for="amortization-percentage">Amortization (%)</label>
                <input type="number" id="amortization-percentage"
                    value="10" min="0" max="100" step="0.01" required>
            </div>

            <div id="service-calculation">
                <p>Worker: <strong id="worker-amount">0.00</strong></p>
                <p>Organization: <strong id="office-amount">0.00</strong></p>
                <p>Amortization: <strong id="amortization-amount">0.00</strong></p>
            </div>

            <button type="submit" id="service-save-button">
                Save Service
            </button>

            <button type="button" id="service-cancel-button"
                style="display:none;">
                Cancel Editing
            </button>

        </form>

        <hr>

        <h2>Service Records</h2>

        <div class="filter-section">

            <input type="date" id="service-date-filter">

            <input type="text" id="service-worker-filter"
                placeholder="Search by worker">

            <select id="service-type-filter">
                <option value="">All Services</option>
                <option value="Massage">Massage</option>
                <option value="Makeup">Makeup</option>
                <option value="Hairstyling">Hairstyling</option>
                <option value="Manicure & Pedicure">Manicure & Pedicure</option>
                <option value="Other">Other</option>
            </select>

        </div>

        <div class="table-container">

            <table>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Service</th>
                        <th>Worker</th>
                        <th>Total Amount</th>
                        <th>Currency</th>
                        <th>Worker Share</th>
                        <th>Office Share</th>
                        <th>Amortization</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody id="services-table-body"></tbody>

                <tfoot id="services-table-footer"></tfoot>
            </table>

        </div>

    </div>
`,



    // ---------------------------------
    // PRODUCTS
    // ---------------------------------

    products: `
    <div class="page-section">

        <h2>Register a Product</h2>

        <form id="product-form">

            <div class="form-group">
                <label for="product-name">Product Name</label>
                <input type="text" id="product-name"
                    placeholder="Enter product name" required>
            </div>

            <div class="form-group">
                <label for="product-category">Category</label>
                <input type="text" id="product-category"
                    placeholder="e.g. Beauty, Hair, Massage">
            </div>

            <div class="form-group">
                <label for="product-supplier">Supplier</label>
                <input type="text" id="product-supplier"
                    placeholder="Supplier's name">
            </div>

            <div class="form-group">
                <label for="product-purchase-price">Purchase Price</label>
                <input type="number" id="product-purchase-price"
                    min="0" step="0.01" required>
            </div>

            <div class="form-group">
                <label for="product-currency">Currency</label>
                    <select id="product-currency" required>
                        <option value="USD">USD - US Dollar ($)</option>
                        <option value="CDF">CDF - Congolese Franc (FC)</option>
                   </select>
            </div>

            <div class="form-group">
                <label for="product-selling-price">Selling Price</label>
                <input type="number" id="product-selling-price"
                    min="0" step="0.01" required>
            </div>

            <div class="form-group">
                <label for="product-quantity">Quantity in Stock</label>
                <input type="number" id="product-quantity"
                    min="0" step="1" required>
            </div>

            <div class="form-group">
                <label for="product-low-stock">Low Stock Alert Level</label>
                <input type="number" id="product-low-stock"
                    min="0" step="1" value="5" required>
            </div>

            <div class="form-group">
                <label for="product-date">Date Added</label>
                <input type="date" id="product-date" required>
            </div>

            <button type="submit" id="product-save-button">
                Save Product
            </button>

            <button type="button" id="product-cancel-button"
                style="display:none;">
                Cancel Editing
            </button>

        </form>

        <hr>

        <h2>Product Inventory</h2>

        <div class="filter-section">

            <input type="text" id="product-search"
                placeholder="Search product or supplier">

            <select id="product-category-filter">
                <option value="">All Categories</option>
            </select>

            <select id="product-stock-filter">
                <option value="">All Stock Levels</option>
                <option value="available">Available Stock</option>
                <option value="low">Low Stock</option>
                <option value="out">Out of Stock</option>
            </select>

        </div>

        <div class="table-container">

            <table>

                <thead>
                    <tr>
                        <th>Date Added</th>
                        <th>Product</th>
                        <th>Category</th>
                        <th>Supplier</th>
                        <th>Purchase Price</th>
                        <th>Selling Price</th>
                        <th>Currency</th>
                        <th>Quantity</th>
                        <th>Stock Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody id="products-table-body"></tbody>

            </table>

        </div>

    </div>
`,



    // ---------------------------------
    // SALES
    // ---------------------------------

    sales: `
    <div class="welcome-section">
        <h1>Sales</h1>
        <p>Manage product sales and view recorded services.</p>
    </div>

    <div class="content-card">

        <h3>New Product Sale</h3>

        <form id="sales-form">

            <div class="form-row">

                <div class="form-group">
                    <label>Sale Date</label>
                    <input type="date" id="sale-date" required>
                </div>

                <div class="form-group">
                    <label>Customer Name (Optional)</label>
                    <input type="text" id="sale-customer">
                </div>

            </div>

            <hr>

            <h3>Add Product</h3>

            <div class="form-group">
                <label>Select Product</label>
                <select id="sale-item" >
                    <option value="">Select product</option>
                </select>
            </div>

            <div id="sale-item-details"></div>

            <div class="form-row">

                <div class="form-group">
                    <label>Quantity</label>
                    <input type="number" id="sale-quantity"
                        min="1" value="1" required>
                </div>

                <div class="form-group">
                    <label>Unit Price</label>
                    <input type="number" id="sale-price"
                        readonly>
                </div>

            </div>

            <button type="button" id="add-sale-item">
                + Add Product
            </button>

            <hr>

            <h3>Products in this Sale</h3>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Quantity</th>
                            <th>Unit Price</th>
                            <th>Subtotal</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody id="sale-cart-body"></tbody>
                </table>
            </div>

            <h3 id="sale-grand-total"></h3>

            <button type="submit">Save Sale</button>

            <button type="button" id="cancel-sale">
                Cancel
            </button>

        </form>

    </div>

    <div class="content-card">

        <h3>Sales Records</h3>

        <div class="table-container">

            <table>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Type</th>
                        <th>Description</th>
                        <th>Customer / Worker</th>
                        <th>Amount</th>
                        <th>Currency</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody id="sales-table-body"></tbody>

            </table>

        </div>

    </div>
`,


    // ---------------------------------
    // FINANCIAL REPORTS
    // ---------------------------------

    reports: `

    <div class="welcome-section">
        <h1>Financial Reports</h1>
        <p>Monitor income, expenses and financial distribution.</p>
    </div>

    <div class="content-card">

        <h3>Report Period</h3>

        <div class="form-row">

            <div class="form-group">
                <label>From</label>
                <input type="date" id="report-start-date">
            </div>

            <div class="form-group">
                <label>To</label>
                <input type="date" id="report-end-date">
            </div>

            <div class="form-group">
                <label>&nbsp;</label>
                <button id="generate-report">
                    Generate Report
                </button>
            </div>

        </div>

    </div>


    <div class="content-card">

        <h3>Financial Summary</h3>

        <div class="table-container">

            <table>

                <thead>
                    <tr>
                        <th>Financial Item</th>
                        <th>USD ($)</th>
                        <th>CDF (FC)</th>
                    </tr>
                </thead>

                <tbody id="financial-summary-body"></tbody>

            </table>

        </div>

    </div>


    <div class="content-card">

        <h3>Service Financial Details</h3>

        <div class="table-container">

            <table>

                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Service</th>
                        <th>Worker</th>
                        <th>Total</th>
                        <th>Worker Share</th>
                        <th>Office Share</th>
                        <th>Amortization</th>
                        <th>Currency</th>
                    </tr>
                </thead>

                <tbody id="report-services-body"></tbody>

            </table>

        </div>

    </div>


    <div class="content-card">

        <h3>Product Sales Details</h3>

        <div class="table-container">

            <table>

                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Product</th>
                        <th>Quantity</th>
                        <th>Selling Price</th>
                        <th>Sales Amount</th>
                        <th>Purchase Cost</th>
                        <th>Profit</th>
                        <th>Currency</th>
                    </tr>
                </thead>

                <tbody id="report-products-body"></tbody>

            </table>

        </div>

    </div>

`,


    // ---------------------------------
    // SETTINGS
    // ---------------------------------

    settings: `

    <div class="welcome-section">

        <div>
            <h1>Settings</h1>
            <p>Manage your organization and application data.</p>
        </div>

    </div>

    <div class="content-card">

        <h3>Data Management</h3>

        <p>
            Protect your records by regularly downloading backups.
        </p>

        <br>

        <button
            class="primary-button"
            id="backup-button"
        >
            Download Backup
        </button>

        <br><br>

        <div class="form-group">

            <label for="restore-file">
                Restore Records from Backup
            </label>

            <input
                type="file"
                id="restore-file"
                accept=".json,application/json"
            >

        </div>

        <button
            class="primary-button"
            id="restore-button"
        >
            Restore Backup
        </button>

    </div>

`
};

// =====================================
// DASHBOARD
// =====================================

function getDashboardRecords(key) {

    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch (error) {
        return [];
    }

}


function initializeDashboard() {

    const today = new Date();

    const todayString = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];


    // GET TODAY'S RECORDS

    const visitors = getDashboardRecords("yr_visitors")
        .filter(item => item.date === todayString);

    const volunteers = getDashboardRecords("yr_volunteer_attendance")
        .filter(item => item.date === todayString);

    const learners = getDashboardRecords("yr_learner_attendance")
        .filter(item => item.date === todayString);

    const services = getDashboardRecords("yr_services")
        .filter(item => item.date === todayString);

    const sales = getDashboardRecords("yr_sales")
        .filter(item => item.date === todayString);


    // DAILY OPERATIONS

    const dailyOperations =
        visitors.length +
        volunteers.length +
        learners.length +
        services.length +
        sales.length;

    document.getElementById("dash-operations").textContent =
        dailyOperations;

    document.getElementById("dash-visitors").textContent =
        visitors.length;


    // REVENUE

    let usdRevenue = 0;
    let cdfRevenue = 0;


    // SERVICE REVENUE

    services.forEach(function(service) {

        if (service.currency === "CDF") {
            cdfRevenue += Number(service.totalAmount);
        } else {
            usdRevenue += Number(service.totalAmount);
        }

    });


    // PRODUCT SALES REVENUE

    let productsSold = 0;

    sales.forEach(function(sale) {

        (sale.items || []).forEach(function(item) {

            productsSold += Number(item.quantity);

            if (item.currency === "CDF") {
                cdfRevenue += Number(item.subtotal);
            } else {
                usdRevenue += Number(item.subtotal);
            }

        });

    });


    document.getElementById("dash-revenue").textContent =
        "$" + usdRevenue.toFixed(2);

    document.getElementById("dash-revenue-cdf").textContent =
        "CDF " + cdfRevenue.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

    document.getElementById("dash-products").textContent =
        productsSold;


    // =====================================
    // RECENT OPERATIONS
    // =====================================

    const recentContainer =
        document.getElementById("recent-operations");

    recentContainer.innerHTML = "";


    let recentOperations = [];


    visitors.forEach(function(item) {

        recentOperations.push({
            date: item.date,
            time: item.arrival || "",
            title: "Visitor: " + item.name,
            description: item.purpose || "Visitor received"
        });

    });


    volunteers.forEach(function(item) {

        recentOperations.push({
            date: item.date,
            time: item.arrival || "",
            title: "Volunteer: " + item.name,
            description: "Volunteer attendance"
        });

    });


    learners.forEach(function(item) {

        recentOperations.push({
            date: item.date,
            time: item.arrival || "",
            title: "Learner: " + item.name,
            description: "Learner attendance"
        });

    });


    services.forEach(function(item) {

        recentOperations.push({
            date: item.date,
            time: "",
            title: "Service: " + item.service,
            description:
                item.worker + " - " +
                Number(item.totalAmount).toFixed(2) +
                " " + (item.currency || "USD")
        });

    });


    sales.forEach(function(item) {

        const description = (item.items || [])
            .map(product => product.name + " × " + product.quantity)
            .join(", ");

        recentOperations.push({
            date: item.date,
            time: "",
            title: "Product Sale",
            description:
                description || "Sale recorded"
        });

    });


    // SORT RECENT OPERATIONS

    recentOperations.sort(function(a, b) {

        const dateA = a.date + " " + a.time;
        const dateB = b.date + " " + b.time;

        return dateB.localeCompare(dateA);

    });


    // DISPLAY RECENT OPERATIONS

    if (recentOperations.length === 0) {

        recentContainer.innerHTML = `
            <div class="empty-state">
                <div>▤</div>
                <h4>No operations yet</h4>
                <p>Your office activities will appear here.</p>
            </div>
        `;

        return;
    }


    recentOperations.slice(0, 8).forEach(function(item) {

        const row = document.createElement("div");

        row.className = "recent-operation-item";


        const title = document.createElement("strong");
        title.textContent = item.title;


        const description = document.createElement("p");
        description.textContent = item.description;


        const date = document.createElement("small");
        date.textContent = item.date +
            (item.time ? " • " + item.time : "");


        row.appendChild(title);
        row.appendChild(description);
        row.appendChild(date);

        recentContainer.appendChild(row);

    });


    // =====================================
    // QUICK ACTION BUTTONS
    // =====================================

    document.querySelectorAll("[data-dashboard-page]")
        .forEach(function(button) {

            button.addEventListener("click", function() {

                const page = button.dataset.dashboardPage;

                navigateToPage(page);

            });

        });

}


// =====================================
// VISITORS REGISTER FUNCTIONALITY
// =====================================


// 1. GET SAVED VISITORS

// Stores the ID of the visitor currently being edited

let editingVisitorId = null;

function getVisitors() {

    const savedVisitors = localStorage.getItem("yr_visitors");

    return savedVisitors ? JSON.parse(savedVisitors) : [];

}


// 2. SAVE VISITORS

function saveVisitors(visitors) {

    localStorage.setItem(
        "yr_visitors",
        JSON.stringify(visitors)
    );

}


// 3. DISPLAY VISITORS IN TABLE

function displayVisitors() {
    const tableBody = document.getElementById("visitor-records-body");
    const emptyMessage = document.getElementById("visitor-empty-message");

    if (!tableBody || !emptyMessage) return;

    const visitors = getVisitors();

    tableBody.innerHTML = "";

    if (visitors.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    visitors.forEach(function(visitor) {

        const row = document.createElement("tr");

        const values = [
            visitor.date,
            visitor.name,
            visitor.phone || "-",
            visitor.arrival,
            visitor.departure || "-",
            visitor.purpose,
            visitor.personVisited || "-"
        ];

        values.forEach(function(value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        // Action buttons
        const actionCell = document.createElement("td");

        // Edit button
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-button";

        editButton.addEventListener("click", function() {
            editVisitor(visitor.id);
        });

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", function() {
            deleteVisitor(visitor.id);
        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        tableBody.appendChild(row);
    });
}


function setupVisitorForm() {

    const visitorForm = document.getElementById("visitor-form");

    if (!visitorForm) return;

    const dateInput = document.getElementById("visit-date");
    const submitButton = visitorForm.querySelector('button[type="submit"]');

    // Create a Cancel Editing button
    const cancelButton = document.createElement("button");

    cancelButton.type = "button";
    cancelButton.textContent = "Cancel Editing";
    cancelButton.className = "delete-button";
    cancelButton.style.display = "none";

    submitButton.insertAdjacentElement("afterend", cancelButton);

    // Set today's date automatically
    if (!dateInput.value) {
        const today = new Date();

        const localDate = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        dateInput.value = localDate;
    }

    // Submit form
    visitorForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const visitor = {
            name: document.getElementById("visitor-name").value.trim(),
            phone: document.getElementById("visitor-phone").value.trim(),
            date: document.getElementById("visit-date").value,
            arrival: document.getElementById("arrival-time").value,
            departure: document.getElementById("departure-time").value,
            personVisited: document.getElementById("person-visited").value.trim(),
            purpose: document.getElementById("visit-purpose").value.trim(),
            followUp: document.getElementById("follow-up").value,
            discussion: document.getElementById("discussion").value.trim(),
            remarks: document.getElementById("visitor-remarks").value.trim()
        };

        const visitors = getVisitors();

        if (editingVisitorId !== null) {

            // Update existing visitor
            const index = visitors.findIndex(function(item) {
                return item.id === editingVisitorId;
            });

            if (index !== -1) {
                visitor.id = editingVisitorId;
                visitors[index] = visitor;
            }

            alert("Visitor record updated successfully!");

        } else {

            // Register a new visitor
            visitor.id = Date.now();

            visitors.unshift(visitor);

            alert("Visitor registered successfully!");
        }

        saveVisitors(visitors);

        displayVisitors();

        visitorForm.reset();

        editingVisitorId = null;

        submitButton.textContent = "+ Register Visitor";
        cancelButton.style.display = "none";

        // Restore today's date
        const today = new Date();

        dateInput.value = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

    });

    // Cancel editing
    cancelButton.addEventListener("click", function() {

        visitorForm.reset();

        editingVisitorId = null;

        submitButton.textContent = "+ Register Visitor";
        cancelButton.style.display = "none";

        const today = new Date();

        dateInput.value = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

    });

}

function editVisitor(visitorId) {

    const visitors = getVisitors();

    const visitor = visitors.find(function(item) {
        return item.id === visitorId;
    });

    if (!visitor) return;

    // Remember which visitor we are editing
    editingVisitorId = visitorId;

    // Put existing information back into the form
    document.getElementById("visitor-name").value = visitor.name;
    document.getElementById("visitor-phone").value = visitor.phone;
    document.getElementById("visit-date").value = visitor.date;
    document.getElementById("arrival-time").value = visitor.arrival;
    document.getElementById("departure-time").value = visitor.departure;
    document.getElementById("person-visited").value = visitor.personVisited;
    document.getElementById("visit-purpose").value = visitor.purpose;
    document.getElementById("follow-up").value = visitor.followUp;
    document.getElementById("discussion").value = visitor.discussion;
    document.getElementById("visitor-remarks").value = visitor.remarks;

    // Change the submit button
    const submitButton = document.querySelector(
        '#visitor-form button[type="submit"]'
    );

    submitButton.textContent = "Save Changes";

    // Show Cancel Editing button
    const cancelButton = document.querySelector(
        '#visitor-form button[type="button"]'
    );

    cancelButton.style.display = "inline-block";

    // Move the page to the form
    document.getElementById("visitor-form").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}

// 5. DELETE A VISITOR

function deleteVisitor(visitorId) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this visitor record?"
    );

    if (!confirmDelete) {
        return;
    }

    const visitors = getVisitors();

    const updatedVisitors = visitors.filter(function(visitor) {

        return visitor.id !== visitorId;

    });

    saveVisitors(updatedVisitors);

    displayVisitors();

}


// 6. INITIALIZE VISITORS REGISTER

function initializeVisitorsRegister() {

    setupVisitorForm();

    displayVisitors();

}

// =====================================
// VOLUNTEERS ATTENDANCE
// =====================================

let editingVolunteerId = null;
let editingLearnerId = null;


// 1. GET VOLUNTEER ATTENDANCE

function getVolunteerAttendance() {

    const records = localStorage.getItem("yr_volunteer_attendance");

    return records ? JSON.parse(records) : [];

}


// 2. SAVE VOLUNTEER ATTENDANCE

function saveVolunteerAttendance(records) {

    localStorage.setItem(
        "yr_volunteer_attendance",
        JSON.stringify(records)
    );

}

// =====================================
// DISPLAY ATTENDANCE TABLE ROWS
// =====================================

function createAttendanceRows(records, tableBody, type) {

    tableBody.innerHTML = "";

    records.forEach(function(record) {

        const row = document.createElement("tr");

        const activity = type === "volunteer"
            ? record.services.join(", ")
            : record.skills.join(", ");

        const values = [
            record.date,
            record.name,
            record.arrival,
            record.departure || "-",
            activity
        ];

        values.forEach(function(value) {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        // Action buttons

        const actionCell = document.createElement("td");

        // Edit button

        const editButton = document.createElement("button");

        editButton.textContent = "Edit";
        editButton.className = "edit-button";

        editButton.addEventListener("click", function() {

            if (type === "volunteer") {
                editVolunteerAttendance(record.id);
            } else {
                editLearnerAttendance(record.id);
            }

        });

        // Delete button

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", function() {

            if (type === "volunteer") {
                deleteVolunteerAttendance(record.id);
            } else {
                deleteLearnerAttendance(record.id);
            }

        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        tableBody.appendChild(row);

    });

}



// 3. DISPLAY VOLUNTEER ATTENDANCE

function displayVolunteerAttendance() {

    const tableBody = document.getElementById("attendance-records-body");

    const emptyMessage = document.getElementById("attendance-empty-message");

    const searchInput = document.getElementById("volunteer-search");

    const dateInput = document.getElementById("volunteer-date-filter");

    const resultsContainer = document.getElementById("volunteer-search-results");

    const resultsBody = document.getElementById("volunteer-search-results-body");

    const searchEmpty = document.getElementById("volunteer-search-empty");

    if (!tableBody || !emptyMessage) return;

    const records = getVolunteerAttendance();

    // Get filter values

    const searchText = searchInput.value.toLowerCase().trim();

    const selectedDate = dateInput.value;

    // Check whether a search is active

    const searchIsActive = searchText !== "" || selectedDate !== "";

    // Filter records

    const filteredRecords = records.filter(function(record) {

        const matchesName = record.name.toLowerCase().includes(searchText);

        const matchesDate = selectedDate === "" || record.date === selectedDate;

        return matchesName && matchesDate;

    });

    // DISPLAY ALL RECORDS IN THE NORMAL TABLE

    createAttendanceRows(records, tableBody, "volunteer");

    if (records.length === 0) {

        emptyMessage.style.display = "block";

    } else {

        emptyMessage.style.display = "none";

    }

    // DISPLAY SEARCH RESULTS

    if (searchIsActive) {

        resultsContainer.style.display = "block";

        if (filteredRecords.length === 0) {

            resultsBody.innerHTML = "";

            searchEmpty.style.display = "block";

        } else {

            searchEmpty.style.display = "none";

            createAttendanceRows(
                filteredRecords,
                resultsBody,
                "volunteer"
            );

        }

    } else {

        resultsContainer.style.display = "none";

        resultsBody.innerHTML = "";

    }

}


// 4. SETUP VOLUNTEER ATTENDANCE FORM

function setupVolunteerAttendanceForm() {

    const form = document.getElementById("attendance-form");

    if (!form) return;

    const dateInput = document.getElementById("attendance-date");

    const submitButton = form.querySelector('button[type="submit"]');

    // Create Cancel Editing button

    const cancelButton = document.createElement("button");

    cancelButton.type = "button";
    cancelButton.textContent = "Cancel Editing";
    cancelButton.className = "delete-button";
    cancelButton.style.display = "none";

    submitButton.insertAdjacentElement("afterend", cancelButton);


    // Set today's date automatically

    if (!dateInput.value) {

        const today = new Date();

        dateInput.value = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

    }


    // Submit form

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get selected services

        const selectedServices = Array.from(

            document.querySelectorAll(
                'input[name="volunteer-services"]:checked'
            )

        ).map(function(input) {

            return input.value;

        });


        if (selectedServices.length === 0) {

            alert("Please select at least one service.");

            return;

        }


        const record = {

            name: document.getElementById("volunteer-name").value.trim(),

            date: dateInput.value,

            arrival: document.getElementById("attendance-arrival").value,

            departure: document.getElementById("attendance-departure").value,

            services: selectedServices

        };


        const records = getVolunteerAttendance();


        if (editingVolunteerId !== null) {

            // Update existing record

            const index = records.findIndex(function(item) {

                return item.id === editingVolunteerId;

            });

            if (index !== -1) {

                record.id = editingVolunteerId;

                records[index] = record;

            }

            alert("Volunteer attendance updated successfully!");

        } else {

            // Register new attendance

            record.id = Date.now();

            records.unshift(record);

            alert("Volunteer attendance registered successfully!");

        }


        saveVolunteerAttendance(records);

        displayVolunteerAttendance();


        // Reset form

        form.reset();

        editingVolunteerId = null;

        submitButton.textContent = "+ Register Attendance";

        cancelButton.style.display = "none";


        // Restore today's date

        const today = new Date();

        dateInput.value = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

    });


    // Cancel editing

    cancelButton.addEventListener("click", function() {

        form.reset();

        editingVolunteerId = null;

        submitButton.textContent = "+ Register Attendance";

        cancelButton.style.display = "none";


        const today = new Date();

        dateInput.value = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

    });

}


// 5. EDIT VOLUNTEER ATTENDANCE

function editVolunteerAttendance(recordId) {

    const records = getVolunteerAttendance();

    const record = records.find(function(item) {

        return item.id === recordId;

    });

    if (!record) return;

    editingVolunteerId = recordId;


    // Restore existing information

    document.getElementById("volunteer-name").value = record.name;

    document.getElementById("attendance-date").value = record.date;

    document.getElementById("attendance-arrival").value = record.arrival;

    document.getElementById("attendance-departure").value = record.departure;


    // Restore selected services

    document.querySelectorAll(
        'input[name="volunteer-services"]'
    ).forEach(function(input) {

        input.checked = record.services.includes(input.value);

    });


    const form = document.getElementById("attendance-form");

    form.querySelector('button[type="submit"]').textContent = "Save Changes";

    form.querySelector('button[type="button"]').style.display = "inline-block";


    // Scroll to form

    form.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

}


// 6. DELETE VOLUNTEER ATTENDANCE

function deleteVolunteerAttendance(recordId) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this attendance record?"
    );

    if (!confirmDelete) return;

    const records = getVolunteerAttendance();

    const updatedRecords = records.filter(function(item) {

        return item.id !== recordId;

    });

    saveVolunteerAttendance(updatedRecords);

    displayVolunteerAttendance();

}


// 7. INITIALIZE VOLUNTEER ATTENDANCE

function initializeVolunteerAttendance() {

    setupVolunteerAttendanceForm();

    document.getElementById("volunteer-search").oninput =
        displayVolunteerAttendance;

    document.getElementById("volunteer-date-filter").onchange =
        displayVolunteerAttendance;

    displayVolunteerAttendance();
}


// =====================================
// LEARNERS ATTENDANCE
// =====================================

function getLearnerAttendance() {
    const records = localStorage.getItem("yr_learner_attendance");
    return records ? JSON.parse(records) : [];
}

function saveLearnerAttendance(records) {
    localStorage.setItem(
        "yr_learner_attendance",
        JSON.stringify(records)
    );
}

function displayLearnerAttendance() {

    const tableBody = document.getElementById("learner-records-body");

    const emptyMessage = document.getElementById("learner-empty-message");

    const searchInput = document.getElementById("learner-search");

    const dateInput = document.getElementById("learner-date-filter");

    const resultsContainer = document.getElementById("learner-search-results");

    const resultsBody = document.getElementById("learner-search-results-body");

    const searchEmpty = document.getElementById("learner-search-empty");

    if (!tableBody || !emptyMessage) return;

    const records = getLearnerAttendance();

    // Get filter values

    const searchText = searchInput.value.toLowerCase().trim();

    const selectedDate = dateInput.value;

    // Check whether a search is active

    const searchIsActive = searchText !== "" || selectedDate !== "";

    // Filter records

    const filteredRecords = records.filter(function(record) {

        const matchesName = record.name.toLowerCase().includes(searchText);

        const matchesDate = selectedDate === "" || record.date === selectedDate;

        return matchesName && matchesDate;

    });

    // DISPLAY ALL RECORDS IN THE NORMAL TABLE

    createAttendanceRows(records, tableBody, "learner");

    if (records.length === 0) {

        emptyMessage.style.display = "block";

    } else {

        emptyMessage.style.display = "none";

    }

    // DISPLAY SEARCH RESULTS

    if (searchIsActive) {

        resultsContainer.style.display = "block";

        if (filteredRecords.length === 0) {

            resultsBody.innerHTML = "";

            searchEmpty.style.display = "block";

        } else {

            searchEmpty.style.display = "none";

            createAttendanceRows(
                filteredRecords,
                resultsBody,
                "learner"
            );

        }

    } else {

        resultsContainer.style.display = "none";

        resultsBody.innerHTML = "";

    }

}

function setupLearnerAttendanceForm() {

    const form = document.getElementById("learner-attendance-form");

    if (!form) return;

    const dateInput = document.getElementById("learner-date");
    const submitButton = form.querySelector('button[type="submit"]');

    // Create Cancel Editing button
    const cancelButton = document.createElement("button");

    cancelButton.type = "button";
    cancelButton.textContent = "Cancel Editing";
    cancelButton.className = "delete-button";
    cancelButton.style.display = "none";

    submitButton.insertAdjacentElement("afterend", cancelButton);

    // Set today's date
    if (!dateInput.value) {
        const today = new Date();

        dateInput.value = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];
    }

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const selectedSkills = Array.from(
            document.querySelectorAll(
                'input[name="learner-skills"]:checked'
            )
        ).map(function(input) {
            return input.value;
        });

        if (selectedSkills.length === 0) {
            alert("Please select at least one skill.");
            return;
        }

        const record = {
            name: document.getElementById("learner-name").value.trim(),
            date: dateInput.value,
            arrival: document.getElementById("learner-arrival").value,
            departure: document.getElementById("learner-departure").value,
            skills: selectedSkills
        };

        const records = getLearnerAttendance();

        if (editingLearnerId !== null) {

            const index = records.findIndex(function(item) {
                return item.id === editingLearnerId;
            });

            if (index !== -1) {
                record.id = editingLearnerId;
                records[index] = record;
            }

            alert("Learner attendance updated successfully!");

        } else {

            record.id = Date.now();
            records.unshift(record);

            alert("Learner attendance registered successfully!");
        }

        saveLearnerAttendance(records);
        displayLearnerAttendance();

        form.reset();

        editingLearnerId = null;

        submitButton.textContent = "+ Register Learner Attendance";
        cancelButton.style.display = "none";

        const today = new Date();

        dateInput.value = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

    });

    // Cancel editing
    cancelButton.addEventListener("click", function() {

        form.reset();

        editingLearnerId = null;

        submitButton.textContent = "+ Register Learner Attendance";
        cancelButton.style.display = "none";

        const today = new Date();

        dateInput.value = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

    });

}

function editLearnerAttendance(recordId) {

    const records = getLearnerAttendance();

    const record = records.find(function(item) {
        return item.id === recordId;
    });

    if (!record) return;

    editingLearnerId = recordId;

    document.getElementById("learner-name").value = record.name;
    document.getElementById("learner-date").value = record.date;
    document.getElementById("learner-arrival").value = record.arrival;
    document.getElementById("learner-departure").value = record.departure;

    // Restore selected skills
    document.querySelectorAll(
        'input[name="learner-skills"]'
    ).forEach(function(input) {
        input.checked = record.skills.includes(input.value);
    });

    const form = document.getElementById("learner-attendance-form");

    form.querySelector('button[type="submit"]').textContent = "Save Changes";

    form.querySelector('button[type="button"]').style.display = "inline-block";

    form.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


function deleteLearnerAttendance(recordId) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this attendance record?"
    );

    if (!confirmDelete) return;

    const records = getLearnerAttendance();

    const updatedRecords = records.filter(function(item) {
        return item.id !== recordId;
    });

    saveLearnerAttendance(updatedRecords);

    displayLearnerAttendance();

}

function initializeLearnerAttendance() {

    setupLearnerAttendanceForm();

    document.getElementById("learner-search").oninput =
        displayLearnerAttendance;

    document.getElementById("learner-date-filter").onchange =
        displayLearnerAttendance;

    displayLearnerAttendance();
}

// =====================================
// SERVICES MANAGEMENT
// =====================================

let editingServiceId = null;


// 1. GET SERVICES FROM STORAGE

function getServices() {
    return JSON.parse(localStorage.getItem("yr_services")) || [];
}


// 2. SAVE SERVICES TO STORAGE

function saveServices(services) {
    localStorage.setItem("yr_services", JSON.stringify(services));
}


// 3. FORMAT MONEY

function formatMoney(amount) {
    return Number(amount).toFixed(2);
}


// 4. CALCULATE SERVICE DISTRIBUTION

function calculateServiceAmounts() {

    const total = Number(
        document.getElementById("service-amount").value
    ) || 0;

    const workerPercentage = Number(
        document.getElementById("worker-percentage").value
    ) || 0;

    const officePercentage = Number(
        document.getElementById("office-percentage").value
    ) || 0;

    const amortizationPercentage = Number(
        document.getElementById("amortization-percentage").value
    ) || 0;

    const workerAmount = total * workerPercentage / 100;
    const officeAmount = total * officePercentage / 100;
    const amortizationAmount = total * amortizationPercentage / 100;

    document.getElementById("worker-amount").textContent =
        formatMoney(workerAmount);

    document.getElementById("office-amount").textContent =
        formatMoney(officeAmount);

    document.getElementById("amortization-amount").textContent =
        formatMoney(amortizationAmount);
}


// 5. LOAD WORKERS FROM VOLUNTEERS ATTENDANCE

function loadServiceWorkers() {

    const workerSelect = document.getElementById("service-worker");

    const volunteers = getVolunteerAttendance();

    // Get unique worker names
    const workerNames = [
        ...new Set(
            volunteers
                .map(function(record) {
                    return record.name.trim();
                })
                .filter(Boolean)
        )
    ].sort();

    workerSelect.innerHTML = `
        <option value="">Select worker</option>
    `;

    workerNames.forEach(function(name) {

        const option = document.createElement("option");

        option.value = name;
        option.textContent = name;

        workerSelect.appendChild(option);

    });
}


// 6. DISPLAY SERVICE RECORDS

function displayServices() {

    const tableBody = document.getElementById(
        "services-table-body"
    );

    const tableFooter = document.getElementById(
        "services-table-footer"
    );

    const services = getServices();

    const dateFilter = document.getElementById(
        "service-date-filter"
    ).value;

    const workerFilter = document.getElementById(
        "service-worker-filter"
    ).value.toLowerCase();

    const typeFilter = document.getElementById(
        "service-type-filter"
    ).value;

    // Apply filters
    const filteredServices = services.filter(function(service) {

        const matchesDate =
            !dateFilter || service.date === dateFilter;

        const matchesWorker =
            !workerFilter ||
            service.worker.toLowerCase().includes(workerFilter);

        const matchesType =
            !typeFilter || service.service === typeFilter;

        return matchesDate && matchesWorker && matchesType;

    });

    tableBody.innerHTML = "";
    tableFooter.innerHTML = "";

    // Display records
    filteredServices.forEach(function(service) {

        const row = document.createElement("tr");

        const values = [
            service.date,
            service.service,
            service.worker,
            formatMoney(service.totalAmount),
            service.currency || "Not set",
            formatMoney(service.workerAmount),
            formatMoney(service.officeAmount),
            formatMoney(service.amortizationAmount)
        ];

        values.forEach(function(value) {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        // Actions cell
        const actionsCell = document.createElement("td");

        const editButton = document.createElement("button");

        editButton.textContent = "Edit";

        editButton.addEventListener("click", function() {
            editService(service.id);
        });

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            deleteService(service.id);
        });

        actionsCell.appendChild(editButton);
        actionsCell.appendChild(deleteButton);

        row.appendChild(actionsCell);

        tableBody.appendChild(row);

    });


    // Calculate totals separately for each currency

const totals = {
    USD: {
        total: 0,
        worker: 0,
        office: 0,
        amortization: 0
    },

    CDF: {
        total: 0,
        worker: 0,
        office: 0,
        amortization: 0
    }
};

filteredServices.forEach(function(service) {

    const currency = service.currency;

    if (!totals[currency]) {
        return;
    }

    totals[currency].total += Number(service.totalAmount);
    totals[currency].worker += Number(service.workerAmount);
    totals[currency].office += Number(service.officeAmount);
    totals[currency].amortization += Number(service.amortizationAmount);

});


// Display separate totals

tableFooter.innerHTML = "";

["USD", "CDF"].forEach(function(currency) {

    const item = totals[currency];

    const row = document.createElement("tr");

    row.innerHTML = `
        <th colspan="3">TOTAL (${currency})</th>
        <th>${formatMoney(item.total)}</th>
        <th>${currency}</th>
        <th>${formatMoney(item.worker)}</th>
        <th>${formatMoney(item.office)}</th>
        <th>${formatMoney(item.amortization)}</th>
        <th></th>
    `;

    tableFooter.appendChild(row);

});

}

// 7. RESET SERVICE FORM

function resetServiceForm() {

    document.getElementById("service-form").reset();

    document.getElementById("service-date").value =
        new Date().toISOString().split("T")[0];
    
    document.getElementById("service-currency").value = "USD";

    document.getElementById("worker-percentage").value = 50;
    document.getElementById("office-percentage").value = 40;
    document.getElementById("amortization-percentage").value = 10;

    editingServiceId = null;

    document.getElementById("service-save-button").textContent =
        "Save Service";

    document.getElementById("service-cancel-button").style.display =
        "none";

    calculateServiceAmounts();

}


// 8. SAVE SERVICE

function setupServiceForm() {

    const form = document.getElementById("service-form");

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const date = document.getElementById("service-date").value;

        const serviceType = document.getElementById("service-type").value;

        const worker = document.getElementById("service-worker").value;

        const totalAmount = Number(
            document.getElementById("service-amount").value
        );

        const currency = document.getElementById(
            "service-currency"
        ).value;
        

        const workerPercentage = Number(
            document.getElementById("worker-percentage").value
        );

        const officePercentage = Number(
            document.getElementById("office-percentage").value
        );

        const amortizationPercentage = Number(
            document.getElementById("amortization-percentage").value
        );

        // Check percentage distribution
        const percentageTotal =
            workerPercentage +
            officePercentage +
            amortizationPercentage;

        if (Math.abs(percentageTotal - 100) > 0.001) {

            alert("The three percentages must add up to 100%.");

            return;

        }

        if (totalAmount < 0) {

            alert("Please enter a valid amount.");

            return;

        }

        const service = {

            id: editingServiceId || Date.now(),

            date: date,

            service: serviceType,

            worker: worker,

            totalAmount: totalAmount,

            currency: currency,

            workerPercentage: workerPercentage,

            officePercentage: officePercentage,

            amortizationPercentage: amortizationPercentage,

            workerAmount: Math.round(
                totalAmount * workerPercentage
            ) / 100,

            officeAmount: Math.round(
                totalAmount * officePercentage
            ) / 100,

            amortizationAmount: Math.round(
                totalAmount * amortizationPercentage
            ) / 100

        };

        let services = getServices();

        if (editingServiceId !== null) {

            services = services.map(function(item) {

                return item.id === editingServiceId ? service : item;

            });

        } else {

            services.push(service);

        }

        saveServices(services);

        displayServices();

        resetServiceForm();

        alert("Service record saved successfully!");

    });

}


// 9. EDIT SERVICE

function editService(id) {

    const service = getServices().find(function(item) {
        return item.id === id;
    });

    if (!service) {
        return;
    }

    document.getElementById("service-date").value = service.date;

    document.getElementById("service-type").value = service.service;

    document.getElementById("service-worker").value = service.worker;

    document.getElementById("service-amount").value =
        service.totalAmount;

    document.getElementById("service-currency").value =
        service.currency || "USD";

    document.getElementById("worker-percentage").value =
        service.workerPercentage;

    document.getElementById("office-percentage").value =
        service.officePercentage;

    document.getElementById("amortization-percentage").value =
        service.amortizationPercentage;

    editingServiceId = id;

    document.getElementById("service-save-button").textContent =
        "Save Changes";

    document.getElementById("service-cancel-button").style.display =
        "inline-block";

    calculateServiceAmounts();

    document.getElementById("service-form").scrollIntoView({
        behavior: "smooth"
    });

}


// 10. DELETE SERVICE

function deleteService(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this service record?"
    );

    if (!confirmed) {
        return;
    }

    const services = getServices().filter(function(service) {
        return service.id !== id;
    });

    saveServices(services);

    displayServices();

}


// 11. INITIALIZE SERVICES PAGE

function initializeServices() {

    loadServiceWorkers();

    setupServiceForm();

    displayServices();

    // Default date
    document.getElementById("service-date").value =
        new Date().toISOString().split("T")[0];

    // Live calculations
    document.getElementById("service-amount").addEventListener(
        "input",
        calculateServiceAmounts
    );

    document.getElementById("worker-percentage").addEventListener(
        "input",
        calculateServiceAmounts
    );

    document.getElementById("office-percentage").addEventListener(
        "input",
        calculateServiceAmounts
    );

    document.getElementById("amortization-percentage").addEventListener(
        "input",
        calculateServiceAmounts
    );

    // Filters
    document.getElementById("service-date-filter").addEventListener(
        "change",
        displayServices
    );

    document.getElementById("service-worker-filter").addEventListener(
        "input",
        displayServices
    );

    document.getElementById("service-type-filter").addEventListener(
        "change",
        displayServices
    );

    // Cancel editing
    document.getElementById("service-cancel-button").addEventListener(
        "click",
        resetServiceForm
    );

    calculateServiceAmounts();

}

// =====================================
// PRODUCTS MANAGEMENT
// =====================================

let editingProductId = null;


// 1. GET PRODUCTS FROM STORAGE

function getProducts() {
    return JSON.parse(localStorage.getItem("yr_products")) || [];
}


// 2. SAVE PRODUCTS TO STORAGE

function saveProducts(products) {
    localStorage.setItem("yr_products", JSON.stringify(products));
}


// 3. RESET PRODUCT FORM

function resetProductForm() {

    document.getElementById("product-form").reset();

    document.getElementById("product-date").value =
        new Date().toISOString().split("T")[0];

    document.getElementById("product-low-stock").value = 5;

    editingProductId = null;

    document.getElementById("product-currency").value = "USD";

    document.getElementById("product-save-button").textContent =
        "Save Product";

    document.getElementById("product-cancel-button").style.display =
        "none";
}


// 4. DISPLAY PRODUCT INVENTORY

function displayProducts() {

    const tableBody = document.getElementById(
        "products-table-body"
    );

    const search = document.getElementById(
        "product-search"
    ).value.toLowerCase();

    const categoryFilter = document.getElementById(
        "product-category-filter"
    ).value;

    const stockFilter = document.getElementById(
        "product-stock-filter"
    ).value;

    const products = getProducts();

    tableBody.innerHTML = "";

    const filteredProducts = products.filter(function(product) {

        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            (product.supplier || "").toLowerCase().includes(search);

        const matchesCategory =
            !categoryFilter || product.category === categoryFilter;

        let matchesStock = true;

        if (stockFilter === "available") {
            matchesStock = product.quantity > product.lowStock;
        }

        if (stockFilter === "low") {
            matchesStock =
                product.quantity > 0 &&
                product.quantity <= product.lowStock;
        }

        if (stockFilter === "out") {
            matchesStock = product.quantity === 0;
        }

        return matchesSearch && matchesCategory && matchesStock;

    });


    // Display matching products

    filteredProducts.forEach(function(product) {

        const row = document.createElement("tr");

        let stockStatus = "";

        if (product.quantity === 0) {
            stockStatus = "Out of Stock";
        } else if (product.quantity <= product.lowStock) {
            stockStatus = "Low Stock";
        } else {
            stockStatus = "Available";
        }

        const values = [
            product.date,
            product.name,
            product.category || "-",
            product.supplier || "-",
            Number(product.purchasePrice).toFixed(2),
            Number(product.sellingPrice).toFixed(2),
            product.currency || "Not set",
            product.quantity,
            stockStatus
        ];

        values.forEach(function(value) {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });


        // Actions

        const actionsCell = document.createElement("td");

        const editButton = document.createElement("button");

        editButton.textContent = "Edit";

        editButton.addEventListener("click", function() {
            editProduct(product.id);
        });

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            deleteProduct(product.id);
        });

        actionsCell.appendChild(editButton);
        actionsCell.appendChild(deleteButton);

        row.appendChild(actionsCell);

        tableBody.appendChild(row);

    });


    // Message when no products are found

    if (filteredProducts.length === 0) {

        const row = document.createElement("tr");

        const cell = document.createElement("td");

        cell.colSpan = 9;
        cell.textContent = "No products found.";

        row.appendChild(cell);

        tableBody.appendChild(row);

    }

}


// 5. UPDATE CATEGORY FILTER

function updateProductCategoryFilter() {

    const categorySelect = document.getElementById(
        "product-category-filter"
    );

    const selectedCategory = categorySelect.value;

    const products = getProducts();

    const categories = [
        ...new Set(
            products
                .map(function(product) {
                    return product.category;
                })
                .filter(Boolean)
        )
    ].sort();

    categorySelect.innerHTML = `
        <option value="">All Categories</option>
    `;

    categories.forEach(function(category) {

        const option = document.createElement("option");

        option.value = category;
        option.textContent = category;

        categorySelect.appendChild(option);

    });

    // Keep the previous selection if it still exists

    if (categories.includes(selectedCategory)) {
        categorySelect.value = selectedCategory;
    }

}


// 6. SAVE PRODUCT

function setupProductForm() {

    const form = document.getElementById("product-form");

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById(
            "product-name"
        ).value.trim();

        const category = document.getElementById(
            "product-category"
        ).value.trim();

        const supplier = document.getElementById(
            "product-supplier"
        ).value.trim();

        const purchasePrice = Number(
            document.getElementById("product-purchase-price").value
        );

        const sellingPrice = Number(
            document.getElementById("product-selling-price").value
        );

        const currency = document.getElementById(
            "product-currency"
        ).value;

        const quantity = Number(
            document.getElementById("product-quantity").value
        );

        const lowStock = Number(
            document.getElementById("product-low-stock").value
        );

        const date = document.getElementById(
            "product-date"
        ).value;


        // Validate prices and quantities

        if (
            purchasePrice < 0 ||
            sellingPrice < 0 ||
            !Number.isFinite(purchasePrice) ||
            !Number.isFinite(sellingPrice)
        ) {

            alert("Please enter valid prices.");

            return;

        }

        if (
            !Number.isInteger(quantity) ||
            quantity < 0 ||
            !Number.isInteger(lowStock) ||
            lowStock < 0
        ) {

            alert("Quantity and stock alert level must be whole numbers.");

            return;

        }


        const product = {

            id: editingProductId !== null
                ? editingProductId
                : Date.now(),

            name: name,

            category: category,

            supplier: supplier,

            purchasePrice: purchasePrice,

            sellingPrice: sellingPrice,
            
            currency: currency,

            quantity: quantity,

            lowStock: lowStock,

            date: date

        };


        let products = getProducts();

        if (editingProductId !== null) {

            products = products.map(function(item) {

                return item.id === editingProductId
                    ? product
                    : item;

            });

        } else {

            products.push(product);

        }


        saveProducts(products);

        updateProductCategoryFilter();

        displayProducts();

        resetProductForm();

        alert("Product saved successfully!");

    });

}


// 7. EDIT PRODUCT

function editProduct(id) {

    const product = getProducts().find(function(item) {
        return item.id === id;
    });

    if (!product) {
        return;
    }

    document.getElementById("product-name").value =
        product.name;

    document.getElementById("product-category").value =
        product.category || "";

    document.getElementById("product-supplier").value =
        product.supplier || "";

    document.getElementById("product-purchase-price").value =
        product.purchasePrice;

    document.getElementById("product-selling-price").value =
        product.sellingPrice;

        document.getElementById("product-currency").value =
    product.currency || "USD";

    document.getElementById("product-quantity").value =
        product.quantity;

    document.getElementById("product-low-stock").value =
        product.lowStock;

    document.getElementById("product-date").value =
        product.date;

    editingProductId = id;

    document.getElementById("product-save-button").textContent =
        "Save Changes";

    document.getElementById("product-cancel-button").style.display =
        "inline-block";

    document.getElementById("product-form").scrollIntoView({
        behavior: "smooth"
    });

}


// 8. DELETE PRODUCT

function deleteProduct(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this product?"
    );

    if (!confirmed) {
        return;
    }

    const products = getProducts().filter(function(product) {
        return product.id !== id;
    });

    saveProducts(products);

    updateProductCategoryFilter();

    displayProducts();

}


// 9. INITIALIZE PRODUCTS PAGE

function initializeProducts() {

    setupProductForm();

    updateProductCategoryFilter();

    displayProducts();


    // Default date

    document.getElementById("product-date").value =
        new Date().toISOString().split("T")[0];


    // Search

    document.getElementById("product-search").addEventListener(
        "input",
        displayProducts
    );


    // Category filter

    document.getElementById("product-category-filter").addEventListener(
        "change",
        displayProducts
    );


    // Stock filter

    document.getElementById("product-stock-filter").addEventListener(
        "change",
        displayProducts
    );


    // Cancel editing

    document.getElementById("product-cancel-button").addEventListener(
        "click",
        resetProductForm
    );

}


// =====================================
// SALES MANAGEMENT
// =====================================

function getSales() {
    return JSON.parse(localStorage.getItem("yr_sales")) || [];
}

function saveSales(sales) {
    localStorage.setItem("yr_sales", JSON.stringify(sales));
}

// Items currently being added to a sale
let salesCart = [];



function showSaleItemDetails() {

    const itemType = document.getElementById("sale-item-type").value;
    const itemId = document.getElementById("sale-item").value;

    const priceInput = document.getElementById("sale-price");
    const details = document.getElementById("sale-item-details");

    priceInput.value = "";
    details.innerHTML = "";

    if (!itemId) return;

    if (itemType === "service") {

        const service = getServices().find(function(item) {
            return String(item.id) === String(itemId);
        });

        if (!service) return;

        priceInput.value = service.totalAmount;

        details.innerHTML =
            "<p><strong>Worker:</strong> " + service.worker + "</p>" +
            "<p><strong>Currency:</strong> " + (service.currency || "USD") + "</p>";

        document.getElementById("sale-quantity").value = 1;
        document.getElementById("sale-quantity").readOnly = true;

    }

    else if (itemType === "product") {

        const product = getProducts().find(function(item) {
            return String(item.id) === String(itemId);
        });

        if (!product) return;

        priceInput.value = product.sellingPrice;

        details.innerHTML =
            "<p><strong>Available stock:</strong> " + product.quantity + "</p>" +
            "<p><strong>Currency:</strong> " + (product.currency || "USD") + "</p>";

        document.getElementById("sale-quantity").readOnly = false;
        document.getElementById("sale-quantity").value = 1;
    }
}

// =====================================
// SALES MANAGEMENT
// =====================================

function initializeSales() {

    const today = new Date();

    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    document.getElementById("sale-date").value = localDate;

    salesCart = [];

    document.getElementById("sale-item").addEventListener("change", function() {
        showSaleItemDetails();
    });

    document.getElementById("add-sale-item").addEventListener("click", function() {
        addItemToCart();
    });

    document.getElementById("sales-form").addEventListener("submit", function(event) {
        event.preventDefault();
        completeSale();
    });

    document.getElementById("cancel-sale").addEventListener("click", function() {
        resetSaleForm();
    });

    loadSaleItems();
    displaySaleCart();
    displaySales();
}


// =====================================
// LOAD PRODUCTS
// =====================================

function loadSaleItems() {

    const select = document.getElementById("sale-item");

    select.innerHTML = '<option value="">Select product</option>';

    const products = getProducts();

    const alreadyAdded = {};

    salesCart.forEach(function(item) {
        alreadyAdded[item.referenceId] =
            (alreadyAdded[item.referenceId] || 0) + item.quantity;
    });

    products.forEach(function(product) {

        const available =
            Number(product.quantity) -
            (alreadyAdded[product.id] || 0);

        if (available <= 0) return;

        const option = document.createElement("option");

        option.value = product.id;

        option.textContent =
            product.name + " - Stock: " +
            available + " - " +
            Number(product.sellingPrice).toFixed(2) + " " +
            (product.currency || "USD");

        select.appendChild(option);
    });
}


// =====================================
// DISPLAY PRODUCT DETAILS
// =====================================

function showSaleItemDetails() {

    const id = document.getElementById("sale-item").value;

    const price = document.getElementById("sale-price");

    const details = document.getElementById("sale-item-details");

    price.value = "";
    details.innerHTML = "";

    if (!id) return;

    const product = getProducts().find(function(item) {
        return String(item.id) === String(id);
    });

    if (!product) return;

    price.value = product.sellingPrice;

    details.innerHTML =
        "<p><strong>Available Stock:</strong> " +
        product.quantity + "</p>" +
        "<p><strong>Currency:</strong> " +
        (product.currency || "USD") + "</p>";
}


// =====================================
// ADD PRODUCT TO CART
// =====================================

function addItemToCart() {

    const id = document.getElementById("sale-item").value;

    const quantity = Number(
        document.getElementById("sale-quantity").value
    );

    if (!id) {
        alert("Please select a product.");
        return;
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
        alert("Enter a valid quantity.");
        return;
    }

    const product = getProducts().find(function(item) {
        return String(item.id) === String(id);
    });

    if (!product) return;

    const alreadyAdded = salesCart
        .filter(function(item) {
            return String(item.referenceId) === String(id);
        })
        .reduce(function(total, item) {
            return total + item.quantity;
        }, 0);

    if (alreadyAdded + quantity > Number(product.quantity)) {
        alert("Not enough stock available.");
        return;
    }

    const cartItem = {
        type: "product",
        referenceId: product.id,
        name: product.name,
        quantity: quantity,
        unitPrice: Number(product.sellingPrice),
        unitCost: Number(product.purchasePrice),
        currency: product.currency || "USD",
        subtotal: quantity * Number(product.sellingPrice)
    };

    salesCart.push(cartItem);

    displaySaleCart();
    loadSaleItems();

    document.getElementById("sale-item").value = "";
    document.getElementById("sale-price").value = "";
    document.getElementById("sale-item-details").innerHTML = "";
    document.getElementById("sale-quantity").value = 1;
}


// =====================================
// DISPLAY CART
// =====================================

function displaySaleCart() {

    const tbody = document.getElementById("sale-cart-body");

    tbody.innerHTML = "";

    let usdTotal = 0;
    let cdfTotal = 0;

    salesCart.forEach(function(item, index) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${item.name}</td>
            <td>${item.quantity}</td>
            <td>${item.unitPrice.toFixed(2)} ${item.currency}</td>
            <td>${item.subtotal.toFixed(2)} ${item.currency}</td>
            <td>
                <button type="button"
                    class="delete-button"
                    onclick="removeSaleItem(${index})">
                    Remove
                </button>
            </td>
        `;

        tbody.appendChild(row);

        if (item.currency === "CDF") {
            cdfTotal += item.subtotal;
        } else {
            usdTotal += item.subtotal;
        }
    });

    document.getElementById("sale-grand-total").innerHTML =
        "USD: " + usdTotal.toFixed(2) +
        " | CDF: " + cdfTotal.toFixed(2);
}


// =====================================
// REMOVE CART ITEM
// =====================================

function removeSaleItem(index) {

    salesCart.splice(index, 1);

    displaySaleCart();
    loadSaleItems();
}


// =====================================
// COMPLETE SALE
// =====================================

function completeSale() {

    if (salesCart.length === 0) {
        alert("Please add at least one product.");
        return;
    }

    const products = getProducts();

    // Check stock before saving
    for (const item of salesCart) {

        const product = products.find(function(record) {
            return String(record.id) === String(item.referenceId);
        });

        if (!product || Number(product.quantity) < item.quantity) {
            alert("Insufficient stock for " + item.name);
            return;
        }
    }

    const sale = {
        id: Date.now(),
        date: document.getElementById("sale-date").value,
        customer: document.getElementById("sale-customer").value.trim(),
        items: salesCart.map(function(item) {
            return {...item};
        }),
        usdTotal: 0,
        cdfTotal: 0
    };

    sale.items.forEach(function(item) {

        if (item.currency === "CDF") {
            sale.cdfTotal += item.subtotal;
        } else {
            sale.usdTotal += item.subtotal;
        }

        const product = products.find(function(record) {
            return String(record.id) === String(item.referenceId);
        });

        product.quantity = Number(product.quantity) - item.quantity;
    });

    saveProducts(products);

    const sales = getSales();

    sales.push(sale);

    saveSales(sales);

    alert("Product sale saved successfully!");

    resetSaleForm();

    displaySales();
}


// =====================================
// DISPLAY SALES AND SERVICES TOGETHER
// =====================================

function displaySales() {

    const tbody = document.getElementById("sales-table-body");

    tbody.innerHTML = "";

    // 1. DISPLAY SERVICES DIRECTLY FROM SERVICES RECORDS

    getServices().forEach(function(service) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${service.date}</td>
            <td>Service</td>
            <td>${service.service}</td>
            <td>${service.worker}</td>
            <td>${Number(service.totalAmount).toFixed(2)}</td>
            <td>${service.currency || "USD"}</td>
            <td>
                <span>Manage in Services</span>
            </td>
        `;

        tbody.appendChild(row);
    });


    // 2. DISPLAY PRODUCT SALES

    getSales().slice().reverse().forEach(function(sale) {

        const productItems = sale.items.filter(function(item) {
            return item.type === "product";
        });

        if (productItems.length === 0) return;

        productItems.forEach(function(item) {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${sale.date}</td>
                <td>Product</td>
                <td>${item.name} × ${item.quantity}</td>
                <td>${sale.customer || "-"}</td>
                <td>${Number(item.subtotal).toFixed(2)}</td>
                <td>${item.currency}</td>
                <td>
                    <button class="delete-button"
                        onclick="deleteSale(${sale.id})">
                        Delete
                    </button>
                </td>
            `;

            tbody.appendChild(row);
        });
    });
}


// =====================================
// DELETE PRODUCT SALE
// =====================================

function deleteSale(id) {

    if (!confirm("Delete this sale and restore product stock?")) {
        return;
    }

    const sales = getSales();

    const sale = sales.find(function(item) {
        return String(item.id) === String(id);
    });

    if (!sale) return;

    const products = getProducts();

    sale.items.forEach(function(item) {

        if (item.type === "product") {

            const product = products.find(function(record) {
                return String(record.id) === String(item.referenceId);
            });

            if (product) {
                product.quantity =
                    Number(product.quantity) + item.quantity;
            }
        }
    });

    saveProducts(products);

    saveSales(sales.filter(function(item) {
        return String(item.id) !== String(id);
    }));

    displaySales();

    alert("Sale deleted and stock restored.");
}


// =====================================
// RESET SALES FORM
// =====================================

function resetSaleForm() {

    salesCart = [];

    document.getElementById("sales-form").reset();

    const today = new Date();

    document.getElementById("sale-date").value =
        new Date(today.getTime() - today.getTimezoneOffset() * 60000)
        .toISOString().split("T")[0];

    document.getElementById("sale-item-details").innerHTML = "";

    document.getElementById("sale-price").value = "";

    displaySaleCart();

    loadSaleItems();
}

// =====================================
// FINANCIAL REPORTS
// =====================================

function initializeReports() {

    const today = new Date();

    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    document.getElementById("report-end-date").value = localDate;

    document.getElementById("generate-report").addEventListener(
        "click",
        displayFinancialReports
    );

    displayFinancialReports();
}


// =====================================
// FINANCIAL REPORT CALCULATIONS
// =====================================

function displayFinancialReports() {

    const startDate =
        document.getElementById("report-start-date").value;

    const endDate =
        document.getElementById("report-end-date").value;

    if (startDate && endDate && startDate > endDate) {
        alert("The starting date cannot be after the ending date.");
        return;
    }

    const totals = {
        USD: {
            serviceIncome: 0,
            workerShare: 0,
            officeShare: 0,
            amortization: 0,
            productSales: 0,
            productCost: 0
        },

        CDF: {
            serviceIncome: 0,
            workerShare: 0,
            officeShare: 0,
            amortization: 0,
            productSales: 0,
            productCost: 0
        }
    };


    // =================================
    // 1. SERVICES
    // =================================

    const services = getServices().filter(function(service) {

        if (startDate && service.date < startDate) return false;

        if (endDate && service.date > endDate) return false;

        return true;
    });


    const serviceBody =
        document.getElementById("report-services-body");

    serviceBody.innerHTML = "";

    services.forEach(function(service) {

        const currency = service.currency === "CDF" ? "CDF" : "USD";

        const amount = Number(service.totalAmount) || 0;

        const worker = Number(service.workerAmount) || 0;

        const office = Number(service.officeAmount) || 0;

        const amortization =
            Number(service.amortizationAmount) || 0;


        totals[currency].serviceIncome += amount;

        totals[currency].workerShare += worker;

        totals[currency].officeShare += office;

        totals[currency].amortization += amortization;


        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${service.date}</td>
            <td>${service.service}</td>
            <td>${service.worker}</td>
            <td>${amount.toFixed(2)}</td>
            <td>${worker.toFixed(2)}</td>
            <td>${office.toFixed(2)}</td>
            <td>${amortization.toFixed(2)}</td>
            <td>${currency}</td>
        `;

        serviceBody.appendChild(row);

    });


    // =================================
    // 2. PRODUCT SALES
    // =================================

    const sales = getSales().filter(function(sale) {

        if (startDate && sale.date < startDate) return false;

        if (endDate && sale.date > endDate) return false;

        return true;
    });


    const productBody =
        document.getElementById("report-products-body");

    productBody.innerHTML = "";

    const products = getProducts();


    sales.forEach(function(sale) {

        sale.items.forEach(function(item) {

            if (item.type !== "product") return;

            const currency =
                item.currency === "CDF" ? "CDF" : "USD";

            const quantity = Number(item.quantity) || 0;

            const sellingPrice = Number(item.unitPrice) || 0;

            const salesAmount = Number(item.subtotal) || 0;


            // Use purchase cost saved with the sale, if available.
            // Older sales may not have this property.
            const product = products.find(function(p) {
                return String(p.id) === String(item.referenceId);
            });

            const purchasePrice =
                item.unitCost !== undefined
                    ? Number(item.unitCost)
                    : product
                        ? Number(product.purchasePrice) || 0
                        : 0;

            const purchaseCost = purchasePrice * quantity;

            const profit = salesAmount - purchaseCost;


            totals[currency].productSales += salesAmount;

            totals[currency].productCost += purchaseCost;


            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${sale.date}</td>
                <td>${item.name}</td>
                <td>${quantity}</td>
                <td>${sellingPrice.toFixed(2)}</td>
                <td>${salesAmount.toFixed(2)}</td>
                <td>${purchaseCost.toFixed(2)}</td>
                <td>${profit.toFixed(2)}</td>
                <td>${currency}</td>
            `;

            productBody.appendChild(row);

        });

    });


    // =================================
    // 3. DISPLAY FINANCIAL SUMMARY
    // =================================

    const summaryBody =
        document.getElementById("financial-summary-body");


    const rows = [

        ["Service Income", "serviceIncome"],

        ["Workers' Shares", "workerShare"],

        ["Organization's Shares", "officeShare"],

        ["Amortization", "amortization"],

        ["Product Sales", "productSales"],

        ["Product Purchase Costs", "productCost"]

    ];


    summaryBody.innerHTML = "";

    rows.forEach(function(item) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${item[0]}</td>

            <td>${totals.USD[item[1]].toFixed(2)}</td>

            <td>${totals.CDF[item[1]].toFixed(2)}</td>
        `;

        summaryBody.appendChild(row);

    });


    // =================================
    // 4. CALCULATE OVERALL TOTALS
    // =================================

    const usdRevenue =
        totals.USD.serviceIncome + totals.USD.productSales;

    const cdfRevenue =
        totals.CDF.serviceIncome + totals.CDF.productSales;


    const usdRemaining =
        totals.USD.officeShare +
        totals.USD.amortization +
        totals.USD.productSales -
        totals.USD.productCost;

    const cdfRemaining =
        totals.CDF.officeShare +
        totals.CDF.amortization +
        totals.CDF.productSales -
        totals.CDF.productCost;


    const finalRows = [

        {
            name: "TOTAL REVENUE",
            usd: usdRevenue,
            cdf: cdfRevenue
        },

        {
            name: "PRODUCT PROFIT",
            usd: totals.USD.productSales - totals.USD.productCost,
            cdf: totals.CDF.productSales - totals.CDF.productCost
        },

        {
            name: "REMAINING AFTER WORKER SHARES AND PRODUCT COSTS",
            usd: usdRemaining,
            cdf: cdfRemaining
        }

    ];


    finalRows.forEach(function(item) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td><strong>${item.name}</strong></td>

            <td><strong>${item.usd.toFixed(2)}</strong></td>

            <td><strong>${item.cdf.toFixed(2)}</strong></td>
        `;

        summaryBody.appendChild(row);

    });

}


// =====================================
// BACKUP AND RESTORE
// =====================================


// 1. DOWNLOAD COMPLETE BACKUP

function downloadBackup() {

    const backupData = {

        application: "YR Office Desk",
        backupDate: new Date().toISOString(),

        visitors: getVisitors(),

        volunteers: getVolunteerAttendance(),

        learners: getLearnerAttendance(),

        services: getServices(),

        products: getProducts(),

        sales: getSales()

    };

    const backupFile = new Blob(
        [JSON.stringify(backupData, null, 4)],
        { type: "application/json" }
    );

    const downloadLink = document.createElement("a");

    const fileURL = URL.createObjectURL(backupFile);

    downloadLink.href = fileURL;

    downloadLink.download =
        "YR_Office_Desk_Backup_" +
        new Date().toISOString().slice(0, 10) +
        ".json";

    downloadLink.click();

    URL.revokeObjectURL(fileURL);

    alert("Complete backup downloaded successfully!");

}


// 2. RESTORE BACKUP

function restoreBackup() {

    const fileInput = document.getElementById("restore-file");

    const file = fileInput.files[0];

    if (!file) {

        alert("Please select a backup file first.");

        return;

    }

    const reader = new FileReader();

    reader.onload = function(event) {

        try {

            const backupData = JSON.parse(event.target.result);

            // Check the essential backup structure

            if (
                !backupData ||
                !Array.isArray(backupData.visitors) ||
                !Array.isArray(backupData.volunteers) ||
                !Array.isArray(backupData.learners)
            ) {

                alert("Invalid backup file.");

                return;

            }

            const confirmed = confirm(
                "Restoring this backup will replace your current records. Continue?"
            );

            if (!confirmed) return;


            // Restore visitors and attendance

            saveVisitors(backupData.visitors);

            saveVolunteerAttendance(backupData.volunteers);

            saveLearnerAttendance(backupData.learners);


            // Restore financial records when available

            // If an older backup does not contain these sections,
            // existing financial records will be preserved.

            if (Array.isArray(backupData.services)) {

                saveServices(backupData.services);

            }

            if (Array.isArray(backupData.products)) {

                saveProducts(backupData.products);

            }

            if (Array.isArray(backupData.sales)) {

                saveSales(backupData.sales);

            }


            alert("Backup restored successfully!");

            // Refresh the current page

            const activePage = document.querySelector(".nav-item.active");

            if (activePage) {

                navigateToPage(activePage.dataset.page);

            }

            fileInput.value = "";

        }

        catch (error) {

            alert("Unable to restore backup. The file may be damaged.");

            console.error(error);

        }

    };

    reader.readAsText(file);

}


// 3. INITIALIZE SETTINGS

function initializeSettings() {

    document.getElementById("backup-button").addEventListener(
        "click",
        downloadBackup
    );

    document.getElementById("restore-button").addEventListener(
        "click",
        restoreBackup
    );

}


// =====================================
// 3. NAVIGATION FUNCTION
// =====================================

function navigateToPage(pageName) {

    const pageContent = document.getElementById("page-content");
    const pageTitle = document.getElementById("page-title");

    // Check whether the requested page exists
    if (!pages[pageName]) {
        return;
    }

    // First, display the selected page
    pageContent.innerHTML = pages[pageName];

    // Initialize the selected page
    if (pageName === "journal") {
        initializeVisitorsRegister();
    }

    if (pageName === "volunteers") {
        initializeVolunteerAttendance();
    }

    if (pageName === "learners") {
        initializeLearnerAttendance();
    }

    if (pageName === "services") {
        initializeServices();
    }

    if (pageName === "products") {
        initializeProducts();
    }

    if (pageName === "sales") {
        initializeSales();
    }

    if (pageName === "reports") {
        initializeReports();
    }

    if (pageName === "dashboard") initializeDashboard();

    // Initialize Settings AFTER displaying its content
    if (pageName === "settings") {
        initializeSettings();
    }

    // Update the page title
    const selectedButton = document.querySelector(
        `[data-page="${pageName}"]`
    );

    pageTitle.textContent = selectedButton.textContent.trim();

    // Update active navigation button
    document.querySelectorAll(".nav-item").forEach(function(item) {
        item.classList.remove("active");
    });

    selectedButton.classList.add("active");
}



// =====================================
// 4. LISTEN TO NAVIGATION CLICKS
// =====================================

document.querySelectorAll(".nav-item").forEach(function(item) {

    item.addEventListener("click", function() {

        const selectedPage = item.dataset.page;

        navigateToPage(selectedPage);

    });

});


// =====================================
// 5. INITIAL PAGE
// =====================================

navigateToPage("dashboard");

