// We wrap our entire script in a DOMContentLoaded listener
// This ensures that the script doesn't run until the HTML document is fully loaded
document.addEventListener('DOMContentLoaded', () => {

    // --- DOM Element References ---
    // We get all the interactive parts of our page
    const chatArea = document.getElementById('chat-area');
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');
    const notificationBtn = document.getElementById('notification-btn');
    const notificationPanel = document.getElementById('notification-panel');
    const notificationCount = document.getElementById('notification-count');

    let notifCount = 1; // Initial notification count
    let botMessages = []; // Array to store bot messages

    // --- Event Listeners ---

    // 1. Send button click
    sendBtn.addEventListener('click', handleSendMessage);

    // 2. "Enter" key press in the input field
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleSendMessage();
        }
    });

    // 3. Notification button click
    notificationBtn.addEventListener('click', () => {
        // 1. Populate the panel with the latest messages
        populateNotificationPanel();
        
        // 2. Toggle the 'hidden' class to show/hide the panel
        notificationPanel.classList.toggle('hidden');
        
        // 3. If notifications are being viewed, reset the count
        if (!notificationPanel.classList.contains('hidden')) {
            notifCount = 0;
            notificationCount.textContent = notifCount;
            notificationCount.classList.add('hidden');
        }
    });

    // 4. Click listener for the notification panel (uses event delegation)
    notificationPanel.addEventListener('click', (e) => {
        // Find the notification-item that was clicked
        const item = e.target.closest('.notification-item');
        if (!item) return; // Exit if the click wasn't on an item

        const messageId = item.dataset.messageId;
        const targetMessage = document.getElementById(messageId);

        if (targetMessage) {
            // Scroll to the message
            targetMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });

            // Add a highlight class and remove it after 2 seconds
            targetMessage.classList.add('message-highlight');
            setTimeout(() => {
                targetMessage.classList.remove('message-highlight');
            }, 2000);

            // Hide the notification panel
            notificationPanel.classList.add('hidden');
        }
    });

    // --- Core Functions ---

    /**
     * Handles sending a message from the user
     */
    function handleSendMessage() {
        // Using .trim() to remove whitespace from the start and end
        const userMessage = chatInput.value.trim();

        if (userMessage.length > 0) { // Check if the message isn't just empty space
            displayMessage(userMessage, 'user');
            chatInput.value = ''; // Clear the input field

            // Simulate bot thinking time
            setTimeout(() => {
                const botReply = getBotResponse(userMessage);
                displayMessage(botReply, 'bot');
            }, 1000);
        }
    }

    /**
     * Creates and displays a new chat bubble in the chat area
     * @param {string} message - The text content of the message
     * @param {string} sender - 'user' or 'bot'
     */
    function displayMessage(message, sender) {
        // We use template literals (backticks) to build the HTML string easily
        const messageElement = document.createElement('div');
        
        if (sender === 'user') {
            messageElement.className = 'flex justify-end';
            // Using template literals to inject the message variable
            messageElement.innerHTML = `
                <div class="bg-blue-500 text-white p-3 rounded-l-xl rounded-br-xl max-w-xs md:max-w-sm lg:max-w-md break-words">
                    ${message}
                </div>
            `;
        } else {
            // --- This is a bot message, add it to notifications ---
            
            // 1. Create a unique ID for this message
            const messageId = `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
            
            // 2. Store the message and its ID
            botMessages.push({ id: messageId, text: message });

            // 3. Update notification count
            notifCount++;
            notificationCount.textContent = notifCount;
            notificationCount.classList.remove('hidden');

            // 4. Create the message element
            messageElement.className = 'flex justify-start';
            // Add the unique ID to the element itself
            messageElement.id = messageId; 
            messageElement.innerHTML = `
                <div class="bg-gray-700 text-white p-3 rounded-r-xl rounded-bl-xl max-w-xs md:max-w-sm lg:max-w-md break-words">
                    ${message}
                </div>
            `;
        }
        
        chatArea.appendChild(messageElement);
        
        // Auto-scroll to the bottom
        chatArea.scrollTop = chatArea.scrollHeight;
    }

    /**
     * Fills the notification panel with all bot messages
     */
    function populateNotificationPanel() {
        // Clear panel and add header
        notificationPanel.innerHTML = '<h3 class="text-white font-semibold mb-2">Notifications</h3>';

        if (botMessages.length === 0) {
            notificationPanel.innerHTML += '<p class="text-sm text-gray-400">No new notifications.</p>';
            return;
        }

        // Loop through messages in reverse (newest first)
        botMessages.slice().reverse().forEach(msg => {
            // Truncate text for a preview
            const truncatedText = msg.text.length > 50 ? msg.text.substring(0, 50) + '...' : msg.text;

            const item = document.createElement('div');
            // Add Tailwind classes for styling + our custom class
            item.className = 'notification-item text-sm text-gray-300 p-3 bg-white/5 rounded-lg mb-2 cursor-pointer transition-colors hover:bg-white/10 overflow-hidden text-ellipsis whitespace-nowrap';
            item.textContent = truncatedText;
            item.dataset.messageId = msg.id; // Store the ID
            
            notificationPanel.appendChild(item);
        });
    }

    /**
     * Generates a response from the bot based on user input
     * @param {string} userInput - The raw message from the user
     * @returns {string} - The bot's reply
     */
    function getBotResponse(userInput) {
        // --- String Method: .toLowerCase() ---
        // We convert the input to lowercase for easy, case-insensitive matching
        const processedInput = userInput.toLowerCase();
        
        let reply = '';

        // --- Main Feature: switch case ---
        // We use switch(true) to check multiple conditions
        switch (true) {
            // --- String Method: .includes() (String Search) ---
            case processedInput.includes('hello') || processedInput.includes('hi'):
                reply = "Hey there! It's good to hear from you. What's on your mind today?";
                break;
            
            case processedInput.includes('how are you'):
                reply = "I'm just a bunch of code, but I'm functioning perfectly! How about you?";
                break;
            
            // --- String Syntax: Escape Characters (\') ---
            case processedInput.includes('your name'):
                reply = "You can call me E-Dong AI. It's a pleasure to chat with you. What\'s your name?";
                break;
            
            // --- Using PDF Concepts: Template Literals & Methods ---
            case processedInput.includes('javascript') || processedInput.includes('string'):
                // --- String Syntax: Template Literals (Backticks) ---
                // We can embed expressions like ${"strings".length} directly!
                reply = `Ah, JavaScript strings! They're super useful. The word "strings" itself has ${"strings".length} characters. Did you know you can create them with 'single quotes', "double quotes", or \`backticks\`? What do you want to know about them?`;
                break;

            // --- String Method: .indexOf() (String Search) ---
            case processedInput.includes('search'):
                // --- String Reference: charAt(0) ---
                let example = "Search";
                reply = `Talking about search? Methods like .includes() or .indexOf() are great! For example, 'Search'.indexOf('a') is 1. The first letter, 'Search'.charAt(0), is '${example.charAt(0)}'. Cool, right?`;
                break;
            
            case processedInput.includes('bye') || processedInput.includes('see ya'):
                reply = "Talk to you later! Have a great day.";
                break;

            // Default case if no keywords match
            default:
                reply = "That's really interesting! Can you tell me more about that?";
                break;
        }
        
        return reply;
    }

    // --- Initial Greeting ---
    // This replaces the old window.onload listener and runs as soon as the DOM is ready.
    setTimeout(() => {
        displayMessage("Hello! I'm E-Dong AI, your friendly chat companion. Feel free to ask me anything!", 'bot');
    }, 1000);

});

