"use client"

import { ChangeEvent, FormEvent, useState } from "react";

export default function Home() {


  const [text, setText] = useState('');

  const [fromValue, setFromValue] = useState('');
  const [toValue, setToValue] = useState('');

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setText(event.target.value);
  };

  const countText = (text: string) => {
    if (!text) return 0;
    const trimmedText = text.trim();
    const words = trimmedText.split(/\s+/);
    return trimmedText === '' ? 0 : words.length;
  }

  const handleReplaceText = (event: FormEvent) => {
    event.preventDefault();
    if (!fromValue) return;
    const newText = text.replaceAll(fromValue, toValue);
    setText(newText);
  }


  return (
    <main>
      <div className="max-w-10/12 mx-auto p-10">
        <h1 className="text-lg font-bold mb-5">Simple Text Editor</h1>

        <div className="w-full bg-gray-50 border border-gray-200 rounded-sm p-3 mb-5">
          <span className="font-bold block mb-2">Replace</span>
          {/* Replace Form */}
          <form onSubmit={handleReplaceText}
            className="w-full flex flex-row justify-between gap-2"
          >
            <input
              type="text"
              placeholder="From"
              id="from"
              name="from"
              className="p-2 text-sm border border-gray-200 rounded-sm w-full"
              value={fromValue}
              onChange={(e) => setFromValue(e.target.value)}
            />
            <input
              type="text"
              placeholder="To"
              id="to"
              name="to"
              className="p-2 text-sm border border-gray-200 rounded-sm w-full"
              value={toValue}
              onChange={(e) => setToValue(e.target.value)}
            />
            <button className="bg-black text-white rounded-sm text-sm p-2 w-sm">Replace</button>
          </form>
        </div>

        {/* Text Area */}
        <textarea name="text" id="text" className="w-full border border-gray-200 p-3 rounded-sm mb-5"
          value={text}
          onChange={handleChange}></textarea>

        {/* Mirror Text */}
        <div className="bg-gray-50 border border-gray-200 min-h-3 w-full block p-2 text-sm rounded-sm mb-1">
          <p>{text}</p>
        </div>
        {/* Count Text */}
        <div className="bg-gray-50 border border-gray-200 min-h-3 w-full block p-2 text-sm rounded-sm">
          <p>Word: {countText(text)}</p>
        </div>
      </div>
    </main>
  );
}
