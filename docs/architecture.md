# System Architecture

This project follows a classic three-tier web architecture:

- Client: ReactJS single-page application
- Server: NodeJS + ExpressJS REST API
- Database: MongoDB Atlas for persistent storage

The high-level structure is:

- ReactJS (Client) sends HTTP requests to the backend.
- NodeJS/ExpressJS (Server) validates the request, applies business logic, and queries MongoDB.
- MongoDB (Database) returns documents to the server.
- The server transforms the data (filtering, sorting, pagination metadata) and returns a JSON response to the client.

![alt text](image.png)

## Components

### 1. Client (ReactJS)

Location: `frontend/`

Responsibilities:

- Render the Sales Management dashboard UI (sidebar, filters, stats cards, table, pagination).
- Capture user interactions:
  - Search text (name, phone number)
  - Multi-select filters (region, gender, category, tags, payment method)
  - Date range
  - Sorting options
  - Pagination (page changes)
- Construct HTTP query parameters from the current UI state.
- Call the backend API using the Fetch API.
- Display the returned data and update stats and table accordingly.

Key modules:

- `src/pages/Dashboard.jsx`: Orchestrates filters, table, stats, pagination and manages state.
- `src/components/filters/FilterBar.jsx`: UI for filters and sort control.
- `src/components/table/SalesTable.jsx`: Renders the paginated table view.
- `src/components/stats/StatsRow.jsx`: Shows total units sold, total amount, and total discount.
- `src/services/api.js`: Encapsulates calls to `/api/sales`.

### 2. Server (NodeJS + ExpressJS)

Location: `backend/`

Responsibilities:

- Expose REST endpoints for the frontend.
- Map incoming query parameters into MongoDB queries.
- Implement business rules for:
  - Search
  - Multi-select filters
  - Sorting
  - Pagination
- Return consistent JSON responses to the client.

Key layers:

- `src/index.js`
  - Application entry point.
  - Connects to MongoDB via Mongoose.
  - Configures CORS, JSON parsing.
  - Registers `/api/sales` routes.

- `src/routes/salesRoutes.js`
  - Defines the `/api/sales` endpoint.

- `src/controllers/salesController.js`
  - Receives HTTP requests.
  - Delegates to the service layer.
  - Sends HTTP responses.

- `src/services/salesService.js`
  - Builds MongoDB query objects based on request parameters.
  - Applies:
    - Text search on `customerName` and `phoneNumber`
    - Multi-select filters using `$in` queries (e.g. `region`, `productCategory`, `paymentMethod`, `tags`)
    - Age range filtering using `$gte` / `$lte`
    - Date range filtering
    - Sorting by `date`, `customerName`, or `quantity`
    - Pagination using `skip` and `limit`
  - Returns `{ items, total, page, pageSize }`.

- `src/models/Sale.js`
  - Mongoose schema mapping MongoDB documents to the application model.

### 3. Database (MongoDB)

The database stores the full retail sales dataset as a `sales` collection in MongoDB Atlas.

Responsibilities:

- Persist sales transactions with fields such as:
  - transactionId, customerId, customerName, phoneNumber, gender, age, customerRegion
  - productId, productName, productCategory, tags, quantity
  - totalAmount, finalAmount, discountPercentage
  - date, paymentMethod, employeeName, etc.
- Support indexed queries for:
  - `customerName`
  - `phoneNumber`
  - `customerRegion`
  - `productCategory`
  - `date`
- Respond to queries issued by the service layer.

Indexes (typical examples):

- `customerName: 1`
- `phoneNumber: 1`
- `customerRegion: 1`
- `productCategory: 1`
- `date: -1`

## Request–Response Flow

Typical flow when the user interacts with the dashboard:

1. The user changes a filter (for example, selects multiple regions and categories) or enters search text.
2. The ReactJS client updates its local state and calls `fetchSales` in `src/services/api.js`.
3. `fetchSales` serializes the current state into query parameters, for example:

   `/api/sales?search=neha&region=North,South&category=Clothing,Electronics&sortBy=customerName&order=asc&page=1&pageSize=10`

4. ExpressJS receives the request at `/api/sales` and forwards it to the controller.
5. The controller calls `salesService.getSales(params)`.
6. The service builds a MongoDB query object using:
   - `$or` for text search on `customerName` and `phoneNumber`
   - `$in` for multi-select filters (region, category, payment, tags)
   - numeric comparisons for age range
   - date range filter
   - `sort`, `skip`, and `limit` for sorting and pagination.
7. Mongoose executes the query against MongoDB.
8. MongoDB returns the matching documents.
9. The service layer wraps the result into:

   ```json
   {
     "items": [ ...rows... ],
     "total": 12345,
     "page": 1,
     "pageSize": 10
   }
