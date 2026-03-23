// DOM Elements
const chatMessages = document.getElementById('chat-messages');
const typingIndicator = document.getElementById('typing');
const userInput = document.getElementById('user-input');
const voiceBtn = document.getElementById('voice-btn');
const bookingModal = document.getElementById('booking-modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');

// API Configuration
const RAPID_API_KEY = '';
// const API_SECRET = 'eBPNFeLGQL3OdU0O';
// let accessToken = 'ZovY1Abuulvjbss6hFVZFiwG8rQx';

// Sample hotel data with North Indian hotels
const sampleHotelData = {
    popular_destinations: [
        // Punjab Hotels
        // Punjab Hotels
        { 
            name: "Hyatt Regency Amritsar", 
            location: "Amritsar, Punjab", 
            price: 16000, 
            currency: "INR", 
            rating: 4.7, 
            amenities: ["Golden Temple View", "Luxury", "Spa", "Rooftop Dining"], 
            image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7" 
        },
        { 
            name: "Radisson Blu Jalandhar", 
            location: "Jalandhar, Punjab", 
            price: 7500, 
            currency: "INR", 
            rating: 4.3, 
            amenities: ["Business Center", "Pool", "Restaurant"], 
            image: "https://images.unsplash.com/photo-1566073771259-6a8506099945" 
        },
        { 
            name: "Taj Swarna Amritsar", 
            location: "Amritsar, Punjab", 
            price: 12000, 
            currency: "INR", 
            rating: 4.6, 
            amenities: ["Luxury", "Spa", "Fine Dining"], 
            image: "https://images.unsplash.com/photo-1582719471386-5d6891411a1a" 
        },
        { 
            name: "WelcomHotel Mohali", 
            location: "Mohali, Punjab", 
            price: 6500, 
            currency: "INR", 
            rating: 4.2, 
            amenities: ["Business Hotel", "Conference Rooms", "Bar"], 
            image: "https://images.unsplash.com/photo-1566438480900-0609be27a4be" 
        },
        { 
            name: "Park Plaza Ludhiana", 
            location: "Ludhiana, Punjab", 
            price: 5500, 
            currency: "INR", 
            rating: 4.1, 
            amenities: ["City Center", "Restaurant", "Fitness Center"], 
            image: "https://images.unsplash.com/photo-1581313902468-0cd306cfdfed4" 
        },
        
        // Haryana Hotels
        { 
            name: "The Oberoi Gurgaon", 
            location: "Gurgaon, Haryana", 
            price: 18000, 
            currency: "INR", 
            rating: 4.8, 
            amenities: ["Luxury", "Spa", "Golf Course"], 
            image: "https://images.unsplash.com/photo-1566438480900-0609be27a4be" 
        },
        { 
            name: "Lemon Tree Premier Gurgaon", 
            location: "Gurgaon, Haryana", 
            price: 6000, 
            currency: "INR", 
            rating: 4.2, 
            amenities: ["Business Hotel", "Restaurant", "Fitness Center"], 
            image: "https://images.unsplash.com/photo-1581313902468-0cd306cfdfed4" 
        },
        { 
            name: "The Westin Sohna Resort", 
            location: "Sohna, Haryana", 
            price: 11000, 
            currency: "INR", 
            rating: 4.5, 
            amenities: ["Resort", "Spa", "Pool", "Nature Views"], 
            image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482" 
        },
        { 
            name: "Radisson Blu Faridabad", 
            location: "Faridabad, Haryana", 
            price: 7000, 
            currency: "INR", 
            rating: 4.3, 
            amenities: ["Business Hotel", "Conference Rooms", "Restaurant"], 
            image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7" 
        },
        
        // Delhi Hotels
        { 
            name: "The Leela Palace New Delhi", 
            location: "New Delhi", 
            price: 22000, 
            currency: "INR", 
            rating: 4.9, 
            amenities: ["Luxury", "Spa", "Fine Dining", "Pool"], 
            image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482" 
        },
        { 
            name: "ITC Maurya", 
            location: "New Delhi", 
            price: 15000, 
            currency: "INR", 
            rating: 4.7, 
            amenities: ["Luxury", "Business Center", "Multiple Restaurants"], 
            image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7" 
        },
        { 
            name: "The Lalit New Delhi", 
            location: "New Delhi", 
            price: 8000, 
            currency: "INR", 
            rating: 4.4, 
            amenities: ["Central Location", "Conference Rooms", "Spa"], 
            image: "https://images.unsplash.com/photo-1566073771259-6a8506099945" 
        },
        { 
            name: "The Imperial New Delhi", 
            location: "New Delhi", 
            price: 18000, 
            currency: "INR", 
            rating: 4.8, 
            amenities: ["Heritage", "Luxury", "Fine Dining", "Pool"], 
            image: "https://images.unsplash.com/photo-1582719471386-5d6891411a1a" 
        },
        { 
            name: "The Claridges New Delhi", 
            location: "New Delhi", 
            price: 12000, 
            currency: "INR", 
            rating: 4.5, 
            amenities: ["Luxury", "Garden", "Restaurants", "Spa"], 
            image: "https://images.unsplash.com/photo-1566438480900-0609be27a4be" 
        },
        
        // Chandigarh Hotels
        { 
            name: "Taj Chandigarh", 
            location: "Chandigarh", 
            price: 10000, 
            currency: "INR", 
            rating: 4.5, 
            amenities: ["Luxury", "Spa", "Fine Dining"], 
            image: "https://images.unsplash.com/photo-1582719471386-5d6891411a1a" 
        },
        { 
            name: "JW Marriott Chandigarh", 
            location: "Chandigarh", 
            price: 9500, 
            currency: "INR", 
            rating: 4.6, 
            amenities: ["Luxury", "Pool", "Spa", "Business Center"], 
            image: "https://images.unsplash.com/photo-1581313902468-0cd306cfdfed4" 
        },
        { 
            name: "Hotel Mountview", 
            location: "Chandigarh", 
            price: 6000, 
            currency: "INR", 
            rating: 4.0, 
            amenities: ["City Center", "Restaurant", "Garden"], 
            image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482" 
        },
        
        // Rajasthan Hotels
        { 
            name: "Rambagh Palace", 
            location: "Jaipur, Rajasthan", 
            price: 32000, 
            currency: "INR", 
            rating: 4.8, 
            amenities: ["Former Royal Residence", "Luxury", "Spa"], 
            image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7" 
        },
        { 
            name: "Umaid Bhawan Palace", 
            location: "Jodhpur, Rajasthan", 
            price: 40000, 
            currency: "INR", 
            rating: 4.9, 
            amenities: ["Royal Palace", "Luxury", "Museum", "Spa"], 
            image: "https://images.unsplash.com/photo-1566438480900-0609be27a4be" 
        },
        { 
            name: "The Oberoi Udaivilas", 
            location: "Udaipur, Rajasthan", 
            price: 35000, 
            currency: "INR", 
            rating: 4.9, 
            amenities: ["Lake View", "Luxury", "Boat Rides", "Spa"], 
            image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482" 
        },
        { 
            name: "Taj Lake Palace", 
            location: "Udaipur, Rajasthan", 
            price: 38000, 
            currency: "INR", 
            rating: 4.8, 
            amenities: ["Lake Palace", "Luxury", "Boat Transfer", "Spa"], 
            image: "https://images.unsplash.com/photo-1582719471386-5d6891411a1a" 
        },
        { 
            name: "ITC Rajputana", 
            location: "Jaipur, Rajasthan", 
            price: 9000, 
            currency: "INR", 
            rating: 4.6, 
            amenities: ["Heritage", "Business Center", "Restaurants"], 
            image: "https://images.unsplash.com/photo-1566073771259-6a8506099945" 
        },
        
        // Uttar Pradesh Hotels
        { 
            name: "The Oberoi Amarvilas", 
            location: "Agra, Uttar Pradesh", 
            price: 45000, 
            currency: "INR", 
            rating: 4.9, 
            amenities: ["Taj Mahal View", "Luxury", "Private Pool"], 
            image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482" 
        },
        { 
            name: "Radisson Blu Lucknow", 
            location: "Lucknow, Uttar Pradesh", 
            price: 7000, 
            currency: "INR", 
            rating: 4.3, 
            amenities: ["Business Hotel", "Restaurant", "Pool"], 
            image: "https://images.unsplash.com/photo-1566073771259-6a8506099945" 
        },
        { 
            name: "Taj Ganges Varanasi", 
            location: "Varanasi, Uttar Pradesh", 
            price: 12000, 
            currency: "INR", 
            rating: 4.5, 
            amenities: ["Ganges View", "Luxury", "Spa", "Cultural Tours"], 
            image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7" 
        },
        { 
            name: "Courtyard by Marriott Agra", 
            location: "Agra, Uttar Pradesh", 
            price: 8500, 
            currency: "INR", 
            rating: 4.4, 
            amenities: ["Taj View", "Business Hotel", "Pool"], 
            image: "https://images.unsplash.com/photo-1566438480900-0609be27a4be" 
        },
        
        // Himachal Pradesh Hotels
        { 
            name: "Wildflower Hall", 
            location: "Shimla, Himachal Pradesh", 
            price: 28000, 
            currency: "INR", 
            rating: 4.7, 
            amenities: ["Mountain View", "Luxury", "Spa", "Adventure Activities"], 
            image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482" 
        },
        { 
            name: "The Oberoi Cecil", 
            location: "Shimla, Himachal Pradesh", 
            price: 18000, 
            currency: "INR", 
            rating: 4.6, 
            amenities: ["Heritage", "Luxury", "Mountain Views", "Spa"], 
            image: "https://images.unsplash.com/photo-1582719471386-5d6891411a1a" 
        },
        { 
            name: "Span Resort & Spa", 
            location: "Manali, Himachal Pradesh", 
            price: 12000, 
            currency: "INR", 
            rating: 4.5, 
            amenities: ["Mountain Resort", "Spa", "Adventure Activities"], 
            image: "https://images.unsplash.com/photo-1566073771259-6a8506099945" 
        },
        
        // Uttarakhand Hotels
        { 
            name: "Taj Corbett Resort & Spa", 
            location: "Jim Corbett, Uttarakhand", 
            price: 19000, 
            currency: "INR", 
            rating: 4.6, 
            amenities: ["Jungle Safari", "Luxury", "Spa", "Private Cottages"], 
            image: "https://images.unsplash.com/photo-1582719471386-5d6891411a1a" 
        },
        { 
            name: "The Claridges Naini Retreat", 
            location: "Nainital, Uttarakhand", 
            price: 15000, 
            currency: "INR", 
            rating: 4.5, 
            amenities: ["Lake View", "Heritage", "Nature Walks", "Spa"], 
            image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7" 
        },
        
        // Jammu & Kashmir Hotels
        { 
            name: "The Lalit Grand Palace", 
            location: "Srinagar, Jammu & Kashmir", 
            price: 22000, 
            currency: "INR", 
            rating: 4.7, 
            amenities: ["Dal Lake View", "Heritage Palace", "Houseboats", "Spa"], 
            image: "https://images.unsplash.com/photo-1566438480900-0609be27a4be" 
        },
        { 
            name: "Khyber Himalayan Resort & Spa", 
            location: "Gulmarg, Jammu & Kashmir", 
            price: 25000, 
            currency: "INR", 
            rating: 4.8, 
            amenities: ["Ski-in/Ski-out", "Luxury", "Spa", "Mountain Views"], 
            image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482" 
        },
        { 
            name: "Hyatt Regency Amritsar", 
            location: "Amritsar, Punjab", 
            price: 16000, 
            currency: "INR", 
            rating: 4.7, 
            amenities: ["Golden Temple View", "Luxury", "Spa", "Rooftop Dining"], 
            image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7" 
        },
        { 
            name: "Radisson Blu Jalandhar", 
            location: "Jalandhar, Punjab", 
            price: 7500, 
            currency: "INR", 
            rating: 4.3, 
            amenities: ["Business Center", "Pool", "Restaurant"], 
            image: "https://images.unsplash.com/photo-1566073771259-6a8506099945" 
        },
        { 
            name: "Taj Swarna Amritsar", 
            location: "Amritsar, Punjab", 
            price: 12000, 
            currency: "INR", 
            rating: 4.6, 
            amenities: ["Luxury", "Spa", "Fine Dining"], 
            image: "https://images.unsplash.com/photo-1582719471386-5d6891411a1a" 
        },
        
        // Haryana Hotels
        { 
            name: "The Oberoi Gurgaon", 
            location: "Gurgaon, Haryana", 
            price: 18000, 
            currency: "INR", 
            rating: 4.8, 
            amenities: ["Luxury", "Spa", "Golf Course"], 
            image: "https://images.unsplash.com/photo-1566438480900-0609be27a4be" 
        },
        { 
            name: "Lemon Tree Premier Gurgaon", 
            location: "Gurgaon, Haryana", 
            price: 6000, 
            currency: "INR", 
            rating: 4.2, 
            amenities: ["Business Hotel", "Restaurant", "Fitness Center"], 
            image: "https://images.unsplash.com/photo-1581313902468-0cd306cfdfed4" 
        },
        
        // Delhi Hotels
        { 
            name: "The Leela Palace New Delhi", 
            location: "New Delhi", 
            price: 22000, 
            currency: "INR", 
            rating: 4.9, 
            amenities: ["Luxury", "Spa", "Fine Dining", "Pool"], 
            image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482" 
        },
        { 
            name: "ITC Maurya", 
            location: "New Delhi", 
            price: 15000, 
            currency: "INR", 
            rating: 4.7, 
            amenities: ["Luxury", "Business Center", "Multiple Restaurants"], 
            image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7" 
        },
        { 
            name: "The Lalit New Delhi", 
            location: "New Delhi", 
            price: 8000, 
            currency: "INR", 
            rating: 4.4, 
            amenities: ["Central Location", "Conference Rooms", "Spa"], 
            image: "https://images.unsplash.com/photo-1566073771259-6a8506099945" 
        },
        
        // Chandigarh Hotels
        { 
            name: "Taj Chandigarh", 
            location: "Chandigarh", 
            price: 10000, 
            currency: "INR", 
            rating: 4.5, 
            amenities: ["Luxury", "Spa", "Fine Dining"], 
            image: "https://images.unsplash.com/photo-1582719471386-5d6891411a1a" 
        },
        
        // Rajasthan Hotels
        { 
            name: "Rambagh Palace", 
            location: "Jaipur, Rajasthan", 
            price: 32000, 
            currency: "INR", 
            rating: 4.8, 
            amenities: ["Former Royal Residence", "Luxury", "Spa"], 
            image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7" 
        },
        { 
            name: "Umaid Bhawan Palace", 
            location: "Jodhpur, Rajasthan", 
            price: 40000, 
            currency: "INR", 
            rating: 4.9, 
            amenities: ["Royal Palace", "Luxury", "Museum", "Spa"], 
            image: "https://images.unsplash.com/photo-1566438480900-0609be27a4be" 
        },
        
        // Uttar Pradesh Hotels
        { 
            name: "The Oberoi Amarvilas", 
            location: "Agra, Uttar Pradesh", 
            price: 45000, 
            currency: "INR", 
            rating: 4.9, 
            amenities: ["Taj Mahal View", "Luxury", "Private Pool"], 
            image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482" 
        },
        { 
            name: "Radisson Blu Lucknow", 
            location: "Lucknow, Uttar Pradesh", 
            price: 7000, 
            currency: "INR", 
            rating: 4.3, 
            amenities: ["Business Hotel", "Restaurant", "Pool"], 
            image: "https://images.unsplash.com/photo-1566073771259-6a8506099945" 
        }
    ]
};

// App State
let savedHotels = [];
let currentBookingHotel = null;
let bookingDraft = null;
let bookingBeingModifiedId = null;
let confirmedBookings = [];
let activeSearchCriteria = {};
let awaitingSearchDetails = false;
let preferredLanguage = 'english';
const TAX_RATE = 0.12;
const globalHotelCatalog = new Map();

// Initialize the app
function init() {
    registerHotelsInCatalog(sampleHotelData.popular_destinations);
    displayMainMenu();
    setupVoiceRecognition();
}

// Voice Recognition Setup
function setupVoiceRecognition() {
    if ('webkitSpeechRecognition' in window) {
        const recognition = new webkitSpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onstart = function() {
            voiceBtn.classList.add('listening');
            createMessage("Listening... Speak now about your hotel needs.", false);
        };

        recognition.onresult = function(event) {
            const transcript = event.results[0][0].transcript;
            userInput.value = transcript;
            sendMessage();
        };

        recognition.onerror = function(event) {
            console.error('Voice recognition error', event.error);
            createMessage("Sorry, I couldn't understand your voice command. Please try again.", false);
        };

        recognition.onend = function() {
            voiceBtn.classList.remove('listening');
        };

        voiceBtn.addEventListener('click', () => {
            recognition.start();
        });
    } else {
        voiceBtn.style.display = 'none';
        console.log("Voice recognition not supported in this browser");
    }
}

// Message Functions
function createMessage(content, isUser = false, options = []) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    if (isUser) messageDiv.classList.add('user-message');
    messageDiv.innerHTML = content;

    if (options.length > 0) {
        const optionsContainer = document.createElement('div');
        optionsContainer.classList.add('options-container');
        options.forEach(opt => {
            const btn = document.createElement('button');
            btn.classList.add('option-btn');
            btn.innerHTML = `${opt.icon ? opt.icon : ''} ${opt.text}`;
            btn.onclick = () => handleOptionClick(opt.action, opt.data);
            optionsContainer.appendChild(btn);
        });
        messageDiv.appendChild(optionsContainer);
    }

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTyping() {
    typingIndicator.style.display = 'flex';
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTyping() {
    typingIndicator.style.display = 'none';
}

function detectLanguagePreference(text) {
    const lower = text.toLowerCase();
    const hinglishMarkers = /(bhai|chahiye|karna|kar do|batao|mein|mera|mujhe|sasta|jaldi|cancel|booking|rooms?)/i;
    preferredLanguage = hinglishMarkers.test(lower) ? 'hinglish' : 'english';
}

function speak(english, hinglish) {
    if (preferredLanguage === 'hinglish' && hinglish) return hinglish;
    return english;
}

function detectIntent(question) {
    const q = question.toLowerCase();
    if (/(cancel|cancellation|refund|radd)/i.test(q)) return 'cancellation';
    if (/(modify|change|reschedule|update booking|date change)/i.test(q)) return 'modify';
    if (/(availability|available|rooms? left|vacancy)/i.test(q)) return 'availability';
    if (/(book|reserve|confirm booking|final booking)/i.test(q)) return 'booking';
    if (/(hotel|stay|search|find|suggest|recommend)/i.test(q)) return 'search';
    return 'inquiry';
}

function parseDateCandidates(question) {
    const raw = question.match(/\b\d{4}-\d{2}-\d{2}\b|\b\d{1,2}[\/-]\d{1,2}[\/-]\d{2,4}\b|\b\d{1,2}\s+(?:jan|january|feb|february|mar|march|apr|april|may|jun|june|jul|july|aug|august|sep|sept|september|oct|october|nov|november|dec|december)(?:\s+\d{2,4})?\b/gi) || [];
    return raw.map(formatDate).filter(Boolean);
}

function extractLikelyLocation(question) {
    const q = question.toLowerCase();
    const cleaned = q
        .replace(/\b\d{1,2}[\/-]\d{1,2}[\/-]\d{2,4}\b/g, ' ')
        .replace(/\b\d{4}-\d{2}-\d{2}\b/g, ' ')
        .replace(/\b\d{1,2}\s+(jan|january|feb|february|mar|march|apr|april|may|jun|june|jul|july|aug|august|sep|sept|september|oct|october|nov|november|dec|december)(\s+\d{2,4})?\b/gi, ' ')
        .replace(/\b(from|to|under|below|within|for|with|guests?|people|peoples|persons|adults?|budget|hotel|hotels|stay|book|search|find|please)\b/gi, ' ')
        .replace(/[^a-z\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    if (!cleaned) return null;
    const tokens = cleaned.split(' ').filter(Boolean);
    if (tokens.length === 0) return null;
    return tokens.slice(0, 3).join(' ').replace(/\b\w/g, c => c.toUpperCase());
}

function normalizeLocationText(location = '') {
    return location.toLowerCase().replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

function isBroadRegionLocation(location = '') {
    const statesAndRegions = new Set([
        'andhra pradesh', 'arunachal pradesh', 'assam', 'bihar', 'chhattisgarh', 'goa', 'gujarat',
        'haryana', 'himachal pradesh', 'jharkhand', 'karnataka', 'kerala', 'madhya pradesh',
        'maharashtra', 'manipur', 'meghalaya', 'mizoram', 'nagaland', 'odisha', 'orissa', 'punjab',
        'rajasthan', 'sikkim', 'tamil nadu', 'telangana', 'tripura', 'uttar pradesh', 'uttarakhand',
        'west bengal', 'delhi', 'new delhi', 'india', 'usa', 'united states', 'uk', 'united kingdom'
    ]);
    return statesAndRegions.has(normalizeLocationText(location));
}

function parseSearchCriteria(question) {
    const q = question.trim();
    const lower = q.toLowerCase();
    const locationMatch = q.match(/(?:in|at|near)\s+([a-zA-Z\s]+?)(?=\s+(?:from|to|under|below|within|for|with|guests?|people|persons|rooms?|rating|amenit|budget)|$)/i);
    const budgetMatch = q.match(/(?:under|below|within|upto|max(?:imum)?|up to)\s*(?:₹|rs\.?\s*)?(\d{3,6})/i) || q.match(/(?:₹|rs\.?\s*)(\d{3,6})/i);
    const guestsMatch = q.match(/(\d+)\s*(?:guests?|people|persons|adults?)/i);
    const nightsMatch = q.match(/(\d+)\s*nights?/i);
    const minRatingMatch = q.match(/(?:rating|stars?)\s*(?:above|over|>=|at least|min(?:imum)?)?\s*(\d(?:\.\d)?)/i);
    const amenitiesRequested = [];
    ['wifi', 'breakfast', 'pool', 'spa', 'parking', 'ac', 'gym'].forEach(a => {
        if (lower.includes(a)) amenitiesRequested.push(a);
    });

    const dates = parseDateCandidates(q);
    const fromTo = q.match(/from\s+([^\s]+)\s+to\s+([^\s]+)/i);

    const criteria = {
        location: locationMatch ? locationMatch[1].trim() : extractLikelyLocation(q),
        checkIn: fromTo ? formatDate(fromTo[1]) : (dates[0] || null),
        checkOut: fromTo ? formatDate(fromTo[2]) : (dates[1] || null),
        guests: guestsMatch ? parseInt(guestsMatch[1], 10) : null,
        maxBudget: budgetMatch ? parseInt(budgetMatch[1], 10) : null,
        nights: nightsMatch ? parseInt(nightsMatch[1], 10) : null,
        minRating: minRatingMatch ? parseFloat(minRatingMatch[1]) : null,
        amenities: amenitiesRequested
    };

    if (criteria.checkIn && !criteria.checkOut && criteria.nights) {
        const checkOutDate = new Date(criteria.checkIn);
        checkOutDate.setDate(checkOutDate.getDate() + criteria.nights);
        criteria.checkOut = checkOutDate.toISOString().split('T')[0];
    }

    return criteria;
}

function mergeCriteria(parsed) {
    activeSearchCriteria = {
        ...activeSearchCriteria,
        ...Object.fromEntries(Object.entries(parsed).filter(([, v]) => {
            if (Array.isArray(v)) return v.length > 0;
            return v !== null && v !== undefined && v !== '';
        }))
    };
}

function getMissingSearchFields(criteria) {
    const missing = [];
    if (!criteria.location) missing.push('location');
    return missing;
}

function findHotelByNameInText(question) {
    const q = question.toLowerCase();
    const catalogHotels = Array.from(globalHotelCatalog.values());
    return catalogHotels.find(h => q.includes(h.name.toLowerCase())) || sampleHotelData.popular_destinations.find(h => q.includes(h.name.toLowerCase()));
}

function estimateAvailability(hotelName, guests = 2, checkIn = '') {
    const seed = `${hotelName}|${guests}|${checkIn}`.split('').reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
    return Math.max(0, seed % 6);
}

function calculateBookingCost(pricePerNight, nights) {
    const subtotal = pricePerNight * nights;
    const taxes = Math.round(subtotal * TAX_RATE);
    return { subtotal, taxes, total: subtotal + taxes };
}

function registerHotelsInCatalog(hotels = []) {
    hotels.forEach(h => {
        if (!h || !h.name) return;
        globalHotelCatalog.set(h.name.toLowerCase(), h);
    });
}

function getHotelFromCatalog(hotelName) {
    if (!hotelName) return null;
    return globalHotelCatalog.get(hotelName.toLowerCase()) || null;
}

function normalizeAmenityTags(tags = {}) {
    const amenities = [];
    if (tags.internet_access === 'wlan' || tags.wifi === 'yes' || tags.internet_access === 'yes') amenities.push('Free WiFi');
    if (tags.breakfast === 'yes') amenities.push('Breakfast');
    if (tags.parking === 'yes') amenities.push('Parking');
    if (tags.air_conditioning === 'yes') amenities.push('AC');
    if (tags.swimming_pool === 'yes') amenities.push('Pool');
    if (tags.spa === 'yes') amenities.push('Spa');
    if (tags.restaurant === 'yes') amenities.push('Restaurant');
    if (amenities.length === 0) amenities.push('Front Desk', 'Comfort Stay');
    return amenities;
}

function estimatePriceFromTags(tags = {}) {
    const stars = Number(tags.stars) || 3;
    const base = 1800 + stars * 1400;
    const seed = Object.keys(tags).join('').length % 900;
    return base + seed;
}

function inferRating(tags = {}) {
    const stars = Number(tags.stars);
    if (stars >= 1 && stars <= 5) return Number(Math.min(5, stars + 0.2).toFixed(1));
    return Number((3.8 + Math.random() * 1.1).toFixed(1));
}

function buildCityFallbackHotels(location, guests = 2, checkIn = '') {
    const city = (location || 'City').split(',')[0].trim();
    const templates = [
        { name: `Lemon Tree Hotel ${city}`, base: 4200, rating: 4.2, amenities: ['Free WiFi', 'Breakfast', 'AC', 'Parking'] },
        { name: `FabHotel Central ${city}`, base: 2800, rating: 4.0, amenities: ['Free WiFi', 'AC', '24h Reception'] },
        { name: `Radisson ${city}`, base: 7600, rating: 4.4, amenities: ['Pool', 'Gym', 'Restaurant', 'Parking'] },
        { name: `Treebo Premium ${city}`, base: 3400, rating: 4.1, amenities: ['Breakfast', 'WiFi', 'AC'] },
        { name: `The Grand ${city}`, base: 6200, rating: 4.3, amenities: ['Restaurant', 'Room Service', 'Parking'] }
    ];

    return templates.map((t, i) => ({
        name: t.name,
        location,
        price: t.base + (i * 180),
        currency: 'INR',
        rating: t.rating,
        amenities: t.amenities,
        image: `https://source.unsplash.com/featured/800x500/?hotel,${encodeURIComponent(city)}`,
        availableRooms: estimateAvailability(t.name, guests, checkIn || '')
    })).filter(h => h.availableRooms > 0);
}

function getMapQueryFromHotel(hotel) {
    const query = `${hotel.name || ''} ${hotel.location || ''}`.trim();
    return encodeURIComponent(query);
}

function openHotelOnMap(hotelName) {
    const hotel = getHotelFromCatalog(hotelName) || sampleHotelData.popular_destinations.find(h => h.name.toLowerCase() === hotelName.toLowerCase());
    if (!hotel) {
        createMessage('Hotel details not found for map view.', false);
        return;
    }
    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${getMapQueryFromHotel(hotel)}`;
    window.open(mapUrl, '_blank', 'noopener,noreferrer');
}

function openRouteToHotel(hotelName) {
    const hotel = getHotelFromCatalog(hotelName) || sampleHotelData.popular_destinations.find(h => h.name.toLowerCase() === hotelName.toLowerCase());
    if (!hotel) {
        createMessage('Hotel details not found for route.', false);
        return;
    }

    const destination = getMapQueryFromHotel(hotel);
    const openRouteUrl = (origin = '') => {
        const base = `https://www.google.com/maps/dir/?api=1&destination=${destination}&travelmode=driving`;
        return origin ? `${base}&origin=${origin}` : base;
    };

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const origin = `${pos.coords.latitude},${pos.coords.longitude}`;
                window.open(openRouteUrl(encodeURIComponent(origin)), '_blank', 'noopener,noreferrer');
            },
            () => {
                window.open(openRouteUrl(), '_blank', 'noopener,noreferrer');
            },
            { enableHighAccuracy: true, timeout: 7000, maximumAge: 300000 }
        );
    } else {
        window.open(openRouteUrl(), '_blank', 'noopener,noreferrer');
    }
}

function showHotelDetails(hotelName) {
    const hotel = getHotelFromCatalog(hotelName) || sampleHotelData.popular_destinations.find(h => h.name.toLowerCase() === hotelName.toLowerCase());
    if (!hotel) {
        createMessage('Could not load hotel details right now. Please try again.', false);
        return;
    }

    modalTitle.textContent = `Hotel Details - ${hotel.name}`;
    modalBody.innerHTML = `
        <div class="confirmation-message">
            <img src="${hotel.image}" alt="${hotel.name}" style="width:100%;max-height:220px;object-fit:cover;border-radius:10px;margin-bottom:12px;">
            <p><strong>Hotel Name:</strong> ${hotel.name}</p>
            <p><strong>Location:</strong> ${hotel.location || 'Not available'}</p>
            <p><strong>Price per night:</strong> ${hotel.currency || 'INR'} ${hotel.price || 'N/A'}</p>
            <p><strong>Rating:</strong> ${hotel.rating || 'N/A'}/5.0</p>
            <p><strong>Amenities:</strong> ${(hotel.amenities || []).join(', ')}</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
                <button class="option-btn" onclick="openHotelOnMap('${hotel.name.replace(/'/g, "\\'")}')">
                    <i class="fas fa-map-marker-alt"></i> Open In Maps
                </button>
                <button class="option-btn" onclick="openRouteToHotel('${hotel.name.replace(/'/g, "\\'")}')">
                    <i class="fas fa-route"></i> Get Route
                </button>
                <button class="option-btn" onclick="showBookingForm('${hotel.name.replace(/'/g, "\\'")}', ${hotel.price || 0}, '${hotel.currency || 'INR'}')">
                    <i class="fas fa-calendar-check"></i> Book This Hotel
                </button>
            </div>
        </div>
    `;
    bookingModal.style.display = 'block';
}

function buildHotelLocation(tags = {}, fallbackLocation = '') {
    const parts = [
        tags['addr:city'] || tags['addr:town'] || tags['addr:village'] || '',
        tags['addr:state'] || '',
        tags['addr:country'] || ''
    ].filter(Boolean);
    if (parts.length > 0) return parts.join(', ');
    return fallbackLocation;
}

async function fetchHotelsFromOpenMap(location, guests = 2, checkIn = '') {
    const geoRes = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(location)}`);
    if (!geoRes.ok) return [];
    const geoData = await geoRes.json();
    if (!Array.isArray(geoData) || geoData.length === 0) return [];

    const lat = Number(geoData[0].lat);
    const lon = Number(geoData[0].lon);
    if (Number.isNaN(lat) || Number.isNaN(lon)) return [];

    const query = `
[out:json][timeout:25];
(
  node["tourism"~"hotel|guest_house|hostel|motel|resort"](around:35000,${lat},${lon});
  way["tourism"~"hotel|guest_house|hostel|motel|resort"](around:35000,${lat},${lon});
  relation["tourism"~"hotel|guest_house|hostel|motel|resort"](around:35000,${lat},${lon});
  node["amenity"="hotel"](around:35000,${lat},${lon});
  way["amenity"="hotel"](around:35000,${lat},${lon});
  relation["amenity"="hotel"](around:35000,${lat},${lon});
);
out center tags 120;
`;

    const overpassRes = await fetch('https://overpass-api.de/api/interpreter', {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: query
    });
    if (!overpassRes.ok) return [];
    const overpassData = await overpassRes.json();
    if (!overpassData?.elements?.length) return [];

    return overpassData.elements
        .filter(el => el.tags && (el.tags.name || el.tags['name:en']))
        .map(el => {
            const tags = el.tags || {};
            const hotelName = tags.name || tags['name:en'];
            return {
                name: hotelName,
                location: buildHotelLocation(tags, location),
                price: estimatePriceFromTags(tags),
                currency: 'INR',
                rating: inferRating(tags),
                amenities: normalizeAmenityTags(tags),
                image: `https://source.unsplash.com/featured/800x500/?hotel,${encodeURIComponent(location)}`,
                availableRooms: estimateAvailability(hotelName, guests, checkIn || '')
            };
        })
        .filter(h => h.availableRooms > 0);
}
function displayMainMenu() {
    createMessage(
        speak(
            'Welcome! I can help with hotel search, booking, availability, modification, and cancellation. What would you like to do?',
            'Welcome! Main aapki help kar sakta hoon hotel search, booking, availability, modification, aur cancellation mein. Aap kya karna chahenge?'
        ),
        false,
        [
            { text: 'Search Hotels', icon: '<i class="fas fa-search"></i>', action: 'search_hotels' },
            { text: 'Manage Bookings', icon: '<i class="fas fa-clipboard-list"></i>', action: 'manage_bookings' },
            { text: 'Popular Destinations', icon: '<i class="fas fa-map-marker-alt"></i>', action: 'popular_destinations' },
            { text: 'View Saved Hotels', icon: '<i class="fas fa-heart"></i>', action: 'view_saved' }
        ]
    );
}

// Hotel Search Functions
async function searchHotels(location, checkIn = null, checkOut = null, guests = 2, filters = {}) {
    showTyping();

    try {
        let hotels = [];
        try {
            hotels = await fetchHotelsFromOpenMap(location, guests, checkIn || '');
        } catch (openApiError) {
            console.error('Open API hotel search error:', openApiError);
        }

        if (hotels.length === 0) {
            hotels = sampleHotelData.popular_destinations
                .filter(h => h.location.toLowerCase().includes(location.toLowerCase()))
                .map(h => ({ ...h, availableRooms: estimateAvailability(h.name, guests, checkIn || '') }));
        }

        if (hotels.length === 0) {
            hotels = buildCityFallbackHotels(location, guests, checkIn || '');
        }

        const maxBudget = filters.maxBudget || null;
        const minRating = filters.minRating || null;
        const amenities = filters.amenities || [];

        if (maxBudget) hotels = hotels.filter(h => Number(h.price) > 0 && Number(h.price) <= maxBudget);
        if (minRating) hotels = hotels.filter(h => Number(h.rating) >= minRating);
        if (amenities.length > 0) {
            hotels = hotels.filter(h => {
                const amenityText = (h.amenities || []).join(' ').toLowerCase();
                return amenities.every(a => amenityText.includes(a.toLowerCase()));
            });
        }

        hotels = hotels
            .map(h => ({ ...h, price: Number(h.price) || 0, rating: Number(h.rating) || 0 }))
            .filter(h => h.availableRooms > 0)
            .sort((a, b) => {
                const budgetScoreA = maxBudget ? Math.max(0, maxBudget - a.price) : 0;
                const budgetScoreB = maxBudget ? Math.max(0, maxBudget - b.price) : 0;
                const scoreA = a.rating * 20 + budgetScoreA / 200;
                const scoreB = b.rating * 20 + budgetScoreB / 200;
                return scoreB - scoreA;
            });
        registerHotelsInCatalog(hotels);

        hideTyping();

        if (hotels.length === 0) {
            createMessage(
                speak(
                    `No hotels are available in ${location} for the selected criteria. Please adjust dates, budget, or location.`,
                    `${location} ke liye selected criteria mein koi hotel available nahi mila. Dates, budget, ya location thoda change karein.`
                ),
                false,
                [
                    { text: 'Try Another Search', icon: '<i class="fas fa-search"></i>', action: 'search_hotels' },
                    { text: 'Main Menu', icon: '<i class="fas fa-home"></i>', action: 'main' }
                ]
            );
            return;
        }

        const hotelsList = hotels.slice(0, 5).map((hotel, index) => `
            <div class="hotel-card">
                <img src="${hotel.image}" alt="${hotel.name}" class="hotel-image">
                <h3>${index + 1}. ${hotel.name}</h3>
                <p><strong>Hotel Name:</strong> ${hotel.name}</p>
                <p><strong>Location:</strong> ${hotel.location || location}</p>
                <p><strong>Price per night:</strong> ${hotel.currency} ${hotel.price}</p>
                <p><strong>Rating:</strong> ${hotel.rating}/5.0</p>
                <p><strong>Key amenities:</strong> ${(hotel.amenities || []).slice(0, 4).join(', ')}</p>
                <p><strong>Availability:</strong> ${hotel.availableRooms} room(s) left</p>
                <button class="book-btn" onclick="showBookingForm('${hotel.name.replace(/'/g, "\\'")}', ${hotel.price}, '${hotel.currency}')">
                    <i class="fas fa-calendar-check"></i> Book Now
                </button>
                <button class="book-btn" onclick="handleOptionClick('save_hotel', { hotelName: '${hotel.name.replace(/'/g, "\\'")}' })">
                    <i class="fas fa-heart"></i> Save
                </button>
                <button class="book-btn" onclick="handleOptionClick('view_details', { hotelName: '${hotel.name.replace(/'/g, "\\'")}' })">
                    <i class="fas fa-circle-info"></i> View Details
                </button>
                <button class="book-btn" onclick="handleOptionClick('get_route', { hotelName: '${hotel.name.replace(/'/g, "\\'")}' })">
                    <i class="fas fa-route"></i> Get Route
                </button>
            </div>
        `).join('');

        createMessage(
            speak(
                `Top hotel options in ${location}:<br>${hotelsList}`,
                `${location} ke best hotel options:<br>${hotelsList}`
            ),
            false,
            [
                { text: 'View More', icon: '<i class="fas fa-arrow-down"></i>', action: 'view_more', data: { location, hotels } },
                { text: 'Search Again', icon: '<i class="fas fa-search"></i>', action: 'search_hotels' },
                { text: 'Main Menu', icon: '<i class="fas fa-home"></i>', action: 'main' }
            ]
        );

    } catch (error) {
        console.error('Error in searchHotels:', error);
        hideTyping();
        createMessage(speak('Sorry, I hit an error while searching. Showing sample hotels.', 'Search mein issue aa gaya, sample hotels dikhata hoon.'), false);
        displaySampleHotels();
    }
}
function displaySampleHotels() {
    const hotels = sampleHotelData.popular_destinations.slice(0, 3).map(h => ({ ...h, availableRooms: estimateAvailability(h.name, 2, '') }));
    registerHotelsInCatalog(hotels);
    const hotelsList = hotels.map(hotel => `
        <div class="hotel-card">
            <img src="${hotel.image}" alt="${hotel.name}" class="hotel-image">
            <h3>${hotel.name}</h3>
            <p><strong>Hotel Name:</strong> ${hotel.name}</p>
            <p><strong>Location:</strong> ${hotel.location}</p>
            <p><strong>Price per night:</strong> ${hotel.currency} ${hotel.price}</p>
            <p><strong>Rating:</strong> ${hotel.rating}/5.0</p>
            <p><strong>Key amenities:</strong> ${(hotel.amenities || []).slice(0, 4).join(', ')}</p>
            <p><strong>Availability:</strong> ${hotel.availableRooms} room(s) left</p>
            <button class="book-btn" onclick="showBookingForm('${hotel.name.replace(/'/g, "\\'")}', ${hotel.price}, '${hotel.currency}')">
                <i class="fas fa-calendar-check"></i> Book Now
            </button>
            <button class="book-btn" onclick="handleOptionClick('save_hotel', { hotelName: '${hotel.name.replace(/'/g, "\\'")}' })">
                <i class="fas fa-heart"></i> Save
            </button>
            <button class="book-btn" onclick="handleOptionClick('view_details', { hotelName: '${hotel.name.replace(/'/g, "\\'")}' })">
                <i class="fas fa-circle-info"></i> View Details
            </button>
            <button class="book-btn" onclick="handleOptionClick('get_route', { hotelName: '${hotel.name.replace(/'/g, "\\'")}' })">
                <i class="fas fa-route"></i> Get Route
            </button>
        </div>
    `).join('');

    createMessage('Popular Hotels:<br>' + hotelsList, false, [
        { text: 'Search Hotels', icon: '<i class="fas fa-search"></i>', action: 'search_hotels' },
        { text: 'Main Menu', icon: '<i class="fas fa-home"></i>', action: 'main' }
    ]);
}
// Booking Functions
function showBookingForm(hotelName, price, currency) {
    const hotel = getHotelFromCatalog(hotelName) || sampleHotelData.popular_destinations.find(h => h.name === hotelName);
    if (!hotel) {
        createMessage(speak('I could not find that hotel in the current catalog. Please search again.', 'Yeh hotel current list mein nahi mila. Please dubara search karein.'), false);
        return;
    }

    currentBookingHotel = hotel;
    bookingDraft = null;

    modalTitle.textContent = `Book ${hotelName}`;
    modalBody.innerHTML = `
        <div class="booking-form">
            <div>
                <label>Check-in Date</label>
                <input type="date" id="checkin-date" required>
            </div>
            <div>
                <label>Check-out Date</label>
                <input type="date" id="checkout-date" required>
            </div>
            <div>
                <label>Number of Guests</label>
                <select id="guests">
                    <option value="1">1 Guest</option>
                    <option value="2" selected>2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5">5+ Guests</option>
                </select>
            </div>
            <div>
                <label>Price per Night</label>
                <p class="price">${currency} ${price}</p>
            </div>
            <button class="option-btn" onclick="previewBooking()">
                <i class="fas fa-list-check"></i> Review Booking
            </button>
        </div>
    `;

    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const nextDay = new Date(today);
    nextDay.setDate(nextDay.getDate() + 2);

    document.getElementById('checkin-date').valueAsDate = tomorrow;
    document.getElementById('checkout-date').valueAsDate = nextDay;

    bookingModal.style.display = 'block';
}

function previewBooking() {
    const checkIn = document.getElementById('checkin-date').value;
    const checkOut = document.getElementById('checkout-date').value;
    const guests = parseInt(document.getElementById('guests').value, 10);

    if (!checkIn || !checkOut) {
        alert(speak('Please select both check-in and check-out dates.', 'Check-in aur check-out dono dates select karein.'));
        return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const inDate = new Date(checkIn);
    const outDate = new Date(checkOut);

    if (inDate < today) {
        alert(speak('Check-in date cannot be in the past.', 'Check-in date past mein nahi ho sakti.'));
        return;
    }

    if (outDate <= inDate) {
        alert(speak('Check-out date must be after check-in date.', 'Check-out date, check-in ke baad honi chahiye.'));
        return;
    }

    const nights = Math.ceil((outDate - inDate) / (1000 * 60 * 60 * 24));
    const availableRooms = estimateAvailability(currentBookingHotel.name, guests, checkIn);
    if (availableRooms < 1) {
        modalBody.innerHTML = `
            <div class="confirmation-message">
                <i class="fas fa-circle-exclamation"></i>
                <h3>${speak('No Rooms Available', 'Rooms Available Nahi Hain')}</h3>
                <p>${speak('Sorry, this hotel has no rooms left for these dates.', 'Sorry, in dates ke liye rooms available nahi hain.')}</p>
                <button class="option-btn" onclick="closeModal()"><i class="fas fa-xmark"></i> Close</button>
            </div>
        `;
        return;
    }

    const cost = calculateBookingCost(currentBookingHotel.price, nights);
    bookingDraft = {
        hotelName: currentBookingHotel.name,
        checkIn,
        checkOut,
        guests,
        nights,
        currency: currentBookingHotel.currency,
        pricePerNight: currentBookingHotel.price,
        subtotal: cost.subtotal,
        taxes: cost.taxes,
        totalPrice: cost.total
    };

    modalBody.innerHTML = `
        <div class="confirmation-message">
            <i class="fas fa-receipt"></i>
            <h3>${speak('Review Your Booking', 'Booking Review Karein')}</h3>
            <p><strong>${speak('Hotel', 'Hotel')}:</strong> ${bookingDraft.hotelName}</p>
            <p><strong>${speak('Dates', 'Dates')}:</strong> ${bookingDraft.checkIn} to ${bookingDraft.checkOut} (${bookingDraft.nights} nights)</p>
            <p><strong>${speak('Guests', 'Guests')}:</strong> ${bookingDraft.guests}</p>
            <p><strong>${speak('Subtotal', 'Subtotal')}:</strong> ${bookingDraft.currency} ${bookingDraft.subtotal}</p>
            <p><strong>${speak('Taxes (12%)', 'Taxes (12%)')}:</strong> ${bookingDraft.currency} ${bookingDraft.taxes}</p>
            <p><strong>${speak('Total', 'Total')}:</strong> ${bookingDraft.currency} ${bookingDraft.totalPrice}</p>
            <p><strong>${speak('Rooms available now', 'Abhi available rooms')}:</strong> ${availableRooms}</p>
            <button class="option-btn" onclick="confirmBooking()">
                <i class="fas fa-check"></i> ${speak('Confirm Final Booking', 'Final Booking Confirm Karein')}
            </button>
        </div>
    `;
}

function confirmBooking() {
    if (!bookingDraft) {
        alert(speak('Please review booking details before final confirmation.', 'Final confirmation se pehle booking details review karein.'));
        return;
    }

    let bookingId;
    if (bookingBeingModifiedId) {
        bookingId = bookingBeingModifiedId;
        confirmedBookings = confirmedBookings.map(b => b.id === bookingBeingModifiedId ? { ...bookingDraft, id: bookingBeingModifiedId } : b);
    } else {
        bookingId = `BK${Date.now().toString().slice(-6)}`;
        confirmedBookings.push({ ...bookingDraft, id: bookingId });
    }

    modalBody.innerHTML = `
        <div class="confirmation-message">
            <i class="fas fa-check-circle"></i>
            <h3>${speak('Booking Confirmed!', bookingBeingModifiedId ? 'Booking Updated!' : 'Booking Confirm Ho Gayi!')}</h3>
            <p><strong>Booking ID:</strong> ${bookingId}</p>
            <p><strong>Hotel:</strong> ${bookingDraft.hotelName}</p>
            <p><strong>Dates:</strong> ${bookingDraft.checkIn} to ${bookingDraft.checkOut} (${bookingDraft.nights} nights)</p>
            <p><strong>Guests:</strong> ${bookingDraft.guests}</p>
            <p><strong>Total Price (incl. tax):</strong> ${bookingDraft.currency} ${bookingDraft.totalPrice}</p>
            <button class="option-btn" onclick="closeModal()">
                <i class="fas fa-thumbs-up"></i> Great!
            </button>
        </div>
    `;

    createMessage(
        speak(
            `Your booking is confirmed. Booking ID: ${bookingId}. Need to modify or cancel?`,
            `Aapki booking confirm ho gayi. Booking ID: ${bookingId}. Kya modify ya cancel karna hai?`
        ),
        false,
        [
            { text: 'My Bookings', icon: '<i class="fas fa-clipboard-list"></i>', action: 'manage_bookings' },
            { text: 'Cancel Booking', icon: '<i class="fas fa-ban"></i>', action: 'cancel_booking', data: { bookingId } },
            { text: 'Modify Booking', icon: '<i class="fas fa-pen"></i>', action: 'modify_booking', data: { bookingId } }
        ]
    );

    bookingBeingModifiedId = null;
    bookingDraft = null;
}

function closeModal() {
    bookingModal.style.display = 'none';
}

function renderBookingsList() {
    if (confirmedBookings.length === 0) {
        createMessage(
            speak('You do not have any active bookings yet.', 'Aapki abhi koi active booking nahi hai.'),
            false,
            [
                { text: 'Search Hotels', icon: '<i class="fas fa-search"></i>', action: 'search_hotels' },
                { text: 'Main Menu', icon: '<i class="fas fa-home"></i>', action: 'main' }
            ]
        );
        return;
    }

    const bookingCards = confirmedBookings.map(b => `
        <div class="hotel-card">
            <h3>${b.hotelName}</h3>
            <p><strong>Booking ID:</strong> ${b.id}</p>
            <p><strong>Dates:</strong> ${b.checkIn} to ${b.checkOut}</p>
            <p><strong>Guests:</strong> ${b.guests}</p>
            <p><strong>Total:</strong> ${b.currency} ${b.totalPrice}</p>
            <button class="book-btn" onclick="handleOptionClick('modify_booking', { bookingId: '${b.id}' })"><i class="fas fa-pen"></i> Modify</button>
            <button class="book-btn" onclick="handleOptionClick('cancel_booking', { bookingId: '${b.id}' })"><i class="fas fa-ban"></i> Cancel</button>
        </div>
    `).join('');

    createMessage(speak(`Here are your current bookings:<br>${bookingCards}`, `Yeh aapki current bookings hain:<br>${bookingCards}`), false);
}

function cancelBookingById(bookingId) {
    const before = confirmedBookings.length;
    confirmedBookings = confirmedBookings.filter(b => b.id.toLowerCase() !== bookingId.toLowerCase());
    if (confirmedBookings.length === before) {
        createMessage(
            speak(`I could not find booking ID ${bookingId}. Please recheck and try again.`, `${bookingId} booking ID nahi mili. Please dobara check karein.`),
            false
        );
        return;
    }

    createMessage(
        speak(`Booking ${bookingId} has been cancelled successfully.`, `Booking ${bookingId} successfully cancel ho gayi.`),
        false,
        [{ text: 'Main Menu', icon: '<i class="fas fa-home"></i>', action: 'main' }]
    );
}

function openModifyBooking(bookingId) {
    const booking = confirmedBookings.find(b => b.id.toLowerCase() === bookingId.toLowerCase());
    if (!booking) {
        createMessage(
            speak(`I could not find booking ID ${bookingId}.`, `${bookingId} booking ID nahi mili.`),
            false
        );
        return;
    }

    bookingBeingModifiedId = booking.id;
    showBookingForm(booking.hotelName, booking.pricePerNight, booking.currency);
    setTimeout(() => {
        const inEl = document.getElementById('checkin-date');
        const outEl = document.getElementById('checkout-date');
        const guestsEl = document.getElementById('guests');
        if (inEl) inEl.value = booking.checkIn;
        if (outEl) outEl.value = booking.checkOut;
        if (guestsEl) guestsEl.value = String(booking.guests);
    }, 0);
}

// Event Handlers
function handleOptionClick(action, data = null) {
    showTyping();

    setTimeout(() => {
        hideTyping();

        switch (action) {
            case 'main':
                awaitingSearchDetails = false;
                displayMainMenu();
                break;

            case 'search_hotels':
                activeSearchCriteria = {};
                awaitingSearchDetails = true;
                createMessage(
                    speak(
                        'Please share location, check-in, check-out, budget, and guest count. Example: "Hotels in Delhi from 2026-04-10 to 2026-04-12 under 5000 for 2 guests".',
                        'Please location, check-in, check-out, budget aur guest count batayein. Example: "Delhi mein hotels 2026-04-10 se 2026-04-12 tak, 5000 ke under, 2 guests".'
                    ),
                    false,
                    [{ text: 'Back', icon: '<i class="fas fa-arrow-left"></i>', action: 'main' }]
                );
                break;

            case 'popular_destinations':
                awaitingSearchDetails = false;
                displaySampleHotels();
                break;

            case 'manage_bookings':
                awaitingSearchDetails = false;
                renderBookingsList();
                break;

            case 'cancel_booking':
                if (data && data.bookingId) cancelBookingById(data.bookingId);
                break;

            case 'modify_booking':
                if (data && data.bookingId) openModifyBooking(data.bookingId);
                break;

            case 'view_saved':
                if (savedHotels.length === 0) {
                    createMessage('You have not saved any hotels yet.', false, [
                        { text: 'Browse Hotels', icon: '<i class="fas fa-hotel"></i>', action: 'main' }
                    ]);
                } else {
                    const savedList = savedHotels.map(h =>
                        `<div class="hotel-card">
                            <img src="${h.image}" alt="${h.name}" class="hotel-image">
                            <h3>${h.name}</h3>
                            <p>${h.location}</p>
                            <p class="price">${h.currency} ${h.price}</p>
                            <button class="book-btn" onclick="showBookingForm('${h.name.replace(/'/g, "\\'")}', ${h.price}, '${h.currency}')">
                                <i class="fas fa-calendar-check"></i> Book Now
                            </button>
                            <button class="book-btn" onclick="handleOptionClick('view_details', { hotelName: '${h.name.replace(/'/g, "\\'")}' })">
                                <i class="fas fa-circle-info"></i> View Details
                            </button>
                            <button class="book-btn" onclick="handleOptionClick('get_route', { hotelName: '${h.name.replace(/'/g, "\\'")}' })">
                                <i class="fas fa-route"></i> Get Route
                            </button>
                        </div>`
                    ).join('');

                    createMessage(`Your saved hotels:<br>${savedList}`, false, [
                        { text: 'Browse More', icon: '<i class="fas fa-hotel"></i>', action: 'main' }
                    ]);
                }
                break;

            case 'save_hotel':
                if (data && data.hotelName) {
                    const hotel = getHotelFromCatalog(data.hotelName) ||
                        sampleHotelData.popular_destinations.find(h => h.name.toLowerCase() === data.hotelName.toLowerCase());

                    if (!hotel) {
                        createMessage('Could not save this hotel right now. Please try again.', false);
                        break;
                    }

                    if (savedHotels.some(h => h.name.toLowerCase() === hotel.name.toLowerCase())) {
                        createMessage(`${hotel.name} is already in your saved list.`, false, [
                            { text: 'View Saved', icon: '<i class="fas fa-heart"></i>', action: 'view_saved' }
                        ]);
                        break;
                    }

                    savedHotels.push(hotel);
                    document.querySelector('.saved-hotels').innerHTML = `<i class="fas fa-heart"></i> Saved Hotels (${savedHotels.length})`;
                    createMessage(`Saved ${hotel.name} to your favorites.`, false, [
                        { text: 'View Saved', icon: '<i class="fas fa-heart"></i>', action: 'view_saved' },
                        { text: 'Main Menu', icon: '<i class="fas fa-home"></i>', action: 'main' }
                    ]);
                }
                break;

            case 'view_details':
                if (data && data.hotelName) showHotelDetails(data.hotelName);
                break;

            case 'open_map':
                if (data && data.hotelName) openHotelOnMap(data.hotelName);
                break;

            case 'get_route':
                if (data && data.hotelName) openRouteToHotel(data.hotelName);
                break;

            case 'view_more':
                if (data && data.hotels) {
                    const moreHotels = data.hotels.slice(5, 10).map(hotel => `
                        <div class="hotel-card">
                            <img src="${hotel.image}" alt="${hotel.name}" class="hotel-image">
                            <h3>${hotel.name}</h3>
                            <p><strong>Location:</strong> ${hotel.location || data.location}</p>
                            <p><strong>Price per night:</strong> ${hotel.currency} ${hotel.price}</p>
                            <p><strong>Rating:</strong> ${hotel.rating}/5.0</p>
                            <p><strong>Key amenities:</strong> ${(hotel.amenities || []).slice(0, 4).join(', ')}</p>
                            <p><strong>Availability:</strong> ${hotel.availableRooms || 0} room(s) left</p>
                            <button class="book-btn" onclick="showBookingForm('${hotel.name.replace(/'/g, "\\'")}', ${hotel.price}, '${hotel.currency}')">
                                <i class="fas fa-calendar-check"></i> Book Now
                            </button>
                            <button class="book-btn" onclick="handleOptionClick('save_hotel', { hotelName: '${hotel.name.replace(/'/g, "\\'")}' })">
                                <i class="fas fa-heart"></i> Save
                            </button>
                            <button class="book-btn" onclick="handleOptionClick('view_details', { hotelName: '${hotel.name.replace(/'/g, "\\'")}' })">
                                <i class="fas fa-circle-info"></i> View Details
                            </button>
                            <button class="book-btn" onclick="handleOptionClick('get_route', { hotelName: '${hotel.name.replace(/'/g, "\\'")}' })">
                                <i class="fas fa-route"></i> Get Route
                            </button>
                        </div>
                    `).join('');

                    createMessage(`More hotels in ${data.location}:<br>${moreHotels}`, false, [
                        { text: 'Search Again', icon: '<i class="fas fa-search"></i>', action: 'search_hotels' },
                        { text: 'Main Menu', icon: '<i class="fas fa-home"></i>', action: 'main' }
                    ]);
                }
                break;

            default:
                if (action.startsWith('save_')) {
                    const hotelName = action.replace('save_', '').replace(/_/g, ' ');
                    const hotel = getHotelFromCatalog(hotelName) || sampleHotelData.popular_destinations.find(h => h.name.toLowerCase() === hotelName.toLowerCase());

                    if (hotel && !savedHotels.some(h => h.name === hotel.name)) {
                        savedHotels.push(hotel);
                        document.querySelector('.saved-hotels').innerHTML = `<i class="fas fa-heart"></i> Saved Hotels (${savedHotels.length})`;
                        createMessage(`Saved ${hotel.name} to your favorites.`, false, [
                            { text: 'View Saved', icon: '<i class="fas fa-heart"></i>', action: 'view_saved' },
                            { text: 'Main Menu', icon: '<i class="fas fa-home"></i>', action: 'main' }
                        ]);
                    }
                }
                break;
        }
    }, 800);
}
function sendMessage() {
    const question = userInput.value.trim();
    if (!question) return;

    createMessage(question, true);
    userInput.value = '';
    showTyping();

    setTimeout(() => {
        hideTyping();
        detectLanguagePreference(question);
        const intent = detectIntent(question);
        const forceSearchFlow = awaitingSearchDetails || Object.keys(activeSearchCriteria).length > 0;

        if (intent === 'cancellation') {
            const bookingIdMatch = question.match(/\bBK\d{4,}\b/i);
            if (bookingIdMatch) {
                cancelBookingById(bookingIdMatch[0]);
            } else if (confirmedBookings.length === 1) {
                cancelBookingById(confirmedBookings[0].id);
            } else if (confirmedBookings.length > 1) {
                createMessage(
                    speak('Please share the Booking ID to cancel (example: BK123456).', 'Cancel ke liye Booking ID bhejein (example: BK123456).'),
                    false
                );
                renderBookingsList();
            } else {
                renderBookingsList();
            }
            return;
        }

        if (intent === 'modify') {
            const bookingIdMatch = question.match(/\bBK\d{4,}\b/i);
            if (bookingIdMatch) {
                openModifyBooking(bookingIdMatch[0]);
            } else if (confirmedBookings.length === 1) {
                openModifyBooking(confirmedBookings[0].id);
            } else {
                createMessage(
                    speak('Please share Booking ID to modify your reservation.', 'Reservation modify karne ke liye Booking ID share karein.'),
                    false
                );
                renderBookingsList();
            }
            return;
        }

        if (intent === 'inquiry' && /(my bookings?|booking status|status|help|support|bookings?)/i.test(question.toLowerCase())) {
            renderBookingsList();
            return;
        }

        if (intent === 'booking') {
            const selectedHotel = findHotelByNameInText(question);
            if (selectedHotel) {
                showBookingForm(selectedHotel.name, selectedHotel.price, selectedHotel.currency);
                return;
            }
        }

        if (intent === 'search' || intent === 'availability' || intent === 'booking' || forceSearchFlow) {
            const parsed = parseSearchCriteria(question);
            mergeCriteria(parsed);
            const missing = getMissingSearchFields(activeSearchCriteria);

            if (activeSearchCriteria.location && isBroadRegionLocation(activeSearchCriteria.location)) {
                awaitingSearchDetails = true;
                createMessage(
                    speak(
                        `Please share a specific city in ${activeSearchCriteria.location} (example: "Amritsar, Punjab" or "Ludhiana, Punjab").`,
                        `${activeSearchCriteria.location} ke andar specific city batayein (example: "Amritsar, Punjab" ya "Ludhiana, Punjab").`
                    ),
                    false
                );
                return;
            }

            const dateInvalid = activeSearchCriteria.checkIn && activeSearchCriteria.checkOut &&
                new Date(activeSearchCriteria.checkOut) <= new Date(activeSearchCriteria.checkIn);
            if (dateInvalid) {
                createMessage(
                    speak('Check-out date must be after check-in date. Please share valid dates.', 'Check-out date, check-in ke baad honi chahiye. Valid dates share karein.'),
                    false
                );
                return;
            }

            if (missing.length > 0) {
                createMessage(
                    speak(
                        `Please share: ${missing.join(', ')} so I can recommend the best hotels.`,
                        `Best hotels suggest karne ke liye please yeh details dein: ${missing.join(', ')}.`
                    ),
                    false
                );
                return;
            }

            searchHotels(
                activeSearchCriteria.location,
                activeSearchCriteria.checkIn,
                activeSearchCriteria.checkOut,
                activeSearchCriteria.guests || 2,
                {
                    maxBudget: activeSearchCriteria.maxBudget,
                    minRating: activeSearchCriteria.minRating,
                    amenities: activeSearchCriteria.amenities || []
                }
            );
            awaitingSearchDetails = false;
            return;
        }

        createMessage(
            speak(
                'I can help with hotel search, booking, availability, modification, and cancellation. Tell me your plan and I will guide you step by step.',
                'Main hotel search, booking, availability, modification aur cancellation mein help kar sakta hoon. Aap apna plan bataiye, main step-by-step guide karunga.'
            ),
            false,
            [
                { text: 'Search Hotels', icon: '<i class="fas fa-search"></i>', action: 'search_hotels' },
                { text: 'Manage Bookings', icon: '<i class="fas fa-clipboard-list"></i>', action: 'manage_bookings' }
            ]
        );
    }, 900);
}
function formatDate(dateStr) {
    if (!dateStr) return null;
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;

    if (dateStr.includes('/') || /^\d{1,2}-\d{1,2}-\d{2,4}$/.test(dateStr)) {
        const sep = dateStr.includes('/') ? '/' : '-';
        const parts = dateStr.split(sep);
        if (parts.length !== 3) return null;

        let [day, month, year] = parts;
        if (year.length === 2) year = `20${year}`;
        return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
    }

    const monthNames = {
        jan: 1, january: 1, feb: 2, february: 2, mar: 3, march: 3, apr: 4, april: 4, may: 5,
        jun: 6, june: 6, jul: 7, july: 7, aug: 8, august: 8, sep: 9, sept: 9, september: 9,
        oct: 10, october: 10, nov: 11, november: 11, dec: 12, december: 12
    };
    const match = dateStr.toLowerCase().trim().match(/^(\d{1,2})\s+([a-z]+)(?:\s+(\d{2,4}))?$/);
    if (match) {
        const day = Number(match[1]);
        const month = monthNames[match[2]];
        let year = match[3] ? Number(match[3]) : new Date().getFullYear();
        if (!month || day < 1 || day > 31) return null;
        if (year < 100) year += 2000;
        return `${String(year)}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    }

    return null;
}

// Event Listeners
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

// Initialize the app
init();
