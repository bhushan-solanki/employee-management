import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchEmployees } from "../features/employees/employeeThunks";
import SearchBar from "../components/SearchBar/SearchBar";
import DataTable from "../components/DataTable/DataTable";
import Loader from "../components/Loader/Loader";

const PAGE_SIZE = 10;
const fields = [
  "id",
  "firstName",
  "lastName",
  "email",
  "gender",
  "age",
  "phone",
  "company.department",
];
const getField = (employee, key) =>
  key === "company.department" ? employee.company?.department : employee[key];

export default function EmployeeList() {
  const dispatch = useDispatch();
  const { items, fetchStatus, fetchError, lastRefreshed } = useSelector(
    (state) => state.employees,
  );
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState({ key: "id", direction: "asc" });
  const [page, setPage] = useState(1);

  useEffect(() => {
    let activeRequest;
    const refresh = () => {
      if (activeRequest) return;
      const request = dispatch(fetchEmployees());
      activeRequest = request;
      request.then(() => {
        if (activeRequest === request) activeRequest = null;
      });
    };
    refresh();
    const interval = window.setInterval(refresh, 60_000);
    return () => {
      window.clearInterval(interval);
      activeRequest?.abort();
    };
  }, [dispatch]);

  useEffect(() => {
    const timer = window.setTimeout(
      () => setQuery(search.trim().toLowerCase()),
      250,
    );
    return () => window.clearTimeout(timer);
  }, [search]);

  const filtered = useMemo(
    () =>
      items
        .filter((employee) => {
          const haystack = fields
            .map((field) => getField(employee, field))
            .join(" ")
            .toLowerCase();
          return (
            haystack.includes(query) &&
            Object.entries(filters).every(
              ([field, value]) =>
                !value ||
                String(getField(employee, field) ?? "")
                  .toLowerCase()
                  .includes(value.toLowerCase()),
            )
          );
        })
        .sort((a, b) => {
          const key =
            sort.key === "department" ? "company.department" : sort.key;
          const left = getField(a, key);
          const right = getField(b, key);
          const result =
            typeof left === "number" && typeof right === "number"
              ? left - right
              : String(left ?? "").localeCompare(String(right ?? ""));
          return result * (sort.direction === "asc" ? 1 : -1);
        }),
    [items, query, filters, sort],
  );
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  useEffect(() => {
    if (page > pageCount) setPage(pageCount);
  }, [page, pageCount]);

  function setFilter(field, value) {
    setFilters((current) => ({ ...current, [field]: value }));
    setPage(1);
  }
  function clearFilters() {
    setSearch("");
    setQuery("");
    setFilters({});
    setPage(1);
  }
  function changeSort(key) {
    setSort((current) => ({
      key,
      direction:
        current.key === key && current.direction === "asc" ? "desc" : "asc",
    }));
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <h2>Employee List</h2>
        </div>
        <Link className="primary-button" to="/employees/add">
          <span>＋</span> Add employee
        </Link>
      </div>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-top">
            <span>Total employees</span>
          </div>
          <div className="stat-value">{items.length}</div>
          <div className="stat-note">Across your organization</div>
        </div>
        <div className="stat-card">
          <div className="stat-top">
            <span>Departments</span>
          </div>
          <div className="stat-value">
            {
              new Set(
                items.map((item) => item.company?.department).filter(Boolean),
              ).size
            }
          </div>
          <div className="stat-note">Distinct departments</div>
        </div>
        <div className="stat-card">
          <div className="stat-top">
            <span>Data status</span>
          </div>
          <div className="stat-value status-value">
            {fetchStatus === "loading" && !items.length
              ? "Loading"
              : fetchStatus === "failed"
                ? "Needs attention"
                : "Up to date"}
          </div>
          <div className="stat-note">
            {lastRefreshed
              ? `Last synced ${new Date(lastRefreshed).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`
              : "Waiting for first sync"}
          </div>
        </div>
      </div>
      <section className="directory-card">
        <div className="table-toolbar">
          <SearchBar
            value={search}
            onChange={(value) => {
              setSearch(value);
              setPage(1);
            }}
          />
          <div className="toolbar-right">
            <span className="filter-label">FILTER BY</span>
            {["gender", "company.department"].map((field) => (
              <label className="filter-select" key={field}>
                <span className="sr-only">Filter by {field}</span>
                <select
                  value={filters[field] || ""}
                  onChange={(event) => setFilter(field, event.target.value)}
                >
                  <option value="">
                    {field === "gender" ? "All genders" : "All departments"}
                  </option>
                  {[
                    ...new Set(
                      items
                        .map((item) => getField(item, field))
                        .filter(Boolean),
                    ),
                  ]
                    .sort()
                    .map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                </select>
              </label>
            ))}
            <button className="reset-button" onClick={clearFilters}>
              Reset
            </button>
          </div>
        </div>
        {fetchError && (
          <div className="error-banner" role="alert">
            <span>Couldn’t refresh employees: {fetchError}</span>
            <button onClick={() => dispatch(fetchEmployees())}>
              Try again
            </button>
          </div>
        )}
        {fetchStatus === "loading" && !items.length ? (
          <Loader />
        ) : visible.length ? (
          <DataTable employees={visible} sort={sort} onSort={changeSort} />
        ) : (
          <div className="empty-state">
            <div className="empty-icon">⌕</div>
            <strong>No employees found</strong>
            <span>Try a different search or clear your filters.</span>
            <button className="text-button" onClick={clearFilters}>
              Clear all filters
            </button>
          </div>
        )}
        <div className="table-footer">
          <span>
            Showing{" "}
            <strong>
              {filtered.length ? (page - 1) * PAGE_SIZE + 1 : 0}–
              {Math.min(page * PAGE_SIZE, filtered.length)}
            </strong>{" "}
            of <strong>{filtered.length}</strong> employees
          </span>
          <div className="pagination">
            <button
              aria-label="Previous page"
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
            >
              ‹
            </button>
            {Array.from({ length: pageCount }, (_, i) => i + 1).map(
              (number) => (
                <button
                  key={number}
                  className={page === number ? "current-page" : ""}
                  onClick={() => setPage(number)}
                >
                  {number}
                </button>
              ),
            )}
            <button
              aria-label="Next page"
              disabled={page >= pageCount}
              onClick={() => setPage(page + 1)}
            >
              ›
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
