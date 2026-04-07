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
                    টপিক ১: সংখ্যা পদ্ধতি ও এ সংক্রান্ত গাণিতিক সমস্যা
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

      {/* Hide standard listing for specific chapters */}
      {(chapter !== 'Chapter 1' && chapter !== 'Chapter 2' && chapter !== 'Chapter 3') && (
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
