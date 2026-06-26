// ============================================================================
// 01_CompoundTabs.jsx — Compound component pattern using context
// ============================================================================
import { createContext, useContext, useState } from 'react';

// Shared internal context: the active tab value + setter.
const TabsCtx = createContext(null);

// Parent component owns the state.
function Tabs({ defaultValue, children }) {
  const [active, setActive] = useState(defaultValue);
  return (
    <TabsCtx.Provider value={{ active, setActive }}>
      <div className="tabs">{children}</div>
    </TabsCtx.Provider>
  );
}

// Subcomponents are attached as static properties so consumers see ONE import.
Tabs.List = function List({ children }) {
  return <div role="tablist" style={{ display: 'flex', gap: 8 }}>{children}</div>;
};

Tabs.Trigger = function Trigger({ value, children }) {
  const { active, setActive } = useContext(TabsCtx);
  const isActive = active === value;
  return (
    <button
      role="tab"
      aria-selected={isActive}
      onClick={() => setActive(value)}
      style={{
        padding: '6px 12px',
        borderBottom: isActive ? '2px solid #1976d2' : '2px solid transparent',
        background: 'none', cursor: 'pointer',
      }}
    >
      {children}
    </button>
  );
};

Tabs.Panel = function Panel({ value, children }) {
  const { active } = useContext(TabsCtx);
  if (active !== value) return null;
  return <div role="tabpanel" style={{ padding: 12 }}>{children}</div>;
};

export default function Demo() {
  return (
    <Tabs defaultValue="home">
      <Tabs.List>
        <Tabs.Trigger value="home">Home</Tabs.Trigger>
        <Tabs.Trigger value="about">About</Tabs.Trigger>
        <Tabs.Trigger value="contact">Contact</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Panel value="home">🏠 Welcome home.</Tabs.Panel>
      <Tabs.Panel value="about">ℹ️ About us.</Tabs.Panel>
      <Tabs.Panel value="contact">✉️ Contact form.</Tabs.Panel>
    </Tabs>
  );
}
