 // ================= APP STATE & STORAGE ================= //
        let currentTab = 'quiz';
        let selectedCategoryKey = 'tech';
        
        // Quiz Data Bank
        const quizDatabase = {
            tech: [
                {
                    question: "Which CSS property is primarily used for creating responsive flexible box layouts?",
                    options: ["display: grid", "display: flex", "float: left", "position: absolute"],
                    correct: 1
                },
                {
                    question: "What does DOM stand for in web development?",
                    options: ["Document Object Model", "Data Oriented Module", "Digital Ordinance Mechanism", "Dynamic Object Management"],
                    correct: 0
                },
                {
                    question: "Which JavaScript keyword is used to declare a block-scoped constant variable?",
                    options: ["var", "let", "const", "static"],
                    correct: 2
                },
                {
                    question: "What is the primary purpose of HTTP status code 404?",
                    options: ["OK / Success", "Unauthorized Access", "Internal Server Error", "Not Found"],
                    correct: 3
                },
                {
                    question: "Which of the following is a progressive JavaScript framework maintained by Google?",
                    options: ["React", "Angular", "Vue", "Svelte"],
                    correct: 1
                }
            ],
            science: [
                {
                    question: "What is the chemical symbol for the element Gold?",
                    options: ["Ag", "Fe", "Au", "Cu"],
                    correct: 2
                },
                {
                    question: "Which planet in our solar system is known as the Red Planet?",
                    options: ["Venus", "Mars", "Jupiter", "Saturn"],
                    correct: 1
                },
                {
                    question: "What gas do plants absorb primarily from the atmosphere for photosynthesis?",
                    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
                    correct: 2
                },
                {
                    question: "What is the powerhouse organelle of eukaryotic cells?",
                    options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi Apparatus"],
                    correct: 2
                },
                {
                    question: "At what temperature (°C) does pure water freeze at standard atmospheric pressure?",
                    options: ["0°C", "100°C", "-10°C", "4°C"],
                    correct: 0
                }
            ],
            general: [
                {
                    question: "Which country is home to the ancient historical monument Machu Picchu?",
                    options: ["Mexico", "Peru", "Egypt", "Italy"],
                    correct: 1
                },
                {
                    question: "How many continents are there on Earth?",
                    options: ["5", "6", "7", "8"],
                    correct: 2
                },
                {
                    question: "Who painted the famous Mona Lisa artwork?",
                    options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"],
                    correct: 2
                },
                {
                    question: "What is the currency of Japan?",
                    options: ["Yuan", "Yen", "Won", "Ringgit"],
                    correct: 1
                },
                {
                    question: "Which ocean is the largest on Earth by total surface area?",
                    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
                    correct: 3
                }
            ]
        };

        // Quiz Runtime Variables
        let currentQuestionIndex = 0;
        let score = 0;
        let timerInterval = null;
        let timeLeft = 15;
        let userAnswersHistory = [];
        let activeQuestionsList = [];

        // ================= TAB NAVIGATION ================= //
        function switchTab(tab) {
            currentTab = tab;
            const btnQuiz = document.getElementById('tab-quiz');
            const btnWeather = document.getElementById('tab-weather');
            const secQuiz = document.getElementById('section-quiz');
            const secWeather = document.getElementById('section-weather');

            if (tab === 'quiz') {
                btnQuiz.className = "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-sm";
                btnWeather.className = "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white";
                secQuiz.classList.remove('hidden');
                secWeather.classList.add('hidden');
            } else {
                btnWeather.className = "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-sm";
                btnQuiz.className = "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white";
                secWeather.classList.remove('hidden');
                secQuiz.classList.add('hidden');
            }
        }

        // ================= DARK MODE TOGGLE ================= //
        function toggleDarkMode() {
            const html = document.documentElement;
            const icon = document.getElementById('theme-icon');
            if (html.classList.contains('dark')) {
                html.classList.remove('dark');
                icon.className = "fa-solid fa-sun text-amber-500";
            } else {
                html.classList.add('dark');
                icon.className = "fa-solid fa-moon text-yellow-400";
            }
        }

        // ================= QUIZ APP LOGIC ================= //
        function selectCategory(cat) {
            selectedCategoryKey = cat;
            ['tech', 'science', 'general'].forEach(c => {
                const btn = document.getElementById(`cat-${c}`);
                const icon = btn.querySelector('.fa-check-circle, .fa-circle');
                if (c === cat) {
                    btn.className = "category-btn p-4 rounded-xl border-2 border-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-medium text-left transition flex items-center justify-between";
                    icon.className = "fa-solid fa-check-circle text-indigo-500";
                } else {
                    btn.className = "category-btn p-4 rounded-xl border-2 border-slate-200 dark:border-darkBorder bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 font-medium text-left transition flex items-center justify-between";
                    icon.className = "fa-solid fa-circle text-slate-400 dark:text-slate-600";
                }
            });
        }

        function startQuiz() {
            const nameInput = document.getElementById('challenger-name');
            const challengerName = nameInput.value.trim() || "Anonymous Challenger";
            
            activeQuestionsList = [...quizDatabase[selectedCategoryKey]];
            currentQuestionIndex = 0;
            score = 0;
            userAnswersHistory = [];

            document.getElementById('quiz-start-screen').classList.add('hidden');
            document.getElementById('quiz-result-screen').classList.add('hidden');
            document.getElementById('quiz-play-screen').classList.remove('hidden');

            loadQuestion();
        }

        function loadQuestion() {
            if (currentQuestionIndex >= activeQuestionsList.length) {
                finishQuiz();
                return;
            }

            clearInterval(timerInterval);
            timeLeft = 15;
            updateTimerBar();

            const q = activeQuestionsList[currentQuestionIndex];
            document.getElementById('question-progress').innerText = `Question ${currentQuestionIndex + 1} of ${activeQuestionsList.length}`;
            document.getElementById('live-score').innerText = `${score} pts`;
            document.getElementById('question-title').innerText = q.question;

            const optsContainer = document.getElementById('options-container');
            optsContainer.innerHTML = '';

            q.options.forEach((optText, idx) => {
                const btn = document.createElement('button');
                btn.className = "w-full p-4 rounded-xl border border-slate-200 dark:border-darkBorder bg-slate-50 dark:bg-slate-800/60 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 hover:border-indigo-500 text-left font-medium transition flex items-center justify-between group";
                btn.innerHTML = `<span><span class="inline-block w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs text-center leading-6 font-bold mr-3 group-hover:bg-indigo-500 group-hover:text-white transition">${String.fromCharCode(65 + idx)}</span>${optText}</span>`;
                btn.onclick = () => selectAnswer(idx);
                optsContainer.appendChild(btn);
            });

            // Start Countdown
            timerInterval = setInterval(() => {
                timeLeft--;
                updateTimerBar();
                if (timeLeft <= 0) {
                    clearInterval(timerInterval);
                    selectAnswer(-1); // Time out counts as incorrect/unanswered
                }
            }, 1000);
        }

        function updateTimerBar() {
            const bar = document.getElementById('timer-bar');
            const pct = (timeLeft / 15) * 100;
            bar.style.width = `${pct}%`;
            if (timeLeft <= 5) {
                bar.className = "bg-rose-500 h-full transition-all duration-1000 linear";
            } else {
                bar.className = "bg-indigo-500 h-full transition-all duration-1000 linear";
            }
        }

        function selectAnswer(selectedIndex) {
            clearInterval(timerInterval);
            const q = activeQuestionsList[currentQuestionIndex];
            const isCorrect = selectedIndex === q.correct;
            
            if (isCorrect) {
                // Award points based on speed (base 10 + bonus)
                score += (10 + timeLeft);
            }

            userAnswersHistory.push({
                question: q.question,
                options: q.options,
                selected: selectedIndex,
                correct: q.correct,
                isCorrect: isCorrect
            });

            currentQuestionIndex++;
            loadQuestion();
        }

        function finishQuiz() {
            document.getElementById('quiz-play-screen').classList.add('hidden');
            document.getElementById('quiz-result-screen').classList.remove('hidden');

            const maxPossibleScore = activeQuestionsList.length * 25; // 10 base + 15 max time bonus
            document.getElementById('final-stats-text').innerText = `You scored ${score} out of approx. ${maxPossibleScore} possible points.`;

            // Populate Review
            const reviewContainer = document.getElementById('review-container');
            reviewContainer.innerHTML = '';
            userAnswersHistory.forEach((item, i) => {
                const div = document.createElement('div');
                div.className = `p-3 rounded-lg border text-sm ${item.isCorrect ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-700 dark:text-emerald-300' : 'bg-rose-500/5 border-rose-500/20 text-rose-700 dark:text-rose-300'}`;
                
                const selectedText = item.selected >= 0 ? item.options[item.selected] : "Time Out / Skipped";
                const correctText = item.options[item.correct];

                div.innerHTML = `
                    <p class="font-semibold mb-1">Q${i+1}: ${item.question}</p>
                    <p class="text-xs">Your Answer: <span class="font-medium">${selectedText}</span></p>
                    ${!item.isCorrect ? `<p class="text-xs">Correct Answer: <span class="font-medium">${correctText}</span></p>` : ''}
                `;
                reviewContainer.appendChild(div);
            });

            // Save to LocalStorage Leaderboard
            saveToLeaderboard(score);
        }

        function resetQuizApp() {
            document.getElementById('quiz-result-screen').classList.add('hidden');
            document.getElementById('quiz-start-screen').classList.remove('hidden');
        }

        // ================= LEADERBOARD LOGIC ================= //
        function saveToLeaderboard(finalScore) {
            const nameInput = document.getElementById('challenger-name');
            const name = nameInput.value.trim() || "Anonymous";
            const categoryName = selectedCategoryKey.toUpperCase();
            const dateStr = new Date().toLocaleDateString();

            let leaderboard = JSON.parse(localStorage.getItem('devhub_quiz_leaderboard') || '[]');
            leaderboard.push({
                name: name,
                score: finalScore,
                category: categoryName,
                date: dateStr
            });

            // Sort descending by score
            leaderboard.sort((a, b) => b.score - a.score);
            // Keep top 10
            leaderboard = leaderboard.slice(0, 10);

            localStorage.setItem('devhub_quiz_leaderboard', JSON.stringify(leaderboard));
        }

        function toggleLeaderboardModal(show) {
            const modal = document.getElementById('leaderboard-modal');
            if (show) {
                renderLeaderboardList();
                modal.classList.remove('hidden');
            } else {
                modal.classList.add('hidden');
            }
        }

        function renderLeaderboardList() {
            const listContainer = document.getElementById('leaderboard-list');
            const leaderboard = JSON.parse(localStorage.getItem('devhub_quiz_leaderboard') || '[]');

            if (leaderboard.length === 0) {
                listContainer.innerHTML = `<div class="text-center py-8 text-slate-400">No high scores recorded yet. Complete a challenge!</div>`;
                return;
            }

            listContainer.innerHTML = '';
            leaderboard.forEach((entry, index) => {
                const item = document.createElement('div');
                item.className = "flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-darkBorder";
                
                let rankBadge = `<span class="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center justify-center">${index + 1}</span>`;
                if (index === 0) rankBadge = `<span class="w-6 h-6 rounded-full bg-amber-500 text-white text-xs font-bold flex items-center justify-center shadow-md shadow-amber-500/30">1</span>`;
                if (index === 1) rankBadge = `<span class="w-6 h-6 rounded-full bg-slate-400 text-white text-xs font-bold flex items-center justify-center">2</span>`;
                if (index === 2) rankBadge = `<span class="w-6 h-6 rounded-full bg-amber-700 text-white text-xs font-bold flex items-center justify-center">3</span>`;

                item.innerHTML = `
                    <div class="flex items-center space-x-3">
                        ${rankBadge}
                        <div>
                            <p class="font-bold text-sm text-slate-900 dark:text-white">${entry.name}</p>
                            <p class="text-xs text-slate-500">${entry.category} &bull; ${entry.date}</p>
                        </div>
                    </div>
                    <div class="text-right">
                        <span class="text-sm font-extrabold text-indigo-600 dark:text-indigo-400">${entry.score} pts</span>
                    </div>
                `;
                listContainer.appendChild(item);
            });
        }

        function clearLeaderboard() {
            if (confirm("Are you sure you want to clear all leaderboard records?")) {
                localStorage.removeItem('devhub_quiz_leaderboard');
                renderLeaderboardList();
            }
        }


        // ================= WEATHER DASHBOARD API LOGIC ================= //
        // Preload recent searches or default
        let recentCities = JSON.parse(localStorage.getItem('devhub_weather_recent') || '["London", "Tokyo", "New York"]');

        document.addEventListener('DOMContentLoaded', () => {
            renderRecentChips();
            // Load default city on startup
            fetchWeatherData("London");
            
            // Enter key press support for weather search
            document.getElementById('city-input').addEventListener('keypress', (e) => {
                if (e.key === 'Enter') handleWeatherSearch();
            });
        });

        function handleWeatherSearch() {
            const input = document.getElementById('city-input');
            const cityName = input.value.trim();
            if (!cityName) return;
            fetchWeatherData(cityName);
            input.value = '';
        }

        async function fetchWeatherData(cityName) {
            const loadingEl = document.getElementById('weather-loading');
            const displayEl = document.getElementById('weather-display-area');
            const errorEl = document.getElementById('weather-error');

            loadingEl.classList.remove('hidden');
            displayEl.classList.add('hidden');
            errorEl.classList.add('hidden');

            try {
                // Step 1: Geocoding API to get latitude, longitude, and country
                const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`);
                const geoData = await geoRes.json();

                if (!geoData.results || geoData.results.length === 0) {
                    throw new Error("City not found. Please verify spelling.");
                }

                const location = geoData.results[0];
                const { latitude, longitude, name, country, admin1 } = location;

                // Step 2: Weather API for current weather & 5-day daily forecast
                const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`);
                const weatherData = await weatherRes.json();

                // Save recent search
                addRecentCity(name);

                // Populate UI
                populateWeatherUI({
                    name: name,
                    region: admin1 || country || '',
                    country: country || '',
                    lat: latitude,
                    lon: longitude,
                    current: weatherData.current,
                    daily: weatherData.daily
                });

                loadingEl.classList.add('hidden');
                displayEl.classList.remove('hidden');

            } catch (err) {
                loadingEl.classList.add('hidden');
                document.getElementById('weather-error-text').innerText = err.message || "Failed to retrieve weather data.";
                errorEl.classList.remove('hidden');
            }
        }

        function populateWeatherUI(data) {
            document.getElementById('weather-city-title').innerText = data.name;
            document.getElementById('weather-country-title').innerText = `${data.region}, ${data.country}`;
            document.getElementById('weather-temp-val').innerText = `${Math.round(data.current.temperature_2m)}°C`;
            document.getElementById('weather-humidity-val').innerText = `${data.current.relative_humidity_2m}%`;
            document.getElementById('weather-wind-val').innerText = `${data.current.wind_speed_10m} km/h`;
            document.getElementById('weather-coords-val').innerText = `${data.lat.toFixed(2)}°, ${data.lon.toFixed(2)}°`;

            // Weather Code Interpretation (WMO Weather interpretation codes)
            const weatherInfo = interpretWeatherCode(data.current.weather_code);
            document.getElementById('weather-condition-text').innerText = weatherInfo.text;
            document.getElementById('main-weather-icon-container').innerHTML = `<i class="${weatherInfo.icon}"></i>`;
            document.getElementById('bg-weather-icon').className = weatherInfo.icon;

            // Populate 5-day Forecast
            const forecastContainer = document.getElementById('forecast-container');
            forecastContainer.innerHTML = '';

            for (let i = 0; i < 5; i++) {
                const dateStr = data.daily.time[i];
                const code = data.daily.weather_code[i];
                const maxT = Math.round(data.daily.temperature_2m_max[i]);
                const minT = Math.round(data.daily.temperature_2m_min[i]);
                const dayName = getDayOfWeek(dateStr);
                const info = interpretWeatherCode(code);

                const card = document.createElement('div');
                card.className = "bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-200 dark:border-darkBorder text-center space-y-2 flex flex-col justify-between";
                card.innerHTML = `
                    <p class="text-xs font-bold text-slate-500 uppercase tracking-wider">${i === 0 ? 'Today' : dayName}</p>
                    <div class="text-2xl text-indigo-500 my-1"><i class="${info.icon}"></i></div>
                    <p class="text-xs text-slate-600 dark:text-slate-400 font-medium truncate">${info.text}</p>
                    <div class="flex justify-center space-x-2 text-xs font-bold pt-2 border-t border-slate-200 dark:border-darkBorder">
                        <span class="text-slate-900 dark:text-white">${maxT}°</span>
                        <span class="text-slate-400">${minT}°</span>
                    </div>
                `;
                forecastContainer.appendChild(card);
            }
        }

        function interpretWeatherCode(code) {
            // WMO Weather interpretation codes
            switch (code) {
                case 0: return { text: "Clear Sky", icon: "fa-solid fa-sun" };
                case 1:
                case 2:
                case 3: return { text: "Partly Cloudy", icon: "fa-solid fa-cloud-sun" };
                case 45:
                case 48: return { text: "Foggy", icon: "fa-solid fa-smog" };
                case 51:
                case 53:
                case 55: return { text: "Drizzle", icon: "fa-solid fa-cloud-rain" };
                case 61:
                case 63:
                case 65: return { text: "Rain Showers", icon: "fa-solid fa-cloud-showers-heavy" };
                case 71:
                case 73:
                case 75: return { text: "Snowfall", icon: "fa-solid fa-snowflake" };
                case 95:
                case 96:
                case 99: return { text: "Thunderstorm", icon: "fa-solid fa-cloud-bolt" };
                default: return { text: "Fair Conditions", icon: "fa-solid fa-cloud" };
            }
        }

        function getDayOfWeek(dateString) {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-US', { weekday: 'short' });
        }

        function addRecentCity(cityName) {
            if (!recentCityExists(cityName)) {
                recentCities.unshift(cityName);
                if (recentCities.length > 5) recentCities.pop();
                localStorage.setItem('devhub_weather_recent', JSON.stringify(recentCities));
                renderRecentChips();
            }
        }

        function recentCityExists(name) {
            return recentCities.some(c => c.toLowerCase() === name.toLowerCase());
        }

        function renderRecentChips() {
            const container = document.getElementById('recent-searches-container');
            // Keep the 'Recent:' label
            container.innerHTML = `<span class="text-slate-500 dark:text-slate-400 font-medium mr-1">Recent:</span>`;
            
            recentCities.forEach(city => {
                const chip = document.createElement('button');
                chip.className = "px-3 py-1 rounded-lg bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder text-slate-700 dark:text-slate-300 hover:border-indigo-500 text-xs font-medium transition shadow-sm";
                chip.innerText = city;
                chip.onclick = () => fetchWeatherData(city);
                container.appendChild(chip);
            });
        }