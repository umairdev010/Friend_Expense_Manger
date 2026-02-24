import { useCallback, useEffect, useState } from '@lynx-js/react';
import './App.css';

// Sample data for the featured section
const featuredItems = [
  { id: 1, title: 'Mountain Escape', category: 'Nature', image: 'https://picsum.photos/id/1015/300/200' },
  { id: 2, title: 'City Lights', category: 'Urban', image: 'https://picsum.photos/id/1043/300/200' },
  { id: 3, title: 'Ocean Waves', category: 'Travel', image: 'https://picsum.photos/id/1011/300/200' },
];

export const App = () => {
  const [showWelcome, setShowWelcome] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  const [greeting, setGreeting] = useState('Good morning');
  const [currentTime, setCurrentTime] = useState('');

  console.log("Wellcome to dev Tools")

  // Handle welcome screen transition
  const handleGetStarted = useCallback(() => {
    setFadeOut(true);
    // Wait for fade animation to complete before hiding welcome
    setTimeout(() => {
      setShowWelcome(false);
      setFadeOut(false);
    }, 500);
  }, []);

  // Update greeting based on time of day
  const updateGreeting = useCallback(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 18) setGreeting('Good afternoon');
    else setGreeting('Good evening');
    
    // Format current time
    const now = new Date();
    const formattedTime = now.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit'
    });
    setCurrentTime(formattedTime);
  }, []);

  useEffect(() => {
    updateGreeting();
    // Update time every minute
    const timer = setInterval(updateGreeting, 60000);
    return () => clearInterval(timer);
  }, [updateGreeting]);

  // Welcome Screen
  if (showWelcome) {
    return (
      <view className={`welcome-container ${fadeOut ? 'fade-out' : ''}`}>
        <view className="welcome-content">
          <view className="welcome-logo">
            <text className="logo-text">✦</text>
          </view>
          <text className="welcome-title">Welcome to Lynx</text>
          <text className="welcome-subtitle">
            Discover beautiful moments{'\n'}and inspiration every day
          </text>
          
          <view className="feature-pills">
            <view className="pill"><text className="pill-text">🌄 Daily Inspiration</text></view>
            <view className="pill"><text className="pill-text">✨ Curated Collections</text></view>
            <view className="pill"><text className="pill-text">🎯 Personalized Picks</text></view>
          </view>

          <view className="welcome-footer">
            <view className="get-started-button" bindtap={handleGetStarted}>
              <text className="get-started-text">Get Started →</text>
            </view>
            <text className="sign-in-text">Already have an account? Sign in</text>
          </view>
        </view>

        <view className="welcome-background">
          <view className="bg-circle circle-1"></view>
          <view className="bg-circle circle-2"></view>
          <view className="bg-circle circle-3"></view>
        </view>
      </view>
    );
  }

  // Home Page
  return (
    <view className="container">
      {/* Header Section */}
      <view className="header">
        <view className="header-top">
          <text className="app-name">Lynx</text>
          <view className="profile-icon">
            <text className="profile-initials">JD</text>
          </view>
        </view>
        <view className="greeting-section">
          <text className="greeting">{greeting},</text>
          <text className="user-name">John</text>
          <text className="current-time">{currentTime}</text>
        </view>
      </view>

      {/* Search Bar */}
      <view className="search-container">
        <text className="search-icon">🔍</text>
        <text className="search-placeholder">Search for inspiration...</text>
      </view>

      {/* Categories */}
      <view className="categories-section">
        <text className="section-title">Explore categories</text>
        <scroll-view className="categories-scroll" scroll-orientation="horizontal">
          <view className="category-chip"><text className="chip-text">🏔️ Nature</text></view>
          <view className="category-chip"><text className="chip-text">🏙️ City</text></view>
          <view className="category-chip"><text className="chip-text">🌊 Beach</text></view>
          <view className="category-chip"><text className="chip-text">🏛️ History</text></view>
          <view className="category-chip"><text className="chip-text">🍜 Food</text></view>
        </scroll-view>
      </view>

      {/* Featured Section */}
      <view className="featured-section">
        <view className="section-header">
          <text className="section-title">Featured today</text>
          <text className="see-all">See all →</text>
        </view>
        <scroll-view className="featured-scroll" scroll-orientation="horizontal">
          {featuredItems.map((item) => (
            <view key={item.id} className="featured-card">
              <view className="featured-image-container">
                <image
                  src={item.image}
                  className="featured-image"
                  />
                <view className="image-overlay">
                  <text className="overlay-category">{item.category}</text>
                </view>
              </view>
              <text className="featured-title">{item.title}</text>
            </view>
          ))}
        </scroll-view>
      </view>

      {/* Recent Activity */}
      <view className="recent-section">
        <view className="section-header">
          <text className="section-title">Your recent picks</text>
          <text className="see-all">View all</text>
        </view>
        <view className="recent-grid">
          <view className="recent-item">
            <view className="recent-color" style={{ backgroundColor: '#B8E0D2' }}></view>
            <text className="recent-name">Relaxation</text>
          </view>
          <view className="recent-item">
            <view className="recent-color" style={{ backgroundColor: '#FFD6A5' }}></view>
            <text className="recent-name">Creative</text>
          </view>
          <view className="recent-item">
            <view className="recent-color" style={{ backgroundColor: '#C1E1C1' }}></view>
            <text className="recent-name">Focus</text>
          </view>
          <view className="recent-item">
            <view className="recent-color" style={{ backgroundColor: '#F9D6E0' }}></view>
            <text className="recent-name">Energy</text>
          </view>
        </view>
      </view>

      {/* Bottom Navigation */}
      <view className="bottom-nav">
        <view className="nav-item"><text className="nav-icon">🏠</text><text className="nav-label">Home</text></view>
        <view className="nav-item"><text className="nav-icon">🔍</text><text className="nav-label">Explore</text></view>
        <view className="nav-item"><text className="nav-icon">❤️</text><text className="nav-label">Favorites</text></view>
        <view className="nav-item"><text className="nav-icon">👤</text><text className="nav-label">Profile</text></view>
      </view>
    </view>
  );
};

export default App;