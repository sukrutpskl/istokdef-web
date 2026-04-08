'use client';

import { Trash2 } from 'lucide-react';

export default function DeleteButton({ message = "Bunu silmek istediğinize emin misiniz?" }: { message?: string }) {
  return (
    <button 
      type="submit" 
      className="btn btn--danger btn--sm" 
      style={{ padding: '0.3rem 0.5rem' }} 
      onClick={(e) => {
        if (!window.confirm(message)) {
          e.preventDefault();
        }
      }}
    >
      <Trash2 size={16} />
    </button>
  );
}
