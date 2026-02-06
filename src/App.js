import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, X, Volume2, Home, BarChart2, User, 
  LogOut, Award, Printer, ChevronRight, ChevronLeft, Zap, Trophy, ShieldCheck, Globe, Users
} from 'lucide-react';
import './App.css';

const App = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [isSignUp, setIsSignUp] = useState(false);
  const [selectedGrade, setSelectedGrade] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [user, setUser] = useState(localStorage.getItem('academy_user') || null);
  const [progress, setProgress] = useState(JSON.parse(localStorage.getItem('academy_progress')) || {});

  useEffect(() => {
    if (user) {
      localStorage.setItem('academy_user', user);
      localStorage.setItem('academy_progress', JSON.stringify(progress));
    }
  }, [user, progress]);

  const curriculum = {
    1: { Maths: "Numbers 1-100 and basic shapes.", English: "Phonics and Alphabet sounds.", Science: "Our Senses and Daily Habits.", Computer: "Parts of a PC: Monitor & Mouse." },
    2: { Maths: "2-Digit Addition & Subtraction.", English: "Nouns, Pronouns, and Rhymes.", Science: "Plants and Seasons.", Computer: "Keyboard Keys & Typing." },
    3: { Maths: "Multiplication & Division basics.", English: "Verbs and Punctuation.", Science: "Water Cycle and Habitats.", Computer: "Desktop Icons & Saving Files." },
    4: { Maths: "Fractions and Perimeter.", English: "Adjectives and Letter Writing.", Science: "States of Matter & Bones.", Computer: "MS Paint & Digital Art." },
    5: { Maths: "Decimals and Percentages.", English: "Tenses and Essay Writing.", Science: "Solar System & Digestion.", Computer: "Internet & Web Browsers." },
    6: { Maths: "Algebra basics and Integers.", English: "Active and Passive Voice.", Science: "Food Nutrients & Cells.", Computer: "Folders & File Management." },
    7: { Maths: "Ratios and Proportions.", English: "Indirect Speech & Idioms.", Science: "Heat, Light, and Motion.", Computer: "MS Word & Document Setup." },
    8: { Maths: "Square Roots and Geometry.", English: "Clauses and Debating.", Science: "Chemicals & Microbes.", Computer: "Logic, Flowcharts & Intro to Code." },
    9: { Maths: "Trigonometry and Polynomials.", English: "Literature & Public Speaking.", Science: "Atoms and Periodic Table.", Computer: "Cybersecurity & HTML Basics." }
  };

  const printCert = (grade, subject) => {
    const win = window.open('', '_blank');
    win.document.write(`
      <div style="border:15px solid #38bdf8; padding:50px; text-align:center; background:#0b0e14; color:white; font-family:sans-serif;">
        <h1 style="color:#38bdf8; font-size:4rem;">RURAL ACADEMY</h1>
        <p>OFFICIAL ACHIEVEMENT CERTIFICATE</p>
        <h2 style="color:#facc15;">${user}</h2>
        <p>Mastered Grade ${grade} - ${subject}</p>
        <p>Verified by GKS Systems</p>
      </div>
    `);
    win.document.close();
    win.print();
  };

  return (
    <div className="app-container">
      <nav className="nav-bar">
        <div className="nav-logo" onClick={() => setActiveTab('home')}>RURAL<span>ACADEMY</span></div>
        <div className="nav-links">
          <button onClick={() => setActiveTab('home')} className={activeTab === 'home' ? 'active' : ''}><Home size={20}/> <span>Home</span></button>
          <button onClick={() => {setActiveTab('courses'); setSelectedGrade(null)}} className={activeTab === 'courses' ? 'active' : ''}><BookOpen size={20}/> <span>Courses</span></button>
          <button onClick={() => setActiveTab('progress')} className={activeTab === 'progress' ? 'active' : ''}><BarChart2 size={20}/> <span>Progress</span></button>
          {user ? (
            <button className="nav-auth-btn" onClick={() => {setUser(null); setActiveTab('auth')}}><LogOut size={20}/> <span>{user}</span></button>
          ) : (
            <button className="nav-auth-btn" onClick={() => setActiveTab('auth')}><User size={20}/> <span>Login</span></button>
          )}
        </div>
      </nav>

      <AnimatePresence mode="wait">
        {activeTab === 'home' && (
          <motion.div key="h" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="home-wrapper">
            {/* HERO SECTION */}
            <section className="hero-section">
              <motion.div initial={{ y: 30 }} animate={{ y: 0 }} className="hero-content">
                <div className="badge">GKS SYSTEMS VERIFIED</div>
                <h1>Empowering Rural <br/><span>Genius</span></h1>
                <p>The world's most powerful offline education system. Zero internet, 100% learning.</p>
                <div className="hero-btns">
                  <button className="p-btn" onClick={() => setActiveTab('courses')}>Explore Classes</button>
                  <button className="s-btn" onClick={() => setActiveTab('auth')}>Join Community</button>
                </div>
              </motion.div>
              <div className="hero-visual">
                <div className="floating-card c1"><Zap color="#38bdf8"/> <span>Fast Learning</span></div>
                <div className="floating-card c2"><ShieldCheck color="#10b981"/> <span>Offline Secure</span></div>
                <Trophy size={180} className="main-trophy" />
              </div>
            </section>

            {/* STATS BAR */}
            <div className="stats-bar">
              <div className="stat-item"><h3>9+</h3><p>Grades</p></div>
              <div className="stat-item"><h3>36+</h3><p>Modules</p></div>
              <div className="stat-item"><h3>100%</h3><p>Offline</p></div>
            </div>

            {/* FEATURES */}
            <section className="features-grid">
              <div className="f-card">
                <Globe className="f-icon" />
                <h3>No Internet Needed</h3>
                <p>Access all lessons, diagrams, and quizzes without a single byte of data.</p>
              </div>
              <div className="f-card">
                <Award className="f-icon" />
                <h3>Real Certificates</h3>
                <p>Earn printable certificates signed by GKS Systems for every course you master.</p>
              </div>
              <div className="f-card">
                <Users className="f-icon" />
                <h3>Student Centric</h3>
                <p>Simple interface designed specifically for students in rural areas.</p>
              </div>
            </section>
          </motion.div>
        )}

        {activeTab === 'auth' && (
          <motion.div key="a" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="content-page auth-flex">
            <div className="auth-card-outer">
              <div className={`auth-slider ${isSignUp ? 'is-shifted' : ''}`}>
                <div className="auth-pane">
                  <h2>Welcome Back</h2>
                  <form onSubmit={(e) => {e.preventDefault(); setUser(e.target.name.value); setActiveTab('home')}}>
                    <input name="name" placeholder="Student Name" required />
                    <input type="password" placeholder="Password" />
                    <button type="submit" className="f-btn">Sign In</button>
                    <p>New? <span onClick={() => setIsSignUp(true)}>Create Account</span></p>
                  </form>
                </div>
                <div className="auth-pane">
                  <h2>Join Academy</h2>
                  <form onSubmit={(e) => {e.preventDefault(); setUser(e.target.name.value); setActiveTab('home')}}>
                    <input name="name" placeholder="Full Name" required />
                    <input type="password" placeholder="Create Password" />
                    <button type="submit" className="f-btn">Sign Up</button>
                    <p>Have an account? <span onClick={() => setIsSignUp(false)}>Login</span></p>
                  </form>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'courses' && (
          <motion.div key="c" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="content-page">
            {!selectedGrade ? (
              <div className="grade-selector">
                <h2 className="page-title">Select Your Class</h2>
                <div className="grade-grid">
                  {[1,2,3,4,5,6,7,8,9].map(g => (
                    <motion.div whileHover={{ scale: 1.05 }} key={g} className="g-card" onClick={() => setSelectedGrade(g)}>
                      <h3>{g}</h3><p>Grade</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="subject-selector">
                <button className="b-link" onClick={() => setSelectedGrade(null)}><ChevronLeft/> Back</button>
                <div className="sub-grid">
                  {['Maths', 'English', 'Science', 'Computer'].map(s => (
                    <div key={s} className="s-card">
                      <Zap color="#38bdf8" />
                      <h4>{s}</h4>
                      <button onClick={() => setSelectedSubject(s)}>Start Lesson</button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'progress' && (
          <motion.div key="p" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="content-page">
            <h2 className="page-title">Your Achievements</h2>
            <div className="cert-list">
              {Object.keys(progress).map(k => (
                <div key={k} className="cert-item">
                  <Award color="#facc15" />
                  <div className="cert-text">Grade {k.split('-')[0]} - {k.split('-')[1]}</div>
                  <button onClick={() => printCert(k.split('-')[0], k.split('-')[1])}><Printer size={18}/></button>
                </div>
              ))}
              {Object.keys(progress).length === 0 && <p className="mute">Complete lessons to earn certificates!</p>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {selectedSubject && (
        <div className="modal-bg">
          <motion.div initial={{scale:0.8}} animate={{scale:1}} className="modal-inner">
            <div className="modal-head"><h3>{selectedSubject}</h3><X onClick={() => setSelectedSubject(null)} className="c-ptr"/></div>
            <div className="modal-body">
              <div className="lesson-info">
                <Volume2 color="#38bdf8" size={30}/>
                <p>{curriculum[selectedGrade][selectedSubject]}</p>
              </div>
              <button className="done-btn" onClick={() => {
                setProgress(prev => ({...prev, [`${selectedGrade}-${selectedSubject}`]: true}));
                setSelectedSubject(null);
              }}>Finish & Certify</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default App;