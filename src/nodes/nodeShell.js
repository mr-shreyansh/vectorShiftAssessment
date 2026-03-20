import { Handle, Position } from 'reactflow';

const p = {
  left: Position.Left,
  right: Position.Right,
  top: Position.Top,
  bottom: Position.Bottom,
};

const box = {
  width: 220,
  minHeight: 90,
  border: '1px solid #111827',
  borderRadius: 10,
  background: '#ffffff',
  padding: 10,
  boxShadow: '0 1px 3px rgba(0,0,0,0.15)',
};

const t1 = {
  fontSize: 13,
  fontWeight: 700,
};

const t2 = {
  marginTop: 2,
  fontSize: 12,
  color: '#4b5563',
};

const row = {
  marginTop: 8,
  display: 'grid',
  gap: 6,
};

const lab = {
  display: 'grid',
  gap: 3,
  fontSize: 12,
};

const inp = {
  height: 26,
  border: '1px solid #d1d5db',
  borderRadius: 6,
  padding: '0 8px',
  fontSize: 12,
};

const sel = {
  ...inp,
  paddingRight: 18,
};

const Field = ({ f }) => {
  if (f.type === 'select') {
    return (
      <label style={lab}>
        <span>{f.label}</span>
        <select value={f.value} onChange={f.onChange} style={sel}>
          {f.opts.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </label>
    );
  }

  return (
    <label style={lab}>
      <span>{f.label}</span>
      <input
        type={f.type || 'text'}
        value={f.value}
        onChange={f.onChange}
        placeholder={f.placeholder}
        style={inp}
      />
    </label>
  );
};

export const NodeShell = ({ title, note, fields = [], handles = [] }) => {
  return (
    <div style={box}>
      {handles.map((h) => (
        <Handle
          key={h.id}
          type={h.type}
          position={p[h.side]}
          id={h.id}
          style={h.top ? { top: `${h.top}%` } : undefined}
        />
      ))}
      <div style={t1}>{title}</div>
      {note ? <div style={t2}>{note}</div> : null}
      {fields.length ? (
        <div style={row}>
          {fields.map((f) => (
            <Field key={f.key} f={f} />
          ))}
        </div>
      ) : null}
    </div>
  );
};
