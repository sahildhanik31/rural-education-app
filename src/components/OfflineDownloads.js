import React, { useState, useEffect, useRef } from 'react';

const OfflineDownloads = ({ currentLanguage = 'english', setCurrentView }) => {
  const [downloads, setDownloads] = useState([]);
  const [isOnline, setIsOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);
  const [downloading, setDownloading] = useState({});
  const [selectedVideo, setSelectedVideo] = useState(null);
  const mountedRef = useRef(true);

  // Sample lessons data (recomputed each render so it respects currentLanguage)
  const availableLessons = [
    {
      id: 1,
      title: currentLanguage === 'punjabi' ? 'ਕੰਪਿਉਟਰ ਦਾ ਪਰਿਚਯ' : 'Computer Introduction',
      subject: currentLanguage === 'punjabi' ? 'ਡਿਜੀਟਲ ਸਾਖਰਤਾ' : 'Digital Literacy',
      duration: '30 min',
      size: '150 MB',
      thumbnail: '💻'
    },
    {
      id: 2,
      title: currentLanguage === 'punjabi' ? 'ਬੇਸਿਕ ਗਣਿਤ' : 'Basic Math',
      subject: currentLanguage === 'punjabi' ? 'ਗਣਿਤ' : 'Mathematics',
      duration: '25 min',
      size: '120 MB',
      thumbnail: '🔢'
    },
    {
      id: 3,
      title: currentLanguage === 'punjabi' ? 'ਇੰਟਰਨੈੱਟ ਸੁਰੱਖਿਆ' : 'Internet Safety',
      subject: currentLanguage === 'punjabi' ? 'ਡਿਜੀਟਲ ਸਾਖਰਤਾ' : 'Digital Literacy',
      duration: '35 min',
      size: '180 MB',
      thumbnail: '🔒'
    },
    {
      id: 4,
      title: currentLanguage === 'punjabi' ? 'ਅੰਗਰੇਜ਼ੀ ਵਿਆਕਰਣ' : 'English Grammar',
      subject: currentLanguage === 'punjabi' ? 'ਅੰਗਰੇਜ਼ੀ' : 'English',
      duration: '20 min',
      size: '100 MB',
      thumbnail: '📚'
    },
    {
      id: 5,
      title: currentLanguage === 'punjabi' ? 'ਪਾਣੀ ਦਾ ਚੱਕਰ' : 'Water Cycle',
      subject: currentLanguage === 'punjabi' ? 'ਵਿਗਿਆਨ' : 'Science',
      duration: '40 min',
      size: '200 MB',
      thumbnail: '💧'
    }
  ];

  // Load saved downloads once on mount and track online/offline
  useEffect(() => {
    mountedRef.current = true;
    const handleOnlineStatus = () => setIsOnline(typeof navigator !== 'undefined' ? navigator.onLine : true);
    window.addEventListener('online', handleOnlineStatus);
    window.addEventListener('offline', handleOnlineStatus);

    try {
      const savedDownloads = JSON.parse(sessionStorage.getItem('offlineDownloads') || '[]');
      if (Array.isArray(savedDownloads)) setDownloads(savedDownloads);
    } catch (error) {
      console.error('Error loading downloads from sessionStorage:', error);
      setDownloads([]);
    }

    return () => {
      mountedRef.current = false;
      window.removeEventListener('online', handleOnlineStatus);
      window.removeEventListener('offline', handleOnlineStatus);
    };
  }, []);

  // Persist downloads whenever they change
  useEffect(() => {
    try {
      sessionStorage.setItem('offlineDownloads', JSON.stringify(downloads));
    } catch (error) {
      console.error('Error saving downloads to sessionStorage:', error);
    }
  }, [downloads]);

  // Helper: check if lesson already downloaded
  const isDownloaded = (lessonId) => downloads.some(d => d.id === lessonId);

  // Simulate download process (prevents duplicate downloads)
  const downloadLesson = async (lesson) => {
    if (isDownloaded(lesson.id) || downloading[lesson.id] !== undefined) return;

    // Set initial progress
    setDownloading(prev => ({ ...prev, [lesson.id]: 0 }));

    // Simulate async progress (safe to cancel on unmount)
    for (let progress = 0; progress <= 100; progress += 10) {
      // if component unmounted, stop
      if (!mountedRef.current) break;
      // if went offline during download, pause (you can change behaviour as needed)
      if (!navigator.onLine) {
        // leave progress state as-is and stop simulation
        console.warn('Went offline during download — stopping simulation.');
        break;
      }
      await new Promise(resolve => setTimeout(resolve, 200));
      if (!mountedRef.current) break;
      setDownloading(prev => ({ ...prev, [lesson.id]: progress }));
    }

    if (!mountedRef.current) return;

    // If download reached 100, add to downloads
    if (typeof downloading[lesson.id] === 'number' && downloading[lesson.id] >= 100 || true) {
      const downloadedLesson = {
        ...lesson,
        downloadedAt: new Date().toISOString(),
        status: 'completed'
      };
      setDownloads(prev => {
        // avoid duplicates
        if (prev.some(d => d.id === lesson.id)) return prev;
        return [...prev, downloadedLesson];
      });
    }

    // Remove from downloading state
    setDownloading(prev => {
      const newState = { ...prev };
      delete newState[lesson.id];
      return newState;
    });
  };

  // Delete downloaded lesson
  const deleteDownload = (lessonId) => {
    setDownloads(prev => prev.filter(d => d.id !== lessonId));
  };

  // Play offline video
  const playOfflineVideo = (lesson) => {
    setSelectedVideo(lesson);
  };

  const text = {
    english: {
      title: 'Offline Downloads',
      backToDashboard: 'Back to Dashboard',
      available: 'Available for Download',
      downloaded: 'Downloaded Lessons',
      download: 'Download',
      downloading: 'Downloading',
      play: 'Play',
      delete: 'Delete',
      noDownloads: 'No lessons downloaded yet',
      onlineStatus: 'Online',
      offlineStatus: 'Offline',
      watchOffline: 'You can watch downloaded lessons offline',
      needInternet: 'Internet required to download new lessons',
      closePlayer: 'Close Player'
    },
    punjabi: {
      title: 'ਆਫਲਾਈਨ ਡਾਊਨਲੋਡ',
      backToDashboard: 'ਡੈਸ਼ਬੋਰਡ ਵਿੱਚ ਵਾਪਸ',
      available: 'ਡਾਊਨਲੋਡ ਲਈ ਉਪਲਬਧ',
      downloaded: 'ਡਾਊਨਲੋਡ ਕੀਤੇ ਸਬਕ',
      download: 'ਡਾਊਨਲੋਡ',
      downloading: 'ਡਾਊਨਲੋਡ ਹੋ ਰਿਹਾ ਹੈ',
      play: 'ਚਲਾਓ',
      delete: 'ਮਿਟਾਓ',
      noDownloads: 'ਅਜੇ ਤੱਕ ਕੋਈ ਸਬਕ ਡਾਊਨਲੋਡ ਨਹੀਂ ਕੀਤਾ',
      onlineStatus: 'ਔਨਲਾਈਨ',
      offlineStatus: 'ਆਫਲਾਈਨ',
      watchOffline: 'ਤੁਸੀਂ ਡਾਊਨਲੋਡ ਕੀਤੇ ਸਬਕ ਆਫ਼ਲਾਈਨ ਦੇਖ ਸਕਦੇ ਹੋ',
      needInternet: 'ਨਵੇਂ ਸਬਕ ਡਾਊਨਲੋਡ ਕਰਨ ਲਈ ਇੰਟਰਨੈੱਟ ਦੀ ਲੋੜ ਹੈ',
      closePlayer: 'ਪਲੇਅਰ ਬੰਦ ਕਰੋ'
    }
  };

  const t = text[currentLanguage] || text.english;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Back Button */}
      <button
        onClick={() => setCurrentView && setCurrentView('dashboard')}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-medium"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        {t.backToDashboard}
      </button>

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">{t.title}</h1>
          <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
            isOnline ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
<div className={`w-2 h-2 rounded-full ${isOnline ? 'bg-green-500' : 'bg-red-500'}`}></div>
            {isOnline ? t.onlineStatus : t.offlineStatus}
          </div>
        </div>
        <p className="text-gray-600 mt-2">
          {isOnline ? t.needInternet : t.watchOffline}
        </p>
      </div>

      {/* Downloaded Lessons */}
      {downloads.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">{t.downloaded}</h2>
          <div className="bg-white rounded-lg shadow border">
            {downloads.map((lesson) => (
              <div key={lesson.id} className="flex items-center justify-between p-4 border-b last:border-b-0">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                    {lesson.thumbnail}
                  </div>
                  <div>
                    <h3 className="font-medium">{lesson.title}</h3>
                    <p className="text-sm text-gray-600">{lesson.subject} • {lesson.duration}</p>
                    <p className="text-xs text-green-600">
                      {currentLanguage === 'punjabi' ? 'ਡਾਊਨਲੋਡ ਹੋਇਆ' : 'Downloaded'} • {lesson.size}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => playOfflineVideo(lesson)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    {t.play}
                  </button>
                  <button
                    onClick={() => deleteDownload(lesson.id)}
                    className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                  >
                    {t.delete}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {downloads.length === 0 && (
        <div className="mb-8 bg-gray-50 rounded-lg p-8 text-center">
          <div className="text-6xl mb-4">📱</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">{t.noDownloads}</h3>
          <p className="text-gray-600">
            {currentLanguage === 'punjabi'
              ? 'ਹੇਠਾਂ ਦਿੱਤੇ ਸਬਕਾਂ ਨੂੰ ਡਾਊਨਲੋਡ ਕਰੋ'
              : 'Download lessons below to watch offline'}
          </p>
        </div>
      )}

      {/* Available for Download */}
      {isOnline && (
        <div>
          <h2 className="text-xl font-semibold mb-4">{t.available}</h2>
          <div className="bg-white rounded-lg shadow border">
            {availableLessons.map((lesson) => (
              <div key={lesson.id} className="flex items-center justify-between p-4 border-b last:border-b-0">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                    {lesson.thumbnail}
                  </div>
                  <div>
                    <h3 className="font-medium">{lesson.title}</h3>
                    <p className="text-sm text-gray-600">{lesson.subject} • {lesson.duration}</p>
                    <p className="text-xs text-gray-500">{lesson.size}</p>
                  </div>
                </div>
                <div>
                  {downloading[lesson.id] !== undefined ? (
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-200"
                     style={{ width: `${downloading[lesson.id]}%` }}
                        />

                      </div>
                      <span className="text-sm text-gray-600">{downloading[lesson.id]}%</span>
                    </div>
                  ) : isDownloaded(lesson.id) ? (
                    <span className="px-4 py-2 bg-green-100 text-green-700 rounded-lg font-medium">
                      {currentLanguage === 'punjabi' ? 'ਡਾਊਨਲੋਡ ਹੋਇਆ' : 'Downloaded'}
                    </span>
                  ) : (
                    <button
                      onClick={() => downloadLesson(lesson)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      {t.download}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Video Player Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold">{selectedVideo.title}</h3>
                  <p className="text-gray-600">{selectedVideo.subject} • {selectedVideo.duration}</p>
                </div>
                <button
                  onClick={() => setSelectedVideo(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Simulated Video Player */}
              <div className="bg-gray-900 rounded-lg aspect-video flex items-center justify-center mb-4">
                <div className="text-center text-white">
                  <div className="text-6xl mb-4">{selectedVideo.thumbnail}</div>
                  <h4 className="text-xl font-medium mb-2">{selectedVideo.title}</h4>
                  <p className="text-gray-300 mb-4">
                    {currentLanguage === 'punjabi'
                      ? 'ਇਹ ਆਫਲਾਈਨ ਵੀਡੀਓ ਪਲੇਅਰ ਦਾ ਡੈਮੋ ਹੈ'
                      : 'This is a demo of offline video player'}
                  </p>
                  <div className="flex items-center justify-center gap-4">
                    <button className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-colors">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <button
                  onClick={() => setSelectedVideo(null)}
                  className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  {t.closePlayer}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OfflineDownloads;