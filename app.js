
// ============================================================================
// NUTRI-LOG APPLICATION
// ============================================================================

console.log('App starting...');

// ===================================
// DATA (Nutritional Standards)
// ===================================

const NUTRI_DATA = {
    ageRanges: [
        { min: 18, max: 29, label: '18-29歳' },
        { min: 30, max: 49, label: '30-49歳' },
        { min: 50, max: 64, label: '50-64歳' },
        { min: 65, max: 74, label: '65-74歳' },
        { min: 75, max: 120, label: '75歳以上' }
    ],

    baseMetabolicRateStandards: {
        '18-29': [24.0, 23.6],
        '30-49': [22.3, 21.7],
        '50-64': [21.8, 20.7],
        '65-74': [21.5, 20.7],
        '75-120': [21.5, 20.7]
    },

    physicalActivityLevelValues: {
        '18-29': [1.50, 1.75, 2.00],
        '30-49': [1.50, 1.75, 2.00],
        '50-64': [1.50, 1.75, 2.00],
        '65-74': [1.45, 1.70, 1.95],
        '75-120': [1.45, 1.70, 1.95]
    },

    pfcBalance: {
        protein: 16.5,
        fat: 25.0,
        carbohydrate: 58.5
    },

    vitamins: {
        'ビタミンA': { unit: 'µgRAE', male: [850, 850, 850, 800, 750], female: [650, 650, 700, 700, 650] },
        'ビタミンD': { unit: 'µg', male: [8.5, 8.5, 8.5, 8.5, 8.5], female: [8.5, 8.5, 8.5, 8.5, 8.5] },
        'ビタミンE': { unit: 'mg', male: [6.0, 6.0, 6.0, 7.0, 7.0], female: [5.0, 5.5, 6.0, 6.5, 6.5] },
        'ビタミンK': { unit: 'µg', male: [150, 150, 150, 150, 150], female: [150, 150, 150, 150, 150] },
        'ビタミンB1': { unit: 'mg', male: [1.4, 1.4, 1.3, 1.2, 1.1], female: [1.1, 1.1, 1.0, 0.9, 0.9] },
        'ビタミンB2': { unit: 'mg', male: [1.6, 1.6, 1.5, 1.4, 1.3], female: [1.2, 1.2, 1.1, 1.1, 1.0] },
        'ナイアシン': { unit: 'mgNE', male: [15, 15, 14, 13, 12], female: [11, 12, 11, 10, 10] },
        'ビタミンB6': { unit: 'mg', male: [1.4, 1.4, 1.4, 1.4, 1.4], female: [1.1, 1.1, 1.1, 1.1, 1.1] },
        'ビタミンB12': { unit: 'µg', male: [2.4, 2.4, 2.4, 2.4, 2.4], female: [2.4, 2.4, 2.4, 2.4, 2.4] },
        '葉酸': { unit: 'µg', male: [240, 240, 240, 240, 240], female: [240, 240, 240, 240, 240] },
        'パントテン酸': { unit: 'mg', male: [5, 5, 6, 6, 6], female: [5, 5, 5, 5, 5] },
        'ビタミンC': { unit: 'mg', male: [100, 100, 100, 100, 100], female: [100, 100, 100, 100, 100] },
    },

    minerals: {
        'ナトリウム (食塩相当量)': { unit: 'g', male: [7.5, 7.5, 7.5, 7.5, 7.5], female: [6.5, 6.5, 6.5, 6.5, 6.5] },
        'カリウム': { unit: 'mg', male: [3000, 3000, 3000, 3000, 3000], female: [2600, 2600, 2600, 2600, 2600] },
        'カルシウム': { unit: 'mg', male: [800, 750, 750, 750, 700], female: [650, 650, 650, 650, 600] },
        'マグネシウム': { unit: 'mg', male: [340, 370, 350, 320, 290], female: [270, 290, 290, 280, 260] },
        'リン': { unit: 'mg', male: [1000, 1000, 1000, 1000, 1000], female: [800, 800, 800, 800, 800] },
        '鉄': { unit: 'mg', male: [7.5, 7.5, 7.5, 7.5, 7.0], female: [10.5, 10.5, 11.0, 6.0, 5.5] },
        '亜鉛': { unit: 'mg', male: [11, 11, 11, 11, 10], female: [8, 8, 8, 8, 8] },
        '銅': { unit: 'mg', male: [0.9, 0.9, 0.9, 0.9, 0.8], female: [0.7, 0.7, 0.7, 0.7, 0.7] },
        'マンガン': { unit: 'mg', male: [4.0, 4.0, 4.0, 4.0, 4.0], female: [3.5, 3.5, 3.5, 3.5, 3.5] },
        'ヨウ素': { unit: 'µg', male: [130, 130, 130, 130, 130], female: [130, 130, 130, 130, 130] },
        'セレン': { unit: 'µg', male: [30, 30, 30, 30, 25], female: [25, 25, 25, 25, 20] },
        'クロム': { unit: 'µg', male: [10, 10, 10, 10, 10], female: [10, 10, 10, 10, 10] },
        'モリブデン': { unit: 'µg', male: [30, 30, 30, 25, 25], female: [25, 25, 25, 20, 20] }
    },

    activityLevels: [
        {
            value: 0,
            label: 'レベルI（低い）',
            description: '生活の大部分が座位で、静的な活動が中心の場合。'
        },
        {
            value: 1,
            label: 'レベルII（ふつう）',
            description: '座位中心の仕事だが、職場での移動や立位での作業・接客、通勤・買物・家事、軽いスポーツ等を含む場合。'
        },
        {
            value: 2,
            label: 'レベルIII（高い）',
            description: '移動や立位の多い仕事への従事者、あるいはスポーツなど余暇における活発な運動習慣をもっている場合。'
        }
    ]
};

// ===================================
// FOOD DATABASE
// ===================================

const foodDatabase = window.foodDatabase || [];

function searchFood(query) {
    if (!query) return [];
    const q = query.toLowerCase().trim();
    return foodDatabase.filter(food =>
        food.name.includes(q) ||
        (food.aliases && food.aliases.split(',').some(alias => alias.includes(q)))
    );
}

// ===================================
// APPLICATION LOGIC
// ===================================

let userProfile = null;
let currentDays = 1;
let recordedFoods = [];
let manualFoods = [];

// Entry Point
document.addEventListener('DOMContentLoaded', initApp);

function initApp() {
    console.log('DOM loaded. Initializing app...');

    // Check elements
    const setupView = document.getElementById('setup-view');
    const appView = document.getElementById('app-view');
    const saveBtn = document.getElementById('save-profile-btn');

    if (!setupView || !appView || !saveBtn) {
        console.error('Critical DOM elements not found!');
        return;
    }

    renderActivityLevels();

    // Event Listeners - Profile Setup
    saveBtn.onclick = handleProfileSubmit; // Direct assignment for simplicity

    // Prevent form submission/reload if Enter is pressed in form
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        profileForm.onsubmit = (e) => {
            e.preventDefault();
            console.log('Form submit prevented, triggering handler manually if needed');
            // Optionally trigger submit here if we wanted Enter key to work,
            // but for now let's rely on the button to be safe.
            return false;
        };
    }

    // Event Listeners - Search
    const searchInput = document.getElementById('food-search');
    if (searchInput) {
        searchInput.oninput = handleSearchInput;
    }

    // Event Listeners - Modal
    const modal = document.getElementById('amount-modal');
    if (modal) {
        modal.onclick = (e) => {
            if (e.target === e.currentTarget) closeModal();
        };
    }

    // Global exposes for inline onclicks in HTML (optional but safer for dynamically added elements)
    window.closeModal = closeModal;
    window.confirmAddFood = confirmAddFood;
    window.switchTab = switchTab;
    window.switchTab = switchTab;
    window.removeFood = removeFood;
    window.resetApp = resetApp;

    // Load saved data
    loadData();
}

function resetApp() {
    if (confirm('すべてのデータを消去してリセットしますか？')) {
        localStorage.removeItem('nutri_log_data');
        location.reload();
    }
}

function renderActivityLevels() {
    const container = document.getElementById('activity-level-container');
    if (!container) return;
    container.innerHTML = '';

    NUTRI_DATA.activityLevels.forEach((level, index) => {
        const div = document.createElement('div');
        div.className = 'activity-option';
        div.dataset.value = index;
        div.onclick = () => selectActivity(index);

        div.innerHTML = `
            <span class="level-title">${level.label}</span>
            <span class="level-desc">${level.description}</span>
        `;

        container.appendChild(div);
    });

    const input = document.createElement('input');
    input.type = 'hidden';
    input.id = 'activityLevel';
    input.name = 'activityLevel';
    input.defaultValue = '0'; // Default
    container.appendChild(input);
}

function selectActivity(index) {
    const options = document.querySelectorAll('.activity-option');
    options.forEach(opt => opt.classList.remove('selected'));
    options[index].classList.add('selected');
    const input = document.getElementById('activityLevel');
    if (input) input.value = index;
}

function handleProfileSubmit(e) {
    if (e) e.preventDefault();
    console.log('Profile submit clicked');

    const heightInput = document.getElementById('height');
    const weightInput = document.getElementById('weight');
    const ageInput = document.getElementById('age');
    const actInput = document.getElementById('activityLevel');

    const height = parseFloat(heightInput.value);
    const weight = parseFloat(weightInput.value);
    const age = parseInt(ageInput.value);

    // Validate
    if (isNaN(height) || isNaN(weight) || isNaN(age)) {
        alert('全ての項目を正しく入力してください。');
        return;
    }

    const sexElements = document.getElementsByName('sex');
    let sex = 'male';
    for (const el of sexElements) {
        if (el.checked) { sex = el.value; break; }
    }

    if (!actInput || (!actInput.value && actInput.value !== '0')) {
        alert('身体活動レベルを選択してください。');
        return;
    }
    const activityLevelIndex = parseInt(actInput.value);

    // Calculate
    const needs = calculateNeeds({ height, weight, age, sex, activityLevelIndex });
    userProfile = { height, weight, age, sex, activityLevelIndex, needs };

    console.log('Profile saved:', userProfile);

    // Switch View
    const setupView = document.getElementById('setup-view');
    const appView = document.getElementById('app-view');
    const headerSub = document.getElementById('header-subtitle');

    setupView.style.display = 'none';
    appView.classList.remove('hidden');

    if (headerSub) headerSub.textContent = '今日の食事を記録しましょう';

    // Init Summary
    // Init Summary
    updateSummary();
    saveData();
}

function calculateNeeds({ height, weight, age, sex, activityLevelIndex }) {
    let ageIndex = 0;
    if (age >= 18 && age <= 29) ageIndex = 0;
    else if (age >= 30 && age <= 49) ageIndex = 1;
    else if (age >= 50 && age <= 64) ageIndex = 2;
    else if (age >= 65 && age <= 74) ageIndex = 3;
    else if (age >= 75) ageIndex = 4;

    const ageKey = ['18-29', '30-49', '50-64', '65-74', '75-120'][ageIndex];
    const sexIndex = sex === 'male' ? 0 : 1;

    const baseRate = NUTRI_DATA.baseMetabolicRateStandards[ageKey][sexIndex];
    const bmr = baseRate * weight;
    const pal = NUTRI_DATA.physicalActivityLevelValues[ageKey][activityLevelIndex];
    const eer = Math.round(bmr * pal);

    const proteinEnergy = eer * (NUTRI_DATA.pfcBalance.protein / 100);
    const fatEnergy = eer * (NUTRI_DATA.pfcBalance.fat / 100);
    const carbEnergy = eer * (NUTRI_DATA.pfcBalance.carbohydrate / 100);

    const protein = Math.round(proteinEnergy / 4);
    const fat = Math.round(fatEnergy / 9);
    const carb = Math.round(carbEnergy / 4);

    const sexKey = sex;
    const vitaminNeeds = {};
    for (const [key, data] of Object.entries(NUTRI_DATA.vitamins)) {
        vitaminNeeds[key] = { value: data[sexKey][ageIndex], unit: data.unit };
    }
    const mineralNeeds = {};
    for (const [key, data] of Object.entries(NUTRI_DATA.minerals)) {
        mineralNeeds[key] = { value: data[sexKey][ageIndex], unit: data.unit };
    }

    return { bmr: Math.round(bmr), eer, pfc: { protein, fat, carb }, vitamins: vitaminNeeds, minerals: mineralNeeds };
}

/* --- Search & Add Food --- */

function handleSearchInput(e) {
    const query = e.target.value;
    const resultsDiv = document.getElementById('search-results');

    if (query.length < 1) {
        resultsDiv.innerHTML = '';
        resultsDiv.classList.add('hidden');
        return;
    }

    const results = searchFood(query);
    renderSearchResults(results);
}

function renderSearchResults(results) {
    const resultsDiv = document.getElementById('search-results');
    resultsDiv.innerHTML = '';

    if (results.length === 0) {
        resultsDiv.innerHTML = '<div style="padding:1rem; color:var(--text-secondary);">見つかりませんでした</div>';
        resultsDiv.classList.remove('hidden');
        return;
    }

    results.forEach(food => {
        const div = document.createElement('div');
        div.className = 'food-item';
        div.innerHTML = `
            <div>
                <div class="food-name">${food.name}</div>
                <div class="food-detail">${food.calories}kcal / 100g</div>
            </div>
            <span style="font-size:1.2rem;">+</span>
        `;
        div.onclick = () => openAmountModal(food);
        resultsDiv.appendChild(div);
    });
    resultsDiv.classList.remove('hidden');
}

/* --- Modal --- */
let selectedFood = null;

function openAmountModal(food) {
    selectedFood = food;
    document.getElementById('modal-food-name').textContent = food.name;
    const modal = document.getElementById('amount-modal');
    const unitSelect = document.getElementById('modal-unit');
    const amountInput = document.getElementById('modal-amount');

    unitSelect.innerHTML = '';

    // Add 'g' unit
    const optG = document.createElement('option');
    optG.value = 'g';
    optG.textContent = 'グラム (g)';
    unitSelect.appendChild(optG);

    // Add custom units
    if (food.units) {
        for (const [unitName, grams] of Object.entries(food.units)) {
            const opt = document.createElement('option');
            opt.value = unitName;
            opt.dataset.grams = grams;
            opt.textContent = unitName;
            unitSelect.appendChild(opt);
        }
    }

    amountInput.value = 1;
    updateConvertedAmount();

    modal.classList.add('active');

    amountInput.oninput = updateConvertedAmount;
    unitSelect.onchange = updateConvertedAmount;
}

function updateConvertedAmount() {
    const amountVal = document.getElementById('modal-amount').value;
    const amount = parseFloat(amountVal) || 0;
    const unitSelect = document.getElementById('modal-unit');
    const selectedOpt = unitSelect.options[unitSelect.selectedIndex];

    let grams = 0;
    if (selectedOpt.value === 'g') {
        grams = amount;
    } else {
        const factor = parseFloat(selectedOpt.dataset.grams);
        grams = amount * factor;
    }

    document.getElementById('modal-converted').textContent = `換算: ${Math.round(grams)} g`;
}

function closeModal() {
    document.getElementById('amount-modal').classList.remove('active');
    selectedFood = null;
}

function confirmAddFood() {
    if (!selectedFood) return;

    const amount = parseFloat(document.getElementById('modal-amount').value);
    const unitSelect = document.getElementById('modal-unit');
    const unitName = unitSelect.value;
    const unitText = unitSelect.options[unitSelect.selectedIndex].text;

    let grams = 0;
    if (unitName === 'g') {
        grams = amount;
    } else {
        const factor = parseFloat(unitSelect.options[unitSelect.selectedIndex].dataset.grams);
        grams = amount * factor;
    }

    if (grams <= 0) {
        alert('正しい量を入力してください。');
        return;
    }

    addFoodToRecord(selectedFood, grams, amount, unitName);
    closeModal();

    // Clear search
    document.getElementById('food-search').value = '';
    document.getElementById('search-results').classList.add('hidden');
}

function addFoodToRecord(food, grams, rawAmount, unitName) {
    const record = {
        food: food,
        grams: grams,
        // use raw unit name or text?
        // simple logic: if g, show g. else show input unit
        displayAmount: `${rawAmount} ${unitName === 'g' ? 'g' : unitName}`,
        nutrients: calculateNutrients(food, grams)
    };

    recordedFoods.push(record);
    renderRecordedFoods();
    updateSummary();
}

function calculateNutrients(food, grams) {
    const ratio = grams / 100;
    return {
        calories: food.calories * ratio,
        protein: food.protein * ratio,
        fat: food.fat * ratio,
        carb: food.carb * ratio,
        vitamins: mapNutrients(food.vit, ratio),
        minerals: mapNutrients(food.min, ratio)
    };
}

function mapNutrients(nutrientObj, ratio) {
    const res = {};
    if (!nutrientObj) return res;
    for (const [key, val] of Object.entries(nutrientObj)) {
        res[key] = val * ratio;
    }
    return res;
}

function renderRecordedFoods() {
    const list = document.getElementById('added-foods');
    list.innerHTML = '';

    if (recordedFoods.length === 0) {
        list.innerHTML = '<p style="text-align:center; color: var(--text-secondary); padding: 1rem;">まだ記録がありません</p>';
        return;
    }

    recordedFoods.forEach((rec, index) => {
        const div = document.createElement('div');
        div.className = 'added-food-item';
        div.innerHTML = `
            <div>
                <div class="food-name">${rec.food.name}</div>
                <div class="food-detail">${rec.displayAmount} (${Math.round(rec.nutrients.calories)} kcal)</div>
            </div>
            <button class="remove-btn" onclick="removeFood(${index})">✕</button>
        `;
        list.appendChild(div);
    });
}

function removeFood(index) {
    recordedFoods.splice(index, 1);
    renderRecordedFoods();
    updateSummary();
    saveData();
}

/* --- Analysis & Charts --- */

function updateSummary() {
    if (!userProfile) return;

    const daysInput = document.getElementById('days-count');
    // If called during load, input might not be updated yet? 
    // Actually currentDays is source of truth if we load it.
    // If input exists, sync it.
    if (daysInput) {
        if (document.activeElement !== daysInput) {
            daysInput.value = currentDays;
        } else {
            currentDays = parseFloat(daysInput.value) || 1;
        }
    } else {
        currentDays = 1;
    }

    let totalCal = 0;
    let totalP = 0, totalF = 0, totalC = 0;
    let totalVit = {}, totalMin = {};

    recordedFoods.forEach(rec => {
        totalCal += rec.nutrients.calories;
        totalP += rec.nutrients.protein;
        totalF += rec.nutrients.fat;
        totalC += rec.nutrients.carb;

        for (const [k, v] of Object.entries(rec.nutrients.vitamins)) {
            totalVit[k] = (totalVit[k] || 0) + v;
        }
        for (const [k, v] of Object.entries(rec.nutrients.minerals)) {
            totalMin[k] = (totalMin[k] || 0) + v;
        }
    });

    const avgCal = totalCal / currentDays;
    const avgP = totalP / currentDays;
    const avgF = totalF / currentDays;
    const avgC = totalC / currentDays;

    updateEnergyBar(avgCal, userProfile.needs.eer);
    drawRadarChart(avgP, avgF, avgC, totalVit, totalMin, currentDays);
}

function updateEnergyBar(current, target) {
    const pct = Math.min((current / target) * 100, 100);
    const bar = document.getElementById('energy-bar');
    const valText = document.getElementById('energy-val');

    if (bar) {
        bar.style.width = `${pct}%`;
        if (current > target) bar.classList.add('over');
        else bar.classList.remove('over');
    }
    if (valText) {
        valText.textContent = `${Math.round(current)} / ${target} kcal`;
    }

    const sumBar = document.getElementById('summary-energy-bar');
    const sumVal = document.getElementById('summary-energy-val');
    if (sumBar) {
        sumBar.style.width = `${pct}%`;
        if (current > target) sumBar.classList.add('over');
        else sumBar.classList.remove('over');
    }
    if (sumVal) {
        sumVal.textContent = `${Math.round(current)} / ${target} kcal`;
    }
}

function drawRadarChart(p, f, c, vits, mins, days) {
    const canvas = document.getElementById('radarCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const size = 300;
    canvas.width = size;
    canvas.height = size;

    const centerX = size / 2;
    const centerY = size / 2;
    const radius = 100;

    const pTarget = userProfile.needs.pfc.protein;
    const fTarget = userProfile.needs.pfc.fat;
    const cTarget = userProfile.needs.pfc.carb;

    const pPct = Math.min((p / pTarget) * 100, 150);
    const fPct = Math.min((f / fTarget) * 100, 150);
    const cPct = Math.min((c / cTarget) * 100, 150);

    let vitScoreSum = 0;
    let vitCount = 0;
    for (const [key, targetObj] of Object.entries(userProfile.needs.vitamins)) {
        const val = (vits[key] || 0) / days;
        const target = targetObj.value;
        const score = Math.min((val / target) * 100, 100);
        vitScoreSum += score;
        vitCount++;
    }
    const vitPct = vitCount > 0 ? (vitScoreSum / vitCount) : 0;

    let minScoreSum = 0;
    let minCount = 0;
    for (const [key, targetObj] of Object.entries(userProfile.needs.minerals)) {
        const val = (mins[key] || 0) / days;
        const target = targetObj.value;
        const score = Math.min((val / target) * 100, 100);
        minScoreSum += score;
        minCount++;
    }
    const minPct = minCount > 0 ? (minScoreSum / minCount) : 0;

    const data = [pPct, fPct, cPct, minPct, vitPct];
    const labels = ["タンパク質", "脂質", "炭水化物", "ミネラル(avg)", "ビタミン(avg)"];

    ctx.clearRect(0, 0, size, size);

    // Grid
    for (let i = 1; i <= 5; i++) {
        const r = (radius * i) / 5;
        if (i === 5) {
            ctx.strokeStyle = "rgba(34, 197, 94, 0.8)";
            ctx.lineWidth = 2;
        } else {
            ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
            ctx.lineWidth = 1;
        }

        ctx.beginPath();
        for (let j = 0; j < 5; j++) {
            const angle = (Math.PI * 2 * j) / 5 - Math.PI / 2;
            const x = centerX + Math.cos(angle) * r;
            const y = centerY + Math.sin(angle) * r;
            if (j === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
    }

    // Data Shape
    ctx.fillStyle = "rgba(99, 102, 241, 0.4)";
    ctx.strokeStyle = "#6366f1";
    ctx.lineWidth = 2;

    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
        let val = data[i];
        const r = (val / 100) * radius;
        const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
        const x = centerX + Math.cos(angle) * r;
        const y = centerY + Math.sin(angle) * r;

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Labels
    ctx.font = "12px Inter";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let i = 0; i < 5; i++) {
        const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
        const labelR = radius + 30;
        const x = centerX + Math.cos(angle) * labelR;
        const y = centerY + Math.sin(angle) * labelR;

        ctx.fillStyle = "#fff";
        ctx.fillText(labels[i], x, y - 8);
        ctx.fillStyle = "#94a3b8";
        // Show score or raw value? Score % is good.
        ctx.fillText(Math.round(data[i]) + "%", x, y + 8);
    }
}

function switchTab(tabId) {
    // Hide all tabs
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(t => t.classList.add('hidden'));

    // Show target tab
    const target = document.getElementById('tab-' + tabId);
    if (target) target.classList.remove('hidden');

    // Update active button state
    // We assume buttons have IDs like 'btn-record', 'btn-manual', 'btn-summary' 
    // matching the tabId 'record', 'manual', 'summary'
    const btns = document.querySelectorAll('.tab-btn');
    btns.forEach(b => b.classList.remove('active'));

    const activeBtn = document.getElementById('btn-' + tabId);
    if (activeBtn) activeBtn.classList.add('active');
}

// ===================================
// DATA PERSISTENCE
// ===================================

function saveData() {
    if (!userProfile) return;

    const data = {
        profile: userProfile,
        foods: recordedFoods,
        days: currentDays
    };

    try {
        localStorage.setItem('nutri_log_data', JSON.stringify(data));
        console.log('Data saved to localStorage');
    } catch (e) {
        console.error('Failed to save data:', e);
    }
}

function loadData() {
    try {
        const json = localStorage.getItem('nutri_log_data');
        if (!json) return;

        const data = JSON.parse(json);
        if (!data || !data.profile) return;

        console.log('Data loaded from localStorage');

        userProfile = data.profile;
        recordedFoods = data.foods || [];
        currentDays = data.days || 1;

        // Restore View
        const setupView = document.getElementById('setup-view');
        const appView = document.getElementById('app-view');
        const headerSub = document.getElementById('header-subtitle');

        if (setupView) setupView.style.display = 'none';
        if (appView) appView.classList.remove('hidden');
        if (headerSub) headerSub.textContent = '今日の食事を記録しましょう';

        // Restore Input Values
        const heightInput = document.getElementById('height');
        const weightInput = document.getElementById('weight');
        const ageInput = document.getElementById('age');
        const actInput = document.getElementById('activityLevel');

        if (heightInput) heightInput.value = userProfile.height;
        if (weightInput) weightInput.value = userProfile.weight;
        if (ageInput) ageInput.value = userProfile.age;
        if (actInput) {
            actInput.value = userProfile.activityLevelIndex;
            selectActivity(userProfile.activityLevelIndex);
        }

        // Render
        renderRecordedFoods();
        updateSummary();

    } catch (e) {
        console.error('Failed to load data:', e);
    }
}
