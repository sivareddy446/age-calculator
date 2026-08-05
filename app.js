/**
 * CHRONOS — Advanced Age & Life Analytics Engine
 * Clean ES6+ Vanilla JavaScript Implementation
 */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------------
    // 1. DOM Elements & State
    // ----------------------------------------------------------------------
    const state = {
        birthDate: null,
        targetDate: new Date(),
        liveTimerId: null,
        profiles: JSON.parse(localStorage.getItem('chronos_profiles') || '[]'),
        activeTab: 'tab-age'
    };

    // Main Calculator Form Elements
    const birthDateInput = document.getElementById('birth-date');
    const birthTimeInput = document.getElementById('birth-time');
    const targetDateInput = document.getElementById('target-date');
    const ageForm = document.getElementById('age-form');
    const calculateBtn = document.getElementById('calculate-btn');
    const calcTodayBtn = document.getElementById('calc-today-btn');
    const presetBtn = document.getElementById('preset-btn');
    const themeToggleBtn = document.getElementById('theme-toggle');

    // Display Sections
    const emptyState = document.getElementById('empty-state');
    const resultsDashboard = document.getElementById('results-dashboard');

    // Hero Live Counter Elements
    const birthDayNameEl = document.getElementById('birth-day-name');
    const resYearsEl = document.getElementById('res-years');
    const resMonthsEl = document.getElementById('res-months');
    const resDaysEl = document.getElementById('res-days');
    const resHoursEl = document.getElementById('res-hours');
    const resMinutesEl = document.getElementById('res-minutes');
    const resSecondsEl = document.getElementById('res-seconds');

    // Cumulative Totals
    const totalDaysEl = document.getElementById('total-days');
    const totalHoursEl = document.getElementById('total-hours');
    const totalMinutesEl = document.getElementById('total-minutes');
    const totalSecondsEl = document.getElementById('total-seconds');
    const totalWeeksEl = document.getElementById('total-weeks');
    const totalMonthsOnlyEl = document.getElementById('total-months-only');

    // Birthday Countdown
    const nextBdayDateEl = document.getElementById('next-bday-date');
    const nextAgeValEl = document.getElementById('next-age-val');
    const bdayDaysEl = document.getElementById('bday-days');
    const bdayHoursEl = document.getElementById('bday-hours');
    const bdayMinsEl = document.getElementById('bday-mins');
    const bdaySecsEl = document.getElementById('bday-secs');
    const bdayDayNameEl = document.getElementById('bday-day-name');

    // Astrological & Life Insights
    const wZodiacNameEl = document.getElementById('w-zodiac-name');
    const wZodiacDatesEl = document.getElementById('w-zodiac-dates');
    const wZodiacElementEl = document.getElementById('w-zodiac-element');
    
    const cZodiacNameEl = document.getElementById('c-zodiac-name');
    const cZodiacTraitsEl = document.getElementById('c-zodiac-traits');
    const cZodiacElementEl = document.getElementById('c-zodiac-element');

    const genNameEl = document.getElementById('gen-name');
    const genRangeEl = document.getElementById('gen-range');
    const genTaglineEl = document.getElementById('gen-tagline');

    const birthstoneNameEl = document.getElementById('birthstone-name');
    const birthflowerNameEl = document.getElementById('birthflower-name');

    // Biological Metrics
    const bioHeartbeatsEl = document.getElementById('bio-heartbeats');
    const bioBreathsEl = document.getElementById('bio-breaths');
    const bioSleepEl = document.getElementById('bio-sleep');
    const bioMealsEl = document.getElementById('bio-meals');

    // Date Difference Elements
    const diffStartDateInput = document.getElementById('diff-start-date');
    const diffEndDateInput = document.getElementById('diff-end-date');
    const diffForm = document.getElementById('diff-form');
    const diffResultsWrapper = document.getElementById('diff-results');
    const diffResText = document.getElementById('diff-res-text');
    const diffTotalDays = document.getElementById('diff-total-days');
    const diffTotalWeeks = document.getElementById('diff-total-weeks');
    const diffTotalHours = document.getElementById('diff-total-hours');
    const diffTotalMins = document.getElementById('diff-total-mins');
    const diffSwapBtn = document.getElementById('diff-swap-btn');

    // Saved Profiles Elements
    const profilesListContainer = document.getElementById('profiles-list-container');
    const noProfilesMsg = document.getElementById('no-profiles-msg');
    const profilesCountBadge = document.getElementById('profiles-count-badge');
    const addProfileModalBtn = document.getElementById('add-profile-modal-btn');

    // Modals
    const profileModal = document.getElementById('profile-modal');
    const profileForm = document.getElementById('profile-form');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const cancelProfileBtn = document.getElementById('cancel-profile-btn');

    const exportModal = document.getElementById('export-modal');
    const closeExportBtn = document.getElementById('close-export-btn');
    const printCardBtn = document.getElementById('print-card-btn');
    const saveProfileBtn = document.getElementById('save-profile-btn');
    const copySummaryBtn = document.getElementById('copy-summary-btn');
    const copyCardTextBtn = document.getElementById('copy-card-text');

    // Toast Container
    const toastContainer = document.getElementById('toast-container');

    // Set default target date to today
    const todayStr = new Date().toISOString().split('T')[0];
    targetDateInput.value = todayStr;
    diffStartDateInput.value = todayStr;
    diffEndDateInput.value = todayStr;

    // ----------------------------------------------------------------------
    // 2. Event Listeners & Tab Navigation
    // ----------------------------------------------------------------------
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            switchTab(targetTab);
        });
    });

    function switchTab(tabId) {
        state.activeTab = tabId;
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

        const activeBtn = document.querySelector(`[data-tab="${tabId}"]`);
        const activeContent = document.getElementById(tabId);
        
        if (activeBtn) activeBtn.classList.add('active');
        if (activeContent) activeContent.classList.add('active');
    }

    // Theme Toggle
    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const isLight = document.body.classList.contains('light-theme');
        themeToggleBtn.innerHTML = isLight ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
        showToast(isLight ? 'Light theme activated' : 'Dark theme activated');
    });

    // Main Calculator Form Submit
    ageForm.addEventListener('submit', (e) => {
        e.preventDefault();
        processAgeCalculation();
    });

    calcTodayBtn.addEventListener('click', () => {
        targetDateInput.value = new Date().toISOString().split('T')[0];
        if (birthDateInput.value) {
            processAgeCalculation();
        }
        showToast('Target date reset to today');
    });

    // Sample Preset
    presetBtn.addEventListener('click', () => {
        birthDateInput.value = '1998-05-15';
        birthTimeInput.value = '08:30';
        targetDateInput.value = new Date().toISOString().split('T')[0];
        processAgeCalculation();
        showToast('Loaded sample date: May 15, 1998');
    });

    // Date Difference Submit
    diffForm.addEventListener('submit', (e) => {
        e.preventDefault();
        calculateDateDifference();
    });

    diffSwapBtn.addEventListener('click', () => {
        const temp = diffStartDateInput.value;
        diffStartDateInput.value = diffEndDateInput.value;
        diffEndDateInput.value = temp;
        if (diffStartDateInput.value && diffEndDateInput.value) {
            calculateDateDifference();
        }
    });

    // Modal Control Handlers
    addProfileModalBtn.addEventListener('click', () => openProfileModal());
    closeModalBtn.addEventListener('click', () => closeProfileModal());
    cancelProfileBtn.addEventListener('click', () => closeProfileModal());

    saveProfileBtn.addEventListener('click', () => {
        if (!state.birthDate) return;
        const dobStr = birthDateInput.value;
        openProfileModal('', dobStr);
    });

    profileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        saveProfileFromModal();
    });

    printCardBtn.addEventListener('click', () => openExportModal());
    closeExportBtn.addEventListener('click', () => closeExportModal());

    copySummaryBtn.addEventListener('click', () => copyAgeSummaryToClipboard());
    copyCardTextBtn.addEventListener('click', () => copyAgeSummaryToClipboard());

    // ----------------------------------------------------------------------
    // 3. Core Math & Calculation Logic
    // ----------------------------------------------------------------------
    function processAgeCalculation() {
        const birthStr = birthDateInput.value;
        if (!birthStr) {
            showToast('Please select a valid birth date', 'error');
            return;
        }

        const timeStr = birthTimeInput.value || '00:00';
        const birthDateTime = new Date(`${birthStr}T${timeStr}:00`);

        let targetDateTime = new Date();
        if (targetDateInput.value) {
            const now = new Date();
            // If target date is today, keep current hours/mins/secs for live ticker
            if (targetDateInput.value === now.toISOString().split('T')[0]) {
                targetDateTime = now;
            } else {
                targetDateTime = new Date(`${targetDateInput.value}T23:59:59`);
            }
        }

        if (birthDateTime > targetDateTime) {
            showToast('Birth date cannot be in the future of the target date', 'error');
            return;
        }

        state.birthDate = birthDateTime;
        state.targetDate = targetDateTime;

        // Reveal dashboard
        emptyState.classList.add('hidden');
        resultsDashboard.classList.remove('hidden');

        // Initial Calculation & Start Live Ticker Loop
        updateCalculations();

        if (state.liveTimerId) clearInterval(state.liveTimerId);
        state.liveTimerId = setInterval(() => {
            // Only tick if calculating age against current day
            const isToday = targetDateInput.value === new Date().toISOString().split('T')[0];
            if (isToday) {
                state.targetDate = new Date();
                updateCalculations(true);
            }
        }, 1000);

        showToast('Age analytics updated!');
    }

    function updateCalculations(isTickOnly = false) {
        if (!state.birthDate) return;

        const birth = state.birthDate;
        const target = state.targetDate;

        // Calendar breakdown (Years, Months, Days, Hours, Minutes, Seconds)
        const ageBreakdown = getDetailedAgeBreakdown(birth, target);

        // Update UI counters
        resYearsEl.textContent = ageBreakdown.years;
        resMonthsEl.textContent = ageBreakdown.months;
        resDaysEl.textContent = ageBreakdown.days;
        resHoursEl.textContent = padZero(ageBreakdown.hours);
        resMinutesEl.textContent = padZero(ageBreakdown.minutes);
        resSecondsEl.textContent = padZero(ageBreakdown.seconds);

        // Cumulative Totals
        const diffMs = target - birth;
        const totalSecs = Math.floor(diffMs / 1000);
        const totalMins = Math.floor(totalSecs / 60);
        const totalHrs = Math.floor(totalMins / 60);
        const totalDaysVal = Math.floor(totalHrs / 24);
        const totalWksVal = (totalDaysVal / 7).toFixed(1);
        const totalMthsVal = (ageBreakdown.years * 12 + ageBreakdown.months + ageBreakdown.days / 30.44).toFixed(1);

        totalDaysEl.textContent = formatNumber(totalDaysVal);
        totalHoursEl.textContent = formatNumber(totalHrs);
        totalMinutesEl.textContent = formatNumber(totalMins);
        totalSecondsEl.textContent = formatNumber(totalSecs);
        totalWeeksEl.textContent = formatNumber(totalWksVal);
        totalMonthsOnlyEl.textContent = formatNumber(totalMthsVal);

        // If ticking, lightweight update ends here to save CPU
        if (isTickOnly) {
            updateBirthdayCountdownOnly(birth, target);
            return;
        }

        // Day of Week Born
        const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const dayBorn = daysOfWeek[birth.getDay()];
        birthDayNameEl.textContent = `Born on ${dayBorn}`;

        // Next Birthday Countdown
        updateBirthdayCountdown(birth, target);

        // Astrological & Personal Insights
        const wZodiac = getWesternZodiac(birth.getMonth() + 1, birth.getDate());
        wZodiacNameEl.textContent = wZodiac.name;
        wZodiacDatesEl.textContent = wZodiac.range;
        wZodiacElementEl.textContent = `${wZodiac.element} Element`;

        const cZodiac = getChineseZodiac(birth.getFullYear());
        cZodiacNameEl.textContent = cZodiac.animal;
        cZodiacTraitsEl.textContent = cZodiac.traits;
        cZodiacElementEl.textContent = `${cZodiac.element} Element`;

        const gen = getGeneration(birth.getFullYear());
        genNameEl.textContent = gen.name;
        genRangeEl.textContent = gen.range;
        genTaglineEl.textContent = gen.tagline;

        const monthLore = getMonthLore(birth.getMonth());
        birthstoneNameEl.textContent = monthLore.stone;
        birthflowerNameEl.textContent = monthLore.flower;

        // Biological Milestones
        bioHeartbeatsEl.textContent = formatNumber(totalDaysVal * 80 * 60 * 24);
        bioBreathsEl.textContent = formatNumber(totalDaysVal * 16 * 60 * 24);
        bioSleepEl.textContent = `${(totalDaysVal * 8 / 24 / 365.25).toFixed(1)} Yrs`;
        bioMealsEl.textContent = formatNumber(totalDaysVal * 3);

        // Planetary Ages
        updatePlanetaryAges(totalDaysVal);
    }

    // ----------------------------------------------------------------------
    // 4. Exact Calendar Math Utilities
    // ----------------------------------------------------------------------
    function getDetailedAgeBreakdown(birth, target) {
        let years = target.getFullYear() - birth.getFullYear();
        let months = target.getMonth() - birth.getMonth();
        let days = target.getDate() - birth.getDate();
        let hours = target.getHours() - birth.getHours();
        let minutes = target.getMinutes() - birth.getMinutes();
        let seconds = target.getSeconds() - birth.getSeconds();

        if (seconds < 0) {
            seconds += 60;
            minutes--;
        }
        if (minutes < 0) {
            minutes += 60;
            hours--;
        }
        if (hours < 0) {
            hours += 24;
            days--;
        }
        if (days < 0) {
            // Days in previous month
            const prevMonthDate = new Date(target.getFullYear(), target.getMonth(), 0);
            days += prevMonthDate.getDate();
            months--;
        }
        if (months < 0) {
            months += 12;
            years--;
        }

        return { years, months, days, hours, minutes, seconds };
    }

    function updateBirthdayCountdown(birth, target) {
        let nextBday = new Date(target.getFullYear(), birth.getMonth(), birth.getDate(), birth.getHours(), birth.getMinutes());
        if (nextBday < target) {
            nextBday.setFullYear(target.getFullYear() + 1);
        }

        const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        bdayDayNameEl.innerHTML = `<i class="fa-regular fa-calendar"></i> Day of week: <strong>${daysOfWeek[nextBday.getDay()]}</strong>`;
        
        const options = { month: 'short', day: 'numeric', year: 'numeric' };
        nextBdayDateEl.textContent = nextBday.toLocaleDateString('en-US', options);

        const turningAge = nextBday.getFullYear() - birth.getFullYear();
        nextAgeValEl.textContent = turningAge;

        updateBirthdayCountdownOnly(birth, target);
    }

    function updateBirthdayCountdownOnly(birth, target) {
        let nextBday = new Date(target.getFullYear(), birth.getMonth(), birth.getDate(), birth.getHours(), birth.getMinutes());
        if (nextBday < target) {
            nextBday.setFullYear(target.getFullYear() + 1);
        }

        const diffMs = nextBday - target;
        const totalSecs = Math.floor(diffMs / 1000);
        
        const d = Math.floor(totalSecs / (3600 * 24));
        const h = Math.floor((totalSecs % (3600 * 24)) / 3600);
        const m = Math.floor((totalSecs % 3600) / 60);
        const s = totalSecs % 60;

        bdayDaysEl.textContent = d;
        bdayHoursEl.textContent = padZero(h);
        bdayMinsEl.textContent = padZero(m);
        bdaySecsEl.textContent = padZero(s);
    }

    // ----------------------------------------------------------------------
    // 5. Planetary Ages Logic
    // ----------------------------------------------------------------------
    function updatePlanetaryAges(totalDays) {
        const planets = [
            { id: 'mercury', period: 87.97 },
            { id: 'venus', period: 224.7 },
            { id: 'earth', period: 365.25 },
            { id: 'mars', period: 686.98 },
            { id: 'jupiter', period: 4332.59 },
            { id: 'saturn', period: 10759.22 },
            { id: 'uranus', period: 30685.4 },
            { id: 'neptune', period: 60189.0 }
        ];

        planets.forEach(p => {
            const ageValEl = document.getElementById(`planet-${p.id}-age`);
            const bdayValEl = document.getElementById(`planet-${p.id}-bday`);
            
            if (ageValEl) {
                const planetAge = (totalDays / p.period).toFixed(2);
                ageValEl.textContent = planetAge;
            }

            if (bdayValEl) {
                const daysToNext = (p.period - (totalDays % p.period)).toFixed(0);
                bdayValEl.textContent = daysToNext;
            }
        });
    }

    // ----------------------------------------------------------------------
    // 6. Date Difference Tool Logic
    // ----------------------------------------------------------------------
    function calculateDateDifference() {
        const d1Str = diffStartDateInput.value;
        const d2Str = diffEndDateInput.value;

        if (!d1Str || !d2Str) {
            showToast('Please select both start and end dates', 'error');
            return;
        }

        let date1 = new Date(d1Str);
        let date2 = new Date(d2Str);

        if (date1 > date2) {
            // Swap if start is after end
            const temp = date1;
            date1 = date2;
            date2 = temp;
        }

        const breakdown = getDetailedAgeBreakdown(date1, date2);
        diffResText.textContent = `${breakdown.years} Years, ${breakdown.months} Months, ${breakdown.days} Days`;

        const diffMs = Math.abs(date2 - date1);
        const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
        const totalWks = (totalDays / 7).toFixed(1);
        const totalHrs = totalDays * 24;
        const totalMins = totalHrs * 60;

        diffTotalDays.textContent = formatNumber(totalDays);
        diffTotalWeeks.textContent = formatNumber(totalWks);
        diffTotalHours.textContent = formatNumber(totalHrs);
        diffTotalMins.textContent = formatNumber(totalMins);

        diffResultsWrapper.classList.remove('hidden');
        showToast('Date difference calculated');
    }

    // ----------------------------------------------------------------------
    // 7. Astrological & Generation Lookups
    // ----------------------------------------------------------------------
    function getWesternZodiac(month, day) {
        if ((month == 3 && day >= 21) || (month == 4 && day <= 19)) return { name: 'Aries', range: 'Mar 21 - Apr 19', element: 'Fire' };
        if ((month == 4 && day >= 20) || (month == 5 && day <= 20)) return { name: 'Taurus', range: 'Apr 20 - May 20', element: 'Earth' };
        if ((month == 5 && day >= 21) || (month == 6 && day <= 20)) return { name: 'Gemini', range: 'May 21 - Jun 20', element: 'Air' };
        if ((month == 6 && day >= 21) || (month == 7 && day <= 22)) return { name: 'Cancer', range: 'Jun 21 - Jul 22', element: 'Water' };
        if ((month == 7 && day >= 23) || (month == 8 && day <= 22)) return { name: 'Leo', range: 'Jul 23 - Aug 22', element: 'Fire' };
        if ((month == 8 && day >= 23) || (month == 9 && day <= 22)) return { name: 'Virgo', range: 'Aug 23 - Sep 22', element: 'Earth' };
        if ((month == 9 && day >= 23) || (month == 10 && day <= 22)) return { name: 'Libra', range: 'Sep 23 - Oct 22', element: 'Air' };
        if ((month == 10 && day >= 23) || (month == 11 && day <= 21)) return { name: 'Scorpio', range: 'Oct 23 - Nov 21', element: 'Water' };
        if ((month == 11 && day >= 22) || (month == 12 && day <= 21)) return { name: 'Sagittarius', range: 'Nov 22 - Dec 21', element: 'Fire' };
        if ((month == 12 && day >= 22) || (month == 1 && day <= 19)) return { name: 'Capricorn', range: 'Dec 22 - Jan 19', element: 'Earth' };
        if ((month == 1 && day >= 20) || (month == 2 && day <= 18)) return { name: 'Aquarius', range: 'Jan 20 - Feb 18', element: 'Air' };
        return { name: 'Pisces', range: 'Feb 19 - Mar 20', element: 'Water' };
    }

    function getChineseZodiac(year) {
        const animals = [
            { animal: 'Monkey', traits: 'Smart & Witty', element: 'Metal' },
            { animal: 'Rooster', traits: 'Observant & Hardworking', element: 'Metal' },
            { animal: 'Dog', traits: 'Loyal & Honest', element: 'Earth' },
            { animal: 'Pig', traits: 'Compassionate & Generous', element: 'Water' },
            { animal: 'Rat', traits: 'Resourceful & Quick-witted', element: 'Water' },
            { animal: 'Ox', traits: 'Dependable & Methodical', element: 'Earth' },
            { animal: 'Tiger', traits: 'Brave & Confident', element: 'Wood' },
            { animal: 'Rabbit', traits: 'Gentle & Elegant', element: 'Wood' },
            { animal: 'Dragon', traits: 'Charismatic & Energetic', element: 'Earth' },
            { animal: 'Snake', traits: 'Wise & Enigmatic', element: 'Fire' },
            { animal: 'Horse', traits: 'Animated & Independent', element: 'Fire' },
            { animal: 'Goat', traits: 'Calm & Artistic', element: 'Earth' }
        ];
        return animals[year % 12];
    }

    function getGeneration(year) {
        if (year < 1946) return { name: 'Silent Gen', range: 'Before 1946', tagline: 'Traditionalists' };
        if (year <= 1964) return { name: 'Baby Boomer', range: '1946 – 1964', tagline: 'Post-War Boom' };
        if (year <= 1980) return { name: 'Gen X', range: '1965 – 1980', tagline: 'Latchkey Generation' };
        if (year <= 1996) return { name: 'Millennial', range: '1981 – 1996', tagline: 'Digital Natives' };
        if (year <= 2012) return { name: 'Gen Z', range: '1997 – 2012', tagline: 'Mobile & Social First' };
        if (year <= 2024) return { name: 'Gen Alpha', range: '2013 – 2024', tagline: 'AI Era Children' };
        return { name: 'Gen Beta', range: '2025+', tagline: 'Next Era' };
    }

    function getMonthLore(monthIndex) {
        const lore = [
            { stone: 'Garnet', flower: 'Carnation & Snowdrop' },
            { stone: 'Amethyst', flower: 'Violet & Primrose' },
            { stone: 'Aquamarine', flower: 'Daffodil & Jonquil' },
            { stone: 'Diamond', flower: 'Daisy & Sweet Pea' },
            { stone: 'Emerald', flower: 'Lily of the Valley' },
            { stone: 'Pearl & Alexandrite', flower: 'Rose & Honeysuckle' },
            { stone: 'Ruby', flower: 'Larkspur & Water Lily' },
            { stone: 'Peridot', flower: 'Gladiolus & Poppy' },
            { stone: 'Sapphire', flower: 'Aster & Morning Glory' },
            { stone: 'Opal & Tourmaline', flower: 'Marigold & Cosmos' },
            { stone: 'Topaz & Citrine', flower: 'Chrysanthemum' },
            { stone: 'Turquoise & Zircon', flower: 'Holly & Narcissus' }
        ];
        return lore[monthIndex] || { stone: 'Quartz', flower: 'Wildflower' };
    }

    // ----------------------------------------------------------------------
    // 8. Profiles Management & LocalStorage
    // ----------------------------------------------------------------------
    function renderProfiles() {
        profilesListContainer.innerHTML = '';
        profilesCountBadge.textContent = state.profiles.length;

        if (state.profiles.length === 0) {
            noProfilesMsg.classList.remove('hidden');
            return;
        }

        noProfilesMsg.classList.add('hidden');

        state.profiles.forEach((p, index) => {
            const dob = new Date(p.dob);
            const today = new Date();
            const breakdown = getDetailedAgeBreakdown(dob, today);

            const card = document.createElement('div');
            card.className = 'profile-card';
            card.innerHTML = `
                <div class="profile-card-header">
                    <div>
                        <h4>${escapeHtml(p.name)}</h4>
                        <span class="profile-dob"><i class="fa-regular fa-calendar"></i> DOB: ${p.dob}</span>
                    </div>
                    <span class="pill-badge">${p.category || 'Friend'}</span>
                </div>
                <div class="profile-age-display">
                    <strong>${breakdown.years} yrs, ${breakdown.months} mos, ${breakdown.days} days</strong>
                </div>
                <div class="profile-card-actions">
                    <button class="btn btn-sm btn-primary" onclick="loadProfileToCalc('${p.dob}')">
                        <i class="fa-solid fa-play"></i> Load
                    </button>
                    <button class="btn btn-sm btn-secondary" onclick="deleteProfile(${index})">
                        <i class="fa-solid fa-trash"></i> Delete
                    </button>
                </div>
            `;
            profilesListContainer.appendChild(card);
        });
    }

    window.loadProfileToCalc = function(dob) {
        birthDateInput.value = dob;
        switchTab('tab-age');
        processAgeCalculation();
        showToast('Profile loaded into calculator');
    };

    window.deleteProfile = function(index) {
        state.profiles.splice(index, 1);
        localStorage.setItem('chronos_profiles', JSON.stringify(state.profiles));
        renderProfiles();
        showToast('Profile deleted');
    };

    function openProfileModal(name = '', dob = '') {
        document.getElementById('profile-name').value = name;
        document.getElementById('profile-dob').value = dob || birthDateInput.value || '';
        profileModal.classList.remove('hidden');
    }

    function closeProfileModal() {
        profileModal.classList.add('hidden');
    }

    function saveProfileFromModal() {
        const name = document.getElementById('profile-name').value;
        const dob = document.getElementById('profile-dob').value;
        const category = document.getElementById('profile-category').value;

        if (!name || !dob) {
            showToast('Please fill in name and date of birth', 'error');
            return;
        }

        state.profiles.push({ name, dob, category });
        localStorage.setItem('chronos_profiles', JSON.stringify(state.profiles));
        renderProfiles();
        closeProfileModal();
        showToast(`Saved profile: ${name}`);
    }

    // Initial load of saved profiles
    renderProfiles();

    // ----------------------------------------------------------------------
    // 9. Export & Sharing Modals
    // ----------------------------------------------------------------------
    function openExportModal() {
        if (!state.birthDate) {
            showToast('Please calculate an age first', 'error');
            return;
        }

        const years = resYearsEl.textContent;
        const months = resMonthsEl.textContent;
        const days = resDaysEl.textContent;

        document.getElementById('exp-age-str').textContent = `${years} Years, ${months} Months, ${days} Days`;
        document.getElementById('exp-days').textContent = totalDaysEl.textContent;
        document.getElementById('exp-dayname').textContent = birthDayNameEl.textContent.replace('Born on ', '');
        document.getElementById('exp-zodiac').textContent = wZodiacNameEl.textContent;
        document.getElementById('exp-gen').textContent = genNameEl.textContent;

        exportModal.classList.remove('hidden');
    }

    function closeExportModal() {
        exportModal.classList.add('hidden');
    }

    function copyAgeSummaryToClipboard() {
        if (!state.birthDate) return;

        const summaryText = `Chronos Life Analytics Report:
----------------------------------
Exact Age: ${resYearsEl.textContent} Years, ${resMonthsEl.textContent} Months, ${resDaysEl.textContent} Days
Total Days Lived: ${totalDaysEl.textContent}
Western Zodiac: ${wZodiacNameEl.textContent}
Chinese Zodiac: ${cZodiacNameEl.textContent}
Generation: ${genNameEl.textContent}
Estimated Heartbeats: ${bioHeartbeatsEl.textContent}
----------------------------------
Calculated with Chronos Precision Engine`;

        navigator.clipboard.writeText(summaryText).then(() => {
            showToast('Summary report copied to clipboard!');
        }).catch(() => {
            showToast('Failed to copy text', 'error');
        });
    }

    // ----------------------------------------------------------------------
    // 10. UI Helper Functions & Toast Notifications
    // ----------------------------------------------------------------------
    function showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = 'toast';
        if (type === 'error') {
            toast.style.borderLeftColor = 'var(--accent-rose)';
            toast.innerHTML = `<i class="fa-solid fa-triangle-exclamation" style="color:var(--accent-rose)"></i> <span>${message}</span>`;
        } else {
            toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color:var(--accent-emerald)"></i> <span>${message}</span>`;
        }

        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            toast.style.transition = 'all 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    function formatNumber(num) {
        return new Intl.NumberFormat().format(num);
    }

    function padZero(val) {
        return val < 10 ? `0${val}` : val;
    }

    function escapeHtml(str) {
        return str.replace(/[&<>"']/g, function(m) {
            return {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#039;'
            }[m];
        });
    }
});
