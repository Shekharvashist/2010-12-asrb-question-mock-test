// Vegetable Science NET Mock Tests Application

class MockTestApp {
    constructor() {
        this.questionsData = null;
        this.currentTest = null;
        this.currentQuestionIndex = 0;
        this.userAnswers = {};
        this.timer = null;
        this.timeRemaining = 20 * 60; // 20 minutes in seconds
        this.testStartTime = null;
        this.testEndTime = null;
        this.showingFeedback = false;
        
        this.mockTests = [
            { id: 'NET_2011', name: 'Mock Test 1 - NET 2011', year: 2011 },
            { id: 'NET_2012', name: 'Mock Test 2 - NET 2012', year: 2012 },
            { id: 'NET_2013', name: 'Mock Test 3 - NET 2013', year: 2013 },
            { id: 'NET_2014', name: 'Mock Test 4 - NET 2014', year: 2014 },
            { id: 'NET_2015', name: 'Mock Test 5 - NET 2015', year: 2015 },
            { id: 'NET_2017', name: 'Mock Test 6 - NET 2017', year: 2017 },
            { id: 'NET_2018', name: 'Mock Test 7 - NET 2018', year: 2018 },
            { id: 'NET_2020', name: 'Mock Test 8 - NET 2020', year: 2020 }
        ];

        this.init();
    }

    async init() {
        await this.loadQuestions();
        this.setupEventListeners();
        this.renderMockTests();
        this.showPage('homePage');
    }

    async loadQuestions() {
        // Using the provided questions data directly
        this.questionsData = {
            "NET_2011": [
                {"id": 1, "question": "NRC Seed spices is located at", "options": ["Ajmer, Rajasthan", "Solan, Himachal Pradesh", "New Delhi", "Bangalore"], "correct": 0, "explanation": "NRC Seed Spices is located at Tabaji Farm, Ajmer, Rajasthan."},
                {"id": 2, "question": "NRC Mushroom is located at", "options": ["Ajmer, Rajasthan", "Solan, Himachal Pradesh", "New Delhi", "Bangalore"], "correct": 1, "explanation": "NRC Mushroom is located at Solan, Himachal Pradesh."},
                {"id": 3, "question": "Bougainvillea belongs to family", "options": ["Rutaceae", "Nictaginaceae", "Solanaceae", "Malvaceae"], "correct": 1, "explanation": "Bougainvillea belongs to family Nictaginaceae."},
                {"id": 4, "question": "Good setting of jam requires", "options": ["High pulp", "Low pulp", "High sugar only", "High acid only"], "correct": 0, "explanation": "Good setting of jam requires high pulp content."},
                {"id": 5, "question": "Cementing material in soil responsible for aggregation is", "options": ["Clay", "Sand", "Humus", "Silt"], "correct": 2, "explanation": "Humus acts as a cementing material that helps in soil aggregation."},
                {"id": 6, "question": "UPOV act 1991 deals with", "options": ["Seed certification", "Protection of new plant varieties", "Pesticide regulation", "Organic farming"], "correct": 1, "explanation": "UPOV Act 1991 deals with protection of new plant varieties."},
                {"id": 7, "question": "Mango regular bearing chemical used is", "options": ["GA3", "Paclobutrazole", "NAA", "2,4-D"], "correct": 1, "explanation": "Paclobutrazole is used for mango regular bearing."},
                {"id": 8, "question": "Antisense RNA was used to increase shelf life in", "options": ["Potato", "Tomato", "Brinjal", "Pepper"], "correct": 1, "explanation": "Antisense RNA technology was used in tomato to increase shelf life."},
                {"id": 9, "question": "Ethylene is a", "options": ["Growth retardant", "Ripening hormone", "Rooting hormone", "Flowering hormone"], "correct": 1, "explanation": "Ethylene is known as the ripening hormone."},
                {"id": 10, "question": "Brinjal is originated in", "options": ["China", "India", "Africa", "South America"], "correct": 1, "explanation": "Brinjal is originated in India."}
            ],
            "NET_2012": [
                {"id": 11, "question": "Root knot nematodes are", "options": ["Ectoparasites", "Endoparasites", "Free living", "Saprophytes"], "correct": 1, "explanation": "Root knot nematodes are endoparasites that live inside plant roots."},
                {"id": 12, "question": "The seed act was enacted in", "options": ["1965", "1966", "1967", "1968"], "correct": 1, "explanation": "The Seed Act was enacted in 1966."},
                {"id": 13, "question": "The largest fruit and vegetable producing countries are", "options": ["India and USA", "China and India", "USA and Brazil", "China and USA"], "correct": 1, "explanation": "China is the largest and India is the second largest."},
                {"id": 14, "question": "The vegetable containing anti-cancer compounds is", "options": ["Cabbage", "Broccoli", "Cauliflower", "Spinach"], "correct": 1, "explanation": "Broccoli contains sulforaphane with anti-cancer properties."},
                {"id": 15, "question": "Quality protein maize was developed by", "options": ["Dr. Norman Borlaug", "Dr. Surinder Vasal", "Dr. M.S. Swaminathan", "Dr. Verghese Kurien"], "correct": 1, "explanation": "Dr. Surinder Vasal and Dr. Evangelina Villegas developed QPM."},
                {"id": 16, "question": "Disease resistance in vegetables is incorporated by", "options": ["Pedigree breeding", "Backcross breeding", "Mass selection", "Hybridization"], "correct": 1, "explanation": "Backcross breeding is used to incorporate disease resistance."},
                {"id": 17, "question": "Single seeded cucurbit is", "options": ["Cucumber", "Chow-chow", "Bottle gourd", "Watermelon"], "correct": 1, "explanation": "Chow-chow (Chayote) is a single seeded cucurbit."},
                {"id": 18, "question": "Isolation distance for breeder seed in cauliflower is", "options": ["1000 m", "1600 m", "800 m", "2000 m"], "correct": 1, "explanation": "Isolation distance for breeder seed in cauliflower is 1600 m."},
                {"id": 19, "question": "Hexagonal system accommodates how much more plants than square system", "options": ["10%", "15%", "20%", "25%"], "correct": 1, "explanation": "Hexagonal system accommodates 15% more plants compared to square system."},
                {"id": 20, "question": "The edible part of jackfruit is", "options": ["Seed", "Pericarp", "Perianths", "Thalamus"], "correct": 2, "explanation": "The edible part of jackfruit is perianths (arils)."}
            ],
            "NET_2013": [
                {"id": 21, "question": "Khasi Udai is a variety of", "options": ["French bean", "Garden pea", "Lima bean", "Cowpea"], "correct": 1, "explanation": "Khasi Udai is a variety of garden pea."},
                {"id": 22, "question": "Processing percentage of vegetables in India is", "options": ["<2%", "5%", "10%", "15%"], "correct": 0, "explanation": "Processing percentage of vegetables in India is less than 2%."},
                {"id": 23, "question": "Seed rate of okra is", "options": ["5-7 kg/ha", "8-10 kg/ha", "12-15 kg/ha", "15-20 kg/ha"], "correct": 1, "explanation": "Seed rate of okra is 8-10 kg/ha."},
                {"id": 24, "question": "Safe moisture level for seed storage is", "options": ["2-4%", "4-8%", "8-12%", "12-15%"], "correct": 1, "explanation": "Safe moisture level for seed storage is 4-8%."},
                {"id": 25, "question": "Temperature for good color development in carrot is", "options": ["10-15°C", "15-20°C", "20-25°C", "25-30°C"], "correct": 1, "explanation": "Temperature for good color development in carrot is 15-20°C."},
                {"id": 26, "question": "Naturally occurring auxin is", "options": ["NAA", "IAA", "IBA", "2,4-D"], "correct": 1, "explanation": "IAA (Indole Acetic Acid) is naturally occurring auxin."},
                {"id": 27, "question": "Senescence hormone is", "options": ["Auxin", "Gibberellin", "Cytokinin", "Ethylene"], "correct": 3, "explanation": "Ethylene is known as the senescence hormone."},
                {"id": 28, "question": "Tree onion scientific name is", "options": ["Allium cepa", "Allium sativum", "Allium viviparam", "Allium fistulosum"], "correct": 2, "explanation": "Tree onion scientific name is Allium viviparam."},
                {"id": 29, "question": "Cross pollinated crop among beans is", "options": ["French bean", "Cowpea", "Lima bean", "Sword bean"], "correct": 0, "explanation": "French bean shows 20% cross pollination."},
                {"id": 30, "question": "Anti-gibberellin is", "options": ["Auxin", "Cytokinin", "Paclobutrazol", "Ethylene"], "correct": 2, "explanation": "Paclobutrazol is an anti-gibberellin (growth retardant)."}
            ],
            "NET_2014": [
                {"id": 31, "question": "Brussels sprout is also called as", "options": ["Baby cabbage", "Mini cabbage", "Small cabbage", "Dwarf cabbage"], "correct": 1, "explanation": "Brussels sprout is also called mini cabbage."},
                {"id": 32, "question": "Genetic constitution of onion maintainer line is", "options": ["NmsNms", "Nmsms", "msms", "NmNm"], "correct": 1, "explanation": "Genetic constitution of onion maintainer line is Nmsms."},
                {"id": 33, "question": "Lycopene content at breaker stage of tomato is", "options": ["5%", "10%", "15%", "20%"], "correct": 1, "explanation": "Lycopene content at breaker stage of tomato is 10%."},
                {"id": 34, "question": "Pointed gourd is a", "options": ["Annual", "Biennial", "Perennial", "Seasonal"], "correct": 2, "explanation": "Pointed gourd is a perennial crop."},
                {"id": 35, "question": "Scientific name of pointed gourd is", "options": ["Trichosanthes dioica", "Luffa cylindrica", "Momordica charantia", "Benincasa hispida"], "correct": 0, "explanation": "Scientific name of pointed gourd is Trichosanthes dioica."},
                {"id": 36, "question": "Anti-auxin is", "options": ["NAA", "TIBA", "IBA", "2,4-D"], "correct": 1, "explanation": "TIBA (Triiodobenzoic acid) is an anti-auxin."},
                {"id": 37, "question": "Optimum temperature for tuberization in potato is", "options": ["15-18°C", "18-20°C", "20-25°C", "25-30°C"], "correct": 1, "explanation": "Optimum temperature for tuberization in potato is 18-20°C."},
                {"id": 38, "question": "Storage organ of turnip is", "options": ["Root", "Stem", "Swollen cotyledon", "Leaf"], "correct": 2, "explanation": "Storage organ of turnip is swollen cotyledon and hypocotyl."},
                {"id": 39, "question": "Marth Washington is a variety of", "options": ["Lettuce", "Spinach", "Asparagus", "Celery"], "correct": 2, "explanation": "Marth Washington is a variety of asparagus."},
                {"id": 40, "question": "Bt-brinjal gene is", "options": ["Cry 1 Ab", "Cry 1 Ac", "Cry 2 Ab", "Cry 2 Ac"], "correct": 1, "explanation": "Bt-brinjal contains Cry 1 Ac gene."}
            ],
            "NET_2015": [
                {"id": 41, "question": "Chinese potato belongs to family", "options": ["Solanaceae", "Labiatae", "Euphorbiaceae", "Malvaceae"], "correct": 1, "explanation": "Chinese potato (Coleus parviflorus) belongs to family Labiatae."},
                {"id": 42, "question": "Sponge gourd chromosome number is", "options": ["2n=22", "2n=24", "2n=26", "2n=28"], "correct": 2, "explanation": "Sponge gourd chromosome number is 2n=2x=26."},
                {"id": 43, "question": "Rhubarb origin is", "options": ["China", "Siberia", "Europe", "India"], "correct": 1, "explanation": "Rhubarb origin is Siberia."},
                {"id": 44, "question": "Cabbage isolation distance for certified seed is", "options": ["800 m", "1000 m", "1200 m", "1600 m"], "correct": 1, "explanation": "Cabbage isolation distance for certified seed is 1000 m."},
                {"id": 45, "question": "Which type of cracking is severe in tomato", "options": ["Concentric", "Radial", "Linear", "Irregular"], "correct": 1, "explanation": "Radial cracking is more severe in tomato."},
                {"id": 46, "question": "Pure line method is followed in", "options": ["Cross-pollinated crops", "Self-pollinated crops", "Often cross-pollinated", "All crops"], "correct": 1, "explanation": "Pure line method is followed in self-pollinated crops."},
                {"id": 47, "question": "Optimum temperature for tomato pollination is", "options": ["18°C", "21°C", "24°C", "27°C"], "correct": 1, "explanation": "Optimum temperature for tomato pollination is 21°C."},
                {"id": 48, "question": "Red colour of tomato is due to", "options": ["Anthocyanin", "Lycopene", "Carotene", "Chlorophyll"], "correct": 1, "explanation": "Red colour of tomato is due to lycopene."},
                {"id": 49, "question": "Yellow streaks disorder occurs in", "options": ["Sweet potato", "Cassava", "Yam", "Potato"], "correct": 1, "explanation": "Yellow streaks disorder occurs in cassava."},
                {"id": 50, "question": "Asparagus belongs to family", "options": ["Solanaceae", "Liliaceae", "Malvaceae", "Cucurbitaceae"], "correct": 1, "explanation": "Asparagus belongs to family Liliaceae (now Asparagaceae)."}
            ],
            "NET_2017": [
                {"id": 51, "question": "Which vegetable crop does not belong to monocot family", "options": ["Onion", "Garlic", "Sweet potato", "Asparagus"], "correct": 2, "explanation": "Sweet potato belongs to dicot family Convolvulaceae."},
                {"id": 52, "question": "Diploid chromosome number of spinach is", "options": ["2n=12", "2n=18", "2n=24", "2n=36"], "correct": 0, "explanation": "Diploid chromosome number of spinach is 2n=2x=12."},
                {"id": 53, "question": "Auto hexaploid vegetable is", "options": ["Potato", "Sweet potato", "Cassava", "Yam"], "correct": 1, "explanation": "Sweet potato is auto hexaploid (2n=6x=90)."},
                {"id": 54, "question": "Basic chromosome number of potato is", "options": ["x=10", "x=11", "x=12", "x=13"], "correct": 2, "explanation": "Basic chromosome number of potato is x=12."},
                {"id": 55, "question": "Cole crop requiring highest seed rate is", "options": ["Cabbage", "Cauliflower", "Knol-khol", "Brussels sprout"], "correct": 2, "explanation": "Knol-khol requires highest seed rate (800-1000g)."},
                {"id": 56, "question": "Botanical name of summer squash is", "options": ["Cucurbita maxima", "Cucurbita pepo", "Cucurbita moschata", "Cucurbita ficifolia"], "correct": 1, "explanation": "Summer squash botanical name is Cucurbita pepo."},
                {"id": 57, "question": "Flower colour of bottle gourd is", "options": ["Yellow", "White", "Pink", "Purple"], "correct": 1, "explanation": "Flower colour of bottle gourd is white."},
                {"id": 58, "question": "The famous sweet Agra Petha is made from", "options": ["Bottle gourd", "Ash gourd", "Ridge gourd", "Snake gourd"], "correct": 1, "explanation": "Agra Petha is made from ash gourd."},
                {"id": 59, "question": "Tag colour of foundation seed is", "options": ["Blue", "White", "Golden yellow", "Purple"], "correct": 1, "explanation": "Tag colour of foundation seed is white."},
                {"id": 60, "question": "Commercial propagation of globe artichoke is by", "options": ["Seeds", "Suckers", "Cuttings", "Grafting"], "correct": 1, "explanation": "Globe artichoke is propagated by suckers and offshoots."}
            ],
            "NET_2018": [
                {"id": 61, "question": "India's share in world vegetable production is", "options": ["10.5%", "13.7%", "15.2%", "18.3%"], "correct": 1, "explanation": "India's share in world vegetable production is 13.7%."},
                {"id": 62, "question": "Cross-pollination in radish is due to", "options": ["Protandry", "Protogyny", "Self-incompatibility", "Male sterility"], "correct": 1, "explanation": "Cross-pollination in radish is due to protogyny."},
                {"id": 63, "question": "Arka Mangala is a variety of", "options": ["French bean", "Yard long bean", "Lima bean", "Winged bean"], "correct": 1, "explanation": "Arka Mangala is a variety of yard long bean."},
                {"id": 64, "question": "Manno-galacton is obtained from", "options": ["French bean", "Cluster bean", "Lima bean", "Cowpea"], "correct": 1, "explanation": "Manno-galacton is obtained from cluster bean."},
                {"id": 65, "question": "Seedless watermelon breeding method uses", "options": ["Hybridization", "Mutation", "Amphidiploid", "Selection"], "correct": 2, "explanation": "Seedless watermelon is developed using amphidiploid method."},
                {"id": 66, "question": "TPS seed rate for potato is", "options": ["50-80 g/m²", "100-120 g/m²", "150-200 g/m²", "250-300 g/m²"], "correct": 1, "explanation": "TPS seed rate for potato is 100-120 g/m²."},
                {"id": 67, "question": "Tuberization stops in potato above", "options": ["20°C", "25°C", "30°C", "35°C"], "correct": 1, "explanation": "Tuberization stops in potato above 25°C."},
                {"id": 68, "question": "Country with highest polyhouse cultivation area is", "options": ["Netherlands", "China", "Japan", "Israel"], "correct": 1, "explanation": "China has the highest polyhouse cultivation area."},
                {"id": 69, "question": "Tag color for certified seed is", "options": ["White", "Blue", "Golden yellow", "Purple"], "correct": 1, "explanation": "Tag color for certified seed is blue."},
                {"id": 70, "question": "Costliest storage method is", "options": ["Cold storage", "Controlled atmosphere storage", "Modified atmosphere storage", "Hypobaric storage"], "correct": 1, "explanation": "Controlled atmosphere (CA) storage is the costliest method."}
            ],
            "NET_2020": [
                {"id": 71, "question": "Karamsag is majorly cultivated in", "options": ["Punjab", "Haryana", "Jammu and Kashmir", "Himachal Pradesh"], "correct": 2, "explanation": "Karamsag is majorly cultivated in Jammu and Kashmir."},
                {"id": 72, "question": "Red violet colour of beetroot is due to", "options": ["Anthocyanin", "Beta cyanin", "Lycopene", "Carotene"], "correct": 1, "explanation": "Red violet colour of beetroot is due to betacyanin."},
                {"id": 73, "question": "Bt-Brinjal is commercially grown in", "options": ["India", "Bangladesh", "Philippines", "China"], "correct": 1, "explanation": "Bt-Brinjal is commercially grown in Bangladesh."},
                {"id": 74, "question": "Flower colour of snake gourd is", "options": ["Yellow", "White", "Pink", "Purple"], "correct": 1, "explanation": "Flower colour of snake gourd is white."},
                {"id": 75, "question": "Cole crops certified seed isolation distance is", "options": ["800 m", "1000 m", "1200 m", "1600 m"], "correct": 1, "explanation": "Cole crops certified seed isolation distance is 1000 m."},
                {"id": 76, "question": "The hottest chilli bhoot jolokia belongs to", "options": ["C. annuum", "C. chinensis", "C. frutescens", "C. baccatum"], "correct": 1, "explanation": "Bhoot jolokia belongs to C. chinensis species."},
                {"id": 77, "question": "Indole-3-Carbinol is present in", "options": ["Broccoli", "Cauliflower", "Cabbage", "All of these"], "correct": 3, "explanation": "Indole-3-Carbinol is present in all cole crops."},
                {"id": 78, "question": "Pea type of germination is", "options": ["Epigeal", "Hypogeal", "Both", "None"], "correct": 1, "explanation": "Pea shows hypogeal germination."},
                {"id": 79, "question": "CFTRI was established in", "options": ["1948", "1950", "1952", "1955"], "correct": 1, "explanation": "CFTRI was established in 1950."},
                {"id": 80, "question": "Somatic chromosome number of okra is", "options": ["2n=130", "2n=140", "2n=120", "2n=110"], "correct": 0, "explanation": "Somatic chromosome number of okra is 2n=130."}
            ]
        };
    }

    setupEventListeners() {
        // Navigation
        document.getElementById('homeBtn').addEventListener('click', () => this.goHome());
        document.getElementById('statsBtn').addEventListener('click', () => this.showStats());
        
        // Test controls
        document.getElementById('prevBtn').addEventListener('click', () => this.previousQuestion());
        document.getElementById('nextBtn').addEventListener('click', () => this.nextQuestion());
        document.getElementById('submitBtn').addEventListener('click', () => this.showConfirmModal());
        
        // Feedback modal
        document.getElementById('continueBtn').addEventListener('click', () => this.closeFeedback());
        
        // Results actions
        document.getElementById('retakeBtn').addEventListener('click', () => this.retakeTest());
        document.getElementById('homeFromResultsBtn').addEventListener('click', () => this.goHome());
        
        // Confirmation modal
        document.getElementById('confirmSubmit').addEventListener('click', () => this.submitTest());
        document.getElementById('cancelSubmit').addEventListener('click', () => this.hideConfirmModal());
    }

    renderMockTests() {
        const grid = document.getElementById('testsGrid');
        grid.innerHTML = '';
        
        this.mockTests.forEach(test => {
            const testCard = document.createElement('div');
            testCard.className = 'test-card';
            testCard.innerHTML = `
                <div class="test-card__header">
                    <h4 class="test-card__title">${test.name}</h4>
                    <p class="test-card__subtitle">Based on NET ${test.year} Paper</p>
                </div>
                <div class="test-card__info">
                    <span>📝 10 Questions</span>
                    <span>⏱️ 20 Minutes</span>
                </div>
                <div class="test-card__actions">
                    <button class="btn btn--primary btn--full-width" onclick="app.startTest('${test.id}', '${test.name}')">
                        Start Test
                    </button>
                </div>
            `;
            grid.appendChild(testCard);
        });
    }

    showPage(pageId) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        
        // Show selected page
        document.getElementById(pageId).classList.add('active');
    }

    goHome() {
        this.resetTest();
        this.showPage('homePage');
    }

    showStats() {
        alert('Statistics feature will be available in the premium version!');
    }

    startTest(testId, testName) {
        this.currentTest = {
            id: testId,
            name: testName,
            questions: this.questionsData[testId]
        };
        
        this.currentQuestionIndex = 0;
        this.userAnswers = {};
        this.timeRemaining = 20 * 60; // Reset to 20 minutes
        this.testStartTime = new Date();
        this.showingFeedback = false;
        
        document.getElementById('testTitle').textContent = testName;
        this.showPage('testPage');
        this.displayQuestion();
        this.startTimer();
    }

    displayQuestion() {
        const question = this.currentTest.questions[this.currentQuestionIndex];
        const totalQuestions = this.currentTest.questions.length;
        
        // Update question counter and progress
        document.getElementById('questionCounter').textContent = `${this.currentQuestionIndex + 1} / ${totalQuestions}`;
        const progressPercentage = ((this.currentQuestionIndex + 1) / totalQuestions) * 100;
        document.getElementById('progressFill').style.width = `${progressPercentage}%`;
        
        // Display question
        document.getElementById('questionText').textContent = `${this.currentQuestionIndex + 1}. ${question.question}`;
        
        // Display options
        const optionsContainer = document.getElementById('optionsContainer');
        optionsContainer.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option';
            optionDiv.textContent = `${String.fromCharCode(65 + index)}. ${option}`;
            optionDiv.addEventListener('click', () => this.selectOption(index));
            optionsContainer.appendChild(optionDiv);
        });
        
        // Update navigation buttons
        document.getElementById('prevBtn').disabled = this.currentQuestionIndex === 0;
        document.getElementById('nextBtn').disabled = true;
        document.getElementById('nextBtn').style.display = this.currentQuestionIndex === totalQuestions - 1 ? 'none' : 'inline-flex';
        document.getElementById('submitBtn').classList.toggle('hidden', this.currentQuestionIndex !== totalQuestions - 1);
    }

    selectOption(selectedIndex) {
        if (this.showingFeedback) return;
        
        const question = this.currentTest.questions[this.currentQuestionIndex];
        const options = document.querySelectorAll('.option');
        
        // Clear previous selections
        options.forEach(option => {
            option.classList.remove('selected', 'correct', 'incorrect');
        });
        
        // Mark selected option
        options[selectedIndex].classList.add('selected');
        
        // Store user answer
        this.userAnswers[this.currentQuestionIndex] = selectedIndex;
        
        // Show immediate feedback
        this.showFeedback(selectedIndex, question.correct, question.explanation);
    }

    showFeedback(selectedIndex, correctIndex, explanation) {
        this.showingFeedback = true;
        const options = document.querySelectorAll('.option');
        
        // Disable all options
        options.forEach(option => option.classList.add('disabled'));
        
        // Show correct and incorrect answers
        options[correctIndex].classList.add('correct');
        if (selectedIndex !== correctIndex) {
            options[selectedIndex].classList.add('incorrect');
        }
        
        // Show feedback modal
        const modal = document.getElementById('feedbackModal');
        const icon = document.getElementById('feedbackIcon');
        const title = document.getElementById('feedbackTitle');
        const explanationText = document.getElementById('feedbackExplanation');
        
        const isCorrect = selectedIndex === correctIndex;
        
        if (isCorrect) {
            icon.textContent = '✓';
            icon.className = 'feedback-icon correct';
            title.textContent = 'Correct!';
        } else {
            icon.textContent = '✗';
            icon.className = 'feedback-icon incorrect';
            title.textContent = 'Incorrect';
        }
        
        explanationText.textContent = explanation;
        modal.classList.remove('hidden');
    }

    closeFeedback() {
        document.getElementById('feedbackModal').classList.add('hidden');
        this.showingFeedback = false;
        
        // Enable next button or submit button
        if (this.currentQuestionIndex === this.currentTest.questions.length - 1) {
            document.getElementById('submitBtn').disabled = false;
        } else {
            document.getElementById('nextBtn').disabled = false;
        }
    }

    nextQuestion() {
        if (this.currentQuestionIndex < this.currentTest.questions.length - 1) {
            this.currentQuestionIndex++;
            this.displayQuestion();
        }
    }

    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.displayQuestion();
        }
    }

    startTimer() {
        this.timer = setInterval(() => {
            this.timeRemaining--;
            this.updateTimerDisplay();
            
            if (this.timeRemaining <= 0) {
                this.timeUp();
            }
        }, 1000);
    }

    updateTimerDisplay() {
        const minutes = Math.floor(this.timeRemaining / 60);
        const seconds = this.timeRemaining % 60;
        const timerElement = document.getElementById('timer');
        
        timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        // Change color based on time remaining
        timerElement.className = 'timer';
        if (this.timeRemaining <= 60) {
            timerElement.classList.add('danger');
        } else if (this.timeRemaining <= 300) {
            timerElement.classList.add('warning');
        }
    }

    timeUp() {
        clearInterval(this.timer);
        alert('Time is up! Your test will be submitted automatically.');
        this.submitTest();
    }

    showConfirmModal() {
        document.getElementById('confirmModal').classList.remove('hidden');
    }

    hideConfirmModal() {
        document.getElementById('confirmModal').classList.add('hidden');
    }

    submitTest() {
        this.hideConfirmModal();
        clearInterval(this.timer);
        this.testEndTime = new Date();
        this.calculateResults();
        this.showPage('resultsPage');
    }

    calculateResults() {
        const totalQuestions = this.currentTest.questions.length;
        let correctAnswers = 0;
        
        // Calculate score
        this.currentTest.questions.forEach((question, index) => {
            if (this.userAnswers[index] === question.correct) {
                correctAnswers++;
            }
        });
        
        const percentage = Math.round((correctAnswers / totalQuestions) * 100);
        const timeTaken = this.testEndTime - this.testStartTime;
        const timeTakenMinutes = Math.floor(timeTaken / 60000);
        const timeTakenSeconds = Math.floor((timeTaken % 60000) / 1000);
        
        // Determine grade
        let grade, gradeClass;
        if (percentage >= 90) {
            grade = 'Excellent';
            gradeClass = 'grade-excellent';
        } else if (percentage >= 75) {
            grade = 'Good';
            gradeClass = 'grade-good';
        } else if (percentage >= 60) {
            grade = 'Average';
            gradeClass = 'grade-average';
        } else {
            grade = 'Needs Improvement';
            gradeClass = 'grade-poor';
        }
        
        // Update results display
        document.getElementById('scoreValue').textContent = `${percentage}%`;
        document.getElementById('correctCount').textContent = correctAnswers;
        document.getElementById('incorrectCount').textContent = totalQuestions - correctAnswers;
        document.getElementById('timeTaken').textContent = `${timeTakenMinutes}:${timeTakenSeconds.toString().padStart(2, '0')}`;
        document.getElementById('gradeLabel').textContent = grade;
        document.getElementById('gradeLabel').className = `value ${gradeClass}`;
        
        // Performance analysis
        this.displayPerformanceAnalysis(percentage, correctAnswers, totalQuestions);
        
        // Detailed results
        this.displayDetailedResults();
    }

    displayPerformanceAnalysis(percentage, correct, total) {
        const analysisContent = document.getElementById('analysisContent');
        
        let analysis = '';
        if (percentage >= 90) {
            analysis = '🎉 Outstanding performance! You have excellent knowledge of Vegetable Science concepts. Keep up the great work!';
        } else if (percentage >= 75) {
            analysis = '👍 Good job! You have a solid understanding of most concepts. Review the topics you missed to improve further.';
        } else if (percentage >= 60) {
            analysis = '📚 Average performance. You need to study more topics to strengthen your knowledge base. Focus on the areas where you made mistakes.';
        } else {
            analysis = '📖 Your performance indicates you need significant study in Vegetable Science. Don\'t be discouraged - practice more tests and review fundamental concepts.';
        }
        
        analysisContent.innerHTML = `
            <p>${analysis}</p>
            <div style="margin-top: 16px;">
                <strong>Quick Stats:</strong><br>
                • Accuracy: ${percentage}%<br>
                • Questions Answered Correctly: ${correct}/${total}<br>
                • Suggested Action: ${percentage >= 75 ? 'Try advanced tests' : 'Review missed topics and retake'}
            </div>
        `;
    }

    displayDetailedResults() {
        const resultsList = document.getElementById('resultsList');
        resultsList.innerHTML = '';
        
        this.currentTest.questions.forEach((question, index) => {
            const userAnswer = this.userAnswers[index];
            const isCorrect = userAnswer === question.correct;
            const userAnswerText = userAnswer !== undefined ? question.options[userAnswer] : 'Not answered';
            const correctAnswerText = question.options[question.correct];
            
            const resultItem = document.createElement('div');
            resultItem.className = 'result-item';
            resultItem.innerHTML = `
                <div class="result-item__header">
                    <div class="result-status ${isCorrect ? 'correct' : 'incorrect'}">
                        ${isCorrect ? '✓' : '✗'}
                    </div>
                    <div class="result-item__question">
                        ${index + 1}. ${question.question}
                    </div>
                </div>
                <div class="result-item__answers">
                    <div class="answer-row">
                        <span class="answer-label">Your Answer:</span>
                        <span class="answer-value ${isCorrect ? 'correct' : 'incorrect'}">${userAnswerText}</span>
                    </div>
                    <div class="answer-row">
                        <span class="answer-label">Correct Answer:</span>
                        <span class="answer-value correct">${correctAnswerText}</span>
                    </div>
                </div>
                <div class="result-item__explanation">
                    <strong>Explanation:</strong> ${question.explanation}
                </div>
            `;
            resultsList.appendChild(resultItem);
        });
    }

    retakeTest() {
        if (this.currentTest) {
            this.startTest(this.currentTest.id, this.currentTest.name);
        }
    }

    resetTest() {
        if (this.timer) {
            clearInterval(this.timer);
        }
        this.currentTest = null;
        this.currentQuestionIndex = 0;
        this.userAnswers = {};
        this.timeRemaining = 20 * 60;
        this.showingFeedback = false;
    }
}

// Initialize the application
const app = new MockTestApp();