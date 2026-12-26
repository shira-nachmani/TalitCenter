import { useRef, useState } from 'react';
import { Icon } from './Icon';

const topics = ['תנאי שימוש', 'פרטיות', 'ביטולים', 'נגישות'];

export function LegalLinks() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [topic, setTopic] = useState('');

  return (
    <>
      <ul className="legal-links">
        {topics.map((t) => (
          <li key={t}>
            <button type="button" onClick={() => { setTopic(t); dialog.current?.showModal(); }}>{t}</button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-labelledby="legal-title"
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      >
        <div className="dialog-body">
          <div className="dialog-head">
            <h2 id="legal-title">{topic}</h2>
            <button type="button" className="icon-button" aria-label="סגירה" onClick={() => dialog.current?.close()}>
              <Icon name="close" />
            </button>
          </div>
          <p>[מקום שמור: הנוסח יתקבל מבעל החנות]</p>
        </div>
      </dialog>
    </>
  );
}
