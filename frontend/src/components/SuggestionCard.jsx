import React from 'react';

// Basic parser to render bold text format **text**
const parseText = (text) => {
  if (!text) return null;
  // Enhanced regex to handle bold, subscript, superscript, and overlines
  const parts = text.split(/(\*\*[\s\S]*?\*\*|<sub>[\s\S]*?<\/sub>|<sup>[\s\S]*?<\/sup>|\[o\][\s\S]*?\[\/o\])/g);
  return parts.map((part, index) => {
    if (!part) return null;
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('<sub>') && part.endsWith('</sub>')) {
      return <sub key={index} style={{ verticalAlign: 'sub', fontSize: '0.75em' }}>{part.slice(5, -6)}</sub>;
    }
    if (part.startsWith('<sup>') && part.endsWith('</sup>')) {
      return <sup key={index} style={{ verticalAlign: 'super', fontSize: '0.75em' }}>{part.slice(5, -6)}</sup>;
    }
    if (part.startsWith('[o]') && part.endsWith('[/o]')) {
      return <span key={index} style={{ textDecoration: 'overline', display: 'inline-block' }}>{part.slice(3, -4)}</span>;
    }
    return <span key={index}>{part}</span>;
  });
};

function SuggestionCard({ suggestion, onClick }) {
  const getDifficultyClass = (diff) => {
    if (diff === 'সহজ')   return 'badge-difficulty-sohoj';
    if (diff === 'মধ্যম') return 'badge-difficulty-moddhom';
    if (diff === 'কঠিন')  return 'badge-difficulty-kothin';
    return 'badge-primary';
  };

  const tags = suggestion.tags ? suggestion.tags.split(',').map(t => t.trim()) : [];

  return (
    <article className="suggestion-card" onClick={onClick}>
      <div className="card-header">
        <h3 className="card-title">{suggestion.title}</h3>
        <div className="card-badges">
          <span className={`badge ${getDifficultyClass(suggestion.difficulty)}`}>
            {suggestion.difficulty}
          </span>
          <span className="badge badge-primary">{suggestion.category}</span>
        </div>
      </div>

      <div className="card-content markdown-body" style={{ whiteSpace: 'pre-wrap' }}>
        {parseText(suggestion.content)}
      </div>

      <div className="card-footer">
        <div className="tag-list">
          {tags.map((tag, idx) => (
            <span key={idx} className="tag-item">#{tag}</span>
          ))}
        </div>
        <span className="year-chip">HSC {suggestion.year}</span>
      </div>
    </article>
  );
}

export default SuggestionCard;
