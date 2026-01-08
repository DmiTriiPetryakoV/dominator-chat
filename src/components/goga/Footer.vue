<template>
    <footer class="footer">
        <div class="footer-content">
            <!-- Лого и описание -->
            <div class="footer-section">
                <div class="footer-logo">
                    <div class="logo-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8 12H16M12 8V16M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" 
                                  stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                    <div class="logo-text">
                        <h3>Dominant Chat</h3>
                        <p>Dominate your conversations</p>
                    </div>
                </div>
                <p class="footer-description">
                    Самый быстрый мессенджер с нулевой задержкой. 
                    Бесплатно. Навсегда. Без компромиссов.
                </p>
                <div class="social-links">
                    <a href="#" class="social-link">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" 
                                  stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span>GitHub</span>
                    </a>
                    <a href="#" class="social-link">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" 
                                  stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span>Telegram</span>
                    </a>
                </div>
            </div>
            
            <!-- Быстрые ссылки -->
            <div class="footer-section">
                <h4><span class="section-number">01</span>Навигация</h4>
                <ul class="footer-links">
                    <li>
                        <a href="#">
                            <span class="link-number">/01</span>
                            <span class="link-text">Главная</span>
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            <span class="link-number">/02</span>
                            <span class="link-text">Возможности</span>
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            <span class="link-number">/03</span>
                            <span class="link-text">О проекте</span>
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            <span class="link-number">/04</span>
                            <span class="link-text">FAQ</span>
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            <span class="link-number">/05</span>
                            <span class="link-text">Контакты</span>
                        </a>
                    </li>
                </ul>
            </div>
            
            <!-- Технологии -->
            <div class="footer-section">
                <h4><span class="section-number">02</span>Технологии</h4>
                <ul class="tech-stack">
                    <li>
                        <span class="tech-icon">⚡</span>
                        <span class="tech-text">Vue.js 3</span>
                    </li>
                    <li>
                        <span class="tech-icon">⚡</span>
                        <span class="tech-text">Node.js</span>
                    </li>
                    <li>
                        <span class="tech-icon">⚡</span>
                        <span class="tech-text">WebSocket</span>
                    </li>
                    <li>
                        <span class="tech-icon">⚡</span>
                        <span class="tech-text">MongoDB</span>
                    </li>
                    <li>
                        <span class="tech-icon">⚡</span>
                        <span class="tech-text">256-bit E2EE</span>
                    </li>
                </ul>
            </div>
            
            <!-- Контакты и подписка -->
            <div class="footer-section">
                <h4><span class="section-number">03</span>Контакты</h4>
                <div class="contact-info">
                    <div class="contact-item">
                        <div class="contact-icon-wrapper">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" stroke-width="2"/>
                                <polyline points="22,6 12,13 2,6" stroke="currentColor" stroke-width="2"/>
                            </svg>
                        </div>
                        <div class="contact-details">
                            <span class="contact-label">Email</span>
                            <span class="contact-value">support@dominant.chat</span>
                        </div>
                    </div>
                    <div class="contact-item">
                        <div class="contact-icon-wrapper">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" stroke="currentColor" stroke-width="2"/>
                                <path d="M2 12h20" stroke="currentColor" stroke-width="2"/>
                                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" stroke="currentColor" stroke-width="2"/>
                            </svg>
                        </div>
                        <div class="contact-details">
                            <span class="contact-label">Web</span>
                            <span class="contact-value">dominant.chat</span>
                        </div>
                    </div>
                    <div class="contact-item">
                        <div class="contact-icon-wrapper">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" stroke-width="2"/>
                                <circle cx="12" cy="10" r="3" stroke="currentColor" stroke-width="2"/>
                            </svg>
                        </div>
                        <div class="contact-details">
                            <span class="contact-label">Location</span>
                            <span class="contact-value">Великий Новгород, Россия</span>
                        </div>
                    </div>
                </div>
                
                <div class="newsletter">
                    <h5>Подписка на обновления</h5>
                    <div class="newsletter-input">
                        <div class="input-wrapper">
                            <svg class="input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" stroke-width="2"/>
                                <polyline points="22,6 12,13 2,6" stroke="currentColor" stroke-width="2"/>
                            </svg>
                            <input type="email" placeholder="Ваш email">
                        </div>
                        <button class="send-button">
                            <span>Отправить</span>
                            <svg class="send-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="footer-bottom">
            <div class="copyright">
                <span>© 2026 Dominant Chat. Все права защищены.</span>
                <div class="made-in-russia">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" stroke="currentColor" stroke-width="2"/>
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" stroke="currentColor" stroke-width="2"/>
                    </svg>
                    <span>Сделано в России</span>
                </div>
            </div>
            <div class="footer-legal">
                <a href="#">
                    <span class="legal-text">Политика конфиденциальности</span>
                </a>
                <div class="legal-divider"></div>
                <a href="#">
                    <span class="legal-text">Условия использования</span>
                </a>
                <div class="legal-divider"></div>
                <a href="#">
                    <span class="legal-text">Cookie</span>
                </a>
            </div>
        </div>
        
        <!-- Decorative elements -->
        <div class="footer-decoration">
            <div class="decoration-circle"></div>
            <div class="decoration-circle"></div>
            <div class="decoration-circle"></div>
        </div>
    </footer>
</template>

<script setup>

</script>

<style scoped>
.footer {
    width: 100%;
    background: linear-gradient(180deg, #0a0a14 0%, #050510 100%);
    color: var(--text);
    position: relative;
    overflow: hidden;
    margin-top: 6rem;
    padding: 4rem 2rem 2rem;
    border-top: 1px solid rgba(106, 17, 203, 0.1);
}

.footer::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--accent), transparent);
    opacity: 0.3;
}

.footer-content {
    max-width: 1400px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 3rem;
    padding-bottom: 3rem;
    position: relative;
    z-index: 2;
}

.footer-section {
    display: flex;
    flex-direction: column;
    gap: 1.8rem;
}

.footer-logo {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1rem;
}

.logo-icon {
    width: 48px;
    height: 48px;
    background: linear-gradient(135deg, var(--accent), var(--secondary));
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    box-shadow: 0 4px 20px rgba(106, 17, 203, 0.3);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.logo-icon:hover {
    transform: rotate(15deg);
    box-shadow: 0 6px 25px rgba(106, 17, 203, 0.4);
}

.logo-text h3 {
    font-size: 1.4rem;
    margin: 0;
    background: linear-gradient(90deg, var(--accent), var(--secondary));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    font-weight: 700;
    letter-spacing: -0.5px;
}

.logo-text p {
    font-size: 0.85rem;
    color: #8a8aa3;
    margin: 0.2rem 0 0 0;
    letter-spacing: 0.5px;
}

.footer-description {
    color: #8a8aa3;
    line-height: 1.7;
    font-size: 0.95rem;
    position: relative;
    padding-left: 1rem;
    border-left: 2px solid rgba(106, 17, 203, 0.3);
}

.social-links {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
}

.social-link {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    color: var(--text);
    text-decoration: none;
    font-size: 0.9rem;
    padding: 0.5rem 1rem;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 10px;
    transition: all 0.3s ease;
}

.social-link:hover {
    background: linear-gradient(90deg, var(--accent), var(--secondary));
    border-color: transparent;
    transform: translateY(-3px);
    box-shadow: 0 5px 20px rgba(106, 17, 203, 0.3);
}

.social-link svg {
    stroke: currentColor;
}

h4 {
    font-size: 1.1rem;
    margin-bottom: 1rem;
    color: white;
    position: relative;
    display: flex;
    align-items: center;
    gap: 0.8rem;
}

.section-number {
    font-size: 0.8rem;
    color: var(--accent);
    opacity: 0.7;
    font-weight: 600;
}

.footer-links, .tech-stack {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
}

.footer-links a {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    color: #8a8aa3;
    text-decoration: none;
    transition: all 0.3s ease;
    font-size: 0.95rem;
    padding: 0.4rem 0;
    border-radius: 6px;
    position: relative;
    overflow: hidden;
}

.footer-links a::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 0;
    background: rgba(106, 17, 203, 0.1);
    transition: width 0.3s ease;
}

.footer-links a:hover::before {
    width: 100%;
}

.footer-links a:hover {
    color: var(--accent);
    padding-left: 1rem;
}

.link-number {
    font-size: 0.8rem;
    color: var(--accent);
    font-weight: 600;
    min-width: 30px;
}

.link-text {
    position: relative;
}

.link-text::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 0;
    height: 1px;
    background: var(--accent);
    transition: width 0.3s ease;
}

.footer-links a:hover .link-text::after {
    width: 100%;
}

.tech-stack li {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    color: #8a8aa3;
    font-size: 0.95rem;
    padding: 0.4rem 0;
    transition: all 0.3s ease;
}

.tech-stack li:hover {
    color: white;
    transform: translateX(5px);
}

.tech-icon {
    color: var(--accent);
    font-size: 0.9rem;
}

.tech-text {
    position: relative;
}

.contact-info {
    display: flex;
    flex-direction: column;
    gap: 1.2rem;
}

.contact-item {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
}

.contact-icon-wrapper {
    width: 36px;
    height: 36px;
    background: rgba(106, 17, 203, 0.1);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    color: var(--accent);
}

.contact-details {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
}

.contact-label {
    font-size: 0.8rem;
    color: var(--accent);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.contact-value {
    font-size: 0.9rem;
    color: #8a8aa3;
    transition: color 0.3s ease;
}

.contact-item:hover .contact-value {
    color: white;
}

.newsletter {
    margin-top: 1rem;
}

.newsletter h5 {
    font-size: 1rem;
    margin-bottom: 1rem;
    color: white;
    font-weight: 600;
}

.newsletter-input {
    display: flex;
    gap: 0.8rem;
}

.input-wrapper {
    flex: 1;
    position: relative;
    display: flex;
    align-items: center;
}

.input-icon {
    position: absolute;
    left: 1rem;
    color: #8a8aa3;
    pointer-events: none;
}

.newsletter-input input {
    width: 100%;
    padding: 0.8rem 1rem 0.8rem 2.5rem;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    color: var(--text);
    font-size: 0.95rem;
    outline: none;
    transition: all 0.3s ease;
}

.newsletter-input input:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 2px rgba(106, 17, 203, 0.2);
    background: rgba(255, 255, 255, 0.05);
}

.send-button {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.8rem 1.5rem;
    background: linear-gradient(135deg, var(--accent), var(--secondary));
    border: none;
    border-radius: 12px;
    color: white;
    font-size: 0.95rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    white-space: nowrap;
}

.send-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(106, 17, 203, 0.4);
}

.send-icon {
    transition: transform 0.3s ease;
}

.send-button:hover .send-icon {
    transform: translateX(3px);
}

.footer-bottom {
    max-width: 1400px;
    margin: 3rem auto 0;
    padding-top: 2rem;
    border-top: 1px solid rgba(255, 255, 255, 0.05);
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 1.5rem;
    position: relative;
    z-index: 2;
}

.copyright {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    font-size: 0.9rem;
    color: #8a8aa3;
}

.made-in-russia {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--accent);
    font-weight: 600;
    font-size: 0.85rem;
}

.made-in-russia svg {
    stroke: var(--accent);
}

.footer-legal {
    display: flex;
    align-items: center;
    gap: 1.5rem;
}

.footer-legal a {
    display: flex;
    align-items: center;
    color: #8a8aa3;
    text-decoration: none;
    font-size: 0.85rem;
    transition: color 0.3s ease;
    position: relative;
    padding: 0.2rem 0;
}

.footer-legal a::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 1px;
    background: var(--accent);
    transition: width 0.3s ease;
}

.footer-legal a:hover {
    color: white;
}

.footer-legal a:hover::after {
    width: 100%;
}

.legal-divider {
    width: 1px;
    height: 12px;
    background: rgba(255, 255, 255, 0.1);
}

/* Decorative elements */
.footer-decoration {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    overflow: hidden;
    pointer-events: none;
}

.decoration-circle {
    position: absolute;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(106, 17, 203, 0.1) 0%, transparent 70%);
}

.decoration-circle:nth-child(1) {
    width: 300px;
    height: 300px;
    top: -150px;
    right: -100px;
}

.decoration-circle:nth-child(2) {
    width: 200px;
    height: 200px;
    bottom: -100px;
    left: -50px;
}

.decoration-circle:nth-child(3) {
    width: 150px;
    height: 150px;
    bottom: 50px;
    right: 30%;
}

/* Responsive design */
@media (max-width: 1024px) {
    .footer-content {
        grid-template-columns: repeat(2, 1fr);
        gap: 2.5rem;
    }
}

@media (max-width: 768px) {
    .footer {
        padding: 3rem 1.5rem 1.5rem;
        margin-top: 4rem;
    }
    
    .footer-content {
        grid-template-columns: 1fr;
        gap: 2.5rem;
    }
    
    .footer-bottom {
        flex-direction: column;
        text-align: center;
        gap: 1.5rem;
    }
    
    .footer-legal {
        justify-content: center;
        flex-wrap: wrap;
    }
    
    .newsletter-input {
        flex-direction: column;
    }
    
    .send-button {
        width: 100%;
        justify-content: center;
    }
}

@media (max-width: 480px) {
    .footer {
        padding: 2rem 1rem 1rem;
    }
    
    .social-links {
        justify-content: center;
    }
    
    .footer-legal {
        flex-direction: column;
        gap: 1rem;
    }
    
    .legal-divider {
        display: none;
    }
    
    .contact-item {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
    }
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.footer-section {
    animation: fadeInUp 0.6s ease forwards;
    opacity: 0;
}

.footer-section:nth-child(1) { animation-delay: 0.1s; }
.footer-section:nth-child(2) { animation-delay: 0.2s; }
.footer-section:nth-child(3) { animation-delay: 0.3s; }
.footer-section:nth-child(4) { animation-delay: 0.4s; }
</style>