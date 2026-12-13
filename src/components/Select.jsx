export default function Select({ label, name, value, onChange, options, error }) {
  return (
    <div className="form-group">
      {label && <label className="form-label" htmlFor={name}>{label}</label>}
      <select id={name} name={name} className="form-control" value={value} onChange={onChange}>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {error && <p className="error-text">{error}</p>}
    </div>
  );
}
