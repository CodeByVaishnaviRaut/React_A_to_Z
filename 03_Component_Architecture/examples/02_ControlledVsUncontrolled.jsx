// ============================================================================
// 02_ControlledVsUncontrolled.jsx
// ============================================================================
import { useRef, useState } from 'react';

export function ControlledForm() {
  const [form, setForm] = useState({ name: '', email: '' });
  const isValid = form.name.length > 1 && form.email.includes('@');

  return (
    <form onSubmit={e => { e.preventDefault(); alert(JSON.stringify(form)); }}>
      <input
        value={form.name}
        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
        placeholder="name"
      />
      <input
        value={form.email}
        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
        placeholder="email"
      />
      {/* live UI feedback — only possible because state is in React */}
      <button disabled={!isValid}>Submit</button>
    </form>
  );
}

export function UncontrolledForm() {
  const formRef = useRef(null);
  function submit(e) {
    e.preventDefault();
    const fd = new FormData(formRef.current);
    alert(JSON.stringify(Object.fromEntries(fd)));
  }
  return (
    <form ref={formRef} onSubmit={submit}>
      <input name="name"  defaultValue="" placeholder="name"  />
      <input name="email" defaultValue="" placeholder="email" />
      <button>Submit</button>
    </form>
  );
}

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 24, padding: 24 }}>
      <section><h3>Controlled</h3><ControlledForm /></section>
      <section><h3>Uncontrolled</h3><UncontrolledForm /></section>
    </div>
  );
}
