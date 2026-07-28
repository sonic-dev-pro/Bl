/* ============================================
   BLUE LOCK GUILD - Premium Arabic Website
   Enhanced Responsive Stylesheet
   ============================================ */

/* === CSS Variables === */
:root {
    --primary: #0B4EFF;
    --primary-dark: #081B33;
    --secondary: #00D4FF;
    --accent: #1E90FF;
    --bg-dark: #000000;
    --bg-darker: #020817;
    --bg-card: rgba(8, 27, 51, 0.6);
    --text-primary: #FFFFFF;
    --text-secondary: rgba(255, 255, 255, 0.7);
    --glass-bg: rgba(255, 255, 255, 0.05);
    --glass-border: rgba(255, 255, 255, 0.1);
    --shadow-glow: 0 0 30px rgba(11, 78, 255, 0.5);
    --shadow-neon: 0 0 20px rgba(0, 212, 255, 0.3);
    --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    --font-primary: 'Cairo', 'Tajawal', sans-serif;
    --header-height: 70px;
}

/* === Reset & Base === */
*, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    font-size: 16px;
    -webkit-tap-highlight-color: transparent;
}

body {
    font-family: var(--font-primary);
    background: var(--bg-dark);
    color: var(--text-primary);
    overflow-x: hidden;
    line-height: 1.6;
    direction: rtl;
    min-height: 100vh;
}

::-webkit-scrollbar {
    width: 6px;
}

::-webkit-scrollbar-track {
    background: var(--bg-darker);
}

::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, var(--primary), var(--secondary));
    border-radius: 10px;
}

::selection {
    background: var(--primary);
    color: white;
}

/* === Loading Screen === */
#loading-screen {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: var(--bg-darker);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 99999;
    transition: opacity 0.5s ease, visibility 0.5s ease;
}

#loading-screen.hidden {
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
}

.loader-content {
    text-align: center;
    padding: 20px;
}

.loader-logo {
    font-size: 1.5rem;
    font-weight: 900;
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 30px;
    animation: pulse-glow 2s infinite;
}

.loader-bar {
    width: 250px;
    max-width: 80vw;
    height: 4px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 10px;
    overflow: hidden;
    margin: 0 auto 20px;
}

.loader-progress {
    height: 100%;
    width: 0%;
    background: linear-gradient(90deg, var(--primary), var(--secondary));
    border-radius: 10px;
    animation: loading-progress 2s ease-in-out forwards;
}

@keyframes loading-progress {
    0% { width: 0%; }
    50% { width: 70%; }
    100% { width: 100%; }
}

.loader-text {
    color: var(--text-secondary);
    font-size: 0.9rem;
    animation: blink 1s infinite;
}

@keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
}

/* === Background Layer === */
.background-layer {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: -1;
    overflow: hidden;
}

.bg-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    filter: blur(3px) brightness(0.35) saturate(1.2);
    transform: scale(1.1);
    animation: bg-zoom 25s ease-in-out infinite alternate;
}

@keyframes bg-zoom {
    0% { transform: scale(1.1); }
    100% { transform: scale(1.15); }
}

.bg-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(ellipse at center, transparent 0%, rgba(0, 0, 0, 0.75) 100%);
}

.bg-gradient {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(180deg, 
        rgba(2, 8, 23, 0.92) 0%, 
        rgba(8, 27, 51, 0.75) 40%,
        rgba(0, 0, 0, 0.95) 100%
    );
}

.smoke-effect {
    position: absolute;
    top: 0;
    left: 0;
    width: 200%;
    height: 100%;
    opacity: 0.3;
    animation: smoke-move 40s linear infinite;
    pointer-events: none;
}

@keyframes smoke-move {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
}

/* === Particles Container === */
#particles-container {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    pointer-events: none;
    overflow: hidden;
}

.particle {
    position: absolute;
    width: 3px;
    height: 3px;
    background: var(--secondary);
    border-radius: 50%;
    box-shadow: 0 0 6px var(--secondary), 0 0 12px var(--primary);
    animation: particle-float linear infinite;
    opacity: 0;
}

@keyframes particle-float {
    0% {
        opacity: 0;
        transform: translateY(100vh) scale(0);
    }
    10% { opacity: 0.8; }
    90% { opacity: 0.6; }
    100% {
        opacity: 0;
        transform: translateY(-10vh) scale(1);
    }
}

/* === Header === */
#main-header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: var(--header-height);
    z-index: 1000;
    padding: 0 20px;
    background: rgba(2, 8, 23, 0.85);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--glass-border);
    transition: all 0.3s ease;
}

#main-header.scrolled {
    background: rgba(2, 8, 23, 0.98);
    box-shadow: 0 5px 30px rgba(0, 0, 0, 0.5);
}

.header-content {
    max-width: 1600px;
    margin: 0 auto;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
}

.logo-section {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
}

.logo-icon {
    font-size: 24px;
    animation: pulse-glow 2s infinite;
}

.logo-text {
    font-size: 1.1rem;
    font-weight: 900;
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    white-space: nowrap;
}

.main-nav {
    display: flex;
    align-items: center;
    gap: 4px;
}

.nav-link {
    padding: 8px 14px;
    background: transparent;
    border: none;
    color: var(--text-secondary);
    font-family: var(--font-primary);
    font-size: 0.88rem;
    font-weight: 600;
    cursor: pointer;
    border-radius: 10px;
    transition: var(--transition);
    white-space: nowrap;
    position: relative;
}

.nav-link::after {
    content: '';
    position: absolute;
    bottom: 0;
    right: 0;
    width: 0;
    height: 2px;
    background: linear-gradient(90deg, var(--primary), var(--secondary));
    transition: width 0.3s ease;
}

.nav-link:hover,
.nav-link.active {
    color: var(--text-primary);
    background: var(--glass-bg);
}

.nav-link:hover::after,
.nav-link.active::after {
    width: 100%;
}

.nav-link.active {
    background: linear-gradient(135deg, rgba(11, 78, 255, 0.15), rgba(0, 212, 255, 0.08));
}

.header-actions {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
}

.btn-glass {
    padding: 9px 18px;
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: 10px;
    color: var(--text-primary);
    font-family: var(--font-primary);
    font-size: 0.82rem;
    font-weight: 600;
    cursor: pointer;
    transition: var(--transition);
    display: flex;
    align-items: center;
    gap: 6px;
    text-decoration: none;
    white-space: nowrap;
    position: relative;
    overflow: hidden;
}

.btn-glass:hover {
    border-color: var(--primary);
    box-shadow: var(--shadow-glow);
    transform: translateY(-2px);
}

.btn-join {
    background: linear-gradient(135deg, var(--primary), var(--accent));
    border: none;
    animation: glow-pulse 2s infinite;
}

.btn-join:hover {
    box-shadow: 0 0 25px rgba(11, 78, 255, 0.5);
}

@keyframes glow-pulse {
    0%, 100% { box-shadow: 0 0 12px rgba(11, 78, 255, 0.3); }
    50% { box-shadow: 0 0 20px rgba(11, 78, 255, 0.5); }
}

.music-btn {
    width: 38px;
    height: 38px;
    padding: 0;
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: var(--transition);
    flex-shrink: 0;
}

.music-btn:hover {
    border-color: var(--secondary);
    box-shadow: var(--shadow-neon);
}

.music-btn.playing .music-icon {
    animation: spin 3s linear infinite;
}

@keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
}

.mobile-menu-btn {
    display: none;
    flex-direction: column;
    gap: 5px;
    padding: 8px;
    background: none;
    border: none;
    cursor: pointer;
    flex-shrink: 0;
}

.mobile-menu-btn span {
    width: 22px;
    height: 2px;
    background: var(--text-primary);
    transition: var(--transition);
    border-radius: 2px;
}

.mobile-menu-btn.active span:nth-child(1) {
    transform: rotate(45deg) translate(5px, 5px);
}

.mobile-menu-btn.active span:nth-child(2) {
    opacity: 0;
}

.mobile-menu-btn.active span:nth-child(3) {
    transform: rotate(-45deg) translate(5px, -5px);
}

/* Mobile Menu */
.mobile-menu {
    position: fixed;
    top: var(--header-height);
    left: 0;
    right: 0;
    background: rgba(2, 8, 23, 0.98);
    backdrop-filter: blur(20px);
    padding: 15px;
    transform: translateY(-120%);
    transition: transform 0.3s ease;
    z-index: 999;
    border-bottom: 1px solid var(--glass-border);
    max-height: calc(100vh - var(--header-height));
    overflow-y: auto;
}

.mobile-menu.active {
    transform: translateY(0);
}

.mobile-nav {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.mobile-nav-link,
.mobile-full-btn {
    padding: 14px 18px;
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: 12px;
    color: var(--text-primary);
    font-family: var(--font-primary);
    font-size: 0.95rem;
    font-weight: 600;
    cursor: pointer;
    text-align: center;
    transition: var(--transition);
    text-decoration: none;
    display: block;
    width: 100%;
}

.mobile-nav-link:hover,
.mobile-nav-link.active {
    background: linear-gradient(135deg, rgba(11, 78, 255, 0.2), rgba(0, 212, 255, 0.1));
    border-color: var(--primary);
}

.mobile-actions {
    margin-top: 15px;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

/* === Main Content === */
#main-content {
    min-height: 100vh;
    padding-top: var(--header-height);
    position: relative;
    z-index: 1;
}

.section {
    min-height: 100vh;
    padding: 40px 20px;
    display: none;
    animation: fadeInUp 0.5s ease forwards;
}

.section.active {
    display: block;
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.section-header {
    text-align: center;
    margin-bottom: 35px;
    padding: 0 10px;
}

.section-title {
    font-size: clamp(1.5rem, 5vw, 2.3rem);
    font-weight: 900;
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    flex-wrap: wrap;
    background: linear-gradient(135deg, var(--text-primary), var(--secondary));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.title-decoration {
    color: var(--secondary);
    -webkit-text-fill-color: initial;
    animation: sparkle 2s infinite;
    flex-shrink: 0;
}

@keyframes sparkle {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.6; transform: scale(1.15); }
}

.section-subtitle {
    font-size: 1rem;
    color: var(--text-secondary);
}

/* === Hero Section - MOBILE FIRST === */
.hero-container {
    min-height: calc(100vh - var(--header-height));
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 40px;
    padding: 30px 20px;
    text-align: center;
}

.hero-content {
    width: 100%;
    max-width: 600px;
    animation: slideInRight 0.8s ease;
}

@keyframes slideInRight {
    from {
        opacity: 0;
        transform: translateX(30px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

.hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 20px;
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: 50px;
    margin-bottom: 20px;
    position: relative;
    overflow: hidden;
}

.badge-pulse {
    position: absolute;
    width: 8px;
    height: 8px;
    background: #00ff88;
    border-radius: 50%;
    animation: badge-pulse 2s infinite;
}

@keyframes badge-pulse {
    0% { box-shadow: 0 0 0 0 rgba(0, 255, 136, 0.7); }
    70% { box-shadow: 0 0 0 12px rgba(0, 255, 136, 0); }
    100% { box-shadow: 0 0 0 0 rgba(0, 255, 136, 0); }
}

.badge-text {
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--secondary);
}

.hero-title {
    margin-bottom: 20px;
    line-height: 1.1;
}

.title-line {
    display: block;
    font-size: clamp(1rem, 3vw, 1.6rem);
    color: var(--text-secondary);
    font-weight: 400;
}

.title-main {
    display: block;
    font-size: clamp(2.5rem, 10vw, 4.5rem);
    font-weight: 900;
    background: linear-gradient(135deg, var(--primary), var(--secondary), var(--accent));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: title-glow 3s ease-in-out infinite alternate;
    letter-spacing: 2px;
}

@keyframes title-glow {
    from { filter: drop-shadow(0 0 15px rgba(11, 78, 255, 0.4)); }
    to { filter: drop-shadow(0 0 30px rgba(0, 212, 255, 0.7)); }
}

.hero-subtitle {
    font-size: clamp(1.1rem, 4vw, 1.6rem);
    font-weight: 700;
    color: var(--text-secondary);
    margin-bottom: 15px;
    min-height: 35px;
    direction: rtl;
}

.typing-animation {
    border-right: 3px solid var(--secondary);
    padding-right: 10px;
    animation: typing-blink 0.8s step-end infinite;
    display: inline-block;
}

@keyframes typing-blink {
    50% { border-color: transparent; }
}

.hero-description {
    font-size: 0.95rem;
    color: var(--text-secondary);
    line-height: 1.7;
    margin-bottom: 28px;
}

.hero-buttons {
    display: flex;
    flex-direction: column;
    gap: 14px;
    width: 100%;
}

.btn-hero {
    width: 100%;
    padding: 16px 28px;
    border: none;
    border-radius: 14px;
    font-family: var(--font-primary);
    font-size: 1rem;
    font-weight: 700;
    cursor: pointer;
    transition: var(--transition);
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
}

.btn-hero .btn-content {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
}

.btn-primary {
    background: linear-gradient(135deg, var(--primary), var(--accent));
    color: white;
    box-shadow: 0 8px 30px rgba(11, 78, 255, 0.35);
}

.btn-primary:hover {
    transform: translateY(-4px);
    box-shadow: 0 15px 45px rgba(11, 78, 255, 0.5);
}

.btn-primary .btn-glow {
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.25), transparent);
    animation: btn-shine 3s infinite;
}

@keyframes btn-shine {
    0% { left: -100%; }
    50%, 100% { left: 100%; }
}

.btn-secondary {
    background: var(--glass-bg);
    border: 2px solid var(--glass-border);
    color: var(--text-primary);
}

.btn-secondary:hover {
    border-color: var(--secondary);
    background: rgba(0, 212, 255, 0.1);
    transform: translateY(-4px);
    box-shadow: var(--shadow-neon);
}

/* Hero Image */
.hero-image {
    display: flex;
    align-items: center;
    justify-content: center;
    animation: slideInLeft 0.8s ease;
    width: 100%;
    max-width: 320px;
}

@keyframes slideInLeft {
    from {
        opacity: 0;
        transform: translateX(-30px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

.image-frame {
    width: 260px;
    height: 260px;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
}

.frame-glow {
    position: absolute;
    width: 100%;
    height: 100%;
    border: 3px solid transparent;
    border-radius: 25px;
    background: linear-gradient(var(--bg-dark), var(--bg-dark)) padding-box,
                linear-gradient(135deg, var(--primary), var(--secondary)) border-box;
    box-shadow: 0 0 50px rgba(11, 78, 255, 0.3),
                inset 0 0 50px rgba(11, 78, 255, 0.08);
    animation: frame-rotate 12s linear infinite;
}

@keyframes frame-rotate {
    0% { filter: hue-rotate(0deg); }
    100% { filter: hue-rotate(360deg); }
}

.floating-elements {
    position: absolute;
    width: 100%;
    height: 100%;
    pointer-events: none;
}

.float-item {
    position: absolute;
    font-size: 1.6rem;
    animation: float-around 6s ease-in-out infinite;
}

.item-1 { top: 8%; left: 8%; animation-delay: 0s; }
.item-2 { top: 15%; right: 8%; animation-delay: 2s; }
.item-3 { bottom: 15%; left: 15%; animation-delay: 4s; }

@keyframes float-around {
    0%, 100% { transform: translate(0, 0) rotate(0deg); }
    25% { transform: translate(8px, -15px) rotate(10deg); }
    50% { transform: translate(-8px, -25px) rotate(-10deg); }
    75% { transform: translate(15px, -8px) rotate(5deg); }
}

.hero-logo-display {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    z-index: 1;
}

.hero-big-icon {
    font-size: 4rem;
    animation: pulse-glow 2s infinite;
}

.hero-big-text {
    font-size: 3rem;
    font-weight: 900;
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

/* === Statistics Section === */
.stats-section {
    padding: 50px 20px;
    background: linear-gradient(180deg, transparent, rgba(8, 27, 51, 0.4), transparent);
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
    max-width: 500px;
    margin: 0 auto;
}

.stat-card {
    background: var(--glass-bg);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid var(--glass-border);
    border-radius: 16px;
    padding: 22px 15px;
    text-align: center;
    position: relative;
    overflow: hidden;
    transition: var(--transition);
}

.stat-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--primary), var(--secondary));
}

.stat-card:hover {
    transform: translateY(-6px);
    border-color: var(--primary);
    box-shadow: var(--shadow-glow);
}

.stat-icon {
    font-size: 2rem;
    margin-bottom: 10px;
    animation: bounce 2s infinite;
}

@keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-8px); }
}

.stat-number {
    font-size: clamp(1.8rem, 6vw, 2.5rem);
    font-weight: 900;
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 5px;
}

.stat-label {
    font-size: 0.82rem;
    color: var(--text-secondary);
    font-weight: 600;
}

.stat-glow {
    position: absolute;
    bottom: -40%;
    left: 50%;
    transform: translateX(-50%);
    width: 120px;
    height: 120px;
    background: radial-gradient(circle, var(--primary) 0%, transparent 70%);
    opacity: 0.1;
    transition: var(--transition);
}

.stat-card:hover .stat-glow {
    opacity: 0.25;
}

.last-update {
    text-align: center;
    margin-top: 25px;
    color: var(--text-secondary);
    font-size: 0.82rem;
}

/* === Features Section === */
.features-section {
    padding: 50px 20px;
    max-width: 800px;
    margin: 0 auto;
}

.features-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 14px;
    margin-top: 30px;
}

.feature-card {
    background: var(--glass-bg);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid var(--glass-border);
    border-radius: 16px;
    padding: 25px 18px;
    text-align: center;
    transition: var(--transition);
    position: relative;
    overflow: hidden;
}

.feature-card::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, rgba(11, 78, 255, 0.08), transparent);
    opacity: 0;
    transition: var(--transition);
}

.feature-card:hover {
    transform: translateY(-6px);
    border-color: var(--primary);
    box-shadow: var(--shadow-glow);
}

.feature-card:hover::after {
    opacity: 1;
}

.feature-icon {
    font-size: 2.3rem;
    margin-bottom: 14px;
    display: block;
}

.feature-card h3 {
    font-size: 1.05rem;
    font-weight: 700;
    margin-bottom: 10px;
    color: var(--text-primary);
}

.feature-card p {
    font-size: 0.85rem;
    color: var(--text-secondary);
    line-height: 1.6;
}

/* === Members Section === */
.members-controls {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 25px;
    max-width: 500px;
    margin-left: auto;
    margin-right: auto;
    width: 100%;
}

.search-box {
    width: 100%;
    position: relative;
}

.search-box input {
    width: 100%;
    padding: 13px 18px;
    padding-right: 45px;
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: 12px;
    color: var(--text-primary);
    font-family: var(--font-primary);
    font-size: 0.92rem;
    transition: var(--transition);
}

.search-box input:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 15px rgba(11, 78, 255, 0.25);
}

.filter-box select {
    width: 100%;
    padding: 13px 18px;
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: 12px;
    color: var(--text-primary);
    font-family: var(--font-primary);
    font-size: 0.92rem;
    cursor: pointer;
    transition: var(--transition);
}

.filter-box select:focus {
    outline: none;
    border-color: var(--primary);
}

.members-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 18px;
    max-width: 450px;
    margin: 0 auto;
    width: 100%;
}

.member-card {
    background: var(--glass-bg);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid var(--glass-border);
    border-radius: 18px;
    padding: 22px;
    transition: var(--transition);
    position: relative;
    overflow: hidden;
    animation: cardAppear 0.5s ease forwards;
}

@keyframes cardAppear {
    from {
        opacity: 0;
        transform: translateY(15px) scale(0.96);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

.member-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--card-color, var(--primary)), var(--secondary));
}

.member-card:hover {
    transform: translateY(-6px);
    border-color: var(--card-color, var(--primary));
    box-shadow: 0 12px 40px rgba(11, 78, 255, 0.25);
}

.member-image {
    width: 75px;
    height: 75px;
    border-radius: 50%;
    margin: 0 auto 15px;
    overflow: hidden;
    border: 3px solid var(--card-color, var(--primary));
    box-shadow: 0 0 15px rgba(11, 78, 255, 0.25);
    position: relative;
}

.member-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.member-info {
    text-align: center;
}

.member-name {
    font-size: 1.15rem;
    font-weight: 700;
    margin-bottom: 8px;
    color: var(--text-primary);
}

.member-rank {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 5px 13px;
    background: linear-gradient(135deg, rgba(11, 78, 255, 0.15), rgba(0, 212, 255, 0.08));
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--card-color, var(--secondary));
    margin-bottom: 10px;
    border: 1px solid var(--card-color, var(--primary));
}

.member-desc {
    font-size: 0.85rem;
    color: var(--text-secondary);
    line-height: 1.55;
    margin-bottom: 12px;
}

.member-status {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 0.82rem;
    font-weight: 600;
}

.status-online { color: #00ff88; }
.status-busy { color: #ffaa00; }
.status-offline { color: #666; }

.member-date {
    font-size: 0.75rem;
    color: var(--text-secondary);
    margin-top: 10px;
    opacity: 0.7;
}

/* Empty State */
.empty-state {
    text-align: center;
    padding: 60px 20px;
}

.empty-icon {
    font-size: 4rem;
    margin-bottom: 15px;
    opacity: 0.6;
}

.empty-state h3 {
    font-size: 1.3rem;
    color: var(--text-primary);
    margin-bottom: 10px;
}

.empty-state p {
    color: var(--text-secondary);
    font-size: 0.92rem;
}

/* === Ranks Section === */
.ranks-container {
    display: flex;
    flex-direction: column;
    gap: 20px;
    max-width: 650px;
    margin: 0 auto;
    width: 100%;
}

.rank-card {
    background: var(--glass-bg);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid var(--glass-border);
    border-radius: 18px;
    padding: 25px;
    transition: var(--transition);
    position: relative;
    overflow: hidden;
}

.rank-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, var(--rank-color, var(--primary)), transparent);
    opacity: 0.04;
    pointer-events: none;
}

.rank-card:hover {
    transform: translateY(-5px);
    border-color: var(--rank-color, var(--primary));
    box-shadow: 0 12px 40px rgba(11, 78, 255, 0.2);
}

.rank-header {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 15px;
}

.rank-icon {
    font-size: 2.2rem;
    animation: float 3s ease-in-out infinite;
    flex-shrink: 0;
}

@keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-6px); }
}

.rank-name {
    font-size: 1.3rem;
    font-weight: 800;
    color: var(--rank-color, var(--primary));
}

.rank-level {
    font-size: 0.8rem;
    color: var(--text-secondary);
    background: var(--glass-bg);
    padding: 3px 10px;
    border-radius: 8px;
    margin-top: 4px;
    display: inline-block;
}

.rank-desc {
    font-size: 0.9rem;
    color: var(--text-secondary);
    line-height: 1.65;
    margin-bottom: 15px;
}

/* Rank Members List - NEW */
.rank-members-list {
    margin-top: 15px;
    padding-top: 15px;
    border-top: 1px solid var(--glass-border);
}

.rank-members-title {
    font-size: 0.85rem;
    color: var(--text-secondary);
    margin-bottom: 12px;
    font-weight: 600;
}

.rank-member-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    background: rgba(255, 255, 255, 0.03);
    border-radius: 12px;
    margin-bottom: 8px;
    transition: var(--transition);
    border: 1px solid transparent;
}

.rank-member-item:last-child {
    margin-bottom: 0;
}

.rank-member-item:hover {
    background: rgba(11, 78, 255, 0.08);
    border-color: var(--rank-color, var(--primary));
}

.rank-member-avatar {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    overflow: hidden;
    border: 2px solid var(--rank-color, var(--primary));
    flex-shrink: 0;
}

.rank-member-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.rank-member-info {
    flex: 1;
    min-width: 0;
}

.rank-member-name {
    font-size: 0.95rem;
    font-weight: 700;
    color: var(--text-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.rank-member-status {
    font-size: 0.78rem;
    color: var(--text-secondary);
}

.rank-members-count {
    font-size: 0.85rem;
    color: var(--text-secondary);
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px dashed var(--glass-border);
}

/* === News Section === */
.news-container {
    display: flex;
    flex-direction: column;
    gap: 18px;
    max-width: 550px;
    margin: 0 auto;
    width: 100%;
}

.news-card {
    background: var(--glass-bg);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid var(--glass-border);
    border-radius: 18px;
    padding: 22px;
    transition: var(--transition);
    position: relative;
    overflow: hidden;
}

.news-card.pinned {
    border-color: #ffaa00;
    box-shadow: 0 0 25px rgba(255, 170, 0, 0.15);
}

.news-card.pinned::before {
    content: '📌 مثبت';
    position: absolute;
    top: 12px;
    left: 12px;
    background: linear-gradient(135deg, #ffaa00, #ff8800);
    color: #000;
    padding: 4px 10px;
    border-radius: 6px;
    font-size: 0.72rem;
    font-weight: 700;
}

.news-card:hover {
    transform: translateY(-5px);
    border-color: var(--primary);
    box-shadow: var(--shadow-glow);
}

.news-date {
    font-size: 0.82rem;
    color: var(--secondary);
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    gap: 5px;
}

.news-title {
    font-size: 1.1rem;
    font-weight: 700;
    margin-bottom: 10px;
    color: var(--text-primary);
    line-height: 1.4;
}

.news-content {
    font-size: 0.9rem;
    color: var(--text-secondary);
    line-height: 1.65;
}

/* === About Section === */
.about-content {
    max-width: 600px;
    margin: 0 auto;
}

.about-card {
    background: var(--glass-bg);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid var(--glass-border);
    border-radius: 20px;
    padding: 30px 22px;
    margin-bottom: 20px;
}

.main-about {
    text-align: center;
}

.about-icon {
    font-size: 1.4rem;
    font-weight: 900;
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 18px;
}

.about-card h3 {
    font-size: 1.4rem;
    font-weight: 800;
    margin-bottom: 15px;
    color: var(--text-primary);
}

.about-card p {
    font-size: 0.95rem;
    color: var(--text-secondary);
    line-height: 1.8;
    margin-bottom: 12px;
}

.about-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
}

.about-stat {
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: 16px;
    padding: 22px 12px;
    text-align: center;
    transition: var(--transition);
}

.about-stat:hover {
    border-color: var(--primary);
    transform: translateY(-4px);
}

.stat-value {
    display: block;
    font-size: 1.8rem;
    font-weight: 900;
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 6px;
}

.stat-info {
    font-size: 0.82rem;
    color: var(--text-secondary);
}

.about-values h3 {
    font-size: 1.25rem;
    font-weight: 800;
    margin-bottom: 20px;
    text-align: center;
    color: var(--text-primary);
}

.values-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
}

.value-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 14px;
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: 12px;
    transition: var(--transition);
}

.value-item:hover {
    border-color: var(--primary);
    transform: translateX(-4px);
}

.value-icon {
    font-size: 1.5rem;
    flex-shrink: 0;
}

.value-text {
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--text-primary);
}

/* === Modals === */
.modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 10000;
    display: none;
    align-items: center;
    justify-content: center;
    padding: 15px;
}

.modal.active {
    display: flex;
    animation: modalFadeIn 0.3s ease;
}

@keyframes modalFadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

.modal-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.8);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
}

.modal-content {
    position: relative;
    background: linear-gradient(145deg, rgba(8, 27, 51, 0.98), rgba(2, 8, 23, 0.98));
    border: 1px solid var(--glass-border);
    border-radius: 22px;
    padding: 28px 22px;
    width: 100%;
    max-width: 460px;
    max-height: 90vh;
    overflow-y: auto;
    animation: modalSlideIn 0.4s ease;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
}

.modal-scrollable {
    max-height: 90vh;
    overflow-y: auto;
}

.modal-content::-webkit-scrollbar {
    width: 4px;
}

.modal-content::-webkit-scrollbar-thumb {
    background: var(--primary);
    border-radius: 4px;
}

@keyframes modalSlideIn {
    from {
        opacity: 0;
        transform: translateY(-20px) scale(0.96);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

.modal-close {
    position: absolute;
    top: 12px;
    left: 12px;
    width: 36px;
    height: 36px;
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: 50%;
    color: var(--text-primary);
    font-size: 1.3rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: var(--transition);
}

.modal-close:hover {
    background: #ff4444;
    border-color: #ff4444;
}

.modal-content h2 {
    font-size: 1.3rem;
    font-weight: 800;
    margin-bottom: 20px;
    color: var(--text-primary);
    text-align: center;
    padding-left: 30px;
}

.login-modal-content {
    max-width: 380px;
}

.modal-header {
    text-align: center;
    margin-bottom: 22px;
}

.modal-icon {
    font-size: 2.5rem;
    margin-bottom: 12px;
    display: block;
}

.modal-header p {
    color: var(--text-secondary);
    font-size: 0.88rem;
}

/* Forms */
.form-group {
    margin-bottom: 16px;
    position: relative;
}

.form-group label {
    display: block;
    font-size: 0.84rem;
    font-weight: 600;
    color: var(--text-secondary);
    margin-bottom: 6px;
}

.form-group input,
.form-group textarea,
.form-group select {
    width: 100%;
    padding: 12px 15px;
    padding-left: 42px;
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: 10px;
    color: var(--text-primary);
    font-family: var(--font-primary);
    font-size: 0.92rem;
    transition: var(--transition);
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 15px rgba(11, 78, 255, 0.2);
}

.input-icon {
    position: absolute;
    left: 14px;
    top: 38px;
    font-size: 1rem;
}

.image-preview {
    margin-top: 8px;
    width: 80px;
    height: 80px;
    border-radius: 10px;
    overflow: hidden;
    border: 2px dashed var(--glass-border);
    display: none;
}

.image-preview img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.error-message {
    background: rgba(255, 68, 68, 0.15);
    border: 1px solid #ff4444;
    color: #ff6666;
    padding: 10px 15px;
    border-radius: 10px;
    font-size: 0.85rem;
    margin-bottom: 14px;
    display: none;
    animation: shake 0.5s ease;
}

.error-message.show {
    display: block;
}

@keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-8px); }
    75% { transform: translateX(8px); }
}

.btn-submit {
    width: 100%;
    padding: 14px;
    background: linear-gradient(135deg, var(--primary), var(--accent));
    border: none;
    border-radius: 10px;
    color: white;
    font-family: var(--font-primary);
    font-size: 1rem;
    font-weight: 700;
    cursor: pointer;
    transition: var(--transition);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
}

.btn-submit:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 35px rgba(11, 78, 255, 0.35);
}

.form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
}

.checkbox-label {
    display: flex !important;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    padding: 10px 0;
}

.checkbox-label input[type="checkbox"] {
    width: 18px;
    height: 18px;
    accent-color: var(--primary);
    width: auto;
    padding: 0;
}

/* === Admin Panel === */
.admin-panel {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: var(--bg-darker);
    z-index: 5000;
    display: none;
}

.admin-panel.active {
    display: flex;
    animation: panelFadeIn 0.4s ease;
}

@keyframes panelFadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

.admin-sidebar {
    width: 260px;
    height: 100%;
    background: linear-gradient(180deg, rgba(8, 27, 51, 0.98), rgba(2, 8, 23, 0.98));
    border-left: 1px solid var(--glass-border);
    padding: 20px;
    display: flex;
    flex-direction: column;
    position: fixed;
    right: 0;
    top: 0;
    transform: translateX(100%);
    transition: transform 0.3s ease;
    z-index: 10;
}

.admin-sidebar.open {
    transform: translateX(0);
}

.sidebar-close {
    position: absolute;
    top: 15px;
    left: 15px;
    width: 32px;
    height: 32px;
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: 50%;
    color: var(--text-primary);
    font-size: 1.2rem;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    transition: var(--transition);
}

.sidebar-close:hover {
    background: #ff4444;
    border-color: #ff4444;
}

.sidebar-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 25px;
    padding-bottom: 18px;
    border-bottom: 1px solid var(--glass-border);
    padding-left: 40px;
}

.sidebar-logo {
    font-size: 1.8rem;
}

.sidebar-header h3 {
    font-size: 1.05rem;
    font-weight: 800;
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.sidebar-nav {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow-y: auto;
}

.sidebar-link {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 15px;
    background: transparent;
    border: none;
    border-radius: 10px;
    color: var(--text-secondary);
    font-family: var(--font-primary);
    font-size: 0.88rem;
    font-weight: 600;
    cursor: pointer;
    transition: var(--transition);
    text-align: right;
}

.sidebar-link:hover {
    background: var(--glass-bg);
    color: var(--text-primary);
}

.sidebar-link.active {
    background: linear-gradient(135deg, rgba(11, 78, 255, 0.18), rgba(0, 212, 255, 0.08));
    color: var(--text-primary);
    border: 1px solid var(--primary);
}

.logout-btn {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 15px;
    background: rgba(255, 68, 68, 0.1);
    border: 1px solid rgba(255, 68, 68, 0.25);
    border-radius: 10px;
    color: #ff6666;
    font-family: var(--font-primary);
    font-size: 0.88rem;
    font-weight: 600;
    cursor: pointer;
    transition: var(--transition);
    margin-top: auto;
}

.logout-btn:hover {
    background: rgba(255, 68, 68, 0.2);
    border-color: #ff4444;
}

.admin-main {
    flex: 1;
    height: 100%;
    overflow-y: auto;
    padding: 20px 18px;
    background: var(--bg-darker);
}

.sidebar-toggle {
    display: none;
    position: fixed;
    top: 80px;
    right: 15px;
    z-index: 20;
    padding: 10px 16px;
    background: var(--primary);
    border: none;
    border-radius: 8px;
    color: white;
    font-size: 1.1rem;
    cursor: pointer;
    box-shadow: 0 4px 15px rgba(11, 78, 255, 0.4);
}

.panel-content {
    display: none;
    animation: fadeInUp 0.4s ease;
}

.panel-content.active {
    display: block;
}

.panel-title {
    font-size: 1.4rem;
    font-weight: 800;
    margin-bottom: 22px;
    color: var(--text-primary);
}

.panel-header {
    display: flex;
    flex-direction: column;
    gap: 15px;
    margin-bottom: 22px;
}

.btn-add {
    padding: 12px 20px;
    background: linear-gradient(135deg, var(--primary), var(--accent));
    border: none;
    border-radius: 10px;
    color: white;
    font-family: var(--font-primary);
    font-size: 0.88rem;
    font-weight: 600;
    cursor: pointer;
    transition: var(--transition);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
}

.btn-add:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 25px rgba(11, 78, 255, 0.35);
}

/* Dashboard Cards */
.dashboard-cards {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 14px;
    margin-bottom: 28px;
}

.dash-card {
    background: var(--glass-bg);
    backdrop-filter: blur(20px);
    border: 1px solid var(--glass-border);
    border-radius: 14px;
    padding: 20px 16px;
    display: flex;
    align-items: center;
    gap: 14px;
    transition: var(--transition);
}

.dash-card:hover {
    border-color: var(--primary);
    transform: translateY(-4px);
}

.dash-icon {
    font-size: 2rem;
}

.dash-number {
    display: block;
    font-size: 1.6rem;
    font-weight: 900;
    color: var(--text-primary);
}

.dash-label {
    font-size: 0.8rem;
    color: var(--text-secondary);
}

.quick-actions {
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: 16px;
    padding: 22px;
}

.quick-actions h3 {
    font-size: 1.1rem;
    font-weight: 700;
    margin-bottom: 16px;
    color: var(--text-primary);
}

.actions-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
}

.action-btn {
    padding: 15px 20px;
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: 10px;
    color: var(--text-primary);
    font-family: var(--font-primary);
    font-size: 0.9rem;
    font-weight: 600;
    cursor: pointer;
    transition: var(--transition);
    display: flex;
    align-items: center;
    gap: 10px;
}

.action-btn:hover {
    border-color: var(--primary);
    background: rgba(11, 78, 255, 0.1);
    transform: translateY(-3px);
}

/* Data Table */
.table-container {
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: 16px;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
}

.data-table {
    width: 100%;
    border-collapse: collapse;
    min-width: 500px;
}

.data-table th,
.data-table td {
    padding: 12px 14px;
    text-align: right;
    border-bottom: 1px solid var(--glass-border);
    font-size: 0.85rem;
}

.data-table th {
    background: rgba(11, 78, 255, 0.1);
    font-weight: 700;
    color: var(--secondary);
    font-size: 0.8rem;
}

.data-table tr:hover {
    background: rgba(11, 78, 255, 0.05);
}

.data-table img {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid var(--primary);
}

.table-actions {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
}

.table-btn {
    padding: 6px 12px;
    border: none;
    border-radius: 6px;
    font-family: var(--font-primary);
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;
    transition: var(--transition);
}

.btn-edit {
    background: rgba(11, 78, 255, 0.2);
    color: var(--primary);
}

.btn-edit:hover {
    background: var(--primary);
    color: white;
}

.btn-delete {
    background: rgba(255, 68, 68, 0.2);
    color: #ff4444;
}

.btn-delete:hover {
    background: #ff4444;
    color: white;
}

.table-empty {
    text-align: center;
    padding: 30px;
    color: var(--text-secondary);
    font-size: 0.9rem;
}

/* Admin Lists */
.ranks-admin-list,
.news-admin-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.admin-list-item {
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: 14px;
    padding: 16px 18px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    transition: var(--transition);
}

.admin-list-item:hover {
    border-color: var(--primary);
}

.list-item-info {
    display: flex;
    align-items: center;
    gap: 12px;
}

.list-item-icon {
    font-size: 1.6rem;
    flex-shrink: 0;
}

.list-item-name {
    font-size: 1rem;
    font-weight: 700;
    color: var(--text-primary);
}

.list-item-desc {
    font-size: 0.82rem;
    color: var(--text-secondary);
}

.list-item-actions {
    display: flex;
    gap: 8px;
    justify-content: flex-end;
}

/* Settings Form */
.settings-form {
    max-width: 100%;
}

.settings-group {
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: 16px;
    padding: 20px;
    margin-bottom: 18px;
}

.settings-group h3 {
    font-size: 1.05rem;
    font-weight: 700;
    margin-bottom: 16px;
    color: var(--text-primary);
    padding-bottom: 12px;
    border-bottom: 1px solid var(--glass-border);
}

.toggle-group {
    display: flex;
    flex-direction: column;
    gap: 14px;
}

.toggle-label {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 0;
    cursor: pointer;
    font-size: 0.9rem;
}

.toggle-label input {
    display: none;
}

.toggle-switch {
    width: 46px;
    height: 24px;
    background: var(--glass-border);
    border-radius: 12px;
    position: relative;
    transition: var(--transition);
    flex-shrink: 0;
}

.toggle-switch::after {
    content: '';
    position: absolute;
    top: 3px;
    right: 3px;
    width: 18px;
    height: 18px;
    background: white;
    border-radius: 50%;
    transition: var(--transition);
}

.toggle-label input:checked + .toggle-switch {
    background: var(--primary);
}

.toggle-label input:checked + .toggle-switch::after {
    right: 25px;
}

input[type="range"] {
    width: 100%;
    height: 6px;
    background: var(--glass-border);
    border-radius: 3px;
    appearance: none;
    cursor: pointer;
}

input[type="range"]::-webkit-slider-thumb {
    appearance: none;
    width: 18px;
    height: 18px;
    background: var(--primary);
    border-radius: 50%;
    cursor: pointer;
    box-shadow: 0 0 8px var(--primary);
}

input[type="color"] {
    width: 100%;
    height: 40px;
    padding: 4px;
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: 8px;
    cursor: pointer;
}

.btn-save-settings {
    width: 100%;
    padding: 14px;
    background: linear-gradient(135deg, #00c853, #00e676);
    border: none;
    border-radius: 10px;
    color: white;
    font-family: var(--font-primary);
    font-size: 1rem;
    font-weight: 700;
    cursor: pointer;
    transition: var(--transition);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
}

.btn-save-settings:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 35px rgba(0, 200, 83, 0.35);
}

/* Stats Charts */
.stats-charts {
    display: flex;
    flex-direction: column;
    gap: 18px;
}

.chart-card {
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: 16px;
    padding: 20px;
}

.chart-card h3 {
    font-size: 1.05rem;
    font-weight: 700;
    margin-bottom: 16px;
    color: var(--text-primary);
}

.activity-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.activity-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 14px;
    background: var(--glass-bg);
    border-radius: 8px;
}

.activity-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #00ff88;
    flex-shrink: 0;
}

.activity-text {
    font-size: 0.85rem;
    color: var(--text-secondary);
}

/* === Notifications === */
#notification-container {
    position: fixed;
    top: 75px;
    left: 10px;
    right: 10px;
    z-index: 99999;
    display: flex;
    flex-direction: column;
    gap: 8px;
    pointer-events: none;
}

.notification {
    background: var(--glass-bg);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid var(--glass-border);
    border-radius: 12px;
    padding: 14px 18px;
    display: flex;
    align-items: center;
    gap: 10px;
    animation: notifSlideIn 0.4s ease;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
    pointer-events: auto;
}

.notification.success {
    border-color: #00c853;
}

.notification.error {
    border-color: #ff4444;
}

.notification.info {
    border-color: var(--primary);
}

@keyframes notifSlideIn {
    from {
        opacity: 0;
        transform: translateX(-100%);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

.notification.hide {
    animation: notifSlideOut 0.3s ease forwards;
}

@keyframes notifSlideOut {
    to {
        opacity: 0;
        transform: translateX(-100%);
    }
}

.notif-icon {
    font-size: 1.3rem;
    flex-shrink: 0;
}

.notif-message {
    flex: 1;
    font-size: 0.85rem;
    font-weight: 600;
}

.notif-close {
    background: none;
    border: none;
    color: var(--text-secondary);
    cursor: pointer;
    font-size: 1.1rem;
    padding: 4px;
}

/* === Footer === */
#main-footer {
    background: linear-gradient(180deg, transparent, rgba(2, 8, 23, 0.95));
    padding: 30px 20px;
    border-top: 1px solid var(--glass-border);
    text-align: center;
}

.footer-content {
    max-width: 500px;
    margin: 0 auto;
}

.footer-logo {
    font-size: 1.1rem;
    font-weight: 900;
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 12px;
}

.footer-text {
    color: var(--text-secondary);
    font-size: 0.82rem;
    margin-bottom: 18px;
}

.footer-links {
    display: flex;
    justify-content: center;
    gap: 20px;
    flex-wrap: wrap;
}

.footer-links a {
    color: var(--text-secondary);
    text-decoration: none;
    font-size: 0.85rem;
    font-weight: 600;
    transition: var(--transition);
}

.footer-links a:hover {
    color: var(--primary);
}

/* ============================================
   RESPONSIVE BREAKPOINTS
   ============================================ */

/* Tablet and up */
@media (min-width: 600px) {
    .hero-container {
        flex-direction: row;
        text-align: right;
        gap: 50px;
        padding: 40px 30px;
    }
    
    .hero-content {
        text-align: right;
    }
    
    .hero-buttons {
        flex-direction: row;
        width: auto;
    }
    
    .btn-hero {
        width: auto;
    }
    
    .image-frame {
        width: 300px;
        height: 300px;
    }
    
    .stats-grid {
        grid-template-columns: repeat(4, 1fr);
        max-width: 800px;
    }
    
    .features-grid {
        grid-template-columns: repeat(2, 1fr);
    }
    
    .members-grid {
        grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
        max-width: 900px;
    }
    
    .ranks-container {
        max-width: 750px;
    }
    
    .news-container {
        max-width: 650px;
    }
    
    .about-stats {
        grid-template-columns: repeat(3, 1fr);
    }
    
    .members-controls {
        flex-direction: row;
    }
    
    .filter-box select {
        width: auto;
        min-width: 160px;
    }
    
    .dashboard-cards {
        grid-template-columns: repeat(2, 1fr);
    }
    
    .actions-grid {
        grid-template-columns: repeat(3, 1fr);
    }
    
    .panel-header {
        flex-direction: row;
        flex-wrap: wrap;
    }
    
    .btn-add {
        width: auto;
    }
    
    .admin-list-item {
        flex-direction: row;
        justify-content: space-between;
    }
    
    .list-item-actions {
        justify-content: flex-start;
    }
    
    .stats-charts {
        flex-direction: row;
    }
    
    .chart-card {
        flex: 1;
    }
    
    .form-row {
        grid-template-columns: 1fr 1fr;
    }
}

/* Desktop */
@media (min-width: 1024px) {
    #main-header {
        padding: 0 30px;
    }
    
    .main-nav {
        display: flex;
    }
    
    .header-actions .btn-login {
        display: flex;
    }
    
    .mobile-menu-btn {
        display: none;
    }
    
    .section {
        padding: 50px 40px;
    }
    
    .hero-title .title-main {
        font-size: 4.5rem;
    }
    
    .title-line {
        font-size: 1.6rem;
    }
    
    .image-frame {
        width: 380px;
        height: 380px;
    }
    
    .hero-big-icon {
        font-size: 5rem;
    }
    
    .hero-big-text {
        font-size: 4rem;
    }
    
    .members-grid {
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        max-width: 1200px;
    }
    
    .ranks-container {
        max-width: 900px;
    }
    
    .news-container {
        max-width: 900px;
    }
    
    .admin-sidebar {
        position: relative;
        transform: translateX(0);
        width: 260px;
    }
    
    .sidebar-close {
        display: none;
    }
    
    .sidebar-toggle {
        display: none;
    }
    
    .sidebar-header {
        padding-left: 0;
    }
    
    .dashboard-cards {
        grid-template-columns: repeat(4, 1fr);
    }
    
    .notification-container {
        left: 20px;
        right: auto;
    }
    
    .notification {
        min-width: 280px;
        max-width: 380px;
    }
}

/* Large Desktop */
@media (min-width: 1400px) {
    .hero-container {
        max-width: 1300px;
        margin: 0 auto;
    }
    
    .members-grid {
        max-width: 1300px;
    }
}

/* Small mobile fixes */
@media (max-width: 360px) {
    .logo-text {
        font-size: 0.95rem;
    }
    
    .btn-glass .btn-text {
        display: none;
    }
    
    .btn-glass {
        padding: 9px 12px;
    }
    
    .hero-title .title-main {
        font-size: 2.2rem;
    }
    
    .image-frame {
        width: 220px;
        height: 220px;
    }
    
    .stats-grid {
        grid-template-columns: 1fr 1fr;
        gap: 10px;
    }
    
    .stat-card {
        padding: 18px 12px;
    }
    
    .values-grid {
        grid-template-columns: 1fr;
    }
    
    .about-stats {
        grid-template-columns: 1fr;
    }
}

/* Landscape mobile */
@media (max-height: 500px) and (orientation: landscape) {
    .hero-container {
        min-height: auto;
        padding: 20px;
        flex-direction: row;
    }
    
    .hero-image {
        display: none;
    }
    
    .section {
        min-height: auto;
        padding: 30px 15px;
    }
}

/* === Utility Classes === */
.hidden { display: none !important; }

/* === Mouse Glow Effect === */
.mouse-glow {
    position: fixed;
    width: 250px;
    height: 250px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(11, 78, 255, 0.12) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
    transform: translate(-50%, -50%);
    transition: opacity 0.3s;
}

/* === Pulse Animation === */
@keyframes pulse-glow {
    0%, 100% {
        filter: drop-shadow(0 0 8px rgba(11, 78, 255, 0.4));
    }
    50% {
        filter: drop-shadow(0 0 20px rgba(0, 212, 255, 0.7));
    }
}
