// ============================================================================
// 05_ModalCompound.jsx — Three API designs for a Modal (with tradeoffs)
// ============================================================================
import { createContext, useContext, useState } from 'react';

// ---------- API 1: prop-driven (simple) ----------
export function PropDrivenModal({ open, title, onClose, children }) {
  if (!open) return null;
  return (
    <div style={overlay} onClick={onClose}>
      <div style={panel} onClick={e => e.stopPropagation()}>
        <h3>{title}</h3>
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

// ---------- API 2: compound (flexible) ----------
const ModalCtx = createContext(null);
export function Modal({ children, open, onClose }) {
  if (!open) return null;
  return (
    <ModalCtx.Provider value={{ onClose }}>
      <div style={overlay} onClick={onClose}>
        <div style={panel} onClick={e => e.stopPropagation()}>{children}</div>
      </div>
    </ModalCtx.Provider>
  );
}
Modal.Header = ({ children }) => <h3 style={{ marginTop: 0 }}>{children}</h3>;
Modal.Body   = ({ children }) => <div>{children}</div>;
Modal.Footer = ({ children }) => <div style={{ marginTop: 12, textAlign: 'right' }}>{children}</div>;
Modal.CloseButton = ({ children = 'Close' }) => {
  const { onClose } = useContext(ModalCtx);
  return <button onClick={onClose}>{children}</button>;
};

// ---------- API 3: imperative via hook (great DX) ----------
export function useDialog() {
  const [open, setOpen] = useState(false);
  return { open, show: () => setOpen(true), hide: () => setOpen(false) };
}

// ---------- Demo ----------
export default function Demo() {
  const d1 = useDialog();
  const d2 = useDialog();

  return (
    <div style={{ padding: 24 }}>
      <button onClick={d1.show}>Open prop-driven</button>{' '}
      <button onClick={d2.show}>Open compound</button>

      <PropDrivenModal open={d1.open} onClose={d1.hide} title="Simple Modal">
        <p>This API is great for the 80% case.</p>
      </PropDrivenModal>

      <Modal open={d2.open} onClose={d2.hide}>
        <Modal.Header>Compound Modal</Modal.Header>
        <Modal.Body>
          <p>The compound API lets the caller compose freely:</p>
          <ul><li>Custom header</li><li>Custom footer</li><li>Nested sections</li></ul>
        </Modal.Body>
        <Modal.Footer><Modal.CloseButton>Got it</Modal.CloseButton></Modal.Footer>
      </Modal>
    </div>
  );
}

const overlay = { position: 'fixed', inset: 0, background: 'rgba(0,0,0,.4)',
                  display: 'grid', placeItems: 'center' };
const panel   = { background: 'white', padding: 16, borderRadius: 8, minWidth: 320 };
