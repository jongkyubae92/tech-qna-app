export default function Input({ label, name, value, onChange, placeholder, error }) {
  return (
    <div className="form-group">
      {label && <label className="form-label" htmlFor={name}>{label}</label>}
      <input id={name} name={name} className="form-control" value={value} onChange={onChange} placeholder={placeholder} />
      {error && <p className="error-text">{error}</p>}
    </div>
  );
}
