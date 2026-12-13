# Employee Management Dashboard

## Git repository

[employee-management](https://github.com/bhushan-solanki/employee-management)

## Run locally

Requirements: Node.js 18 or newer.

Clone the repository locally and run following commands:

```bash
npm install
npm run dev
```

## Routes

- `/employees` — Employee List, global search, gender and department filters, sortable columns, and pagination.
- `/employees/add` — Employee creation form with validations.

## Explanation of Redux store structure

`src/app/store.js` configures the Redux store. `src/features/employees/employeeThunks.js` defines the GET and POST async thunks, while `src/services/employeeService.js` contains the Fetch API calls. `employeeSlice.js` tracks employee records, both request states/errors, and the last successful refresh time. API traffic goes through these thunks. The new employee is marked as session-local because DummyJSON does not persist additions, and it is retained when a later GET replaces server-provided records.

Search, field filters, sort order, and current page are view state in `EmployeeList`, since they belong to one screen and do not need to be shared. Search is debounced by 250ms. Sorting, filtering, and pagination are derived from Redux records, so a refresh preserves the active view controls.

## Explanation of the polling implementation

The listing page dispatches the initial GET when mounted and starts one 60-second interval. Its effect cleanup clears the interval and aborts the active request when the user leaves the page. The effect keeps at most one request active, and Redux Toolkit's thunk condition also guards against overlapping GET requests from other dispatch sites. The timestamp updates only after a successful response.

## Approach for datasets containing 100,000+ records

For 100,000+ records, move search, filters, sorting, and pagination to server query parameters and request only one page at a time. Debounce user input, cancel stale requests, and use stable sort keys plus indexed filter fields. Keep page metadata and the current query in Redux, and virtualize rows if a page itself is large. Do not download the full dataset to the browser.

## Optional Bonus Challenges implementation status

| Challenge                          | Status                     | Implementation details                                                                                                                                                                                                                                                                                |
| ---------------------------------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Debounced global search            | Implemented                | `EmployeeList.jsx` waits 250 ms after typing before applying the query across ID, names, email, gender, age, phone, and department.                                                                                                                                                                   |
| Request cancellation on navigation | Partially implemented      | When leaving the employee listing, its effect cleanup clears the polling interval and aborts the active GET request. The add employee POST is not cancelled on navigation.                                                                                                                            |
| Race protection for API requests   | Partially implemented      | The list avoids starting another GET while its current dispatch is active, and the GET thunk condition blocks dispatch while Redux reports a fetch as loading. This protection is focused on GET overlap; it is not a general request-deduplication or stale-response system for every API operation. |
| Responsive mobile and desktop UI   | Implemented                | Custom CSS breakpoints adapt the navigation, dashboard cards, table toolbar, and add employee form for narrower screens.                                                                                                                                                                              |
| Duplicate submission protection    | Partially implemented      | The submit button is disabled while a POST is in progress, preventing repeated clicks during that request. The app does not check whether the employee was already submitted in an earlier request.                                                                                                   |
| 100,000+ record handling           | Explained, not implemented | The recommended approach is server-side filtering, sorting, and pagination with indexed fields, debounced query changes, stale request cancellation, page metadata in Redux, and row virtualization where useful. The current client requests up to 100 records and processes them locally.           |

Axios interceptors, reusable custom hooks, unit tests, and a confirmation dialog before form reset are not included in this implementation.

## Project structure

```text
src/
  app/
    store.js
  components/
    DataTable/
      DataTable.jsx
    SearchBar/
      SearchBar.jsx
    Loader/
      Loader.jsx
  features/
    employees/
      employeeSlice.js
      employeeThunks.js
  pages/
    AddEmployee.jsx
    EmployeeList.jsx
  services/
    employeeService.js
  App.jsx
  main.jsx
  styles.css
```
