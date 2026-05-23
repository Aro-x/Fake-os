        let draggedWindow = null;
        let offset = { x: 0, y: 0 };
        let windowCounter = 0;

        // Window definitions
        const windows = {
            'html-lesson': {
                title: 'HTML Basics',
                icon: '🏷️',
                content: `
                    <h2>🏷️ HTML Basics</h2>
                    <p>HTML (HyperText Markup Language) is the standard markup language for creating web pages.</p>
                    
                    <h3>Basic Structure:</h3>
                    <div class="code-block">&lt;!DOCTYPE html&gt;<br>&lt;html&gt;<br>&lt;head&gt;<br>&lt;title&gt;Page Title&lt;/title&gt;<br>&lt;/head&gt;<br>&lt;body&gt;<br>&lt;h1&gt;Hello World&lt;/h1&gt;<br>&lt;/body&gt;<br>&lt;/html&gt;</div>

                    <h3>Common HTML Tags:</h3>
                    <ul>
                        <li><code>&lt;h1&gt;-&lt;h6&gt;</code> - Headings</li>
                        <li><code>&lt;p&gt;</code> - Paragraph</li>
                        <li><code>&lt;a&gt;</code> - Hyperlink</li>
                        <li><code>&lt;img&gt;</code> - Image</li>
                        <li><code>&lt;div&gt;</code> - Container</li>
                        <li><code>&lt;span&gt;</code> - Inline container</li>
                        <li><code>&lt;ul&gt;</code> - Unordered list</li>
                        <li><code>&lt;table&gt;</code> - Data table</li>
                    </ul>

                    <h3>Semantic Tags:</h3>
                    <ul>
                        <li><code>&lt;header&gt;</code> - Header section</li>
                        <li><code>&lt;nav&gt;</code> - Navigation</li>
                        <li><code>&lt;article&gt;</code> - Article content</li>
                        <li><code>&lt;section&gt;</code> - Section block</li>
                        <li><code>&lt;footer&gt;</code> - Footer section</li>
                    </ul>
                `
            },
            'css-lesson': {
                title: 'CSS Styling',
                icon: '🎨',
                content: `
                    <h2>🎨 CSS Styling</h2>
                    <p>CSS (Cascading Style Sheets) is used to style HTML elements and control the layout.</p>

                    <h3>CSS Selectors:</h3>
                    <div class="code-block">/* Element Selector */<br>p { color: blue; }<br><br>/* Class Selector */<br>.highlight { background: yellow; }<br><br>/* ID Selector */<br>#main { font-size: 20px; }</div>

                    <h3>Common CSS Properties:</h3>
                    <ul>
                        <li><code>color</code> - Text color</li>
                        <li><code>background</code> - Background color</li>
                        <li><code>margin</code> - Outer spacing</li>
                        <li><code>padding</code> - Inner spacing</li>
                        <li><code>border</code> - Border styling</li>
                        <li><code>font-size</code> - Text size</li>
                        <li><code>display</code> - Display type</li>
                        <li><code>position</code> - Position type</li>
                    </ul>

                    <h3>Pseudo-Classes:</h3>
                    <div class="code-block">a:hover { color: red; }<br>button:active { transform: scale(0.95); }<br>input:focus { border-color: blue; }</div>

                    <h3>Flexbox & Grid:</h3>
                    <ul>
                        <li><code>display: flex</code> - Flexible layout</li>
                        <li><code>display: grid</code> - Grid layout</li>
                        <li><code>justify-content</code> - Align main axis</li>
                        <li><code>align-items</code> - Align cross axis</li>
                    </ul>
                `
            },
            'editor': {
                title: 'Notes',
                icon: '📝',
                content: `
                    <h2>📝 Notes</h2>
                    <textarea id="notes-area" style="width: 100%; height: 300px; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1); border-radius: 4px; color: #fff; padding: 10px; font-family: monospace; resize: none;" placeholder="Take your notes here..."></textarea>
                `
            },
            'about': {
                title: 'About',
                icon: 'ℹ️',
                content: `
                    <h2>ℹ️ About Windows 12 Learning</h2>
                    <p>Welcome to Windows 12 Learning Platform!</p>
                    
                    <h3>Features:</h3>
                    <ul>
                        <li>Movable floating windows</li>
                        <li>Interactive lessons on HTML & CSS</li>
                        <li>Notes application</li>
                        <li>Windows 12-inspired UI</li>
                        <li>Live clock and taskbar</li>
                    </ul>

                    <h3>How to Use:</h3>
                    <ul>
                        <li>Double-click desktop icons to open windows</li>
                        <li>Drag the window title bar to move</li>
                        <li>Click X button to close</li>
                        <li>Use taskbar for quick access</li>
                    </ul>

                    <p style="margin-top: 16px;">Built with HTML, CSS, and JavaScript</p>
                `
            },
            'vscode': {
                title: 'VS Code',
                icon: '⚙️',
                content: `
                    <div style="display: flex; height: 100%; flex-direction: column; gap: 12px;">
                        <div style="display: flex; gap: 12px; flex: 1; min-height: 0;">
                            <div style="flex: 1; background: rgba(0, 0, 0, 0.3); border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.1); padding: 12px; overflow-y: auto; display: flex; flex-direction: column;">
                                <h3 style="margin-bottom: 10px;">📄 HTML/CSS Editor</h3>
                                <textarea id="code-editor" style="flex: 1; background: rgba(0, 0, 0, 0.5); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 4px; color: #61dafb; padding: 10px; font-family: 'Courier New', monospace; font-size: 12px; resize: none;">&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
    &lt;title&gt;My Page&lt;/title&gt;
    &lt;style&gt;
        body {
            font-family: Arial;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            margin: 0;
            padding: 20px;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            background: white;
            padding: 30px;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }
        h1 {
            color: #333;
            text-align: center;
        }
        p {
            color: #666;
            line-height: 1.6;
        }
        button {
            background: #667eea;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 6px;
            cursor: pointer;
        }
        button:hover {
            background: #764ba2;
        }
    &lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;div class="container"&gt;
        &lt;h1&gt;Welcome to VS Code Editor! 👨‍💻&lt;/h1&gt;
        &lt;p&gt;Edit the code on the left and see the result on the right in real-time!&lt;/p&gt;
        &lt;button&gt;Click Me!&lt;/button&gt;
    &lt;/div&gt;
&lt;/body&gt;
&lt;/html&gt;</textarea>
                            </div>
                            <div style="flex: 1; background: rgba(0, 0, 0, 0.2); border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.1); padding: 12px; overflow-y: auto; display: flex; flex-direction: column;">
                                <h3 style="margin-bottom: 10px;">👁️ Live Preview</h3>
                                <iframe id="preview-frame" style="flex: 1; border: none; border-radius: 6px; background: white; min-height: 300px;"></iframe>
                            </div>
                        </div>
                        <button onclick="updatePreview()" style="background: #00a4ef; color: #000; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; font-weight: 600; margin-top: 10px;">🔄 Update Preview</button>
                    </div>
                `
            },
            'browser': {
                title: 'Microsoft Edge',
                icon: '🌐',
                content: `
                    <div class="browser-window">
                        <div class="browser-header">
                            <button class="browser-btn" onclick="browserBack()">←</button>
                            <button class="browser-btn" onclick="browserForward()">→</button>
                            <button class="browser-btn" onclick="browserReload()">↻</button>
                            <input type="text" id="address-bar" class="address-bar" value="https://example.com" onkeypress="handleBrowserNav(event)" placeholder="Enter URL...">
                            <button class="browser-btn" onclick="navigateToURL()">⏎</button>
                        </div>
                        <div class="browser-content" id="browser-content">
                            <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; gap: 20px; padding: 20px;">
                                <div style="font-size: 48px;">🌐</div>
                                <p style="color: #b0b0b0; text-align: center; max-width: 400px;">
                                    Enter a website URL above (e.g., https://example.com) and press Enter to load it.
                                </p>
                                <div style="background: rgba(0,0,0,0.2); padding: 15px; border-radius: 8px; text-align: center; font-size: 12px; color: #888;">
                                    <p><strong>Popular Sites:</strong></p>
                                    <p>example.com • github.com • wikipedia.org • stackoverflow.com</p>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            'ai': {
                title: 'Claude - AI Assistant',
                icon: '✨',
                content: `
                    <div class="ai-chat">
                        <div class="chat-messages" id="chat-messages">
                            <div class="chat-message ai">👋 Hi, I'm Claude. I'm an AI assistant made by Anthropic. I'm here to help you with coding, learning, and answering questions about HTML, CSS, JavaScript, and web development. What can I help you with?</div>
                        </div>
                        <div class="chat-input-area">
                            <input type="text" id="ai-input" placeholder="Ask me anything..." onkeypress="handleAIInput(event)">
                            <button onclick="sendAIMessage()">Send</button>
                        </div>
                    </div>
                `
            },
            'disk': {
                title: 'Disk Management',
                icon: '💾',
                content: `
                    <h2>💾 Disk Management</h2>
                    <div style="display: flex; flex-direction: column; gap: 20px;">
                        <div>
                            <h3 style="color: #00a4ef; margin-bottom: 12px;">📊 Storage Overview</h3>
                            <div style="background: rgba(0,0,0,0.3); border-radius: 8px; padding: 15px;">
                                <div style="margin-bottom: 15px;">
                                    <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                                        <span>Total Storage:</span>
                                        <strong>1.756 TB</strong>
                                    </div>
                                    <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                                        <span>Used:</span>
                                        <strong style="color: #ff8800;">843 GB (48%)</strong>
                                    </div>
                                    <div style="display: flex; justify-content: space-between;">
                                        <span>Available:</span>
                                        <strong style="color: #00d100;">913 GB (52%)</strong>
                                    </div>
                                </div>
                                <div style="width: 100%; height: 20px; background: rgba(0,0,0,0.5); border-radius: 10px; overflow: hidden; margin-top: 10px;">
                                    <div style="width: 48%; height: 100%; background: linear-gradient(90deg, #ff8800, #ffaa00);"></div>
                                </div>
                            </div>
                        </div>
                        
                        <div>
                            <h3 style="color: #00a4ef; margin-bottom: 12px;">💿 Disk Partitions</h3>
                            <div id="disk-partitions-list" style="display: flex; flex-direction: column; gap: 12px;">
                            </div>
                        </div>

                        <div>
                            <h3 style="color: #00a4ef; margin-bottom: 12px;">🛠️ Actions</h3>
                            <button onclick="alert('Defragmentation would start here in a real OS');" style="width: 100%; padding: 10px; background: rgba(0,164,239,0.2); border: 1px solid rgba(0,164,239,0.4); border-radius: 6px; color: #00a4ef; cursor: pointer; margin-bottom: 8px;">Optimize Drives</button>
                            <button onclick="alert('Disk cleanup would open here');" style="width: 100%; padding: 10px; background: rgba(0,164,239,0.2); border: 1px solid rgba(0,164,239,0.4); border-radius: 6px; color: #00a4ef; cursor: pointer;">Disk Cleanup</button>
                        </div>
                    </div>
                `
            }
        };

        function openWindow(id) {
            const windowData = windows[id];
            if (!windowData) return;

            const container = document.getElementById('windows-container');
            const windowEl = document.createElement('div');
            const uniqueId = `window-${id}-${windowCounter++}`;
            
            windowEl.className = 'window';
            windowEl.id = uniqueId;
            windowEl.style.left = (100 + Math.random() * 200) + 'px';
            windowEl.style.top = (80 + Math.random() * 150) + 'px';
            windowEl.dataset.originalLeft = windowEl.style.left;
            windowEl.dataset.originalTop = windowEl.style.top;
            windowEl.dataset.originalWidth = '';
            windowEl.dataset.originalHeight = '';

            windowEl.innerHTML = `
                <div class="window-header" onmousedown="startDrag(event, '${uniqueId}')">
                    <div class="window-title">${windowData.icon} ${windowData.title}</div>
                    <div class="window-controls">
                        <button class="window-btn" onclick="minimizeWindow('${uniqueId}')">_</button>
                        <button class="window-btn" onclick="maximizeWindow('${uniqueId}')">□</button>
                        <button class="window-btn close" onclick="closeWindow('${uniqueId}')">✕</button>
                    </div>
                </div>
                <div class="window-content content">
                    ${windowData.content}
                </div>
            `;

            windowEl.addEventListener('mousedown', (e) => {
                if (e.target.closest('.window-header') && !e.target.closest('.window-btn')) {
                    bringWindowToFront(uniqueId);
                }
            });

            windowEl.addEventListener('click', () => {
                bringWindowToFront(uniqueId);
            });

            container.appendChild(windowEl);
        }

        function bringWindowToFront(id) {
            const windowEl = document.getElementById(id);
            if (!windowEl) return;

            // Remove front class from all windows
            document.querySelectorAll('.window.front').forEach(win => {
                win.classList.remove('front');
            });

            // Add front class to current window
            windowEl.classList.add('front');
        }

        function maximizeWindow(id) {
            const windowEl = document.getElementById(id);
            if (!windowEl) return;

            if (windowEl.classList.contains('maximized')) {
                // Restore
                windowEl.classList.remove('maximized');
                windowEl.style.left = windowEl.dataset.originalLeft;
                windowEl.style.top = windowEl.dataset.originalTop;
                if (windowEl.dataset.originalWidth) {
                    windowEl.style.width = windowEl.dataset.originalWidth;
                    windowEl.style.height = windowEl.dataset.originalHeight;
                }
            } else {
                // Maximize
                windowEl.dataset.originalLeft = windowEl.style.left;
                windowEl.dataset.originalTop = windowEl.style.top;
                windowEl.dataset.originalWidth = windowEl.style.width;
                windowEl.dataset.originalHeight = windowEl.style.height;
                windowEl.classList.add('maximized');
            }

            bringWindowToFront(id);
        }

        function closeWindow(id) {
            const windowEl = document.getElementById(id);
            if (windowEl) {
                windowEl.style.animation = 'slideWindowIn 0.3s ease-out reverse forwards';
                setTimeout(() => windowEl.remove(), 300);
            }
        }

        function minimizeWindow(id) {
            const windowEl = document.getElementById(id);
            if (windowEl) {
                windowEl.classList.toggle('hidden');
            }
        }

        function startDrag(event, windowId) {
            const windowEl = document.getElementById(windowId);
            
            // Don't drag if maximized
            if (windowEl.classList.contains('maximized')) return;

            draggedWindow = windowEl;
            bringWindowToFront(windowId);
            
            const rect = windowEl.getBoundingClientRect();
            offset.x = event.clientX - rect.left;
            offset.y = event.clientY - rect.top;

            document.addEventListener('mousemove', drag);
            document.addEventListener('mouseup', stopDrag);
        }

        function drag(event) {
            if (!draggedWindow) return;

            const mainArea = document.querySelector('.main-area');
            const rect = mainArea.getBoundingClientRect();

            let x = event.clientX - rect.left - offset.x;
            let y = event.clientY - rect.top - offset.y;

            x = Math.max(0, Math.min(x, rect.width - draggedWindow.offsetWidth));
            y = Math.max(0, Math.min(y, rect.height - draggedWindow.offsetHeight));

            draggedWindow.style.left = x + 'px';
            draggedWindow.style.top = y + 'px';
        }

        function stopDrag() {
            document.removeEventListener('mousemove', drag);
            document.removeEventListener('mouseup', stopDrag);
            draggedWindow = null;
        }

        function updateClock() {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const seconds = String(now.getSeconds()).padStart(2, '0');
            document.getElementById('time').textContent = `${hours}:${minutes}:${seconds}`;

            const year = now.getFullYear();
            const month = String(now.getMonth() + 1).padStart(2, '0');
            const day = String(now.getDate()).padStart(2, '0');
            document.getElementById('date').textContent = `${year}/${month}/${day}`;
        }

        function sendMessage() {
            const input = document.getElementById('copilot-input');
            const message = input.value.trim();
            if (message) {
                alert('Message sent: ' + message);
                input.value = '';
            }
        }

        function sendAIMessage() {
            const input = document.getElementById('ai-input');
            const message = input.value.trim();
            if (message) {
                const messagesContainer = document.getElementById('chat-messages');
                
                // Add user message
                const userMsg = document.createElement('div');
                userMsg.className = 'chat-message user';
                userMsg.textContent = message;
                messagesContainer.appendChild(userMsg);
                
                // Generate contextual AI response based on user input
                const userLower = message.toLowerCase();
                let response = '🤖 I\'m not sure about that. Can you rephrase your question?';
                
                if (userLower.includes('html') || userLower.includes('tag') || userLower.includes('markup')) {
                    response = '🏷️ HTML is the foundation of web pages! It uses tags like <div>, <p>, <h1> to structure content. Check out the HTML Lesson on your desktop for more details!';
                } else if (userLower.includes('css') || userLower.includes('style') || userLower.includes('design')) {
                    response = '🎨 CSS is used to style HTML elements! You can change colors, fonts, spacing, and layouts. Open the CSS Lesson to learn more about selectors, flexbox, and grid!';
                } else if (userLower.includes('javascript') || userLower.includes('js') || userLower.includes('interact')) {
                    response = '⚙️ JavaScript adds interactivity to web pages! It can handle user events, manipulate the DOM, and much more. Great for building dynamic applications!';
                } else if (userLower.includes('help') || userLower.includes('how')) {
                    response = '💡 I can help you learn web development! Ask me about HTML, CSS, JavaScript, or any web development topic. I\'m here to assist!';
                } else if (userLower.includes('hello') || userLower.includes('hi')) {
                    response = '👋 Hello! Welcome to the AI Assistant. I\'m here to help you with web development questions. What would you like to learn?';
                } else if (userLower.includes('what') || userLower.includes('explain')) {
                    response = '📚 Great question! Web development involves three main technologies: HTML (structure), CSS (styling), and JavaScript (interactivity). Together they create amazing websites!';
                } else if (userLower.includes('thanks') || userLower.includes('thank you')) {
                    response = '😊 You\'re welcome! If you have more questions about web development, feel free to ask anytime!';
                } else {
                    const responses = [
                        '🤖 That\'s an interesting topic! Related to web development?',
                        '✨ I see! Let me help you understand that better...',
                        '💡 Good question! This connects to web development concepts...',
                        '🎯 That\'s important! Here\'s what you should know...',
                        '📚 Fascinating! Web development is always evolving...'
                    ];
                    response = responses[Math.floor(Math.random() * responses.length)];
                }
                
                setTimeout(() => {
                    const aiMsg = document.createElement('div');
                    aiMsg.className = 'chat-message ai';
                    aiMsg.textContent = response;
                    messagesContainer.appendChild(aiMsg);
                    messagesContainer.scrollTop = messagesContainer.scrollHeight;
                }, 500);
                
                input.value = '';
                messagesContainer.scrollTop = messagesContainer.scrollHeight;
            }
        }

        function handleAIInput(event) {
            if (event.key === 'Enter') {
                sendAIMessage();
            }
        }

        function openStartMenu() {
            alert('🪟 Start Menu - Click on the apps in the taskbar or desktop to get started!');
        }

        // ====== LOCK SCREEN FUNCTIONS ======
        function lockDesktop() {
            const lockScreen = document.getElementById('lock-screen');
            if (lockScreen) {
                lockScreen.classList.add('active');
                document.getElementById('start-menu').classList.add('hidden');
                updateLockScreenTime();
                // Clear form
                document.getElementById('username').value = '';
                document.getElementById('password').value = '';
                document.getElementById('login-error').classList.remove('show');
                document.getElementById('username').focus();
            }
        }

        function handleSignIn(event) {
            event.preventDefault();
            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value.trim();
            const errorEl = document.getElementById('login-error');

            if (!username || !password) {
                errorEl.classList.add('show');
                return;
            }

            // Simulate sign in (accept any credentials)
            errorEl.classList.remove('show');
            setTimeout(() => {
                unlockScreen();
            }, 500);
        }

        function unlockScreen() {
            const lockScreen = document.getElementById('lock-screen');
            if (lockScreen) {
                lockScreen.classList.remove('active');
                // Clear form
                document.getElementById('username').value = '';
                document.getElementById('password').value = '';
            }
        }

        function updateLockScreenTime() {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            
            const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
            const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
            const day = days[now.getDay()];
            const month = months[now.getMonth()];
            const date = now.getDate();

            const lockTime = document.getElementById('lock-time');
            const lockDate = document.getElementById('lock-date');

            if (lockTime) lockTime.textContent = `${hours}:${minutes}`;
            if (lockDate) lockDate.textContent = `${day}, ${month} ${date}`;
        }

        // ====== DISK PARTITION FUNCTIONS ======
        function initializeDiskPartitions() {
            const diskList = document.getElementById('disk-list');
            if (!diskList) return;

            const partitions = [
                { name: 'C: Drive', usage: 65, total: 500 },
                { name: 'D: Drive', usage: 42, total: 1000 },
                { name: 'E: Drive (SSD)', usage: 28, total: 256 }
            ];

            diskList.innerHTML = '';
            partitions.forEach(disk => {
                const percentage = (disk.usage / disk.total) * 100;
                const html = `
                <div class="disk-item">
                    <div class="disk-icon">💾</div>
                    <div class="disk-info">
                        <div class="disk-name">${disk.name}</div>
                        <div class="disk-usage">${disk.usage}GB / ${disk.total}GB used</div>
                        <div class="disk-bar">
                            <div class="disk-bar-fill"></div>
                        </div>
                    </div>
                </div>
                `;
                diskList.innerHTML += html;
                diskList.lastElementChild.querySelector('.disk-bar-fill').style.width = percentage + '%';
            });
        }

        // ====== SYSTEM ICON FUNCTIONS ======
        let currentMenu = null;

        function closeAllMenus() {
            const menus = document.querySelectorAll('.system-menu');
            menus.forEach(menu => menu.classList.remove('active'));
            currentMenu = null;
        }

        function toggleMenu(menuId) {
            closeAllMenus();
            const menu = document.getElementById(menuId);
            if (menu) {
                menu.classList.add('active');
                currentMenu = menuId;
            }
        }

        function showVolumeControl() {
            toggleMenu('volume-menu');
        }

        function showNetworkStatus() {
            toggleMenu('network-menu');
        }

        function showBatteryStatus() {
            toggleMenu('battery-menu');
        }

        function updateVolumeValue(value) {
            document.getElementById('volume-value').textContent = value + '%';
        }

        function connectWiFi(network) {
            alert(`Connected to ${network}`);
            closeAllMenus();
        }

        // VS Code Editor Functions
        function updatePreview() {
            const codeEditor = document.getElementById('code-editor');
            const previewFrame = document.getElementById('preview-frame');
            
            if (codeEditor && previewFrame) {
                try {
                    previewFrame.srcdoc = codeEditor.value;
                } catch(e) {
                    previewFrame.srcdoc = '<h1>Error loading preview</h1>';
                }
            }
        }

        // Browser Navigation Functions
        let browserHistory = ['https://example.com'];
        let currentHistoryIndex = 0;

        function navigateToURL() {
            const addressBar = document.getElementById('address-bar');
            const url = addressBar.value.trim();
            
            if (!url) return;
            
            // Add https:// if not present
            let fullUrl = url;
            if (!fullUrl.startsWith('http://') && !fullUrl.startsWith('https://')) {
                fullUrl = 'https://' + url;
            }
            
            loadWebsite(fullUrl);
        }

        function handleBrowserNav(event) {
            if (event.key === 'Enter') {
                navigateToURL();
            }
        }

        function loadWebsite(url) {
            const browserContent = document.getElementById('browser-content');
            const addressBar = document.getElementById('address-bar');
            
            if (!browserContent) return;
            
            addressBar.value = url;
            
            // Add to history
            browserHistory.push(url);
            currentHistoryIndex = browserHistory.length - 1;
            
            // Try to load the website
            browserContent.innerHTML = `
                <iframe style="width: 100%; height: 100%; border: none; background: white;" 
                        src="${url}" 
                        onload="this.style.opacity='1';" 
                        onerror="this.parentElement.innerHTML='<div style=\"padding: 20px; text-align: center;\"><h2>⚠️ Could not load website</h2><p>The website may not be accessible or may have CORS restrictions.</p><p>Try: google.com, example.com, or other public websites</p></div>';"
                        style="opacity: 0; transition: opacity 0.3s;"></iframe>
            `;
        }

        function browserBack() {
            if (currentHistoryIndex > 0) {
                currentHistoryIndex--;
                loadWebsite(browserHistory[currentHistoryIndex]);
            }
        }

        function browserForward() {
            if (currentHistoryIndex < browserHistory.length - 1) {
                currentHistoryIndex++;
                loadWebsite(browserHistory[currentHistoryIndex]);
            }
        }

        function browserReload() {
            const addressBar = document.getElementById('address-bar');
            if (addressBar.value) {
                loadWebsite(addressBar.value);
            }
        }

        // Icon Customization
        function customizeIcon(event, appName) {
            const newEmoji = prompt(`Enter a new emoji or character for ${appName}:`, '');
            
            if (newEmoji && newEmoji.length > 0) {
                // Get the first character/emoji
                const firstChar = newEmoji.charAt(0);
                
                // Update desktop icon
                const desktopIcon = document.querySelector(`[data-app="${appName}"] .icon-image`);
                if (desktopIcon) {
                    desktopIcon.textContent = firstChar;
                }
                
                // Update taskbar icon
                const taskbarIcon = document.querySelector(`button[title="${appName}"]`);
                if (taskbarIcon) {
                    taskbarIcon.textContent = firstChar;
                }
                
                // Save to localStorage
                localStorage.setItem(`icon_${appName}`, firstChar);
            }
        }

        // Icon Customization

        function populateDiskList() {
            const diskList = document.getElementById('disk-list');
            diskList.innerHTML = '';
            
            // Simulate disk partitions
            const disks = [
                { name: 'C: Drive (System)', total: 500, used: 320, icon: '💾' },
                { name: 'D: Drive (Data)', total: 1000, used: 650, icon: '📀' },
                { name: 'E: Drive (External)', total: 2000, used: 1200, icon: '🔌' }
            ];
            
            disks.forEach(disk => {
                const percentage = (disk.used / disk.total * 100).toFixed(1);
                const diskEl = document.createElement('div');
                diskEl.className = 'disk-item';
                diskEl.innerHTML = `
                    <div class="disk-icon">${disk.icon}</div>
                    <div class="disk-info" style="flex: 1;">
                        <div class="disk-name">${disk.name}</div>
                        <div class="disk-usage">${disk.used}GB / ${disk.total}GB</div>
                        <div class="disk-bar">
                            <div class="disk-bar-fill"></div>
                        </div>
                    </div>
                    <div style="font-size: 11px; color: rgba(255,255,255,0.7);">${percentage}%</div>
                `;
                diskEl.querySelector('.disk-bar-fill').style.width = percentage + '%';
                diskList.appendChild(diskEl);
            });
        }

        function handleBrowserSearch(event) {
            if (event.key === 'Enter') {
                const searchTerm = event.target.value.trim();
                if (searchTerm) {
                    performBrowserSearch(searchTerm);
                }
            }
        }

        function performBrowserSearch(query) {
            const homePage = document.getElementById('browser-page-home');
            const resultsPage = document.getElementById('browser-page-results');
            
            homePage.classList.remove('active');
            resultsPage.classList.add('active');
            
            // Simulate search results
            const searchResults = generateSearchResults(query);
            resultsPage.innerHTML = `
                <h1>🔍 Search Results for "${query}"</h1>
                <p style="color: #888; font-size: 12px; margin-bottom: 16px;">About 1,234,567 results (0.32 seconds)</p>
                ${searchResults}
            `;
        }

        function generateSearchResults(query) {
            const queryLower = query.toLowerCase();
            let results = '';
            
            const resultTemplates = {
                'html': [
                    { title: 'HTML5 Tutorial - Complete Guide', desc: 'Learn HTML5 from basics to advanced. Master semantic tags, forms, and more.' },
                    { title: 'MDN Web Docs - HTML', desc: 'The definitive reference for HTML elements and attributes.' },
                    { title: 'HTML Best Practices', desc: 'Write semantic, accessible, and performant HTML code.' }
                ],
                'css': [
                    { title: 'CSS3 Complete Tutorial', desc: 'Master CSS3 including flexbox, grid, animations, and transitions.' },
                    { title: 'Modern CSS Techniques', desc: 'Learn responsive design, CSS variables, and advanced selectors.' },
                    { title: 'CSS-Tricks - Your Guide to CSS', desc: 'Daily articles about CSS, HTML, JavaScript, and web development.' }
                ],
                'javascript': [
                    { title: 'JavaScript Fundamentals', desc: 'Learn variables, functions, objects, and async programming.' },
                    { title: 'Modern JavaScript ES6+', desc: 'Master arrow functions, promises, async/await, and destructuring.' },
                    { title: 'JavaScript DOM Manipulation', desc: 'Learn to interact with the DOM and handle user events.' }
                ],
                'web development': [
                    { title: 'Web Development Roadmap', desc: 'Complete path to becoming a professional web developer.' },
                    { title: 'Frontend vs Backend', desc: 'Understanding the differences and both sides of web development.' },
                    { title: 'Web Design Principles', desc: 'Create beautiful and user-friendly websites.' }
                ]
            };
            
            let items = [];
            for (const key in resultTemplates) {
                if (queryLower.includes(key)) {
                    items = resultTemplates[key];
                    break;
                }
            }
            
            if (items.length === 0) {
                items = [
                    { title: `Results for "${query}"`, desc: 'Many resources available on this topic. Keep learning!' },
                    { title: 'Learn More Online', desc: 'Explore various educational platforms for detailed tutorials.' },
                    { title: 'Community Resources', desc: 'Join communities and forums to discuss web development.' }
                ];
            }
            
            items.forEach((item, index) => {
                results += `<div style="margin-bottom: 20px; padding-bottom: 16px; border-bottom: 1px solid rgba(255,255,255,0.1);"><a href="#" style="color: #ff8800; text-decoration: none; font-weight: 500;">${item.title}</a><p style="color: #b0b0b0; font-size: 12px; margin-top: 4px;">${item.desc}</p></div>`;
            });
            
            return results;
        }

        function refreshBrowser() {
            const addressInput = document.getElementById('browser-address');
            addressInput.value = '';
            document.getElementById('browser-page-home').classList.add('active');
            document.getElementById('browser-page-results').classList.remove('active');
        }

        function historicallyGoBack() {
            const homePage = document.getElementById('browser-page-home');
            const resultsPage = document.getElementById('browser-page-results');
            
            if (resultsPage.classList.contains('active')) {
                resultsPage.classList.remove('active');
                homePage.classList.add('active');
            }
        }

        function historicallyGoForward() {
            // Simple forward navigation (not fully implemented in demo)
        }

        // Close start menu when clicking outside
        document.addEventListener('click', (e) => {
            const startMenu = document.getElementById('start-menu');
            const startBtn = document.querySelector('.start-btn');
            
            if (!startMenu.classList.contains('hidden') && !startMenu.contains(e.target) && !startBtn.contains(e.target)) {
                startMenu.classList.add('hidden');
            }

            // Close system menus when clicking outside
            const systemMenus = document.querySelectorAll('.system-menu');
            const systemIcons = document.querySelectorAll('.system-icon');
            
            const clickedSystemIcon = Array.from(systemIcons).some(icon => icon.contains(e.target));
            const clickedSystemMenu = Array.from(systemMenus).some(menu => menu.contains(e.target));
            
            if (!clickedSystemIcon && !clickedSystemMenu) {
                closeAllMenus();
            }
        });

        setInterval(updateClock, 1000);
        updateClock();

        // ====== DESKTOP ICON DRAG AND DROP ======
        let draggedDesktopIcon = null;
        let desktopIconOffset = { x: 0, y: 0 };

        // Initialize desktop icons with saved positions
        function initDesktopIcons() {
            const container = document.getElementById('desktop-icons-container');
            if (!container) return;

            container.querySelectorAll('.desktop-icon').forEach((icon, index) => {
                const app = icon.getAttribute('data-app');
                const savedPos = app ? localStorage.getItem(`desktop_${app}`) : null;
                
                if (savedPos) {
                    const pos = JSON.parse(savedPos);
                    icon.style.left = pos.x + 'px';
                    icon.style.top = pos.y + 'px';
                } else {
                    // Default positions in a grid
                    icon.style.left = '20px';
                    icon.style.top = (20 + index * 100) + 'px';
                }

                // Add drag event listeners
                icon.addEventListener('dragstart', onDesktopIconDragStart);
                icon.addEventListener('drag', onDesktopIconDrag);
                icon.addEventListener('dragend', onDesktopIconDragEnd);
            });

            // Allow drop on container
            container.addEventListener('dragover', (e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'move';
            });

            container.addEventListener('drop', (e) => {
                e.preventDefault();
            });
        }

        function onDesktopIconDragStart(e) {
            if (e.target.closest('.icon-image')) {
                e.preventDefault();
                return;
            }

            draggedDesktopIcon = this;
            this.classList.add('dragging');

            const rect = this.getBoundingClientRect();
            const containerRect = document.getElementById('desktop-icons-container').getBoundingClientRect();
            
            desktopIconOffset.x = e.clientX - rect.left;
            desktopIconOffset.y = e.clientY - rect.top;

            e.dataTransfer.effectAllowed = 'move';
        }

        function onDesktopIconDrag(e) {
            if (!draggedDesktopIcon) return;

            const container = document.getElementById('desktop-icons-container');
            const containerRect = container.getBoundingClientRect();

            let x = e.clientX - containerRect.left - desktopIconOffset.x;
            let y = e.clientY - containerRect.top - desktopIconOffset.y;

            // Keep within bounds
            x = Math.max(0, Math.min(x, containerRect.width - draggedDesktopIcon.offsetWidth));
            y = Math.max(0, Math.min(y, containerRect.height - draggedDesktopIcon.offsetHeight));

            draggedDesktopIcon.style.left = x + 'px';
            draggedDesktopIcon.style.top = y + 'px';
        }

        function onDesktopIconDragEnd(e) {
            if (!draggedDesktopIcon) return;

            this.classList.remove('dragging');

            // Save position
            const app = draggedDesktopIcon.getAttribute('data-app');
            if (app) {
                const pos = {
                    x: parseInt(draggedDesktopIcon.style.left),
                    y: parseInt(draggedDesktopIcon.style.top)
                };
                localStorage.setItem(`desktop_${app}`, JSON.stringify(pos));
            }

            draggedDesktopIcon = null;
        }

        // ====== TASKBAR APP REORDERING ======
        let draggedTaskbarApp = null;
        let taskbarAppOffset = { x: 0, y: 0 };

        function initTaskbarApps() {
            const taskbar = document.querySelector('.taskbar');
            if (!taskbar) return;

            taskbar.querySelectorAll('.taskbar-app').forEach(app => {
                app.addEventListener('dragstart', onTaskbarAppDragStart);
                app.addEventListener('dragover', onTaskbarAppDragOver);
                app.addEventListener('drop', onTaskbarAppDrop);
                app.addEventListener('dragend', onTaskbarAppDragEnd);
            });
        }

        function onTaskbarAppDragStart(e) {
            draggedTaskbarApp = this;
            this.classList.add('dragging');
            e.dataTransfer.effectAllowed = 'move';
        }

        function onTaskbarAppDragOver(e) {
            if (!draggedTaskbarApp || draggedTaskbarApp === this) return;
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            
            // Swap positions
            const allApps = Array.from(document.querySelectorAll('.taskbar-app'));
            const draggedIndex = allApps.indexOf(draggedTaskbarApp);
            const targetIndex = allApps.indexOf(this);

            if (draggedIndex < targetIndex) {
                this.parentNode.insertBefore(draggedTaskbarApp, this.nextSibling);
            } else {
                this.parentNode.insertBefore(draggedTaskbarApp, this);
            }
        }

        function onTaskbarAppDrop(e) {
            e.preventDefault();
            e.stopPropagation();
        }

        function onTaskbarAppDragEnd(e) {
            if (!draggedTaskbarApp) return;
            this.classList.remove('dragging');

            // Save taskbar order
            const taskbar = document.querySelector('.taskbar');
            const order = Array.from(taskbar.querySelectorAll('.taskbar-app'))
                .map(app => app.getAttribute('data-app') || '')
                .filter(app => app);
            
            localStorage.setItem('taskbar_order', JSON.stringify(order));
            draggedTaskbarApp = null;
        }

        // Initialize all drag features
        document.addEventListener('DOMContentLoaded', function() {
            initDesktopIcons();
            initTaskbarApps();
            initializeDiskPartitions();
            updateLockScreenTime();
            setInterval(updateLockScreenTime, 1000);
            
            // Show lock screen at startup
            setTimeout(() => {
                const lockScreen = document.getElementById('lock-screen');
                if (lockScreen) {
                    lockScreen.classList.add('active');
                    document.getElementById('username').focus();
                }
            }, 300);
        });

        document.getElementById('copilot-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });