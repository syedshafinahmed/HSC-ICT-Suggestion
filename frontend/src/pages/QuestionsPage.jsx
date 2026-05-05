import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const parseText = (text) => {
  if (!text) return null;
  // Improved regex to handle bold, subscript, superscript, and overlines properly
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

function QuestionsPage() {
  const { chapter } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [topicExpanded, setTopicExpanded] = useState(false);
  const [topic2Expanded, setTopic2Expanded] = useState(false);
  const [topic3Expanded, setTopic3Expanded] = useState(false);
  const [topicCh2Expanded, setTopicCh2Expanded] = useState(false);
  const [topic2Ch2Expanded, setTopic2Ch2Expanded] = useState(false);
  const [topic3Ch2Expanded, setTopic3Ch2Expanded] = useState(false);
  const [topicCh3Expanded, setTopicCh3Expanded] = useState(false);
  const [topic2Ch3Expanded, setTopic2Ch3Expanded] = useState(false);
  const [topic3Ch3Expanded, setTopic3Ch3Expanded] = useState(false);
  const [topicCh4Expanded, setTopicCh4Expanded] = useState(false);
  const [topic2Ch4Expanded, setTopic2Ch4Expanded] = useState(false);
  const [topic3Ch4Expanded, setTopic3Ch4Expanded] = useState(false);
  const [topicCh5Expanded, setTopicCh5Expanded] = useState(false);
  const [topic2Ch5Expanded, setTopic2Ch5Expanded] = useState(false);
  const [topic3Ch5Expanded, setTopic3Ch5Expanded] = useState(false);
  const [topicCh6Expanded, setTopicCh6Expanded] = useState(false);
  const [topic2Ch6Expanded, setTopic2Ch6Expanded] = useState(false);
  const [topic3Ch6Expanded, setTopic3Ch6Expanded] = useState(false);

  useEffect(() => {
    // Reset expansion states when chapter changes
    setTopicExpanded(false);
    setTopic2Expanded(false);
    setTopic3Expanded(false);
    setTopicCh2Expanded(false);
    setTopic2Ch2Expanded(false);
    setTopic3Ch2Expanded(false);
    setTopicCh3Expanded(false);
    setTopic2Ch3Expanded(false);
    setTopic3Ch3Expanded(false);
    setTopicCh4Expanded(false);
    setTopic2Ch4Expanded(false);
    setTopic3Ch4Expanded(false);
    setTopicCh5Expanded(false);
    setTopic2Ch5Expanded(false);
    setTopic3Ch5Expanded(false);
    setTopicCh6Expanded(false);
    setTopic2Ch6Expanded(false);
    setTopic3Ch6Expanded(false);

    const fetchQuestions = async () => {
      try {
        const response = await fetch(`/api/questions/${encodeURIComponent(chapter)}`);
        const data = await response.json();
        setQuestions(data);
      } catch (error) {
        console.error("Failed to fetch questions:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, [chapter]);

  // Find the specific questions to nest under the topics
  
  // Chapter 1 Questions
  const targetQuestionTitle = "সৃজনশীল প্রশ্ন ১ (প্রয়োগ ও বিশ্লেষণমূলক)";
  const targetQuestion2Title = "সৃজনশীল প্রশ্ন ২ (উচ্চতর দক্ষতা)";
  
  const topicQuestion = questions.find(q => q.title === targetQuestionTitle);
  const topic2Question = questions.find(q => q.title === targetQuestion2Title);
  
  // Chapter 2 Questions
  const ch2TargetQuestionTitle = "সৃজনশীল প্রশ্ন ১ (প্রয়োগমূলক)";
  const ch2Topic1Question = questions.find(q => q.title === ch2TargetQuestionTitle);
  
  // Chapter 3 Questions
  const ch3TargetQuestionTitle = "সৃজনশীল প্রশ্ন ১ (গাণিতিক)";
  const ch3TargetQuestion2Title = "সৃজনশীল প্রশ্ন ২ (সার্কিট ডিজাইন)";
  const ch3TargetQuestion3Title = "সৃজনশীল প্রশ্ন ৩ (প্রয়োগমূলক)";
  
  const ch3Topic1Question = questions.find(q => q.title === ch3TargetQuestionTitle);
  const ch3Topic2Question = questions.find(q => q.title === ch3TargetQuestion2Title);
  const ch3Topic3Question = questions.find(q => q.title === ch3TargetQuestion3Title);
  
  // Topic 3 is static text provided by user (Chapter 1)
  const topic3Question = {
    title: "সৃজনশীল প্রশ্ন ৩ (বাস্তব সমস্যা সমাধান)",
    content: "**উদ্দীপক:** একটি সরকারি অফিসে বর্তমানে প্রবেশের জন্য আঙুলের ছাপ (Fingerprint) বাধ্যতামূলক করা হয়েছে। এতে অফিসের নিরাপত্তা বেড়েছে এবং কর্মীদের উপস্থিতিও সুনিশ্চিত হয়েছে। সরকার ২০৪১ সালের মধ্যে এই ধরনের সকল সেবা ডিজিটাল প্ল্যাটফর্মে নিয়ে এসে একটি উন্নত ও জ্ঞানভিত্তিক সমাজ গড়ার ঘোষণা দিয়েছে ।\n\n(ক) বায়োমেট্রিক্স কী?\n(খ) \"জেনেটিক ইঞ্জিনিয়ারিং কেন কৃষি বিপ্লবের হাতিয়ার?\" — ব্যাখ্যা করো।\n(গ) উদ্দীপকের অফিসে ব্যবহৃত নিরাপত্তা ব্যবস্থার সুবিধাসমূহ আলোচনা করো।\n(ঘ) স্মার্ট বাংলাদেশ বিনির্মাণে উদ্দীপকে বর্ণিত প্রযুক্তির ভূমিকা ও গুরুত্ব বিশ্লেষণ করো।",
    answer: "**মডেল উত্তর/নির্দেশিকা:**\n(ক) মানুষের শারীরিক বা আচরণগত বৈশিষ্ট্যের ভিত্তিতে অদ্বিতীয়ভাবে শনাক্ত করার প্রযুক্তি ।\n(খ) ডিএনএ (DNA) পরিবর্তনের মাধ্যমে উন্নত ফলনশীল ও রোগপ্রতিরোধী ফসল তৈরির সক্ষমতা বোঝাতে হবে ।\n(গ) অদ্বিতীয় শনাক্তকরণ, ফাঁকি দেওয়ার সুযোগ না থাকা, স্বয়ংক্রিয় উপস্থিতি রেকর্ড।\n(ঘ) ভিশন ২০৪১ এর প্রেক্ষাপটে স্বচ্ছতা, জবাবদিহিতা এবং ডিজিটাল আইডেন্টিটি বা স্মার্ট কার্ডের গুরুত্বের সাথে সমন্বয় করে বিশ্লেষণ ।"
  };

  const ch2Topic2Question = {
    title: "সৃজনশীল প্রশ্ন ২ (চিত্রভিত্তিক ও বিশ্লেষণমূলক)",
    content: "**উদ্দীপক:** \n\n**দৃশ্যকল্প ১:** একটি কলেজের আইসিটি ল্যাবে কম্পিউটারগুলো এমনভাবে যুক্ত যে একটি কেন্দ্রীয় ডিভাইসের মাধ্যমে সবাই তথ্য শেয়ার করে। \n**দৃশ্যকল্প ২:** অন্য একটি অফিসে কম্পিউটারগুলো একে অপরের সাথে বৃত্তাকারে যুক্ত, যেখানে একটি কম্পিউটার নষ্ট হলে পুরো সিস্টেম অচল হয়ে যায় ।\n\n(ক) ক্লাউড কম্পিউটিং কী? \n(খ) \"ব্লুটুথ হলো একটি প্যান (PAN) প্রযুক্তি\" — ব্যাখ্যা করো। \n(গ) দৃশ্যকল্প ১-এ ব্যবহৃত নেটওয়ার্ক টপোলজিটির গঠন ও সুবিধাসমূহ বর্ণনা করো। \n(ঘ) দৃশ্যকল্প ২-এর সমস্যা উত্তরণে কোন টপোলজিটি সবচেয়ে কার্যকর হবে? যুক্তিসহ বিশ্লেষণ করো।",
    answer: "**মডেল উত্তর/নির্দেশিকা:**\n(ক) ইন্টারনেটের মাধ্যমে দূরবর্তী সার্ভার থেকে কম্পিউটিং সেবা (স্টোরেজ, সফটওয়্যার) গ্রহণ ।\n(খ) পার্সোনাল এরিয়া নেটওয়ার্ক: ১০ মিটারের মধ্যে ব্যক্তিগত ডিভাইসের সংযোগ ।\n(গ) স্টার টপোলজি: হাব বা সুইচের ভূমিকা, সহজে নতুন পিসি যুক্ত করা যায়, রক্ষণাবেক্ষণ সহজ ।\n(ঘ) রিং টপোলজির সীমাবদ্ধতা তুলে ধরে মেস (Mesh) বা হাইব্রিড টপোলজির শ্রেষ্ঠত্ব প্রমাণ করতে হবে যেখানে বিকল্প পথ থাকে।"
  };

  const ch2Topic3Question = {
    title: "সৃজনশীল প্রশ্ন ৩ (গাণিতিক ও যৌক্তিক)",
    content: "**উদ্দীপক:** সুমন ফোর-জি (4G) নেটওয়ার্ক ব্যবহার করে হাই-ডেফিনিশন ভিডিও কলে কথা বলছেন। অন্যদিকে তার বন্ধু ফাইভ-জি (5G) এর মাধ্যমে রিয়েল-টাইম গেমিং ও রোবটিক্স নিয়ন্ত্রণ নিয়ে কাজ করছেন। সুমনের বাবা বললেন, \"আমাদের সময়ে এনালগ সিগন্যাল ব্যবহার করে কথা বলাই ছিল বড় অর্জন।\" \n\n(ক) হটস্পট কী? \n(খ) ওয়াই-ফাই (Wi-Fi) ও ওয়াই-ম্যাক্স (Wi-Max) এর মধ্যে প্রধান পার্থক্য কী? \n(গ) সুমনের বাবার সময়ের মোবাইল প্রজন্মের বৈশিষ্ট্যসমূহ বর্ণনা করো। \n(ঘ) বর্তমান বিশ্বে কেন ফোর-জি থেকে ফাইভ-জি তে রূপান্তর অনিবার্য হয়ে পড়েছে? বিশ্লেষণ করো。",
    answer: "**মডেল উত্তর/নির্দেশিকা:**\n(ক) সীমিত পরিসরের জন্য ওয়্যারলেস ইন্টারনেট সংযোগের এলাকা ।\n(খ) পরিসর ও গতির পার্থক্য: ওয়াই-ফাই ল্যান (LAN) এবং ওয়াই-ম্যাক্স ম্যান (MAN) এর জন্য ব্যবহৃত হয় ।\n(গ) প্রথম প্রজন্ম (1G): এনালগ সিস্টেম, সিগন্যাল কোয়ালিটি নিম্নমুখী, কেবল ভয়েস কল।\n(ঘ) 5G এর প্রয়োজনীয়তা: নিম্ন ল্যাটেন্সি (Latency), উচ্চ গতির ডেটা ট্রান্সফার (10-20 Gbps), IoT এবং ড্রাইভারলেস কার চালনার মতো আধুনিক কাজের জন্য উপযোগিতা।"
  };

  const isSpecialQuestion = (qTitle) => {
    return [targetQuestionTitle, targetQuestion2Title, ch2TargetQuestionTitle, ch3TargetQuestionTitle, ch3TargetQuestion2Title, ch3TargetQuestion3Title].includes(qTitle);
  };

  const otherQuestions = questions.filter(q => !isSpecialQuestion(q.title));

  return (
    <div className="main-content" style={{ flexDirection: 'column' }}>
      <div className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.8rem' }}>সৃজনশীল প্রশ্নসমূহ</h2>
          <p style={{ color: 'var(--text-secondary)' }}>{chapter}</p>
        </div>
        <button 
          onClick={() => navigate(-1)} 
          className="badge badge-primary" 
          style={{ cursor: 'pointer', border: 'none', padding: '0.6rem 1.2rem', fontFamily: 'var(--font-bengali)', fontSize: '1rem' }}
        >
          ← ফিরে যান
        </button>
      </div>

      {chapter === 'Chapter 1' && (
        <div style={{ marginTop: 'var(--spacing-lg)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
          {/* Topic 1 Dropdown */}
          <div>
            <div 
              className="suggestion-card" 
              onClick={() => setTopicExpanded(!topicExpanded)}
              style={{ 
                cursor: 'pointer', 
                background: 'linear-gradient(145deg, #0f2040 0%, #0a1628 100%)',
                borderBottomLeftRadius: topicExpanded ? '0' : 'var(--radius-lg)',
                borderBottomRightRadius: topicExpanded ? '0' : 'var(--radius-lg)',
                marginBottom: 0
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', margin: 0 }}>
                    টপিক: বিশ্বগ্রাম ও এর উপাদানসমূহ
                  </h3>
                </div>
                <div style={{ transition: 'transform 0.3s', transform: topicExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>
            </div>

            {/* Expanded Content 1 */}
            {topicExpanded && (
              <div className="glass-panel" style={{ 
                borderTopLeftRadius: '0', 
                borderTopRightRadius: '0',
                borderTop: 'none',
                animation: 'fadeInUp 0.3s ease both' 
              }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                  বিশ্বগ্রামের ধারণাটি বর্তমানে কেবল তত্ত্বের মধ্যে সীমাবদ্ধ নেই, বরং এটি বাস্তব জীবনের প্রতিটি ক্ষেত্রে মিশে গেছে। তথ্য প্রযুক্তির ব্যবহারের মাধ্যমে পৃথিবী এখন একটি একক গ্রামে পরিণত হয়েছে যেখানে মুহূর্তের মধ্যে তথ্যের আদান-প্রদান সম্ভব হচ্ছে ।
                </p>

                <div style={{ overflowX: 'auto', marginBottom: 'var(--spacing-xl)' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontFamily: 'var(--font-bengali)' }}>
                    <thead>
                      <tr style={{ background: 'rgba(33, 150, 243, 0.15)', borderBottom: '2px solid var(--accent-primary)' }}>
                        <th style={{ padding: '0.75rem 1rem', color: 'var(--text-primary)' }}>উপাদানের নাম</th>
                        <th style={{ padding: '0.75rem 1rem', color: 'var(--text-primary)' }}>প্রয়োগ ক্ষেত্র</th>
                        <th style={{ padding: '0.75rem 1rem', color: 'var(--text-primary)' }}>বর্তমান প্রেক্ষাপট</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--blue-light)' }}>ই-লার্নিং</td>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)' }}>শিক্ষা ও দূরশিক্ষণ</td>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)' }}>ইন্টারনেটের মাধ্যমে বৈশ্বিক রিসোর্স ব্যবহার</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--blue-light)' }}>টেলিমেডিসিন</td>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)' }}>গ্রামীণ স্বাস্থ্যসেবা</td>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)' }}>বিশেষজ্ঞ ডাক্তারের পরামর্শ দূর থেকে গ্রহণ</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--blue-light)' }}>অফিস অটোমেশন</td>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)' }}>দাপ্তরিক কাজ</td>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)' }}>কাগজবিহীন অফিস ও দ্রুত সেবা নিশ্চিতকরণ</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid transparent' }}>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--blue-light)' }}>ভিডিও কনফারেন্সিং</td>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)' }}>যোগাযোগ ও সভা</td>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)' }}>সরাসরি উপস্থিত না থেকেও সভার আয়োজন</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                
                {/* Nested Question 1 specifically tied to this topic */}
                {topicQuestion && (
                  <div style={{ background: 'var(--bg-secondary)', padding: 'var(--spacing-lg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                    <h4 style={{ color: 'var(--success)', marginBottom: 'var(--spacing-md)', fontSize: '1.2rem' }}>এই টপিকের বোর্ড প্রশ্ন:</h4>
                    <h3 className="card-title" style={{ color: 'var(--accent-primary)', marginBottom: 'var(--spacing-sm)' }}>
                      {topicQuestion.title}
                    </h3>
                    <div className="markdown-body" style={{ whiteSpace: 'pre-wrap', marginBottom: 'var(--spacing-md)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                      {parseText(topicQuestion.content)}
                    </div>
                    <div 
                      className="markdown-body" 
                      style={{ 
                        whiteSpace: 'pre-wrap', 
                        padding: 'var(--spacing-md)', 
                        background: 'rgba(16, 185, 129, 0.05)', 
                        borderLeft: '4px solid var(--success)',
                        borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                        fontSize: '0.95rem',
                        lineHeight: '1.6'
                      }}
                    >
                      {parseText(topicQuestion.answer)}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
          
          {/* Topic 2 Dropdown */}
          <div>
            <div 
              className="suggestion-card" 
              onClick={() => setTopic2Expanded(!topic2Expanded)}
              style={{ 
                cursor: 'pointer', 
                background: 'linear-gradient(145deg, #0f2040 0%, #0a1628 100%)',
                borderBottomLeftRadius: topic2Expanded ? '0' : 'var(--radius-lg)',
                borderBottomRightRadius: topic2Expanded ? '0' : 'var(--radius-lg)',
                marginBottom: 0
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', margin: 0 }}>
                    টপিক: ভার্চুয়াল রিয়েলিটি (Virtual Reality) ও কৃত্রিম বুদ্ধিমত্তা (AI) 
                  </h3>
                </div>
                <div style={{ transition: 'transform 0.3s', transform: topic2Expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>
            </div>

            {/* Expanded Content 2 */}
            {topic2Expanded && (
              <div className="glass-panel" style={{ 
                borderTopLeftRadius: '0', 
                borderTopRightRadius: '0',
                borderTop: 'none',
                animation: 'fadeInUp 0.3s ease both' 
              }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                  ভার্চুয়াল রিয়েলিটি কেবল বিনোদনের মাধ্যম নয়, বরং এটি শিক্ষা ও প্রশিক্ষণের ক্ষেত্রে এক বৈপ্লবিক পরিবর্তন এনেছে। বিশেষ করে জটিল অস্ত্রোপচার বা যুদ্ধক্ষেত্রের প্রশিক্ষণে এর কোনো বিকল্প নেই ।
                </p>

                {/* Nested Question 2 specifically tied to this topic */}
                {topic2Question && (
                  <div style={{ background: 'var(--bg-secondary)', padding: 'var(--spacing-lg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                    <h4 style={{ color: 'var(--success)', marginBottom: 'var(--spacing-md)', fontSize: '1.2rem' }}>এই টপিকের বোর্ড প্রশ্ন:</h4>
                    <h3 className="card-title" style={{ color: 'var(--accent-primary)', marginBottom: 'var(--spacing-sm)' }}>
                      {topic2Question.title}
                    </h3>
                    <div className="markdown-body" style={{ whiteSpace: 'pre-wrap', marginBottom: 'var(--spacing-md)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                      {parseText(topic2Question.content)}
                    </div>
                    <div 
                      className="markdown-body" 
                      style={{ 
                        whiteSpace: 'pre-wrap', 
                        padding: 'var(--spacing-md)', 
                        background: 'rgba(16, 185, 129, 0.05)', 
                        borderLeft: '4px solid var(--success)',
                        borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                        fontSize: '0.95rem',
                        lineHeight: '1.6'
                      }}
                    >
                      {parseText(topic2Question.answer)}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Topic 3 Dropdown */}
          <div>
            <div 
              className="suggestion-card" 
              onClick={() => setTopic3Expanded(!topic3Expanded)}
              style={{ 
                cursor: 'pointer', 
                background: 'linear-gradient(145deg, #0f2040 0%, #0a1628 100%)',
                borderBottomLeftRadius: topic3Expanded ? '0' : 'var(--radius-lg)',
                borderBottomRightRadius: topic3Expanded ? '0' : 'var(--radius-lg)',
                marginBottom: 0
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', margin: 0 }}>
                    টপিক: স্মার্ট বাংলাদেশ ২০৪১ ও বায়োমেট্রিক্স
                  </h3>
                </div>
                <div style={{ transition: 'transform 0.3s', transform: topic3Expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>
            </div>

            {/* Expanded Content 3 */}
            {topic3Expanded && (
              <div className="glass-panel" style={{ 
                borderTopLeftRadius: '0', 
                borderTopRightRadius: '0',
                borderTop: 'none',
                animation: 'fadeInUp 0.3s ease both' 
              }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                  স্মার্ট বাংলাদেশ ভিশন ২০৪১ এর চারটি মূল স্তম্ভ হলো স্মার্ট সিটিজেন, স্মার্ট সোসাইটি, স্মার্ট ইকোনমি এবং স্মার্ট গভর্নমেন্ট । এই লক্ষ্য অর্জনে বায়োমেট্রিক্সের মতো নিরাপত্তা ব্যবস্থা অপরিহার্য ।
                </p>

                {/* Nested Question 3 specifically tied to this topic */}
                <div style={{ background: 'var(--bg-secondary)', padding: 'var(--spacing-lg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                  <h4 style={{ color: 'var(--success)', marginBottom: 'var(--spacing-md)', fontSize: '1.2rem' }}>এই টপিকের বোর্ড প্রশ্ন:</h4>
                  <h3 className="card-title" style={{ color: 'var(--accent-primary)', marginBottom: 'var(--spacing-sm)' }}>
                    {topic3Question.title}
                  </h3>
                  <div className="markdown-body" style={{ whiteSpace: 'pre-wrap', marginBottom: 'var(--spacing-md)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                    {parseText(topic3Question.content)}
                  </div>
                  <div 
                    className="markdown-body" 
                    style={{ 
                      whiteSpace: 'pre-wrap', 
                      padding: 'var(--spacing-md)', 
                      background: 'rgba(16, 185, 129, 0.05)', 
                      borderLeft: '4px solid var(--success)',
                      borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                      fontSize: '0.95rem',
                      lineHeight: '1.6'
                    }}
                  >
                    {parseText(topic3Question.answer)}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {chapter === 'Chapter 1' && (
        <div style={{
          marginTop: 'var(--spacing-xl)',
          padding: 'var(--spacing-xl)',
          background: 'linear-gradient(135deg, rgba(33, 150, 243, 0.12) 0%, rgba(16, 185, 129, 0.08) 100%)',
          border: '2px solid var(--accent-primary)',
          borderRadius: 'var(--radius-xl)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute', top: '-20px', right: '-20px',
            width: '100px', height: '100px',
            background: 'radial-gradient(circle, rgba(33, 150, 243, 0.25) 0%, transparent 70%)',
            borderRadius: '50%',
            pointerEvents: 'none'
          }}></div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-md)' }}>
            <div style={{ fontSize: '2rem', lineHeight: '1', flexShrink: 0, marginTop: '2px' }}>
              {String.fromCodePoint(0x1F4DA)}
            </div>
            <div>
              <h3 style={{
                color: 'var(--accent-primary)',
                fontSize: '1.3rem',
                marginBottom: 'var(--spacing-sm)',
                fontFamily: 'var(--font-primary)',
                letterSpacing: '0.5px',
                textTransform: 'uppercase'
              }}>
                Study Tip — First Chapter
              </h3>
              <p style={{
                color: 'var(--text-primary)',
                fontSize: '1.08rem',
                lineHeight: '1.8',
                fontFamily: 'var(--font-bengali)',
                margin: 0
              }}>
                প্রথম অধ্যায়ের স্টাডি টিপ: {' '}
                <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>বিশ্বগ্রামের উপাদানগুলো</span> {' '}
                (বিশেষ করে টেলিমেডিসিন ও ই-লার্নিং) এবং {' '}
                <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>বায়োমেট্রিক্সের</span> {' '}
                বিভিন্ন প্রকারভেদ গুরুত্বের সাথে পড়তে হবে। {' '}
                <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>ভার্চুয়াল রিয়েলিটির</span> {' '}
                প্রভাব ও নৈতিকতা নিয়ে পরিষ্কার ধারণা থাকা জরুরি।
              </p>
            </div>
          </div>
        </div>
      )}

      {chapter === 'Chapter 2' && (
        <div style={{ marginTop: 'var(--spacing-lg)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
          {/* Topic 1 Dropdown (Chapter 2) */}
          <div>
            <div 
              className="suggestion-card" 
              onClick={() => setTopicCh2Expanded(!topicCh2Expanded)}
              style={{ 
                cursor: 'pointer', 
                background: 'linear-gradient(145deg, #0f2040 0%, #0a1628 100%)',
                borderBottomLeftRadius: topicCh2Expanded ? '0' : 'var(--radius-lg)',
                borderBottomRightRadius: topicCh2Expanded ? '0' : 'var(--radius-lg)',
                marginBottom: 0
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', margin: 0 }}>
                    টপিক: ডেটা ট্রান্সমিশন মোড ও মেথড
                  </h3>
                </div>
                <div style={{ transition: 'transform 0.3s', transform: topicCh2Expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>
            </div>

            {/* Expanded Content 1 (Chapter 2) */}
            {topicCh2Expanded && (
              <div className="glass-panel" style={{ 
                borderTopLeftRadius: '0', 
                borderTopRightRadius: '0',
                borderTop: 'none',
                animation: 'fadeInUp 0.3s ease both' 
              }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                  ডেটা এক ডিভাইস থেকে অন্য ডিভাইসে যাওয়ার সময় কীভাবে বিটগুলো বিন্যস্ত হয় এবং কোন অভিমুখে যায় তা অত্যন্ত গুরুত্বপূর্ণ ।
                </p>

                <div style={{ overflowX: 'auto', marginBottom: 'var(--spacing-xl)' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontFamily: 'var(--font-bengali)' }}>
                    <thead>
                      <tr style={{ background: 'rgba(33, 150, 243, 0.15)', borderBottom: '2px solid var(--accent-primary)' }}>
                        <th style={{ padding: '0.75rem 1rem', color: 'var(--text-primary)' }}>মোড/মেথড</th>
                        <th style={{ padding: '0.75rem 1rem', color: 'var(--text-primary)' }}>মূল বৈশিষ্ট্য</th>
                        <th style={{ padding: '0.75rem 1rem', color: 'var(--text-primary)' }}>উদাহরণ</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--blue-light)' }}>সিম্পলেক্স</td>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)' }}>একমুখী প্রবাহ</td>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)' }}>রেডিও, টেলিভিশন</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--blue-light)' }}>ফুল-ডুপ্লেক্স</td>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)' }}>উভমুখী এবং একই সময়ে</td>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)' }}>মোবাইল ফোন</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--blue-light)' }}>সিনক্রোনাস</td>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)' }}>ব্লক আকারে ডেটা প্রেরণ</td>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)' }}>উচ্চগতির কম্পিউটার নেটওয়ার্ক</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid transparent' }}>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--blue-light)' }}>অ্যাসিনক্রোনাস</td>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)' }}>ক্যারেক্টার বাই ক্যারেক্টার</td>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)' }}>কিবোর্ড থেকে কম্পিউটার</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                
                {/* Nested Question specifically tied to this topic */}
                {ch2Topic1Question && (
                  <div style={{ background: 'var(--bg-secondary)', padding: 'var(--spacing-lg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                    <h4 style={{ color: 'var(--success)', marginBottom: 'var(--spacing-md)', fontSize: '1.2rem' }}>এই টপিকের বোর্ড প্রশ্ন:</h4>
                    <h3 className="card-title" style={{ color: 'var(--accent-primary)', marginBottom: 'var(--spacing-sm)' }}>
                      {ch2Topic1Question.title}
                    </h3>
                    <div className="markdown-body" style={{ whiteSpace: 'pre-wrap', marginBottom: 'var(--spacing-md)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                      {parseText(ch2Topic1Question.content)}
                    </div>
                    <div 
                      className="markdown-body" 
                      style={{ 
                        whiteSpace: 'pre-wrap', 
                        padding: 'var(--spacing-md)', 
                        background: 'rgba(16, 185, 129, 0.05)', 
                        borderLeft: '4px solid var(--success)',
                        borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                        fontSize: '0.95rem',
                        lineHeight: '1.6'
                      }}
                    >
                      {parseText(ch2Topic1Question.answer)}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Topic 2 Dropdown (Chapter 2) */}
          <div>
            <div 
              className="suggestion-card" 
              onClick={() => setTopic2Ch2Expanded(!topic2Ch2Expanded)}
              style={{ 
                cursor: 'pointer', 
                background: 'linear-gradient(145deg, #0f2040 0%, #0a1628 100%)',
                borderBottomLeftRadius: topic2Ch2Expanded ? '0' : 'var(--radius-lg)',
                borderBottomRightRadius: topic2Ch2Expanded ? '0' : 'var(--radius-lg)',
                marginBottom: 0
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', margin: 0 }}>
                    টপিক: নেটওয়ার্ক টপোলজি ও ক্লাউড কম্পিউটিং
                  </h3>
                </div>
                <div style={{ transition: 'transform 0.3s', transform: topic2Ch2Expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>
            </div>

            {/* Expanded Content 2 (Chapter 2) */}
            {topic2Ch2Expanded && (
              <div className="glass-panel" style={{ 
                borderTopLeftRadius: '0', 
                borderTopRightRadius: '0',
                borderTop: 'none',
                animation: 'fadeInUp 0.3s ease both' 
              }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                  নেটওয়ার্কের ভৌত গঠন বা টপোলজি এবং ইন্টারনেটের মাধ্যমে রিসোর্স শেয়ারিং এর ধারণাটি আধুনিক প্রযুক্তির জন্য অপরিহার্য
                </p>

                {/* Nested Question specifically tied to this topic */}
                <div style={{ background: 'var(--bg-secondary)', padding: 'var(--spacing-lg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                  <h4 style={{ color: 'var(--success)', marginBottom: 'var(--spacing-md)', fontSize: '1.2rem' }}>এই টপিকের বোর্ড প্রশ্ন:</h4>
                  <h3 className="card-title" style={{ color: 'var(--accent-primary)', marginBottom: 'var(--spacing-sm)' }}>
                    {ch2Topic2Question.title}
                  </h3>
                  <div className="markdown-body" style={{ whiteSpace: 'pre-wrap', marginBottom: 'var(--spacing-md)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                    {parseText(ch2Topic2Question.content)}
                  </div>
                  <div 
                    className="markdown-body" 
                    style={{ 
                      whiteSpace: 'pre-wrap', 
                      padding: 'var(--spacing-md)', 
                      background: 'rgba(16, 185, 129, 0.05)', 
                      borderLeft: '4px solid var(--success)',
                      borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                      fontSize: '0.95rem',
                      lineHeight: '1.6'
                    }}
                  >
                    {parseText(ch2Topic2Question.answer)}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Topic 3 Dropdown (Chapter 2) */}
          <div>
            <div 
              className="suggestion-card" 
              onClick={() => setTopic3Ch2Expanded(!topic3Ch2Expanded)}
              style={{ 
                cursor: 'pointer', 
                background: 'linear-gradient(145deg, #0f2040 0%, #0a1628 100%)',
                borderBottomLeftRadius: topic3Ch2Expanded ? '0' : 'var(--radius-lg)',
                borderBottomRightRadius: topic3Ch2Expanded ? '0' : 'var(--radius-lg)',
                marginBottom: 0
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', margin: 0 }}>
                    টপিক: ওয়্যারলেস কমিউনিকেশন ও মোবাইল প্রজন্ম
                  </h3>
                </div>
                <div style={{ transition: 'transform 0.3s', transform: topic3Ch2Expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>
            </div>

            {/* Expanded Content 3 (Chapter 2) */}
            {topic3Ch2Expanded && (
              <div className="glass-panel" style={{ 
                borderTopLeftRadius: '0', 
                borderTopRightRadius: '0',
                borderTop: 'none',
                animation: 'fadeInUp 0.3s ease both' 
              }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                  ৫-জি (5G) প্রযুক্তির আগমন এবং বঙ্গবন্ধু স্যাটেলাইট-১ এর ব্যবহার বাংলাদেশের যোগাযোগ ব্যবস্থায় নতুন দিগন্ত উন্মোচন করেছে ।
                </p>

                {/* Nested Question specifically tied to this topic */}
                <div style={{ background: 'var(--bg-secondary)', padding: 'var(--spacing-lg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                  <h4 style={{ color: 'var(--success)', marginBottom: 'var(--spacing-md)', fontSize: '1.2rem' }}>এই টপিকের বোর্ড প্রশ্ন:</h4>
                  <h3 className="card-title" style={{ color: 'var(--accent-primary)', marginBottom: 'var(--spacing-sm)' }}>
                    {ch2Topic3Question.title}
                  </h3>
                  <div className="markdown-body" style={{ whiteSpace: 'pre-wrap', marginBottom: 'var(--spacing-md)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                    {parseText(ch2Topic3Question.content)}
                  </div>
                  <div 
                    className="markdown-body" 
                    style={{ 
                      whiteSpace: 'pre-wrap', 
                      padding: 'var(--spacing-md)', 
                      background: 'rgba(16, 185, 129, 0.05)', 
                      borderLeft: '4px solid var(--success)',
                      borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                      fontSize: '0.95rem',
                      lineHeight: '1.6'
                    }}
                  >
                    {parseText(ch2Topic3Question.answer)}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {chapter === 'Chapter 2' && (
        <div style={{
          marginTop: 'var(--spacing-xl)',
          padding: 'var(--spacing-xl)',
          background: 'linear-gradient(135deg, rgba(33, 150, 243, 0.12) 0%, rgba(16, 185, 129, 0.08) 100%)',
          border: '2px solid var(--accent-primary)',
          borderRadius: 'var(--radius-xl)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute', top: '-20px', right: '-20px',
            width: '100px', height: '100px',
            background: 'radial-gradient(circle, rgba(33, 150, 243, 0.25) 0%, transparent 70%)',
            borderRadius: '50%',
            pointerEvents: 'none'
          }}></div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-md)' }}>
            <div style={{ fontSize: '2rem', lineHeight: '1', flexShrink: 0, marginTop: '2px' }}>
              {String.fromCodePoint(0x1F4DA)}
            </div>
            <div>
              <h3 style={{
                color: 'var(--accent-primary)',
                fontSize: '1.3rem',
                marginBottom: 'var(--spacing-sm)',
                fontFamily: 'var(--font-primary)',
                letterSpacing: '0.5px',
                textTransform: 'uppercase'
              }}>
                Study Tip — Second Chapter
              </h3>
              <p style={{
                color: 'var(--text-primary)',
                fontSize: '1.08rem',
                lineHeight: '1.8',
                fontFamily: 'var(--font-bengali)',
                margin: 0
              }}>
                দ্বিতীয় অধ্যায়ের স্টাডি টিপ: {' '}
                <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>টপোলজির চিত্রগুলো</span> {' '}
                সুন্দর করে আঁকার অভ্যাস করতে হবে। {' '}
                <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>ফাইবার অপটিক ক্যাবল</span> {' '}
                এবং {' '}
                <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>স্যাটেলাইটের</span> {' '}
                মধ্যে পার্থক্যগুলো গুরুত্বের সাথে পড়তে হবে ।
              </p>
            </div>
          </div>
        </div>
      )}

      {chapter === 'Chapter 3' && (
        <div style={{ marginTop: 'var(--spacing-lg)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
          {/* Topic 1 Dropdown (Chapter 3) */}
          <div>
            <div 
              className="suggestion-card" 
              onClick={() => setTopicCh3Expanded(!topicCh3Expanded)}
              style={{ 
                cursor: 'pointer', 
                background: 'linear-gradient(145deg, #0f2040 0%, #0a1628 100%)',
                borderBottomLeftRadius: topicCh3Expanded ? '0' : 'var(--radius-lg)',
                borderBottomRightRadius: topicCh3Expanded ? '0' : 'var(--radius-lg)',
                marginBottom: 0
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', margin: 0 }}>
                    টপিক: সংখ্যা পদ্ধতির রূপান্তর ও ২-এর পরিপূরক
                  </h3>
                </div>
                <div style={{ transition: 'transform 0.3s', transform: topicCh3Expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>
            </div>

            {/* Expanded Content 1 (Chapter 3) */}
            {topicCh3Expanded && (
              <div className="glass-panel" style={{ 
                borderTopLeftRadius: '0', 
                borderTopRightRadius: '0',
                borderTop: 'none',
                animation: 'fadeInUp 0.3s ease both' 
              }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                  এই অধ্যায়টি সিটির তাত্ত্বিক ও গাণিতিক ভিত্তির সংমিশ্রণ। সংখ্যা পদ্ধতির রূপান্তর এবং লজিক গেটের ব্যবহারিক প্রয়োগ এখান থেকে প্রশ্ন আসার মূল জায়গা ।
                </p>

                {/* Nested Question specifically tied to this topic */}
                {ch3Topic1Question && (
                  <div style={{ background: 'var(--bg-secondary)', padding: 'var(--spacing-lg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                    <h4 style={{ color: 'var(--success)', marginBottom: 'var(--spacing-md)', fontSize: '1.2rem' }}>এই টপিকের বোর্ড প্রশ্ন:</h4>
                    <h3 className="card-title" style={{ color: 'var(--accent-primary)', marginBottom: 'var(--spacing-sm)' }}>
                      {ch3Topic1Question.title}
                    </h3>
                    <div className="markdown-body" style={{ whiteSpace: 'pre-wrap', marginBottom: 'var(--spacing-md)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                      {parseText(ch3Topic1Question.content)}
                    </div>
                    <div 
                      className="markdown-body" 
                      style={{ 
                        whiteSpace: 'pre-wrap', 
                        padding: 'var(--spacing-md)', 
                        background: 'rgba(16, 185, 129, 0.05)', 
                        borderLeft: '4px solid var(--success)',
                        borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                        fontSize: '0.95rem',
                        lineHeight: '1.6'
                      }}
                    >
                      {parseText(ch3Topic1Question.answer)}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Topic 2 Dropdown (Chapter 3) */}
          <div>
            <div 
              className="suggestion-card" 
              onClick={() => setTopic2Ch3Expanded(!topic2Ch3Expanded)}
              style={{ 
                cursor: 'pointer', 
                background: 'linear-gradient(145deg, #0f2040 0%, #0a1628 100%)',
                borderBottomLeftRadius: topic2Ch3Expanded ? '0' : 'var(--radius-lg)',
                borderBottomRightRadius: topic2Ch3Expanded ? '0' : 'var(--radius-lg)',
                marginBottom: 0
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', margin: 0 }}>
                    টপিক: লজিক গেট ও বুলিয়ান সমীকরণ
                  </h3>
                </div>
                <div style={{ transition: 'transform 0.3s', transform: topic2Ch3Expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>
            </div>

            {/* Expanded Content 2 (Chapter 3) */}
            {topic2Ch3Expanded && (
              <div className="glass-panel" style={{ 
                borderTopLeftRadius: '0', 
                borderTopRightRadius: '0',
                borderTop: 'none',
                animation: 'fadeInUp 0.3s ease both' 
              }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                  ডি-মরগ্যান উপপাদ্য এবং মৌলিক গেটের মাধ্যমে জটিল সমীকরণ বাস্তবায়ন এখানে অত্যন্ত গুরুত্বপূর্ণ ।
                </p>

                {/* Nested Question specifically tied to this topic */}
                {ch3Topic2Question && (
                  <div style={{ background: 'var(--bg-secondary)', padding: 'var(--spacing-lg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                    <h4 style={{ color: 'var(--success)', marginBottom: 'var(--spacing-md)', fontSize: '1.2rem' }}>এই টপিকের বোর্ড প্রশ্ন:</h4>
                    <h3 className="card-title" style={{ color: 'var(--accent-primary)', marginBottom: 'var(--spacing-sm)' }}>
                      {ch3Topic2Question.title}
                    </h3>
                    <div className="markdown-body" style={{ whiteSpace: 'pre-wrap', marginBottom: 'var(--spacing-md)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                      {parseText(ch3Topic2Question.content)}
                    </div>
                    <div 
                      className="markdown-body" 
                      style={{ 
                        whiteSpace: 'pre-wrap', 
                        padding: 'var(--spacing-md)', 
                        background: 'rgba(16, 185, 129, 0.05)', 
                        borderLeft: '4px solid var(--success)',
                        borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                        fontSize: '0.95rem',
                        lineHeight: '1.6'
                      }}
                    >
                      {parseText(ch3Topic2Question.answer)}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Topic 3 Dropdown (Chapter 3) */}
          <div>
            <div 
              className="suggestion-card" 
              onClick={() => setTopic3Ch3Expanded(!topic3Ch3Expanded)}
              style={{ 
                cursor: 'pointer', 
                background: 'linear-gradient(145deg, #0f2040 0%, #0a1628 100%)',
                borderBottomLeftRadius: topic3Ch3Expanded ? '0' : 'var(--radius-lg)',
                borderBottomRightRadius: topic3Ch3Expanded ? '0' : 'var(--radius-lg)',
                marginBottom: 0
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', margin: 0 }}>
                    টপিক: এডার (Adder) ও এনকোডার-ডিকোডার
                  </h3>
                </div>
                <div style={{ transition: 'transform 0.3s', transform: topic3Ch3Expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>
            </div>

            {/* Expanded Content 3 (Chapter 3) */}
            {topic3Ch3Expanded && (
              <div className="glass-panel" style={{ 
                borderTopLeftRadius: '0', 
                borderTopRightRadius: '0',
                borderTop: 'none',
                animation: 'fadeInUp 0.3s ease both' 
              }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                  কম্পিউটারের গাণিতিক ইউনিট বা ALU গঠনে এডার এবং ভাষান্তর প্রক্রিয়া এনকোডার-ডিকোডারের ভূমিকা অপরিসীম ।
                </p>

                {/* Nested Question specifically tied to this topic */}
                {ch3Topic3Question && (
                  <div style={{ background: 'var(--bg-secondary)', padding: 'var(--spacing-lg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                    <h4 style={{ color: 'var(--success)', marginBottom: 'var(--spacing-md)', fontSize: '1.2rem' }}>এই টপিকের বোর্ড প্রশ্ন:</h4>
                    <h3 className="card-title" style={{ color: 'var(--accent-primary)', marginBottom: 'var(--spacing-sm)' }}>
                      {ch3Topic3Question.title}
                    </h3>
                    <div className="markdown-body" style={{ whiteSpace: 'pre-wrap', marginBottom: 'var(--spacing-md)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                      {parseText(ch3Topic3Question.content)}
                    </div>
                    <div 
                      className="markdown-body" 
                      style={{ 
                        whiteSpace: 'pre-wrap', 
                        padding: 'var(--spacing-md)', 
                        background: 'rgba(16, 185, 129, 0.05)', 
                        borderLeft: '4px solid var(--success)',
                        borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                        fontSize: '0.95rem',
                        lineHeight: '1.6'
                      }}
                    >
                      {parseText(ch3Topic3Question.answer)}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {chapter === 'Chapter 3' && (
        <div style={{
          marginTop: 'var(--spacing-xl)',
          padding: 'var(--spacing-xl)',
          background: 'linear-gradient(135deg, rgba(33, 150, 243, 0.12) 0%, rgba(16, 185, 129, 0.08) 100%)',
          border: '2px solid var(--accent-primary)',
          borderRadius: 'var(--radius-xl)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute', top: '-20px', right: '-20px',
            width: '100px', height: '100px',
            background: 'radial-gradient(circle, rgba(33, 150, 243, 0.25) 0%, transparent 70%)',
            borderRadius: '50%',
            pointerEvents: 'none'
          }}></div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-md)' }}>
            <div style={{ fontSize: '2rem', lineHeight: '1', flexShrink: 0, marginTop: '2px' }}>
              {String.fromCodePoint(0x1F4DA)}
            </div>
            <div>
              <h3 style={{
                color: 'var(--accent-primary)',
                fontSize: '1.3rem',
                marginBottom: 'var(--spacing-sm)',
                fontFamily: 'var(--font-primary)',
                letterSpacing: '0.5px',
                textTransform: 'uppercase'
              }}>
                Study Tip — Third Chapter
              </h3>
              <p style={{
                color: 'var(--text-primary)',
                fontSize: '1.08rem',
                lineHeight: '1.8',
                fontFamily: 'var(--font-bengali)',
                margin: 0
              }}>
                তৃতীয় অধ্যায়ের স্টাডি টিপ: {' '}
                <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>সংখ্যা পদ্ধতির রূপান্তর</span> {' '}
                এবং {' '}
                <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>২-এর পরিপূরক</span> {' '}
                পদ্ধতি খুব ভালোভাবে আয়ত্ত করতে হবে। লজিক গেটের ক্ষেত্রে {' '}
                <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>সার্বজনীন গেট</span> {' '}
                দিয়ে অন্য গেট বাস্তবায়ন প্রায় প্রতি বছরই পরীক্ষায় আসে।
              </p>
            </div>
          </div>
        </div>
      )}

      {chapter === 'Chapter 4' && (
        <div style={{ marginTop: 'var(--spacing-lg)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
          {/* Topic 1 Dropdown (Chapter 4) */}
          <div>
            <div 
              className="suggestion-card" 
              onClick={() => setTopicCh4Expanded(!topicCh4Expanded)}
              style={{ 
                cursor: 'pointer', 
                background: 'linear-gradient(145deg, #0f2040 0%, #0a1628 100%)',
                borderBottomLeftRadius: topicCh4Expanded ? '0' : 'var(--radius-lg)',
                borderBottomRightRadius: topicCh4Expanded ? '0' : 'var(--radius-lg)',
                marginBottom: 0
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', margin: 0 }}>
                    টপিক: HTML টেবিল ও ইমেজ ট্যাগ
                  </h3>
                </div>
                <div style={{ transition: 'transform 0.3s', transform: topicCh4Expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>
            </div>

            {/* Expanded Content 1 (Chapter 4) */}
            {topicCh4Expanded && (
              <div className="glass-panel" style={{ 
                borderTopLeftRadius: '0', 
                borderTopRightRadius: '0',
                borderTop: 'none',
                animation: 'fadeInUp 0.3s ease both' 
              }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                  ওয়েবসাইটে তথ্য সারণি আকারে সাজানো এবং মাল্টিমিডিয়া উপাদানের ব্যবহার বোর্ড পরীক্ষার একটি বড় অংশ ।
                </p>

                {/* Nested Question */}
                <div style={{ background: 'var(--bg-secondary)', padding: 'var(--spacing-lg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                  <h4 style={{ color: 'var(--success)', marginBottom: 'var(--spacing-md)', fontSize: '1.2rem' }}>এই টপিকের বোর্ড প্রশ্ন:</h4>
                  <h3 className="card-title" style={{ color: 'var(--accent-primary)', marginBottom: 'var(--spacing-sm)' }}>
                    সৃজনশীল প্রশ্ন ১ (কোডিং)
                  </h3>
                  <div className="markdown-body" style={{ whiteSpace: 'pre-wrap', marginBottom: 'var(--spacing-md)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                    {parseText("**উদ্দীপক:** কলেজের আইসিটি শিক্ষক ছাত্রদের একটি ওয়েবপেজ তৈরি করতে বললেন যেখানে নিচের টেবিলটি থাকবে।")}
                    
                    <div style={{ overflowX: 'auto', margin: 'var(--spacing-lg) 0' }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center', fontFamily: 'var(--font-bengali)' }}>
                        <thead>
                          <tr style={{ background: 'rgba(33, 150, 243, 0.15)', borderBottom: '2px solid var(--accent-primary)' }}>
                            <th style={{ padding: '0.75rem 1rem', border: '1px solid var(--border-light)', color: 'var(--text-primary)' }}>নাম</th>
                            <th style={{ padding: '0.75rem 1rem', border: '1px solid var(--border-light)', color: 'var(--text-primary)' }}>রোল</th>
                            <th style={{ padding: '0.75rem 1rem', border: '1px solid var(--border-light)', color: 'var(--text-primary)' }}>ছবি</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td style={{ padding: '0.75rem 1rem', border: '1px solid var(--border-light)', color: 'var(--blue-light)' }}>রাফি</td>
                            <td style={{ padding: '0.75rem 1rem', border: '1px solid var(--border-light)', color: 'var(--text-secondary)' }}>১০১</td>
                            <td style={{ padding: '0.75rem 1rem', border: '1px solid var(--border-light)', color: 'var(--text-secondary)' }}>rafi.jpg</td>
                          </tr>
                          <tr>
                            <td style={{ padding: '0.75rem 1rem', border: '1px solid var(--border-light)', color: 'var(--blue-light)' }}>সামি</td>
                            <td style={{ padding: '0.75rem 1rem', border: '1px solid var(--border-light)', color: 'var(--text-secondary)' }}>১০২</td>
                            <td style={{ padding: '0.75rem 1rem', border: '1px solid var(--border-light)', color: 'var(--text-secondary)' }}>sami.png</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    {parseText("টেবিলটির বর্ডার হবে ২ এবং 'রাফি' নামের ওপর ক্লিক করলে www.rafi-profile.com লিংকে নিয়ে যাবে।\n\n(ক) আইপি এড্রেস (IP Address) কী? \n(খ) \"ডোমেইন নেম ও হোস্টিং এর মধ্যে সম্পর্ক কী?\" — ব্যাখ্যা করো। \n(গ) উদ্দীপকের টেবিলটি প্রদর্শনের জন্য প্রয়োজনীয় HTML কোড লেখো। \n(ঘ) ওয়েবপেজে ছবির সাইজ নিয়ন্ত্রণ এবং লিংকিং এর গুরুত্ব বিশ্লেষণ করো।")}
                  </div>
                  <div 
                    className="markdown-body" 
                    style={{ 
                      whiteSpace: 'pre-wrap', 
                      padding: 'var(--spacing-md)', 
                      background: 'rgba(16, 185, 129, 0.05)', 
                      borderLeft: '4px solid var(--success)',
                      borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                      fontSize: '0.95rem',
                      lineHeight: '1.6'
                    }}
                  >
                    {parseText("**মডেল উত্তর/নির্দেশিকা:**\n(ক) ইন্টারনেটে সংযুক্ত প্রতিটি ডিভাইসের অদ্বিতীয় পরিচিতি নম্বর ।\n(খ) ডোমেইন নেম হলো নাম এবং হোস্টিং হলো ঐ সাইটের তথ্য রাখার জায়গা। একটি ছাড়া অন্যটি অচল ।\n(গ) <table>, <tr>, <td>, <a>, <img> ট্যাগ ব্যবহার করে কোড ।\n(ঘ) ছবির উচ্চতা (Height) ও প্রস্থ (Width) ঠিক না থাকলে পেজ লোডিং টাইম বেড়ে যায় এবং ভিজিটররা বিরক্ত হয়। হাইপারলিংক নেভিগেশনের মূল প্রাণ।")}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Topic 2 Dropdown (Chapter 4) */}
          <div>
            <div 
              className="suggestion-card" 
              onClick={() => setTopic2Ch4Expanded(!topic2Ch4Expanded)}
              style={{ 
                cursor: 'pointer', 
                background: 'linear-gradient(145deg, #0f2040 0%, #0a1628 100%)',
                borderBottomLeftRadius: topic2Ch4Expanded ? '0' : 'var(--radius-lg)',
                borderBottomRightRadius: topic2Ch4Expanded ? '0' : 'var(--radius-lg)',
                marginBottom: 0
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', margin: 0 }}>
                    টপিক: ওয়েবসাইটের কাঠামো ও পাবলিশিং
                  </h3>
                </div>
                <div style={{ transition: 'transform 0.3s', transform: topic2Ch4Expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>
            </div>

            {/* Expanded Content 2 (Chapter 4) */}
            {topic2Ch4Expanded && (
              <div className="glass-panel" style={{ 
                borderTopLeftRadius: '0', 
                borderTopRightRadius: '0',
                borderTop: 'none',
                animation: 'fadeInUp 0.3s ease both' 
              }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                  ওয়েবসাইটের পেজগুলো কীভাবে একে অপরের সাথে যুক্ত থাকে তা নেটওয়ার্ক কাঠামো নির্ধারণ করে ।
                </p>

                {/* Nested Question */}
                <div style={{ background: 'var(--bg-secondary)', padding: 'var(--spacing-lg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                  <h4 style={{ color: 'var(--success)', marginBottom: 'var(--spacing-md)', fontSize: '1.2rem' }}>এই টপিকের বোর্ড প্রশ্ন:</h4>
                  <h3 className="card-title" style={{ color: 'var(--accent-primary)', marginBottom: 'var(--spacing-sm)' }}>
                    সৃজনশীল প্রশ্ন ২ (বিশ্লেষণমূলক)
                  </h3>
                  <div className="markdown-body" style={{ whiteSpace: 'pre-wrap', marginBottom: 'var(--spacing-md)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                    {parseText("**উদ্দীপক:** মি. কামাল একটি বড় ই-কমার্স সাইট তৈরি করেছেন যেখানে একটি হোম পেজ থেকে অনেকগুলো ক্যাটাগরিতে যাওয়া যায় এবং সেখান থেকে আবার সাব-ক্যাটাগরিতে যাওয়া যায়। অন্যদিকে তার ছোট ভাই একটি পার্সোনাল ব্লগ সাইট করেছে যেখানে কেবল একটার পর একটা পেজ ক্রমানুসারে দেখা যায়।\n\n(ক) হাইপারলিংক কী?\n(খ) স্ট্যাটিক ও ডায়নামিক ওয়েবসাইটের মধ্যে পার্থক্য লেখো। \n(গ) উদ্দীপকের মি. কামালের ওয়েবসাইটের কাঠামোটি বর্ণনা করো। \n(ঘ) একটি ওয়েবসাইট ইন্টারনেটে পাবলিশ করার জন্য কী কী ধাপ অনুসরণ করতে হয়? আলোচনা করো।")}
                  </div>
                  <div 
                    className="markdown-body" 
                    style={{ 
                      whiteSpace: 'pre-wrap', 
                      padding: 'var(--spacing-md)', 
                      background: 'rgba(16, 185, 129, 0.05)', 
                      borderLeft: '4px solid var(--success)',
                      borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                      fontSize: '0.95rem',
                      lineHeight: '1.6'
                    }}
                  >
                    {parseText("**মডেল উত্তর/রুব্রিক নির্দেশিকা:**\n(ক) একটি ওয়েবপেজের সাথে অন্য ওয়েবপেজ বা ওয়েবসাইটের সংযোগ ।\n(খ) স্ট্যাটিক সাইটের ডেটা ফিক্সড থাকে, ডায়নামিক সাইটে ডেটাবেস ব্যবহার করে ডেটা পরিবর্তন করা যায় ।\n(গ) হায়ারার্কিকাল বা ট্রি কাঠামো (Hierarchical Structure): হোম পেজ থেকে সাব-পেজে যাওয়ার প্রক্রিয়া বর্ণনা ।\n(ঘ) ৪টি প্রধান ধাপ: ১. ডোমেইন নেম রেজিস্ট্রেশন, ২. হোস্টিং সার্ভিস গ্রহণ, ৩. ফাইল আপলোড (FTP), ৪. সার্চ ইঞ্জিন অপ্টিমাইজেশন (SEO) ।")}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Topic 3 Dropdown (Chapter 4) */}
          <div>
            <div 
              className="suggestion-card" 
              onClick={() => setTopic3Ch4Expanded(!topic3Ch4Expanded)}
              style={{ 
                cursor: 'pointer', 
                background: 'linear-gradient(145deg, #0f2040 0%, #0a1628 100%)',
                borderBottomLeftRadius: topic3Ch4Expanded ? '0' : 'var(--radius-lg)',
                borderBottomRightRadius: topic3Ch4Expanded ? '0' : 'var(--radius-lg)',
                marginBottom: 0
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', margin: 0 }}>
                    টপিক: HTML ফরম্যাটিং ও লিস্ট ট্যাগ
                  </h3>
                </div>
                <div style={{ transition: 'transform 0.3s', transform: topic3Ch4Expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>
            </div>

            {/* Expanded Content 3 (Chapter 4) */}
            {topic3Ch4Expanded && (
              <div className="glass-panel" style={{ 
                borderTopLeftRadius: '0', 
                borderTopRightRadius: '0',
                borderTop: 'none',
                animation: 'fadeInUp 0.3s ease both' 
              }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                  লিস্ট থেকে প্রশ্ন আসার সম্ভাবনা ১০০%, লিস্টের প্রশ্নগুলা ভালো করে দেখে নিতে হবে।
                </p>

                {/* Nested Question */}
                <div style={{ background: 'var(--bg-secondary)', padding: 'var(--spacing-lg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                  <h4 style={{ color: 'var(--success)', marginBottom: 'var(--spacing-md)', fontSize: '1.2rem' }}>এই টপিকের বোর্ড প্রশ্ন:</h4>
                  <h3 className="card-title" style={{ color: 'var(--accent-primary)', marginBottom: 'var(--spacing-sm)' }}>
                    সৃজনশীল প্রশ্ন ৩ (প্রয়োগমূলক)
                  </h3>
                  <div className="markdown-body" style={{ whiteSpace: 'pre-wrap', marginBottom: 'var(--spacing-md)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                    {parseText("**উদ্দীপক:** একটি ওয়েবপেজে নিচের ফরম্যাটটি প্রদর্শন করতে হবে:\n• আমাদের সেবাসমূহ:\n  1. অনলাইন ক্লাস\n  2. পিডিএফ নোটস\n  3. কুইজ টেস্ট E = mc<sup>2</sup> এবং পানির সংকেত H<sub>2</sub>O.\n\n(ক) এম্পটি ট্যাগ (Empty Tag) কী? \n(খ) \"HTML একটি প্রোগ্রামিং ভাষা নয়\" — ব্যাখ্যা করো। \n(গ) উদ্দীপকের কন্টেন্টগুলো ওয়েবপেজে দেখানোর জন্য HTML কোড লেখো। \n(ঘ) কেন একটি ওয়েবসাইটে লিস্ট ট্যাগ ও ফরম্যাটিং ট্যাগ ব্যবহার করা জরুরি? তোমার মতামত দাও।")}
                  </div>
                  <div 
                    className="markdown-body" 
                    style={{ 
                      whiteSpace: 'pre-wrap', 
                      padding: 'var(--spacing-md)', 
                      background: 'rgba(16, 185, 129, 0.05)', 
                      borderLeft: '4px solid var(--success)',
                      borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                      fontSize: '0.95rem',
                      lineHeight: '1.6'
                    }}
                  >
                    {parseText("**মডেল উত্তর/নির্দেশিকা:**\n(ক) যে ট্যাগের কোনো ক্লোজিং ট্যাগ থাকে না (যেমন: <br>, <img>) ।\n(খ) এটি কেবল একটি মার্কআপ ল্যাঙ্গুয়েজ যা কন্টেন্টের গঠন নির্ধারণ করে, এতে লজিক্যাল প্রসেসিং নেই ।\n(গ) <ul>, <ol>, <li>, <sup>, <sub> এবং <b> ট্যাগের সঠিক প্রয়োগ ।\n(ঘ) তথ্যের সুশৃঙ্খল উপস্থাপন এবং গাণিতিক/বৈজ্ঞানিক সংকেত সঠিকভাবে প্রকাশের গুরুত্ব।")}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {chapter === 'Chapter 4' && (
        <div style={{
          marginTop: 'var(--spacing-xl)',
          padding: 'var(--spacing-xl)',
          background: 'linear-gradient(135deg, rgba(33, 150, 243, 0.12) 0%, rgba(16, 185, 129, 0.08) 100%)',
          border: '2px solid var(--accent-primary)',
          borderRadius: 'var(--radius-xl)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute', top: '-20px', right: '-20px',
            width: '100px', height: '100px',
            background: 'radial-gradient(circle, rgba(33, 150, 243, 0.25) 0%, transparent 70%)',
            borderRadius: '50%',
            pointerEvents: 'none'
          }}></div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-md)' }}>
            <div style={{ fontSize: '2rem', lineHeight: '1', flexShrink: 0, marginTop: '2px' }}>
              {String.fromCodePoint(0x1F4DA)}
            </div>
            <div>
              <h3 style={{
                color: 'var(--accent-primary)',
                fontSize: '1.3rem',
                marginBottom: 'var(--spacing-sm)',
                fontFamily: 'var(--font-primary)',
                letterSpacing: '0.5px',
                textTransform: 'uppercase'
              }}>
                Study Tip — Fourth Chapter
              </h3>
              <p style={{
                color: 'var(--text-primary)',
                fontSize: '1.08rem',
                lineHeight: '1.8',
                fontFamily: 'var(--font-bengali)',
                margin: 0
              }}>
                স্টাডি টিপ: HTML কোডগুলো খাতায় লিখে প্র্যাকটিস করার সময় <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>ব্র্যাকেট এবং অ্যাট্রিবিউটের কোটেশন চিহ্নের</span> দিকে খেয়াল রাখতে হবে। বিশেষ করে টেবিলের <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>rowspan এবং colspan</span> থেকে কঠিন প্রশ্ন আসতে পারে ।
              </p>
            </div>
          </div>
        </div>
      )}

      {chapter === 'Chapter 5' && (
        <div style={{ marginTop: 'var(--spacing-lg)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
          {/* Topic 1 Dropdown (Chapter 5) */}
          <div>
            <div 
              className="suggestion-card" 
              onClick={() => setTopicCh5Expanded(!topicCh5Expanded)}
              style={{ 
                cursor: 'pointer', 
                background: 'linear-gradient(145deg, #0f2040 0%, #0a1628 100%)',
                borderBottomLeftRadius: topicCh5Expanded ? '0' : 'var(--radius-lg)',
                borderBottomRightRadius: topicCh5Expanded ? '0' : 'var(--radius-lg)',
                marginBottom: 0
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', margin: 0 }}>
                    টপিক: অনুবাদক প্রোগ্রাম ও সি-প্রোগ্রামিং বেসিক
                  </h3>
                </div>
                <div style={{ transition: 'transform 0.3s', transform: topicCh5Expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>
            </div>

            {/* Expanded Content 1 (Chapter 5) */}
            {topicCh5Expanded && (
              <div className="glass-panel" style={{ 
                borderTopLeftRadius: '0', 
                borderTopRightRadius: '0',
                borderTop: 'none',
                animation: 'fadeInUp 0.3s ease both' 
              }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                  মেশিন ল্যাঙ্গুয়েজ থেকে হাই-লেভেল ল্যাঙ্গুয়েজ পর্যন্ত বিবর্তন এবং কম্পাইলারের ভূমিকা এখানে মূল আলোচ্য বিষয় ।
                </p>

                {/* Nested Question */}
                <div style={{ background: 'var(--bg-secondary)', padding: 'var(--spacing-lg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                  <h4 style={{ color: 'var(--success)', marginBottom: 'var(--spacing-md)', fontSize: '1.2rem' }}>এই টপিকের বোর্ড প্রশ্ন:</h4>
                  <h3 className="card-title" style={{ color: 'var(--accent-primary)', marginBottom: 'var(--spacing-sm)' }}>
                    সৃজনশীল প্রশ্ন ১ (তাত্ত্বিক ও প্রয়োগমূলক)
                  </h3>
                  <div className="markdown-body" style={{ whiteSpace: 'pre-wrap', marginBottom: 'var(--spacing-md)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                    {parseText("**উদ্দীপক:** সিফাত একটি প্রোগ্রাম লিখেছে যা উচ্চস্তরের ভাষা থেকে যান্ত্রিক ভাষায় রূপান্তর করার সময় পুরো প্রোগ্রামটিকে একবারে স্ক্যান করে ভুলগুলো এক সাথে দেখায়। তার বন্ধু এমন একটি সফটওয়্যার ব্যবহার করছে যা লাইন বাই লাইন চেক করে। তারা দুজনেই সি (C) ভাষায় প্রোগ্রাম লিখছে।\n\n(ক) কম্পাইলার কী? \n(খ) \"সি (C) একটি স্ট্রাকচারড প্রোগ্রামিং ল্যাঙ্গুয়েজ\" — ব্যাখ্যা করো। \n(গ) উদ্দীপকের সিফাত ও তার বন্ধুর ব্যবহৃত অনুবাদক প্রোগ্রামের মধ্যে পার্থক্য বর্ণনা করো। \n(ঘ) বর্তমান প্রেক্ষাপটে উচ্চস্তরের ভাষা ব্যবহারের সুবিধাগুলো বিশ্লেষণ করো।")}
                  </div>
                  <div 
                    className="markdown-body" 
                    style={{ 
                      whiteSpace: 'pre-wrap', 
                      padding: 'var(--spacing-md)', 
                      background: 'rgba(16, 185, 129, 0.05)', 
                      borderLeft: '4px solid var(--success)',
                      borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                      fontSize: '0.95rem',
                      lineHeight: '1.6'
                    }}
                  >
                    {parseText("**মডেল উত্তর/নির্দেশিকা:**\n(ক) এমন একটি সফটওয়্যার যা হাই-লেভেল ল্যাঙ্গুয়েজকে লো-লেভেল ল্যাঙ্গুয়েজে রূপান্তর করে ।\n(খ) কারণ এতে বড় প্রোগ্রামকে ছোট ছোট ফাংশন বা মডিউলে ভাগ করে কাজ করা যায় ।\n(গ) কম্পাইলার বনাম ইন্টারপ্রেটার: গতির তুলনা, মেমোরি ব্যবহার এবং ভুল শনাক্তকরণের প্রক্রিয়া।\n(ঘ) মানুষের জন্য বোধগম্য, হার্ডওয়্যার নির্ভরতা কম, লাইব্রেরি ফাংশনের ব্যবহার।")}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Topic 2 Dropdown (Chapter 5) */}
          <div>
            <div 
              className="suggestion-card" 
              onClick={() => setTopic2Ch5Expanded(!topic2Ch5Expanded)}
              style={{ 
                cursor: 'pointer', 
                background: 'linear-gradient(145deg, #0f2040 0%, #0a1628 100%)',
                borderBottomLeftRadius: topic2Ch5Expanded ? '0' : 'var(--radius-lg)',
                borderBottomRightRadius: topic2Ch5Expanded ? '0' : 'var(--radius-lg)',
                marginBottom: 0
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', margin: 0 }}>
                    টপিক: কন্ট্রোল স্ট্রাকচার (If-Else ও Loops)
                  </h3>
                </div>
                <div style={{ transition: 'transform 0.3s', transform: topic2Ch5Expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>
            </div>

            {/* Expanded Content 2 (Chapter 5) */}
            {topic2Ch5Expanded && (
              <div className="glass-panel" style={{ 
                borderTopLeftRadius: '0', 
                borderTopRightRadius: '0',
                borderTop: 'none',
                animation: 'fadeInUp 0.3s ease both' 
              }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                  লুপ এবং কন্ডিশনাল স্টেটমেন্ট থেকে বোর্ড পরীক্ষায় উদ্দীপক আসার সম্ভাবনা ১০০% ।
                </p>

                {/* Nested Question */}
                <div style={{ background: 'var(--bg-secondary)', padding: 'var(--spacing-lg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                  <h4 style={{ color: 'var(--success)', marginBottom: 'var(--spacing-md)', fontSize: '1.2rem' }}>এই টপিকের বোর্ড প্রশ্ন:</h4>
                  <h3 className="card-title" style={{ color: 'var(--accent-primary)', marginBottom: 'var(--spacing-sm)' }}>
                    সৃজনশীল প্রশ্ন ২ (গাণিতিক সমস্যা সমাধান)
                  </h3>
                  <div className="markdown-body" style={{ whiteSpace: 'pre-wrap', marginBottom: 'var(--spacing-md)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                    {parseText("**উদ্দীপক:** নিচের ধারাটির যোগফল নির্ণয়ের জন্য একটি প্রোগ্রাম লিখতে হবে: 2<sup>2</sup> + 4<sup>2</sup> + 6<sup>2</sup> + … + n<sup>2</sup>\n\n(ক) কি-ওয়ার্ড (Keyword) কী?\n(খ) \"লুপ কেন ব্যবহার করা হয়?\" — বুঝিয়ে বলো।\n(গ) উদ্দীপকের ধারাটির জন্য একটি অ্যালগরিদম ও ফ্লোচার্ট তৈরি করো।\n(ঘ) for লুপ ব্যবহার করে উদ্দীপকের সমস্যাটির জন্য একটি সি-প্রোগ্রাম লেখো।")}
                  </div>
                  <div 
                    className="markdown-body" 
                    style={{ 
                      whiteSpace: 'pre-wrap', 
                      padding: 'var(--spacing-md)', 
                      background: 'rgba(16, 185, 129, 0.05)', 
                      borderLeft: '4px solid var(--success)',
                      borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                      fontSize: '0.95rem',
                      lineHeight: '1.6'
                    }}
                  >
                    {parseText("**মডেল উত্তর/নির্দেশিকা:**\n(ক) সি ভাষায় সংরক্ষিত কিছু শব্দ যা নির্দিষ্ট অর্থ বহন করে ।\n(খ) একই কাজ বারবার করার জন্য কোড বারবার না লিখে একটি নির্দিষ্ট কাঠামোর মধ্যে চালানোর জন্য ।\n(গ) ফ্লোচার্টে লুপের ডায়মন্ড বক্স (কন্ডিশন) এবং প্রসেসিং বক্সের সঠিক অবস্থান।\n(ঘ) sum = sum + i * i এবং i = i + 2 লজিক ব্যবহার করে সঠিক সিনট্যাক্সে কোড লেখা ।")}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Topic 3 Dropdown (Chapter 5) */}
          <div>
            <div 
              className="suggestion-card" 
              onClick={() => setTopic3Ch5Expanded(!topic3Ch5Expanded)}
              style={{ 
                cursor: 'pointer', 
                background: 'linear-gradient(145deg, #0f2040 0%, #0a1628 100%)',
                borderBottomLeftRadius: topic3Ch5Expanded ? '0' : 'var(--radius-lg)',
                borderBottomRightRadius: topic3Ch5Expanded ? '0' : 'var(--radius-lg)',
                marginBottom: 0
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', margin: 0 }}>
                    টপিক: লিপ ইয়ার ও ফাংশন
                  </h3>
                </div>
                <div style={{ transition: 'transform 0.3s', transform: topic3Ch5Expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>
            </div>

            {/* Expanded Content 3 (Chapter 5) */}
            {topic3Ch5Expanded && (
              <div className="glass-panel" style={{ 
                borderTopLeftRadius: '0', 
                borderTopRightRadius: '0',
                borderTop: 'none',
                animation: 'fadeInUp 0.3s ease both' 
              }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                  কোন বছর অধিবর্ষ কিনা তা যাচাই করে।
                </p>

                {/* Nested Question */}
                <div style={{ background: 'var(--bg-secondary)', padding: 'var(--spacing-lg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                  <h4 style={{ color: 'var(--success)', marginBottom: 'var(--spacing-md)', fontSize: '1.2rem' }}>এই টপিকের বোর্ড প্রশ্ন:</h4>
                  <h3 className="card-title" style={{ color: 'var(--accent-primary)', marginBottom: 'var(--spacing-sm)' }}>
                    সৃজনশীল প্রশ্ন ৩ (বাস্তব সমস্যা)
                  </h3>
                  <div className="markdown-body" style={{ whiteSpace: 'pre-wrap', marginBottom: 'var(--spacing-md)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                    {parseText("**উদ্দীপক:** একটি কোম্পানি এমন একটি সিস্টেম চাইছে যেখানে কোনো বছর ইনপুট দিলে সেটি অধিবর্ষ বা লিপ ইয়ার (Leap Year) কি না তা সাথে সাথে বলে দেবে। তারা এই কাজটি করার জন্য একটি ছোট ইউজার ডিফাইন্ড ফাংশন ব্যবহার করতে চায় ।\n\n(ক) চলক (Variable) কী? \n(খ) \"stdio.h\" হেডার ফাইলটির কাজ কী? \n(গ) উদ্দীপকের সমস্যাটির সমাধানের জন্য যৌক্তিক শর্তগুলো (Logical Conditions) ব্যাখ্যা করো। \n(ঘ) উদ্দীপকের লিপ ইয়ার নির্ণয়ের জন্য একটি পূর্ণাঙ্গ সি-প্রোগ্রাম লেখো।")}
                  </div>
                  <div 
                    className="markdown-body" 
                    style={{ 
                      whiteSpace: 'pre-wrap', 
                      padding: 'var(--spacing-md)', 
                      background: 'rgba(16, 185, 129, 0.05)', 
                      borderLeft: '4px solid var(--success)',
                      borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                      fontSize: '0.95rem',
                      lineHeight: '1.6'
                    }}
                  >
                    {parseText("**মডেল উত্তর/নির্দেশিকা:**\n(ক) মেমোরির একটি নামযুক্ত লোকেশন যেখানে ডেটা রাখা হয়।\n(খ) স্ট্যান্ডার্ড ইনপুট-আউটপুট ফাংশন যেমন printf() এবং scanf() পরিচালনা করা ।\n(গ) শর্তসমূহ: বছরটি ৪০০ দিয়ে বিভাজ্য হবে অথবা ৪ দিয়ে বিভাজ্য কিন্তু ১০০ দিয়ে নয় ।\n(ঘ) if-else স্ট্রাকচার ব্যবহার করে লজিক্যালি সঠিক সি-প্রোগ্রাম।")}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {chapter === 'Chapter 5' && (
        <div style={{
          marginTop: 'var(--spacing-xl)',
          padding: 'var(--spacing-xl)',
          background: 'linear-gradient(135deg, rgba(33, 150, 243, 0.12) 0%, rgba(16, 185, 129, 0.08) 100%)',
          border: '2px solid var(--accent-primary)',
          borderRadius: 'var(--radius-xl)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute', top: '-20px', right: '-20px',
            width: '100px', height: '100px',
            background: 'radial-gradient(circle, rgba(33, 150, 243, 0.25) 0%, transparent 70%)',
            borderRadius: '50%',
            pointerEvents: 'none'
          }}></div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-md)' }}>
            <div style={{ fontSize: '2rem', lineHeight: '1', flexShrink: 0, marginTop: '2px' }}>
              {String.fromCodePoint(0x1F4DA)}
            </div>
            <div>
              <h3 style={{
                color: 'var(--accent-primary)',
                fontSize: '1.3rem',
                marginBottom: 'var(--spacing-sm)',
                fontFamily: 'var(--font-primary)',
                letterSpacing: '0.5px',
                textTransform: 'uppercase'
              }}>
                Study Tip — Fifth Chapter
              </h3>
              <p style={{
                color: 'var(--text-primary)',
                fontSize: '1.08rem',
                lineHeight: '1.8',
                fontFamily: 'var(--font-bengali)',
                margin: 0
              }}>
                স্টাডি টিপ: প্রোগ্রামিংয়ে <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>সেমিকোলন (;)</span> এবং <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>ব্র্যাকেটের ({'{ }'})</span> ভুলগুলো শিক্ষার্থীরা সবচেয়ে বেশি করে। তাই খাতায় কোড লেখার সময় এগুলো খুব সতর্কভাবে খেয়াল করতে হবে
              </p>
            </div>
          </div>
        </div>
      )}

      {chapter === 'Chapter 6' && (
        <div style={{ marginTop: 'var(--spacing-lg)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
          {/* Topic 1 Dropdown (Chapter 6) */}
          <div>
            <div 
              className="suggestion-card" 
              onClick={() => setTopicCh6Expanded(!topicCh6Expanded)}
              style={{ 
                cursor: 'pointer', 
                background: 'linear-gradient(145deg, #0f2040 0%, #0a1628 100%)',
                borderBottomLeftRadius: topicCh6Expanded ? '0' : 'var(--radius-lg)',
                borderBottomRightRadius: topicCh6Expanded ? '0' : 'var(--radius-lg)',
                marginBottom: 0
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', margin: 0 }}>
                    টপিক: কী ফিল্ড ও রিলেশনশিপ
                  </h3>
                </div>
                <div style={{ transition: 'transform 0.3s', transform: topicCh6Expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>
            </div>

            {/* Expanded Content 1 (Chapter 6) */}
            {topicCh6Expanded && (
              <div className="glass-panel" style={{ 
                borderTopLeftRadius: '0', 
                borderTopRightRadius: '0',
                borderTop: 'none',
                animation: 'fadeInUp 0.3s ease both' 
              }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                  ডেটাবেসের টেবিলগুলোর মধ্যে সংযোগ স্থাপন করা এবং ডেটার অখণ্ডতা রক্ষা করা এই অধ্যায়ের মূল লক্ষ্য ।
                </p>

                {/* Nested Question */}
                <div style={{ background: 'var(--bg-secondary)', padding: 'var(--spacing-lg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                  <h4 style={{ color: 'var(--success)', marginBottom: 'var(--spacing-md)', fontSize: '1.2rem' }}>এই টপিকের বোর্ড প্রশ্ন:</h4>
                  <h3 className="card-title" style={{ color: 'var(--accent-primary)', marginBottom: 'var(--spacing-sm)' }}>
                    সৃজনশীল প্রশ্ন ১ (টেবিল অ্যানালাইসিস)
                  </h3>
                  <div className="markdown-body" style={{ whiteSpace: 'pre-wrap', marginBottom: 'var(--spacing-md)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                    {parseText("**উদ্দীপক:** একটি কলেজের ডেটাবেসে দুটি টেবিল আছে:\nটেবিল-এ (Students): Roll, Name, Dept_ID\nটেবিল-বি (Departments): Dept_ID, Dept_Name, HOD\n\n(ক) প্রাইমারি কী (Primary Key) কী? \n(খ) \"ফরেন কী টেবিলগুলোর মধ্যে সম্পর্ক তৈরি করে\" — ব্যাখ্যা করো। \n(গ) উদ্দীপকের টেবিল দুটির মধ্যে কোন ধরনের রিলেশন সম্ভব? বর্ণনা করো। \n(ঘ) কেন একটি ডেটাবেসে নরমালাইজেশন (Normalization) করা জরুরি? উদ্দীপকের আলোকে বুঝিয়ে বলো।")}
                  </div>
                  <div 
                    className="markdown-body" 
                    style={{ 
                      whiteSpace: 'pre-wrap', 
                      padding: 'var(--spacing-md)', 
                      background: 'rgba(16, 185, 129, 0.05)', 
                      borderLeft: '4px solid var(--success)',
                      borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                      fontSize: '0.95rem',
                      lineHeight: '1.6'
                    }}
                  >
                    {parseText("**মডেল উত্তর/রুব্রিক নির্দেশিকা:**\n(ক) এমন একটি ফিল্ড যা প্রতিটি রেকর্ডকে অদ্বিতীয়ভাবে শনাক্ত করে ।\n(খ) এক টেবিলের প্রাইমারি কী অন্য টেবিলে ব্যবহৃত হয়ে ডেটার মধ্যে সংযোগ ঘটায় ।\n(গ) মেনি-টু-ওয়ান (Many-to-One): অনেক ছাত্র একটি ডিপার্টমেন্টের অধীনে থাকতে পারে ।\n(ঘ) ডেটার পুনরাবৃত্তি কমানো এবং মেমোরি সাশ্রয় করার গুরুত্ব বিশ্লেষণ।")}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Topic 2 Dropdown (Chapter 6) */}
          <div>
            <div 
              className="suggestion-card" 
              onClick={() => setTopic2Ch6Expanded(!topic2Ch6Expanded)}
              style={{ 
                cursor: 'pointer', 
                background: 'linear-gradient(145deg, #0f2040 0%, #0a1628 100%)',
                borderBottomLeftRadius: topic2Ch6Expanded ? '0' : 'var(--radius-lg)',
                borderBottomRightRadius: topic2Ch6Expanded ? '0' : 'var(--radius-lg)',
                marginBottom: 0
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', margin: 0 }}>
                    টপিক: এসকিউএল (SQL - Structured Query Language)
                  </h3>
                </div>
                <div style={{ transition: 'transform 0.3s', transform: topic2Ch6Expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>
            </div>

            {/* Expanded Content 2 (Chapter 6) */}
            {topic2Ch6Expanded && (
              <div className="glass-panel" style={{ 
                borderTopLeftRadius: '0', 
                borderTopRightRadius: '0',
                borderTop: 'none',
                animation: 'fadeInUp 0.3s ease both' 
              }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                  ডেটাবেস থেকে তথ্য অনুসন্ধান ও পরিবর্তনের জন্য এসকিউএল সবচেয়ে শক্তিশালী টুল ।
                </p>

                {/* Nested Question */}
                <div style={{ background: 'var(--bg-secondary)', padding: 'var(--spacing-lg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                  <h4 style={{ color: 'var(--success)', marginBottom: 'var(--spacing-md)', fontSize: '1.2rem' }}>এই টপিকের বোর্ড প্রশ্ন:</h4>
                  <h3 className="card-title" style={{ color: 'var(--accent-primary)', marginBottom: 'var(--spacing-sm)' }}>
                    সৃজনশীল প্রশ্ন ২ (কুয়েরি ও ডেটা ম্যানিপুলেশন)
                  </h3>
                  <div className="markdown-body" style={{ whiteSpace: 'pre-wrap', marginBottom: 'var(--spacing-md)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                    {parseText("**উদ্দীপক:** একটি হাসপাতালের ডেটাবেসে 'Patients' নামে একটি টেবিল আছে। টেবিলের কলামগুলো হলো: P_ID, Name, Disease, Doctor_Name, Bill ।\n\n(ক) ডিএমএল (DML) এর পূর্ণরূপ কী? \n(খ) \"ইন্ডেক্সিং কেন করা হয়?\" — ব্যাখ্যা করো। \n(গ) যারা 'Heart' রোগে আক্রান্ত তাদের নাম ও বিল প্রদর্শনের জন্য SQL কমান্ড লেখো। \n(ঘ) নতুন একজন রোগীর তথ্য ইনসার্ট করার এবং ৪০০০০ টাকার বেশি বিল যাদের তাদের তথ্য ডিলিট করার জন্য SQL কমান্ড দেখাও।")}
                  </div>
                  <div 
                    className="markdown-body" 
                    style={{ 
                      whiteSpace: 'pre-wrap', 
                      padding: 'var(--spacing-md)', 
                      background: 'rgba(16, 185, 129, 0.05)', 
                      borderLeft: '4px solid var(--success)',
                      borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                      fontSize: '0.95rem',
                      lineHeight: '1.6'
                    }}
                  >
                    {parseText("**মডেল উত্তর/রুব্রিক নির্দেশিকা:**\n(ক) Data Manipulation Language ।\n(খ) ডেটাবেস থেকে দ্রুত তথ্য খুঁজে বের করার জন্য সূচি বা ইনডেক্স তৈরি করা ।\n(গ) SELECT Name, Bill FROM Patients WHERE Disease = 'Heart'; \n(ঘ) INSERT INTO এবং DELETE FROM... WHERE Bill > 40000; কমান্ডের সঠিক গঠন।")}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Topic 3 Dropdown (Chapter 6) */}
          <div>
            <div 
              className="suggestion-card" 
              onClick={() => setTopic3Ch6Expanded(!topic3Ch6Expanded)}
              style={{ 
                cursor: 'pointer', 
                background: 'linear-gradient(145deg, #0f2040 0%, #0a1628 100%)',
                borderBottomLeftRadius: topic3Ch6Expanded ? '0' : 'var(--radius-lg)',
                borderBottomRightRadius: topic3Ch6Expanded ? '0' : 'var(--radius-lg)',
                marginBottom: 0
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', margin: 0 }}>
                    টপিক: ডেটা সিকিউরিটি ও এনক্রিপশন
                  </h3>
                </div>
                <div style={{ transition: 'transform 0.3s', transform: topic3Ch6Expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>
            </div>

            {/* Expanded Content 3 (Chapter 6) */}
            {topic3Ch6Expanded && (
              <div className="glass-panel" style={{ 
                borderTopLeftRadius: '0', 
                borderTopRightRadius: '0',
                borderTop: 'none',
                animation: 'fadeInUp 0.3s ease both' 
              }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                  ডেটাবেসের নিরাপত্তা নিয়ে প্রশ্নগুলো এখানে আলোচনা করা হয়েছে।
                </p>

                {/* Nested Question */}
                <div style={{ background: 'var(--bg-secondary)', padding: 'var(--spacing-lg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                  <h4 style={{ color: 'var(--success)', marginBottom: 'var(--spacing-md)', fontSize: '1.2rem' }}>এই টপিকের বোর্ড প্রশ্ন:</h4>
                  <h3 className="card-title" style={{ color: 'var(--accent-primary)', marginBottom: 'var(--spacing-sm)' }}>
                    সৃজনশীল প্রশ্ন ৩ (নিরাপত্তা ও নৈতিকতা)
                  </h3>
                  <div className="markdown-body" style={{ whiteSpace: 'pre-wrap', marginBottom: 'var(--spacing-md)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                    {parseText("**উদ্দীপক:** একটি ব্যাংক তাদের ডেটাবেসের নিরাপত্তা নিশ্চিত করতে আধুনিক ব্যবস্থা গ্রহণ করেছে। তাদের তথ্যগুলো এমনভাবে সাজানো যে পাসওয়ার্ড ছাড়া কেউ সেগুলো পড়তে পারে না। এমনকি ডেটা ট্রান্সফার করার সময় সেগুলো হিজিবিজি কোডে রূপান্তরিত হয় ।\n\n(ক) ক্রিপ্টোগ্রাফি কী? \n(খ) \"ডেটাবেস প্রশাসকের (DBA) কাজ কী?\" — বুঝিয়ে বলো। \n(গ) উদ্দীপকের ব্যাংকের তথ্য সুরক্ষায় কোন প্রযুক্তি ব্যবহৃত হয়েছে? ব্যাখ্যা করো। \n(ঘ) বর্তমান ডিজিটাল যুগে ডেটা প্রাইভেসি বা তথ্যের গোপনীয়তা রক্ষার গুরুত্ব বিশ্লেষণ করো।")}
                  </div>
                  <div 
                    className="markdown-body" 
                    style={{ 
                      whiteSpace: 'pre-wrap', 
                      padding: 'var(--spacing-md)', 
                      background: 'rgba(16, 185, 129, 0.05)', 
                      borderLeft: '4px solid var(--success)',
                      borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                      fontSize: '0.95rem',
                      lineHeight: '1.6'
                    }}
                  >
                    {parseText("**মডেল উত্তর/রুব্রিক নির্দেশিকা:**\n(ক) তথ্যকে গোপন সংকেতে রূপান্তর করে আদান-প্রদানের বিজ্ঞান ।\n(খ) ডেটাবেস ডিজাইন, নিরাপত্তা নিশ্চিতকরণ এবং ব্যাকআপ ও রিকভারি পরিচালনা করা ।\n(গ) এনক্রিপশন (Encryption) ও ডিক্রিপশন (Decryption) এর প্রক্রিয়া বর্ণনা ।\n(ঘ) সাইবার অপরাধ প্রতিরোধ, ব্যক্তিগত তথ্যের সুরক্ষা এবং জাতীয় নিরাপত্তার প্রেক্ষাপটে আলোচনা।")}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {chapter === 'Chapter 6' && (
        <div style={{
          marginTop: 'var(--spacing-xl)',
          padding: 'var(--spacing-xl)',
          background: 'linear-gradient(135deg, rgba(33, 150, 243, 0.12) 0%, rgba(16, 185, 129, 0.08) 100%)',
          border: '2px solid var(--accent-primary)',
          borderRadius: 'var(--radius-xl)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute', top: '-20px', right: '-20px',
            width: '100px', height: '100px',
            background: 'radial-gradient(circle, rgba(33, 150, 243, 0.25) 0%, transparent 70%)',
            borderRadius: '50%',
            pointerEvents: 'none'
          }}></div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-md)' }}>
            <div style={{ fontSize: '2rem', lineHeight: '1', flexShrink: 0, marginTop: '2px' }}>
              {String.fromCodePoint(0x1F4DA)}
            </div>
            <div>
              <h3 style={{
                color: 'var(--accent-primary)',
                fontSize: '1.3rem',
                marginBottom: 'var(--spacing-sm)',
                fontFamily: 'var(--font-primary)',
                letterSpacing: '0.5px',
                textTransform: 'uppercase'
              }}>
                Study Tip — Sixth Chapter
              </h3>
              <p style={{
                color: 'var(--text-primary)',
                fontSize: '1.08rem',
                lineHeight: '1.8',
                fontFamily: 'var(--font-bengali)',
                margin: 0
              }}>
                স্টাডি টিপ: <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>SQL কমান্ডগুলো বড় হাতের অক্ষরে লিখলে</span> ভালো দেখায়। টেবিল রিলেশনশিপের ক্ষেত্রে অ্যারো (Arrow) চিহ্ন দিয়ে <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>প্রাইমারি ও ফরেন কী-র সম্পর্ক</span> দেখানো বাধ্যতামূলক ।
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Hide standard listing for specific chapters */}
      {(chapter !== 'Chapter 1' && chapter !== 'Chapter 2' && chapter !== 'Chapter 3' && chapter !== 'Chapter 4' && chapter !== 'Chapter 5' && chapter !== 'Chapter 6') && (
        <div className="suggestions-area" style={{ marginTop: 'var(--spacing-xl)' }}>
          <h3 style={{ color: 'var(--text-primary)', marginBottom: 'var(--spacing-lg)', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>
            অন্যান্য প্রশ্নসমূহ
          </h3>
          {loading ? (
            <div className="loading-spinner"></div>
          ) : otherQuestions.length === 0 ? (
            <div className="empty-state glass-panel">
              <h3>কোন প্রশ্ন পাওয়া যায়নি</h3>
              <p>এই অধ্যায়ের জন্য অন্যান্য কোনো সৃজনশীল প্রশ্ন সংরক্ষণ করা নেই।</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xl)' }}>
              {otherQuestions.map(q => (
                <div key={q.id} className="suggestion-card" style={{ cursor: 'default' }}>
                  <h3 className="card-title" style={{ color: 'var(--accent-primary)', marginBottom: 'var(--spacing-sm)' }}>
                    {q.title}
                  </h3>
                  <div className="markdown-body" style={{ whiteSpace: 'pre-wrap', marginBottom: 'var(--spacing-md)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                    {parseText(q.content)}
                  </div>
                  <div 
                    className="markdown-body" 
                    style={{ 
                      whiteSpace: 'pre-wrap', 
                      padding: 'var(--spacing-lg)', 
                      background: 'rgba(16, 185, 129, 0.05)', 
                      borderLeft: '4px solid var(--success)',
                      borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                      fontSize: '1rem',
                      lineHeight: '1.6'
                    }}
                  >
                    {parseText(q.answer)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default QuestionsPage;
