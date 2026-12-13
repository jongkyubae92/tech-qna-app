export default function Textarea({ label, name, value, onChange, placeholder, rows = 5, error }) {
  return (
    <div className="form-group">
      {label && <label className="form-label" htmlFor={name}>{label}</label>}
      <textarea id={name} name={name} className="form-control" rows={rows} value={value} onChange={onChange} placeholder={placeholder} />
      {error && <p className="error-text">{error}</p>}
    </div>
  );
}
