"use client";
import React from 'react';

export default function DebugPanel({ readStatus, notes, currentIndex }) {
  return (
    <div className="fixed bottom-4 right-4 bg-black text-white p-4 rounded-lg text-xs max-w-xs z-50">
      <h3 className="font-bold mb-2">Debug Info</h3>
      <div>Total Notes: {notes.length}</div>
      <div>Current Index: {currentIndex}</div>
      <div>Read Status Keys: {Object.keys(readStatus).length}</div>
      <div className="mt-2">
        Current Chapter Read Status:
        <pre>{JSON.stringify(readStatus[currentIndex] || {}, null, 2)}</pre>
      </div>
    </div>
  );
}