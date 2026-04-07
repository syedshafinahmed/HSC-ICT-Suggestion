import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import SuggestionCard from '../components/SuggestionCard';

function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

function Home() {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    difficulty: '',
    year: ''
  });
  const navigate = useNavigate();

  const debouncedSearch = useDebounce(filters.search, 300);

  const fetchSuggestions = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams();
      if (debouncedSearch) queryParams.append('search', debouncedSearch);
      if (filters.category) queryParams.append('category', filters.category);
      if (filters.difficulty) queryParams.append('difficulty', filters.difficulty);
      if (filters.year) queryParams.append('year', filters.year);

      const response = await fetch(`/api/suggestions?${queryParams.toString()}`);
      if (!response.ok) throw new Error('Network response was not ok');
      const data = await response.json();
      setSuggestions(data);
    } catch (error) {
      console.error("Failed to fetch suggestions:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuggestions();
  }, [debouncedSearch, filters.category, filters.difficulty, filters.year]);

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleCardClick = (category) => {
    navigate(`/questions/${encodeURIComponent(category)}`);
  };

  return (
    <>
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">তথ্য ও যোগাযোগ প্রযুক্তি (ICT) <br/><span className="text-accent">স্মার্ট বাংলাদেশ গড়ার হাতিয়ার</span></h1>
          <p className="hero-context">
            বাংলাদেশের শিক্ষা ব্যবস্থায় উচ্চ মাধ্যমিক পর্যায়ে তথ্য ও যোগাযোগ প্রযুক্তি (ICT) বিষয়টি কেবল একটি পাঠ্যবই নয়, বরং এটি ডিজিটাল বাংলাদেশ থেকে স্মার্ট বাংলাদেশ ২০৪১ অভিমুখে যাত্রার এক শক্তিশালী হাতিয়ার। গত দুই দশকে এনসিটিবি (NCTB) এই বিষয়ের সিলেবাসে আমূল পরিবর্তন এনেছে, যার মূল লক্ষ্য হলো শিক্ষার্থীদের মুখস্থ বিদ্যার পরিবর্তে বিশ্লেষণাত্মক ও সমস্যা সমাধানের দক্ষতায় দক্ষ করে তোলা। ২০২৫ ও ২০২৬ সালের এইচএসসি পরীক্ষার জন্য নির্ধারিত সিলেবাসে মোট ছয়টি অধ্যায় অন্তর্ভুক্ত করা হয়েছে, যা কম্পিউটার বিজ্ঞানের মৌলিক ভিত্তি থেকে শুরু করে আধুনিক প্রযুক্তির ব্যবহারিক প্রয়োগ পর্যন্ত বিস্তৃত। একজন অভিজ্ঞ শিক্ষক ও কন্টেন্ট ডিজাইনার হিসেবে লক্ষ্য করা যায় যে, বর্তমান বোর্ড প্রশ্নগুলো বাস্তব জীবনের উদ্দীপক নির্ভর হয়ে থাকে, যেখানে তাত্ত্বিক জ্ঞানের প্রায়োগিক ক্ষমতা যাচাই করা হয়।
          </p>
        </div>
      </section>
      <div className="main-content">
        <Sidebar filters={filters} onFilterChange={handleFilterChange} />
        <div className="suggestions-area">
          {loading ? (
            <div className="loading-spinner"></div>
          ) : suggestions.length === 0 ? (
            <div className="empty-state glass-panel">
              <h3>কোন তথ্য পাওয়া যায়নি</h3>
              <p>আপনার সার্চের সাথে মিলে এমন কোনো সাজেশন খুঁজে পাওয়া যায়নি। অন্য কিছু দিয়ে চেষ্টা করুন।</p>
            </div>
          ) : (
            <div className="grid-container">
              {suggestions.map((suggestion, index) => (
                <SuggestionCard key={suggestion.id + '-' + index} suggestion={suggestion} onClick={() => handleCardClick(suggestion.category)} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Home;
