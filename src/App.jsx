import React, { useState, useEffect, useRef } from 'react';

function App() {
  const [note, setNote] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const textAreaRef = useRef(null);

  // Load from local storage on mount
  useEffect(() => {
    const savedNote = localStorage.getItem('minimalist_note');
    if (savedNote) {
      setNote(savedNote);
    }
  }, []);

  // Compute stats
  const wordCount = note.trim() === '' ? 0 : note.trim().split(/\s+/).length;
  const charCount = note.length;

  // Handle text change
  const handleChange = (e) => {
    setNote(e.target.value);
    if (isSaved) setIsSaved(false); // Reset saved status on edit
  };

  // Explicit Save
  const handleSave = () => {
    localStorage.setItem('minimalist_note', note);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000); // Hide "Saved!" after 2 seconds
  };

  // Download as .txt
  const handleDownload = () => {
    const blob = new Blob([note], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'note.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-darker font-sans text-gray-200">
      {/* Header */}
      <header className="flex-none flex items-center justify-between px-6 py-4 bg-dark/80 backdrop-blur-md border-b border-gray-800/50">
        <h1 className="text-xl font-semibold tracking-wide text-gray-100 flex items-center gap-2">
          <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          Notepad
        </h1>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleSave}
            className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-sm font-medium rounded-md transition-colors flex items-center gap-2"
            title="Save to Local Storage"
          >
            {isSaved ? (
              <span className="text-green-400">Saved!</span>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                </svg>
                Save
              </>
            )}
          </button>
          <button 
            onClick={handleDownload}
            className="px-4 py-2 bg-accent hover:bg-blue-600 text-white text-sm font-medium rounded-md transition-colors shadow-lg shadow-accent/20 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download
          </button>
        </div>
      </header>

      {/* Main Text Area */}
      <main className="flex-1 overflow-hidden flex flex-col relative">
        <textarea
          ref={textAreaRef}
          value={note}
          onChange={handleChange}
          placeholder="Start typing..."
          className="flex-1 w-full p-8 md:p-12 lg:p-16 xl:p-24 bg-transparent border-none outline-none resize-none text-lg md:text-xl leading-relaxed text-gray-300 placeholder-gray-600"
          autoFocus
          spellCheck="false"
        />
      </main>

      {/* Footer / Stats */}
      <footer className="flex-none px-6 py-3 bg-dark/80 backdrop-blur-md border-t border-gray-800/50 flex justify-end">
        <div className="flex gap-6 text-xs text-gray-500 font-medium">
          <span>{wordCount} words</span>
          <span>{charCount} characters</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
