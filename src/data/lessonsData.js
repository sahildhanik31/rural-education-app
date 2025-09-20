export function getLessons(currentLanguage) {
  return [
    {
      id: 1,
      title: currentLanguage === 'punjabi' ? 'ਕੰਪਿਊਟਰ ਦਾ ਪਰਿਚਯ' : 'Introduction to Computers',
      description: currentLanguage === 'punjabi' ? 'ਕੰਪਿਊਟਰ ਦੇ ਮੁੱਖ ਹਿੱਸੇ ਅਤੇ ਉਹਨਾਂ ਦੇ ਕਾਰਜ' : 'Basic computer parts and their functions',
      duration: '15 min',
      category: 'Digital Literacy',
      level: 'Beginner'
    },
    {
      id: 2,
      title: currentLanguage === 'punjabi' ? 'ਇੰਟਰਨੈੱਟ ਦੀ ਸੁਰੱਖਿਆ' : 'Internet Safety',
      description: currentLanguage === 'punjabi' ? 'ਔਨਲਾਈਨ ਸੁਰੱਖਿਆ ਦੇ ਮੁੱਖ ਨਿਯਮ' : 'Essential rules for online safety',
      duration: '20 min',
      category: 'Digital Literacy',
      level: 'Beginner'
    },
    {
      id: 3,
      title: currentLanguage === 'punjabi' ? 'ਗਣਿਤ - ਜੋੜ ਘਟਾਓ' : 'Math - Addition & Subtraction',
      description: currentLanguage === 'punjabi' ? 'ਬੁਨਿਆਦੀ ਗਣਿਤ ਦੇ ਅਮਲ' : 'Basic mathematical operations',
      duration: '25 min',
      category: 'Mathematics',
      level: 'Beginner'
    },
    {
      id: 4,
      title: currentLanguage === 'punjabi' ? 'ਅੰਗਰੇਜ਼ੀ ਅੱਖਰ' : 'English Alphabet',
      description: currentLanguage === 'punjabi' ? 'ਅੰਗਰੇਜ਼ੀ ਵਰਣਮਾਲਾ ਸਿੱਖੋ' : 'Learn the English alphabet',
      duration: '18 min',
      category: 'Language',
      level: 'Beginner'
    }
  ];
}