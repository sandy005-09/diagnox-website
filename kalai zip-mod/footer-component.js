class DiagnoxFooter extends HTMLElement {
    connectedCallback() {
        // Inject CSS styles into head if not already present
        if (!document.getElementById('diagnox-footer-styles')) {
            const style = document.createElement('style');
            style.id = 'diagnox-footer-styles';
            style.textContent = `
                .footer {
                    background: #000000;
                    padding: 24px 64px 16px;
                    width: 100%;
                    height: auto;
                    min-height: auto;
                    display: flex;
                    justify-content: center;
                    box-sizing: border-box;
                    font-family: 'Inter', sans-serif;
                }

                .footer-container {
                    width: 1312px; /* 1440 - 2 * 64 */
                    max-width: 100%;
                    height: 100%;
                    display: flex;
                    flex-direction: column;
                    gap: 32px;
                    box-sizing: border-box;
                    justify-content: space-between;
                }

                .footer-main-content {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    gap: 54px;
                    width: 100%;
                    flex-wrap: wrap;
                }

                .footer-left {
                    display: flex;
                    flex-direction: column;
                    width: 542px;
                    max-width: 100%;
                }

                .footer-brand-logo {
                    width: 161px;
                    height: 91px;
                    margin-bottom: 40px;
                    object-fit: contain;
                    filter: brightness(0) invert(1);
                    display: block;
                }

                .footer-nav-grid {
                    display: flex;
                    gap: 54px;
                    margin-bottom: 60px;
                }

                .footer-nav-col {
                    display: flex;
                    flex-direction: column;
                    gap: 24px;
                    flex: 1;
                }

                .footer-nav-col h4,
                .footer-nav-col .footer-heading-link {
                    font-family: 'Inter', sans-serif;
                    font-size: 18px;
                    font-weight: 700;
                    color: #ffffff;
                    letter-spacing: -0.4px;
                    line-height: 1.2;
                    margin: 0;
                    text-decoration: none;
                }

                .footer-nav-col .extra-links {
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                    margin-top: 0;
                }

                .footer-nav-col ul {
                    list-style: none;
                    padding: 0;
                    margin: 0;
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }

                .footer-nav-col ul li a,
                .footer-nav-col ul li a:link,
                .footer-nav-col ul li a:visited {
                    font-family: 'Inter', sans-serif;
                    font-size: 16px;
                    font-weight: 400;
                    color: #A3A3A3;
                    text-decoration: none;
                    line-height: 20px;
                    letter-spacing: -0.48px;
                    transition: color 0.2s ease;
                }

                .footer-nav-col ul li a:hover,
                .footer-nav-col ul li a:active {
                    color: #ffffff;
                }

                .footer-social-row {
                    display: flex;
                    gap: 24px;
                    align-items: center;
                }

                .footer-social-row a {
                    color: #ffffff;
                    opacity: 0.8;
                    transition: opacity 0.2s ease, transform 0.2s ease;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                }

                .footer-social-row a:hover {
                    opacity: 1;
                    transform: translateY(-1px);
                }

                .footer-social-row svg {
                    width: 24px;
                    height: 24px;
                }

                .footer-right {
                    width: 698px;
                    max-width: 100%;
                    display: flex;
                    flex-direction: column;
                }

                .footer-form-card {
                    background: #ffffff;
                    border-radius: 12px;
                    padding: 40px 36px;
                    width: 698px;
                    max-width: 100%;
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
                    box-sizing: border-box;
                    height: auto;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                }

                .footer-form-card h3 {
                    font-family: 'Inter', sans-serif;
                    font-size: 28px;
                    font-weight: 700;
                    color: #000000;
                    letter-spacing: -0.8px;
                    text-align: center;
                    margin-top: 0;
                    margin-bottom: 36px;
                }

                .form-fields {
                    display: flex;
                    flex-direction: column;
                    gap: 24px;
                }

                .field-group {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }

                .field-group label {
                    font-family: 'Inter', sans-serif;
                    font-size: 16px;
                    font-weight: 600;
                    color: #000000;
                }

                .field-group input,
                .field-group textarea {
                    background: #f2f2f2;
                    border: 1px solid #f2f2f2;
                    border-radius: 8px;
                    padding: 14px 16px;
                    font-size: 16px;
                    font-weight: 500;
                    color: #0d0d0d;
                    font-family: 'Inter', sans-serif;
                    outline: none;
                    resize: none;
                    box-sizing: border-box;
                    transition: border-color 0.2s ease, background-color 0.2s ease;
                }

                .field-group input::placeholder,
                .field-group textarea::placeholder {
                    color: #757575;
                }

                .field-group input:focus,
                .field-group textarea:focus {
                    border-color: #000000;
                    background: #ffffff;
                }

                .field-group textarea {
                    height: 154px;
                }

                .submit-btn {
                    background: #000000;
                    color: #ffffff;
                    border: none;
                    border-radius: 8px;
                    padding: 14px 32px;
                    font-size: 18px;
                    font-weight: 600;
                    width: 100%;
                    font-family: 'Inter', sans-serif;
                    cursor: pointer;
                    transition: background-color 0.2s ease;
                    box-sizing: border-box;
                }

                .submit-btn:hover {
                    background: #222222;
                }

                .footer-bottom-row {
                    display: flex;
                    justify-content: flex-start;
                    align-items: center;
                    width: 100%;
                    padding-top: 8px;
                    min-height: 28px;
                    gap: 16px;
                }

                .footer-copyright {
                    font-family: 'Inter', sans-serif;
                    font-size: 14px;
                    font-weight: 500;
                    color: #f2f2f2;
                    margin: 0;
                    line-height: 20px;
                    height: 20px;
                    display: flex;
                    align-items: center;
                    letter-spacing: -0.48px;
                }

                .footer-legal-links {
                    display: flex;
                    gap: 220px;
                    align-items: center;
                    justify-content: center;
                    width: min(698px, 100%);
                    min-height: 20px;
                    margin: 0;
                    margin-left: auto;
                }

                .footer-legal-links a {
                    font-family: 'Inter', sans-serif;
                    font-size: 14px;
                    font-weight: 500;
                    color: #f2f2f2;
                    text-decoration: underline;
                    text-underline-offset: 3px;
                    transition: color 0.2s ease;
                    line-height: 20px;
                    letter-spacing: -0.48px;
                    white-space: nowrap;
                    display: inline-flex;
                    align-items: center;
                    height: 20px;
                }

                .footer-legal-links a:hover {
                    color: #ffffff;
                }

                @media (max-width: 1300px) {
                    .footer-main-content {
                        flex-direction: column;
                        align-items: center;
                        gap: 60px;
                    }
                    
                    .footer-left {
                        width: 100%;
                        align-items: center;
                        text-align: center;
                    }
                    
                    .footer-nav-grid {
                        justify-content: center;
                        width: 100%;
                    }
                    
                    .footer-social-row {
                        justify-content: center;
                    }
                    
                    .footer-right {
                        width: 100%;
                    }
                    
                    .footer-bottom-row {
                        flex-direction: column;
                        align-items: center;
                        text-align: center;
                        position: static;
                        padding-top: 12px;
                    }

                    .footer-legal-links {
                        position: static;
                        transform: none;
                        margin-top: 12px;
                    }
                }
                @media (max-width: 600px) {
                    .footer-nav-grid {
                        flex-direction: column;
                        align-items: center;
                        gap: 40px;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        // Set the HTML structure
        this.innerHTML = `
            <footer class="footer">
                <div class="footer-container">
                    <div class="footer-main-content">
                        <div class="footer-left">
                            <a href="index.html" class="footer-logo-link">
                                <img src="pictures/work/Light Logo DiagnoX.png" alt="DiagnoX Logo" class="footer-brand-logo">
                            </a>
                            <div class="footer-nav-grid">
                                <div class="footer-nav-col">
                                    <h4>Solutions</h4>
                                    <ul>
                                        <li><a href="solutions.html#a1">Predictive Maintenance Alerts</a></li>
                                        <li><a href="solutions.html#b1">Vehicle Health Monitoring</a></li>
                                        <li><a href="solutions.html#c1">Driver Behaviour Monitoring</a></li>
                                        <li><a href="solutions.html#a2">Fleet Management</a></li>
                                        <li><a href="solutions.html#b2">GPS Location Tracking</a></li>
                                        <li><a href="solutions.html#c2">Fuel Monitoring</a></li>
                                        <li><a href="solutions.html#d2">Geo Fencing</a></li>
                                        <li><a href="solutions.html#e2">Trip Management System</a></li>
                                    </ul>
                                </div>
                                <div class="footer-nav-col">
                                    <h4>Industries</h4>
                                    <ul>
                                        <li><a href="industries.html#trucking">Trucking &amp; Logistics</a></li>
                                        <li><a href="industries.html#coldchain">Cold Chain</a></li>
                                        <li><a href="industries.html#passenger">Passenger Transport</a></li>
                                        <li><a href="industries.html#construction">Construction Fleet</a></li>
                                        <li><a href="industries.html#rental">Rental Fleet</a></li>
                                    </ul>
                                    <div class="extra-links">
                                        <a href="blog1.html" class="footer-heading-link">Resources</a>
                                        <a href="company.html" class="footer-heading-link">Company</a>
                                    </div>
                                </div>
                            </div>
                            <div class="footer-social-row">
                                <a href="https://www.linkedin.com/company/diagnox-technologies/posts/?feedView=all" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                                        <rect x="2" y="9" width="4" height="12"></rect>
                                        <circle cx="4" cy="4" r="2"></circle>
                                    </svg>
                                </a>
                                <a href="https://x.com/DiagnoXtech" target="_blank" rel="noopener noreferrer" aria-label="X">
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                                    </svg>
                                </a>
                                <a href="https://www.instagram.com/diagnox.tech/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                                    </svg>
                                </a>
                            </div>
                        </div>
                        <div class="footer-right" id="contact">
                            <div class="footer-form-card">
                                <h3>Get Early Access</h3>
                                <div class="form-fields">
                                    <div class="field-group">
                                        <label for="footer-email">Email address</label>
                                        <input type="email" id="footer-email" placeholder="fleetmanager@example.com">
                                    </div>
                                    <div class="field-group">
                                        <label for="footer-msg">Your message</label>
                                        <textarea id="footer-msg" placeholder="Enter your question or message"></textarea>
                                    </div>
                                    <button class="submit-btn" type="button">Contact Us</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="footer-bottom-row">
                        <p class="footer-copyright">&copy; 2026 DiagnoX. All rights reserved.</p>
                        <div class="footer-legal-links">
                            <a href="terms.html">Terms &amp; Conditions</a>
                            <a href="privacy.html">Privacy Notice</a>
                        </div>
                    </div>
                </div>
            </footer>
        `;

        // Handle submission behavior (sends to Supabase if available)
        const formBtn = this.querySelector('.submit-btn');
        if (formBtn) {
            formBtn.addEventListener('click', async () => {
                const emailInput = this.querySelector('#footer-email');
                const msgInput = this.querySelector('#footer-msg');
                const email = emailInput ? emailInput.value.trim() : '';
                const message = msgInput ? msgInput.value.trim() : '';

                if (!email) {
                    alert('Please enter your email address.');
                    return;
                }

                formBtn.disabled = true;
                formBtn.textContent = 'Sending...';

                const trySend = async () => {
                    if (window.addLead) {
                        try {
                            await window.addLead(email, message);
                            // clear inputs and show success state
                            if (emailInput) emailInput.value = '';
                            if (msgInput) msgInput.value = '';
                            formBtn.textContent = 'Sent ✓';
                            formBtn.style.background = '#1a6e3a';
                            return true;
                        } catch (err) {
                            console.error('Supabase insert failed', err);
                            alert('Failed to send. Please try again later.');
                            formBtn.disabled = false;
                            formBtn.textContent = 'Contact Us';
                            return false;
                        }
                    } else {
                        return null; // indicates not initialized
                    }
                };

                // If Supabase helper isn't present, try to dynamically load initializer
                if (typeof window.addLead !== 'function') {
                    if (!document.querySelector('script[src="supabase-init.js"][type="module"]')) {
                        const s = document.createElement('script');
                        s.type = 'module';
                        s.src = 'supabase-init.js';
                        document.head.appendChild(s);
                    }

                    // wait briefly for initializer to run
                    const start = Date.now();
                    while (typeof window.addLead !== 'function' && Date.now() - start < 5000) {
                        // eslint-disable-next-line no-await-in-loop
                        await new Promise(r => setTimeout(r, 200));
                    }
                }

                const result = await trySend();
                if (result === null) {
                    // Supabase not available — fallback to UI-only success
                    formBtn.textContent = 'Sent ✓';
                    formBtn.style.background = '#1a6e3a';
                }
            });
        }

        // Make custom element block-level so getBoundingClientRect works correctly
        this.style.display = 'block';

        // Handle navbar — stops just above the footer when scrolling down
        const navOuter = document.querySelector('.navbar-outer');
        if (navOuter) {
            // Use the actual <footer> element inside for accurate layout rect
            const footerEl = this.querySelector('.footer') || this;

            const updateNavPosition = () => {
                const navHeight = navOuter.offsetHeight;
                // Footer's top edge relative to the current viewport
                const footerTopInViewport = footerEl.getBoundingClientRect().top;

                if (footerTopInViewport <= navHeight) {
                    // Navbar would overlap the footer — pin it just above footer top
                    const absTop = Math.round(window.scrollY + footerTopInViewport - navHeight);
                    navOuter.style.position = 'absolute';
                    navOuter.style.top  = absTop + 'px';
                    navOuter.style.left  = '0';
                    navOuter.style.right = '0';
                } else {
                    // Normal fixed position — float at top of viewport
                    navOuter.style.position = 'fixed';
                    navOuter.style.top  = '0';
                    navOuter.style.left  = '0';
                    navOuter.style.right = '0';
                }
            };

            window.addEventListener('scroll', updateNavPosition, { passive: true });
            window.addEventListener('resize', updateNavPosition);

            // Delay first run until browser has fully laid out the page
            requestAnimationFrame(() => {
                requestAnimationFrame(updateNavPosition);
            });
        }
    }
}

customElements.define('diagnox-footer', DiagnoxFooter);

