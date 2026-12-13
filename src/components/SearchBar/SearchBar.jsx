export default function SearchBar({ value, onChange }) {
  return (
    <label className="search-box">
      <span>⌕</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search employees…"
        aria-label="Search employees"
      />
    </label>
  );
}
