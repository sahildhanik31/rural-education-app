import React, { useState } from 'react';

function Lessons(props) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All Subjects');
  const [selectedGrade, setSelectedGrade] = useState('Grade 6');

  // Bilingual subject mapping
  const getSubjectTranslation = (subject, language) => {
    const translations = {
      'All Subjects': language === 'punjabi' ? 'ਸਾਰੇ ਵਿਸ਼ੇ' : 'All Subjects',
      'Mathematics': language === 'punjabi' ? 'ਗਣਿਤ' : 'Mathematics',
      'Science': language === 'punjabi' ? 'ਵਿਗਿਆਨ' : 'Science',
      'English': language === 'punjabi' ? 'ਅੰਗਰੇਜ਼ੀ' : 'English',
      'Hindi': language === 'punjabi' ? 'ਹਿੰਦੀ' : 'Hindi',
      'Social Studies': language === 'punjabi' ? 'ਸਮਾਜਿਕ ਅਧਿਐਨ' : 'Social Studies',
      'Computer Science': language === 'punjabi' ? 'ਕੰਪਿਊਟਰ ਸਾਇੰਸ' : 'Computer Science',
      'Art & Craft': language === 'punjabi' ? 'ਕਲਾ ਅਤੇ ਸ਼ਿਲਪ' : 'Art & Craft',
      'Physical Education': language === 'punjabi' ? 'ਸਰੀਰਕ ਸਿੱਖਿਆ' : 'Physical Education',
      'Sanskrit': language === 'punjabi' ? 'ਸੰਸਕ੍ਰਿਤ' : 'Sanskrit',
      'Environmental Studies': language === 'punjabi' ? 'ਵਾਤਾਵਰਣ ਅਧਿਐਨ' : 'Environmental Studies',
      'Physics': language === 'punjabi' ? 'ਭੌਤਿਕ ਵਿਗਿਆਨ' : 'Physics',
      'Chemistry': language === 'punjabi' ? 'ਰਸਾਇਣ ਵਿਗਿਆਨ' : 'Chemistry',
      'Biology': language === 'punjabi' ? 'ਜੀਵ ਵਿਗਿਆਨ' : 'Biology',
      'Economics': language === 'punjabi' ? 'ਅਰਥ ਸ਼ਾਸਤਰ' : 'Economics',
      'Accountancy': language === 'punjabi' ? 'ਲੇਖਾ ਵਿਗਿਆਨ' : 'Accountancy',
      'Business Studies': language === 'punjabi' ? 'ਵਪਾਰਿਕ ਅਧਿਐਨ' : 'Business Studies',
      'Geography': language === 'punjabi' ? 'ਭੂਗੋਲ' : 'Geography',
      'History': language === 'punjabi' ? 'ਇਤਿਹਾਸ' : 'History',
      'Civics': language === 'punjabi' ? 'ਨਾਗਰਿਕ ਸ਼ਾਸਤਰ' : 'Civics'
    };
    return translations[subject] || subject;
  };

  // Improved Grade-wise subject mapping with realistic curriculum
  const gradeSubjects = {
    'Grade 6': [
      'All Subjects', 
      'Mathematics', 
      'Science', 
      'English', 
      'Hindi', 
      'Social Studies', 
      'Computer Science', 
      'Art & Craft', 
      'Physical Education'
    ],
    'Grade 7': [
      'All Subjects', 
      'Mathematics', 
      'Science', 
      'English', 
      'Hindi', 
      'Social Studies', 
      'Computer Science', 
      'Sanskrit', 
      'Art & Craft', 
      'Physical Education'
    ],
    'Grade 8': [
      'All Subjects', 
      'Mathematics', 
      'Science', 
      'English', 
      'Hindi', 
      'Social Studies', 
      'Computer Science', 
      'Sanskrit', 
      'Environmental Studies', 
      'Art & Craft', 
      'Physical Education'
    ],
    'Grade 9': [
      'All Subjects', 
      'Mathematics', 
      'Physics', 
      'Chemistry', 
      'Biology', 
      'English', 
      'Hindi', 
      'History', 
      'Geography', 
      'Civics', 
      'Computer Science', 
      'Economics', 
      'Physical Education'
    ],
    'Grade 10': [
      'All Subjects', 
      'Mathematics', 
      'Physics', 
      'Chemistry', 
      'Biology', 
      'English', 
      'Hindi', 
      'History', 
      'Geography', 
      'Civics', 
      'Computer Science', 
      'Economics', 
      'Sanskrit', 
      'Physical Education'
    ]
  };

  const grades = ['Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10'];

  // Get subjects for selected grade
  const getSubjectsForGrade = (grade) => {
    return gradeSubjects[grade] || gradeSubjects['Grade 6'];
  };

  // Handle grade change and reset subject
  const handleGradeChange = (newGrade) => {
    setSelectedGrade(newGrade);
    setSelectedSubject('All Subjects');
  };

  // Handle language change - reset subject to avoid mismatch
  React.useEffect(() => {
    setSelectedSubject('All Subjects');
  }, [props.currentLanguage]);

  // Enhanced lessons data with more variety per grade
  const enhancedLessons = [
    // Grade 6 Lessons
    {
      id: 1,
      title: props.currentLanguage === 'punjabi' ? 'ਕੰਪਿਊਟਰ ਦਾ ਪਰਿਚਯ' : 'Introduction to Computers',
      description: props.currentLanguage === 'punjabi' ? 'ਬੁਨਿਆਦੀ ਕੰਪਿਊਟਰ ਭਾਗ ਅਤੇ ਕਾਰਜ' : 'Basic computer parts and their functions',
      duration: '30 min',
      category: 'Computer Science',
      level: props.currentLanguage === 'punjabi' ? 'ਸ਼ੁਰੂਆਤੀ' : 'Beginner',
      grade: 'Grade 6'
    },
    {
      id: 2,
      title: props.currentLanguage === 'punjabi' ? 'ਬੁਨਿਆਦੀ ਜੋੜ ਅਤੇ ਘਟਾਓ' : 'Basic Addition and Subtraction',
      description: props.currentLanguage === 'punjabi' ? 'ਪੂਰਨ ਸੰਖਿਆਵਾਂ ਨਾਲ ਮੁਢਲੇ ਅੰਕਗਣਿਤ' : 'Fundamental arithmetic operations with whole numbers',
      duration: '25 min',
      category: 'Mathematics',
      level: props.currentLanguage === 'punjabi' ? 'ਸ਼ੁਰੂਆਤੀ' : 'Beginner',
      grade: 'Grade 6'
    },
    {
      id: 3,
      title: props.currentLanguage === 'punjabi' ? 'ਸਾਡੇ ਆਲੇ ਦੁਆਲੇ ਦੇ ਪੌਧੇ' : 'Plants Around Us',
      description: props.currentLanguage === 'punjabi' ? 'ਵੱਖ-ਵੱਖ ਕਿਸਮ ਦੇ ਪੌਧੇ ਅਤੇ ਉਨ੍ਹਾਂ ਦੇ ਹਿੱਸੇ' : 'Different types of plants and their parts',
      duration: '35 min',
      category: 'Science',
      level: props.currentLanguage === 'punjabi' ? 'ਸ਼ੁਰੂਆਤੀ' : 'Beginner',
      grade: 'Grade 6'
    },
    {
      id: 4,
      title: props.currentLanguage === 'punjabi' ? 'ਅੰਗਰੇਜ਼ੀ ਵਰਣਮਾਲਾ' : 'English Alphabets',
      description: props.currentLanguage === 'punjabi' ? 'ਵਰਣਮਾਲਾ ਅਤੇ ਸਰਲ ਸ਼ਬਦ' : 'Learning alphabets and simple words',
      duration: '20 min',
      category: 'English',
      level: props.currentLanguage === 'punjabi' ? 'ਸ਼ੁਰੂਆਤੀ' : 'Beginner',
      grade: 'Grade 6'
    },
    {
      id: 5,
      title: props.currentLanguage === 'punjabi' ? 'ਸਾਡਾ ਦੇਸ਼ ਭਾਰਤ' : 'Our Country India',
      description: props.currentLanguage === 'punjabi' ? 'ਭਾਰਤ ਦੇ ਰਾਜ ਅਤੇ ਰਾਜਧਾਨੀਆਂ' : 'States and capitals of India',
      duration: '40 min',
      category: 'Social Studies',
      level: props.currentLanguage === 'punjabi' ? 'ਸ਼ੁਰੂਆਤੀ' : 'Beginner',
      grade: 'Grade 6'
    },

    // Grade 7 Lessons
    {
      id: 6,
      title: props.currentLanguage === 'punjabi' ? 'ਭਿੰਨ ਅਤੇ ਦਸ਼ਮਲਵ' : 'Fractions and Decimals',
      description: props.currentLanguage === 'punjabi' ? 'ਭਿੰਨ ਅਤੇ ਦਸ਼ਮਲਵ ਸਿੱਖਣਾ' : 'Understanding fractions and decimals',
      duration: '35 min',
      category: 'Mathematics',
      level: props.currentLanguage === 'punjabi' ? 'ਮੱਧਮ' : 'Intermediate',
      grade: 'Grade 7'
    },
    {
      id: 7,
      title: props.currentLanguage === 'punjabi' ? 'ਅਮਲ ਅਤੇ ਪ੍ਰਤੀਅਮਲ' : 'Acids and Bases',
      description: props.currentLanguage === 'punjabi' ? 'ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਵਿੱਚ ਅਮਲ ਅਤੇ ਪ੍ਰਤੀਅਮਲ' : 'Acids and bases in daily life',
      duration: '40 min',
      category: 'Science',
      level: props.currentLanguage === 'punjabi' ? 'ਮੱਧਮ' : 'Intermediate',
      grade: 'Grade 7'
    },
    {
      id: 8,
      title: props.currentLanguage === 'punjabi' ? 'ਸੰਸਕ੍ਰਿਤ ਮੰਤਰ' : 'Sanskrit Mantras',
      description: props.currentLanguage === 'punjabi' ? 'ਮੁਢਲੇ ਸੰਸਕ੍ਰਿਤ ਮੰਤਰ ਅਤੇ ਸ਼ਲੋਕ' : 'Basic Sanskrit mantras and shlokas',
      duration: '30 min',
      category: 'Sanskrit',
      level: props.currentLanguage === 'punjabi' ? 'ਸ਼ੁਰੂਆਤੀ' : 'Beginner',
      grade: 'Grade 7'
    },
    {
      id: 9,
      title: props.currentLanguage === 'punjabi' ? 'ਕੰਪਿਊਟਰ ਸੌਫਟਵੇਅਰ' : 'Computer Software',
      description: props.currentLanguage === 'punjabi' ? 'ਵੱਖ-ਵੱਖ ਸੌਫਟਵੇਅਰ ਅਤੇ ਉਨ੍ਹਾਂ ਦੇ ਉਪਯੋਗ' : 'Different software and their uses',
      duration: '45 min',
      category: 'Computer Science',
      level: props.currentLanguage === 'punjabi' ? 'ਮੱਧਮ' : 'Intermediate',
      grade: 'Grade 7'
    },
    {
      id: 10,
      title: props.currentLanguage === 'punjabi' ? 'ਮੱਧਕਾਲੀਨ ਇਤਿਹਾਸ' : 'Medieval History',
      description: props.currentLanguage === 'punjabi' ? 'ਮੱਧਕਾਲੀਨ ਭਾਰਤ ਦਾ ਇਤਿਹਾਸ' : 'History of medieval India',
      duration: '50 min',
      category: 'Social Studies',
      level: props.currentLanguage === 'punjabi' ? 'ਮੱਧਮ' : 'Intermediate',
      grade: 'Grade 7'
    },

    // Grade 8 Lessons
    {
      id: 11,
      title: props.currentLanguage === 'punjabi' ? 'ਬੀਜਗਣਿਤ ਸਮੀਕਰਨ' : 'Algebraic Expressions',
      description: props.currentLanguage === 'punjabi' ? 'ਬੀਜਗਣਿਤ ਦਾ ਪਰਿਚਯ' : 'Introduction to algebra',
      duration: '45 min',
      category: 'Mathematics',
      level: props.currentLanguage === 'punjabi' ? 'ਮੱਧਮ' : 'Intermediate',
      grade: 'Grade 8'
    },
    {
      id: 12,
      title: props.currentLanguage === 'punjabi' ? 'ਪ੍ਰਕਾਸ਼ ਦੀ ਕਿਰਨ' : 'Light Rays',
      description: props.currentLanguage === 'punjabi' ? 'ਪ੍ਰਕਾਸ਼ ਦਾ ਪ੍ਰਤੀਬਿੰਬ ਅਤੇ ਅਪਵਰਤਨ' : 'Reflection and refraction of light',
      duration: '40 min',
      category: 'Science',
      level: props.currentLanguage === 'punjabi' ? 'ਮੱਧਮ' : 'Intermediate',
      grade: 'Grade 8'
    },
    {
      id: 13,
      title: props.currentLanguage === 'punjabi' ? 'ਵਾਤਾਵਰਣ ਸੁਰੱਖਿਆ' : 'Environmental Protection',
      description: props.currentLanguage === 'punjabi' ? 'ਵਾਤਾਵਰਣ ਦੀ ਸੁਰੱਖਿਆ ਅਤੇ ਸੰਭਾਲ' : 'Environmental protection and conservation',
      duration: '35 min',
      category: 'Environmental Studies',
      level: props.currentLanguage === 'punjabi' ? 'ਮੱਧਮ' : 'Intermediate',
      grade: 'Grade 8'
    },
    {
      id: 14,
      title: props.currentLanguage === 'punjabi' ? 'ਇੰਟਰਨੈਟ ਦੀ ਦੁਨੀਆਂ' : 'World of Internet',
      description: props.currentLanguage === 'punjabi' ? 'ਇੰਟਰਨੈਟ ਅਤੇ ਵੈਬ ਬ੍ਰਾਊਜ਼ਿੰਗ' : 'Internet and web browsing basics',
      duration: '50 min',
      category: 'Computer Science',
      level: props.currentLanguage === 'punjabi' ? 'ਮੱਧਮ' : 'Intermediate',
      grade: 'Grade 8'
    },
    {
      id: 15,
      title: props.currentLanguage === 'punjabi' ? 'ਅੰਗਰੇਜ਼ੀ ਵਿਆਕਰਣ' : 'English Grammar',
      description: props.currentLanguage === 'punjabi' ? 'ਵਿਆਕਰਣ ਦੇ ਮੁਢਲੇ ਨਿਯਮ' : 'Basic grammar rules and usage',
      duration: '40 min',
      category: 'English',
      level: props.currentLanguage === 'punjabi' ? 'ਮੱਧਮ' : 'Intermediate',
      grade: 'Grade 8'
    },

    // Grade 9 Lessons
    {
      id: 16,
      title: props.currentLanguage === 'punjabi' ? 'ਗਤੀ ਦੇ ਨਿਯਮ' : 'Laws of Motion',
      description: props.currentLanguage === 'punjabi' ? 'ਨਿਊਟਨ ਦੇ ਗਤੀ ਦੇ ਨਿਯਮ' : 'Newton\'s laws of motion',
      duration: '45 min',
      category: 'Physics',
      level: props.currentLanguage === 'punjabi' ? 'ਉੱਚ' : 'Advanced',
      grade: 'Grade 9'
    },
    {
      id: 17,
      title: props.currentLanguage === 'punjabi' ? 'ਰਸਾਇਣਕ ਪ੍ਰਤੀਕਰਿਆ' : 'Chemical Reactions',
      description: props.currentLanguage === 'punjabi' ? 'ਰਸਾਇਣਕ ਬੰਧਨ ਅਤੇ ਪ੍ਰਤੀਕਰਿਆਵਾਂ' : 'Chemical bonding and reactions',
      duration: '50 min',
      category: 'Chemistry',
      level: props.currentLanguage === 'punjabi' ? 'ਉੱਚ' : 'Advanced',
      grade: 'Grade 9'
    },
    {
      id: 18,
      title: props.currentLanguage === 'punjabi' ? 'ਜੀਵ ਕੋਸ਼' : 'Cell Biology',
      description: props.currentLanguage === 'punjabi' ? 'ਕੋਸ਼ ਦੇ ਭਾਗ ਅਤੇ ਕਾਰਜ' : 'Cell structure and functions',
      duration: '45 min',
      category: 'Biology',
      level: props.currentLanguage === 'punjabi' ? 'ਉੱਚ' : 'Advanced',
      grade: 'Grade 9'
    },
    {
      id: 19,
      title: props.currentLanguage === 'punjabi' ? 'ਭਾਰਤੀ ਭੂਗੋਲ' : 'Indian Geography',
      description: props.currentLanguage === 'punjabi' ? 'ਭਾਰਤ ਦੇ ਭੌਤਿਕ ਭਾਗ' : 'Physical features of India',
      duration: '40 min',
      category: 'Geography',
      level: props.currentLanguage === 'punjabi' ? 'ਮੱਧਮ' : 'Intermediate',
      grade: 'Grade 9'
    },
    {
      id: 20,
      title: props.currentLanguage === 'punjabi' ? 'ਆਜ਼ਾਦੀ ਦਾ ਸੰਘਰਸ਼' : 'Freedom Struggle',
      description: props.currentLanguage === 'punjabi' ? 'ਭਾਰਤ ਦੀ ਆਜ਼ਾਦੀ ਦਾ ਇਤਿਹਾਸ' : 'History of India\'s independence',
      duration: '55 min',
      category: 'History',
      level: props.currentLanguage === 'punjabi' ? 'ਉੱਚ' : 'Advanced',
      grade: 'Grade 9'
    },

    // Grade 10 Lessons
    {
      id: 21,
      title: props.currentLanguage === 'punjabi' ? 'ਪ੍ਰਕਾਸ਼ ਪ੍ਰਤੀਬਿੰਬ' : 'Light Reflection',
      description: props.currentLanguage === 'punjabi' ? 'ਪ੍ਰਕਾਸ਼ ਪ੍ਰਤੀਬਿੰਬ ਅਤੇ ਅਪਵਰਤਨ' : 'Light reflection and refraction',
      duration: '50 min',
      category: 'Physics',
      level: props.currentLanguage === 'punjabi' ? 'ਉੱਚ' : 'Advanced',
      grade: 'Grade 10'
    },
    {
      id: 22,
      title: props.currentLanguage === 'punjabi' ? 'ਕਾਰਬਨ ਯੌਗਿਕ' : 'Carbon Compounds',
      description: props.currentLanguage === 'punjabi' ? 'ਕਾਰਬਨ ਦੇ ਯੌਗਿਕ ਅਤੇ ਬੰਧਨ' : 'Carbon compounds and bonding',
      duration: '55 min',
      category: 'Chemistry',
      level: props.currentLanguage === 'punjabi' ? 'ਉੱਚ' : 'Advanced',
      grade: 'Grade 10'
    },
    {
      id: 23,
      title: props.currentLanguage === 'punjabi' ? 'ਜੈਵਿਕ ਪ੍ਰਕਿਰਿਆ' : 'Life Processes',
      description: props.currentLanguage === 'punjabi' ? 'ਸਾਹ, ਪਚਨ ਅਤੇ ਪਰਿਵਹਨ' : 'Respiration, digestion and transportation',
      duration: '50 min',
      category: 'Biology',
      level: props.currentLanguage === 'punjabi' ? 'ਉੱਚ' : 'Advanced',
      grade: 'Grade 10'
    },
    {
      id: 24,
      title: props.currentLanguage === 'punjabi' ? 'ਲੋਕਤੰਤਰ ਦੇ ਫਲਸਫੇ' : 'Democratic Politics',
      description: props.currentLanguage === 'punjabi' ? 'ਲੋਕਤੰਤਰ ਅਤੇ ਸਿਆਸਤ' : 'Democracy and political systems',
      duration: '45 min',
      category: 'Civics',
      level: props.currentLanguage === 'punjabi' ? 'ਉੱਚ' : 'Advanced',
      grade: 'Grade 10'
    },
    {
      id: 25,
      title: props.currentLanguage === 'punjabi' ? 'ਆਰਥਿਕ ਵਿਕਾਸ' : 'Economic Development',
      description: props.currentLanguage === 'punjabi' ? 'ਭਾਰਤ ਦਾ ਆਰਥਿਕ ਵਿਕਾਸ' : 'Economic development of India',
      duration: '50 min',
      category: 'Economics',
      level: props.currentLanguage === 'punjabi' ? 'ਉੱਚ' : 'Advanced',
      grade: 'Grade 10'
    }
  ];

  // Filter lessons based on selected filters
  const filteredLessons = enhancedLessons.filter(lesson => {
    const matchesSearch = lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         lesson.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = selectedSubject === 'All Subjects' || lesson.category === selectedSubject;
    const matchesGrade = lesson.grade === selectedGrade;
    return matchesSearch && matchesSubject && matchesGrade;
  });

  return (
    <div className="p-6">
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h2 className="text-2xl font-bold" style={{ color: '#1e40af', margin: '0 0 8px 0' }}>
          {props.currentLanguage === 'punjabi' ? 'ਡਿਜੀਟਲ ਸਬਕ' : 'Digital Lessons'}
        </h2>
        <p style={{ color: '#6b7280', margin: '0', fontSize: '16px' }}>
          {props.currentLanguage === 'punjabi' ? 
            'ਇੱਕ ਢੁਕਵਾਂ ਸਬਕ ਚੁਣੋ ਅਤੇ ਸਿੱਖਣਾ ਸ਼ੁਰੂ ਕਰੋ।' : 
            'Choose a suitable lesson and start learning.'}
        </p>
      </div>

      {/* Search and Filters */}
      <div style={{ 
        display: 'flex', 
        gap: '16px', 
        marginBottom: '32px',
        flexWrap: 'wrap',
        alignItems: 'center'
      }}>
        {/* Search Box */}
        <div style={{ flex: '1', minWidth: '300px' }}>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={props.currentLanguage === 'punjabi' ? 'ਸਬਕ ਖੋਜੋ...' : 'Search lessons...'}
            style={{
              width: '100%',
              padding: '12px 16px',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
              fontSize: '14px',
              outline: 'none',
              boxSizing: 'border-box',
              backgroundColor: 'white'
            }}
          />
        </div>

        {/* Grade Filter */}
        <div>
          <select
            value={selectedGrade}
            onChange={(e) => handleGradeChange(e.target.value)}
            style={{
              padding: '12px 16px',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
              fontSize: '14px',
              outline: 'none',
              backgroundColor: 'white',
              cursor: 'pointer',
              minWidth: '120px'
            }}
          >
            {grades.map(grade => (
  <option key={grade} value={grade}>
    {props.currentLanguage === 'punjabi' 
      ? `ਜਮਾਤ ${grade.split(' ')[1]}` 
      : grade}
  </option>
))}

          </select>
        </div>

        {/* Subject Filter */}
        <div>
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            style={{
              padding: '12px 16px',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
              fontSize: '14px',
              outline: 'none',
              backgroundColor: 'white',
              cursor: 'pointer',
              minWidth: '160px'
            }}
          >
            {getSubjectsForGrade(selectedGrade).map(subject => (
              <option key={subject} value={subject}>
                {getSubjectTranslation(subject, props.currentLanguage)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Selected Display */}
      <div style={{ 
        backgroundColor: '#f0f9ff', 
        padding: '12px 16px', 
        borderRadius: '8px', 
        marginBottom: '24px',
        border: '1px solid #bae6fd'
      }}>
        <p style={{ margin: '0', color: '#0369a1', fontSize: '14px', fontWeight: '600' }}>
          {props.currentLanguage === 'punjabi' 
  ? `${getSubjectTranslation(selectedSubject, props.currentLanguage)} ਸਬਕ ਦਿਖਾ ਰਹੇ ਹਾਂ ${selectedGrade.replace('Grade', 'ਜਮਾਤ')} ਲਈ` 
  : `Showing ${selectedSubject} lessons for ${selectedGrade}`
}

          <span style={{ marginLeft: '8px', color: '#0284c7' }}>
            ({filteredLessons.length} {props.currentLanguage === 'punjabi' ? 'ਸਬਕ ਉਪਲਬਧ' : 'lessons available'})
          </span>
        </p>
      </div>

      {/* Lessons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLessons.map(lesson => (
          <div key={lesson.id} className="bg-white rounded-lg shadow p-6" style={{ border: '1px solid #e5e7eb' }}>
            {/* Lesson Header */}
            <div className="flex items-center justify-between mb-4">
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                <span style={{
                  fontSize: '12px',
                  backgroundColor: lesson.category === 'Computer Science' ? '#dbeafe' : 
                                  lesson.category === 'Mathematics' ? '#d1fae5' :
                                  lesson.category === 'English' ? '#fef3c7' :
                                  lesson.category === 'Physics' ? '#fce7f3' :
                                  lesson.category === 'Chemistry' ? '#fef3c7' :
                                  lesson.category === 'Biology' ? '#dcfce7' :
                                  lesson.category === 'History' ? '#fef2f2' :
                                  lesson.category === 'Geography' ? '#f0fdf4' :
                                  lesson.category === 'Civics' ? '#ede9fe' :
                                  lesson.category === 'Economics' ? '#fdf2f8' :
                                  lesson.category === 'Environmental Studies' ? '#ecfdf5' :
                                  lesson.category === 'Sanskrit' ? '#fefce8' :
                                  lesson.category === 'Science' ? '#e0f2fe' : '#f9fafb',
                  color: lesson.category === 'Computer Science' ? '#1e40af' : 
                         lesson.category === 'Mathematics' ? '#065f46' :
                         lesson.category === 'English' ? '#92400e' :
                         lesson.category === 'Physics' ? '#be185d' :
                         lesson.category === 'Chemistry' ? '#92400e' :
                         lesson.category === 'Biology' ? '#166534' :
                         lesson.category === 'History' ? '#991b1b' :
                         lesson.category === 'Geography' ? '#166534' :
                         lesson.category === 'Civics' ? '#6b21a8' :
                         lesson.category === 'Economics' ? '#be185d' :
                         lesson.category === 'Environmental Studies' ? '#065f46' :
                         lesson.category === 'Sanskrit' ? '#a16207' :
                         lesson.category === 'Science' ? '#0891b2' : '#374151',
                  padding: '4px 8px',
                  borderRadius: '12px',
                  fontWeight: '500'
                }}>
                  {getSubjectTranslation(lesson.category, props.currentLanguage)}
                </span>
                <span style={{
                  fontSize: '12px',
                  backgroundColor: '#f3f4f6',
                  color: '#374151',
                  padding: '4px 8px',
                  borderRadius: '12px',
                  fontWeight: '500'
                }}>
                  {props.currentLanguage === 'punjabi' ? lesson.grade.replace('Grade', 'ਜਮਾਤ') : lesson.grade}
                </span>
              </div>
              {props.completedLessons && props.completedLessons.includes(lesson.id) && (
                <span style={{ fontSize: '20px' }}>✅</span>
              )}
            </div>

            {/* Lesson Content */}
            <h3 className="font-semibold mb-2" style={{ fontSize: '18px', color: '#1f2937' }}>
              {lesson.title}
            </h3>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <span style={{ fontSize: '14px', color: '#6b7280' }}>{lesson.duration}</span>
              <span style={{ fontSize: '14px', color: '#6b7280' }}>•</span>
              <span style={{ fontSize: '14px', color: '#6b7280' }}>{lesson.level}</span>
            </div>

            {/* Learning Objectives */}
            <div style={{ marginBottom: '16px' }}>
              <p style={{ fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                {props.currentLanguage === 'punjabi' ? 'ਸਿੱਖਣ ਦੇ ਉਦੇਸ਼:' : 'Learning Objectives:'}
              </p>
              <p style={{ fontSize: '13px', color: '#6b7280', lineHeight: '1.4' }}>
                {lesson.description}
              </p>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <button
                onClick={() => {
                  if (props.setSelectedLesson) props.setSelectedLesson(lesson);
                  if (props.setCurrentView) props.setCurrentView('lesson-detail');
                }}
                style={{
                  flex: '1',
                  backgroundColor: '#2563eb',
                  color: 'white',
                  padding: '10px 16px',
                  borderRadius: '8px',
                  border: 'none',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                {props.currentLanguage === 'punjabi' ? 'ਸ਼ੁਰੂ ਕਰੋ' : 'Start'}
              </button>
              <button
                style={{
                  padding: '10px',
                  backgroundColor: '#f3f4f6',
                  color: '#6b7280',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                ⬇
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredLessons.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>📚</div>
          <p style={{ fontSize: '16px', marginBottom: '8px' }}>
            {props.currentLanguage === 'punjabi' 
  ? `${selectedGrade} ਲਈ ਕੋਈ ਸਬਕ ਨਹੀਂ ਮਿਲਿਆ` 
  : `No lessons found for ${selectedGrade}`
}

          </p>
          <p style={{ fontSize: '14px' }}>
            {props.currentLanguage === 'punjabi' ? 
              'ਕੋਈ ਹੋਰ ਜਮਾਤ ਜਾਂ ਵਿਸ਼ਾ ਚੁਣ ਕੇ ਦੇਖੋ' : 
              'Try selecting a different grade or subject'}
          </p>
        </div>
      )}
    </div>
  );
}

export default Lessons;