const PROTOCOLS = {
    dm2: {
        liraglutida: [{ start: 1, dose: .6, weeks: 1, freq: "dia" }, { start: 2, dose: 1.2, weeks: 999, freq: "dia" }],
        semaglutida: [{ start: 1, dose: .25, weeks: 4, freq: "semana" }, { start: 5, dose: .5, weeks: 999, freq: "semana" }],
        dulaglutida: [{ start: 1, dose: .75, weeks: 999, freq: "semana" }],
        tirzepatida: [{ start: 1, dose: 2.5, weeks: 4, freq: "semana" }, { start: 5, dose: 5, weeks: 999, freq: "semana" }]
    },
    obesity: {
        liraglutida: [{ start: 1, dose: .6, weeks: 1, freq: "dia" }, { start: 2, dose: 1.2, weeks: 1, freq: "dia" }, { start: 3, dose: 1.8, weeks: 1, freq: "dia" }, { start: 4, dose: 2.4, weeks: 1, freq: "dia" }, { start: 5, dose: 3, weeks: 999, freq: "dia" }],
        semaglutida: [{ start: 1, dose: .25, weeks: 4, freq: "semana" }, { start: 5, dose: .5, weeks: 4, freq: "semana" }, { start: 9, dose: 1, weeks: 4, freq: "semana" }, { start: 13, dose: 1.7, weeks: 4, freq: "semana" }, { start: 17, dose: 2.4, weeks: 999, freq: "semana" }],
        tirzepatida: [{ start: 1, dose: 2.5, weeks: 4, freq: "semana" }, { start: 5, dose: 5, weeks: 4, freq: "semana" }, { start: 9, dose: 7.5, weeks: 4, freq: "semana" }, { start: 13, dose: 10, weeks: 4, freq: "semana" }, { start: 17, dose: 12.5, weeks: 4, freq: "semana" }, { start: 21, dose: 15, weeks: 999, freq: "semana" }]
    }
};

const CONCENTRATIONS = {
    liraglutida: [
        { conc: 6, vol: 3, pens: 1, name: "Saxenda® 6mg/mL (3mL)", brand: "Saxenda", clicks: .06 },
        { conc: 6, vol: 3, pens: 1, name: "Olire® 6mg/mL (3mL)", brand: "Olire", clicks: .06 },
        { conc: 6, vol: 9, pens: 3, name: "Olire® 6mg/mL (9mL) - 3 canetas", brand: "Olire", clicks: .06 },
        { conc: 6, vol: 3, pens: 1, name: "Lirux® 6mg/mL (3mL)", brand: "Lirux", clicks: .06 },
        { conc: 6, vol: 6, pens: 2, name: "Lirux® 6mg/mL (6mL) - 2 canetas", brand: "Lirux", clicks: .06 },
        { conc: 6, vol: 3, pens: 1, name: "Victoza® 6mg/mL (3mL) - apenas DM2", brand: "Victoza", clicks: .06 }
    ],
    semaglutida: [
        { conc: 1.34, vol: 1.5, pens: 1, name: "Ozempic® 0,25/0,5mg (1,34mg/mL, 1,5mL)", brand: "Ozempic", clicks: .0134 },
        { conc: 1.34, vol: 3, pens: 1, name: "Ozempic® 1mg (1,34mg/mL, 3mL)", brand: "Ozempic", clicks: .0134 },
        { conc: 2.68, vol: 3, pens: 1, name: "Ozempic® 2mg (2,68mg/mL, 3mL)", brand: "Ozempic", clicks: .0268 },
        { conc: .68, vol: 1.5, pens: 1, name: "Wegovy® 0,25mg (0,68mg/mL, 1,5mL)", brand: "Wegovy", clicks: .0068 },
        { conc: 1.34, vol: 1.5, pens: 1, name: "Wegovy® 0,5mg (1,34mg/mL, 1,5mL)", brand: "Wegovy", clicks: .0134 },
        { conc: 1.34, vol: 3, pens: 1, name: "Wegovy® 1mg (1,34mg/mL, 3mL)", brand: "Wegovy", clicks: .0134 },
        { conc: 2.27, vol: 3, pens: 1, name: "Wegovy® 1,7mg (2,27mg/mL, 3mL)", brand: "Wegovy", clicks: .0227 },
        { conc: 3.2, vol: 3, pens: 1, name: "Wegovy® 2,4mg (3,2mg/mL, 3mL)", brand: "Wegovy", clicks: .032 }
    ],
    dulaglutida: [
        { conc: 1.5, vol: .5, pens: 1, name: "Trulicity® 0,75mg (1,5mg/mL, 0,5mL) - pré-cheia", brand: "Trulicity", clicks: null, singleDose: .75 },
        { conc: 3, vol: .5, pens: 1, name: "Trulicity® 1,5mg (3mg/mL, 0,5mL) - pré-cheia", brand: "Trulicity", clicks: null, singleDose: 1.5 },
        { conc: 6, vol: .5, pens: 1, name: "Trulicity® 3mg (6mg/mL, 0,5mL) - pré-cheia", brand: "Trulicity", clicks: null, singleDose: 3 },
        { conc: 9, vol: .5, pens: 1, name: "Trulicity® 4,5mg (9mg/mL, 0,5mL) - pré-cheia", brand: "Trulicity", clicks: null, singleDose: 4.5 }
    ],
    tirzepatida: [
        { conc: 5, vol: .5, pens: 1, name: "Mounjaro® 2,5mg (5mg/mL, 0,5mL) - pré-cheia", brand: "Mounjaro", clicks: null, singleDose: 2.5 },
        { conc: 10, vol: .5, pens: 1, name: "Mounjaro® 5mg (10mg/mL, 0,5mL) - pré-cheia", brand: "Mounjaro", clicks: null, singleDose: 5 },
        { conc: 15, vol: .5, pens: 1, name: "Mounjaro® 7,5mg (15mg/mL, 0,5mL) - pré-cheia", brand: "Mounjaro", clicks: null, singleDose: 7.5 },
        { conc: 20, vol: .5, pens: 1, name: "Mounjaro® 10mg (20mg/mL, 0,5mL) - pré-cheia", brand: "Mounjaro", clicks: null, singleDose: 10 },
        { conc: 25, vol: .5, pens: 1, name: "Mounjaro® 12,5mg (25mg/mL, 0,5mL) - pré-cheia", brand: "Mounjaro", clicks: null, singleDose: 12.5 },
        { conc: 30, vol: .5, pens: 1, name: "Mounjaro® 15mg (30mg/mL, 0,5mL) - pré-cheia", brand: "Mounjaro", clicks: null, singleDose: 15 },
        { conc: 5, vol: .5, pens: 1, name: "Zepbound® 2,5mg (5mg/mL, 0,5mL) - pré-cheia", brand: "Zepbound", clicks: null, singleDose: 2.5 },
        { conc: 10, vol: .5, pens: 1, name: "Zepbound® 5mg (10mg/mL, 0,5mL) - pré-cheia", brand: "Zepbound", clicks: null, singleDose: 5 },
        { conc: 15, vol: .5, pens: 1, name: "Zepbound® 7,5mg (15mg/mL, 0,5mL) - pré-cheia", brand: "Zepbound", clicks: null, singleDose: 7.5 },
        { conc: 20, vol: .5, pens: 1, name: "Zepbound® 10mg (20mg/mL, 0,5mL) - pré-cheia", brand: "Zepbound", clicks: null, singleDose: 10 },
        { conc: 25, vol: .5, pens: 1, name: "Zepbound® 12,5mg (25mg/mL, 0,5mL) - pré-cheia", brand: "Zepbound", clicks: null, singleDose: 12.5 },
        { conc: 30, vol: .5, pens: 1, name: "Zepbound® 15mg (30mg/mL, 0,5mL) - pré-cheia", brand: "Zepbound", clicks: null, singleDose: 15 }
    ]
};

const DRUG_NAMES = { liraglutida: "Liraglutida", semaglutida: "Semaglutida", dulaglutida: "Dulaglutida", tirzepatida: "Tirzepatida" };

let currentCalculation = null;
let comparisonOptions = [];
let comparisonCounter = 0;

function switchTab(tab) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    if (tab === 'dosage') {
        document.querySelector('.tab:nth-child(1)').classList.add('active');
        document.getElementById('dosageContent').classList.add('active');
    } else {
        document.querySelector('.tab:nth-child(2)').classList.add('active');
        document.getElementById('costContent').classList.add('active');
    }
}

function updateDrugOptions() {
    const indication = document.getElementById("indication").value;
    const drugSelect = document.getElementById("drug");
    const concSelect = document.getElementById("concentration");
    drugSelect.innerHTML = '<option value="">Selecione o fármaco</option>';
    concSelect.innerHTML = '<option value="">Primeiro selecione o fármaco</option>';
    concSelect.disabled = true;
    if (!indication) {
        drugSelect.disabled = true;
        return;
    }
    drugSelect.disabled = false;
    const availableDrugs = Object.keys(PROTOCOLS[indication]);
    availableDrugs.forEach(drug => {
        const option = document.createElement("option");
        option.value = drug;
        option.textContent = DRUG_NAMES[drug];
        drugSelect.appendChild(option);
    });
}

function updateConcentrations() {
    const drug = document.getElementById("drug").value;
    const concSelect = document.getElementById("concentration");
    concSelect.innerHTML = '<option value="">Selecione a apresentação</option>';
    if (!drug || !CONCENTRATIONS[drug]) {
        concSelect.disabled = true;
        return;
    }
    concSelect.disabled = false;
    CONCENTRATIONS[drug].forEach((item, idx) => {
        const option = document.createElement("option");
        option.value = idx;
        option.textContent = item.name;
        concSelect.appendChild(option);
    });
}

function calculate() {
    const indication = document.getElementById("indication").value;
    const drug = document.getElementById("drug").value;
    const concIdx = document.getElementById("concentration").value;
    const startWeek = parseInt(document.getElementById("week").value);
    const horizonDays = parseInt(document.getElementById("horizon").value);
    const priceInput = parseFloat(document.getElementById("price").value);
    const considerPriming = document.getElementById("priming").checked;
    const output = document.getElementById("output");
    const warnings = document.getElementById("warnings");

    warnings.innerHTML = "";

    if (!indication || !drug || concIdx === "") {
        output.innerHTML = '<span style="color:#DC3545">❌ Erro: Preencha todos os campos obrigatórios</span>';
        return;
    }

    if (startWeek < 1 || startWeek > 52) {
        output.innerHTML = '<span style="color:#DC3545">❌ Erro: Semana deve estar entre 1 e 52</span>';
        return;
    }

    const protocol = PROTOCOLS[indication][drug];
    const concInfo = CONCENTRATIONS[drug][parseInt(concIdx)];

    if (!protocol || !concInfo) {
        output.innerHTML = '<span style="color:#DC3545">❌ Erro: Combinação inválida de parâmetros</span>';
        return;
    }

    const endWeek = startWeek + Math.ceil(horizonDays / 7);
    let totalMgNeeded = 0;
    let phaseDetails = [];
    let currentWeek = startWeek;

    while (currentWeek < endWeek) {
        const currentPhase = [...protocol].reverse().find(p => currentWeek >= p.start);
        if (!currentPhase) break;

        const nextPhase = protocol.find(p => p.start > currentWeek);
        const phaseEndWeek = nextPhase ? Math.min(nextPhase.start, endWeek) : endWeek;
        const weeksInPhase = phaseEndWeek - currentWeek;

        if (weeksInPhase > 0) {
            let phaseMg;
            if (currentPhase.freq === "dia") {
                const daysInPhase = weeksInPhase * 7;
                phaseMg = currentPhase.dose * daysInPhase;
            } else {
                phaseMg = currentPhase.dose * weeksInPhase;
            }
            totalMgNeeded += phaseMg;
            phaseDetails.push({
                startWeek: currentWeek,
                endWeek: phaseEndWeek - 1,
                dose: currentPhase.dose,
                freq: currentPhase.freq,
                weeks: weeksInPhase,
                mg: phaseMg
            });
        }
        currentWeek = phaseEndWeek;
    }

    const isDoseSingle = concInfo.clicks === null;
    const mgPerClick = concInfo.clicks || 0;
    const totalMgPerPen = concInfo.conc * concInfo.vol;
    const pensPerBox = concInfo.pens || 1;

    let clicksDetail = "";
    if (!isDoseSingle) {
        clicksDetail = "\n🔢 CLIQUES POR FASE DO TRATAMENTO\n";
        phaseDetails.forEach(phase => {
            const clicksPerApp = (phase.dose / mgPerClick).toFixed(1);
            const weekRange = phase.startWeek === phase.endWeek ? `   Semana ${phase.startWeek}` : `   Semanas ${phase.startWeek}-${phase.endWeek}`;

            if (phase.freq === "dia") {
                const clicksPerWeek = (parseFloat(clicksPerApp) * 7).toFixed(0);
                clicksDetail += `${weekRange}: ${phase.dose}mg/dia → ${clicksPerApp} cliques/dia (${clicksPerWeek} cliques/semana)\n`;
            } else {
                clicksDetail += `${weekRange}: ${phase.dose}mg/semana → ${clicksPerApp} cliques/aplicação\n`;
            }
        });
    }

    let primingLoss = 0;
    let estimatedPens = Math.ceil(totalMgNeeded / totalMgPerPen);
    if (considerPriming && !isDoseSingle) {
        primingLoss = mgPerClick * 6 * estimatedPens;
    }

    const rawPensIndividual = (totalMgNeeded + primingLoss) / totalMgPerPen;
    const pensNeededIndividual = Math.ceil(rawPensIndividual);
    const boxesNeeded = Math.ceil(pensNeededIndividual / pensPerBox);
    const totalPensReceived = boxesNeeded * pensPerBox;
    const extraPens = totalPensReceived - pensNeededIndividual;

    let escalationDetail = "";
    if (phaseDetails.length > 1) {
        escalationDetail = "\n📈 ESCALONAMENTO DE DOSES\n";
        phaseDetails.forEach(phase => {
            const weekRange = phase.startWeek === phase.endWeek ? `   Semana ${phase.startWeek}` : `   Semanas ${phase.startWeek}-${phase.endWeek}`;
            const applications = phase.freq === "dia" ? `${phase.weeks} semanas` : `${phase.weeks} aplicações`;
            escalationDetail += `${weekRange}: ${phase.dose}mg/${phase.freq} × ${applications} = ${phase.mg.toFixed(1)}mg\n`;
        });
    }

    const currentPhase = [...protocol].reverse().find(p => startWeek >= p.start);
    const nextPhase = protocol.find(p => p.start > startWeek);

    // Build modern card-based HTML result
    let result = `
                <div class="result-card">
                    <div class="result-header">
                        <span class="result-icon">📋</span>
                        PARÂMETROS CLÍNICOS
                    </div>
                    <div class="result-item">
                        <span class="result-label">Indicação:</span>
                        <span class="result-value">${indication === "dm2" ? "Diabetes Mellitus Tipo 2" : "Obesidade/Sobrepeso"}</span>
                    </div>
                    <div class="result-item">
                        <span class="result-label">Fármaco:</span>
                        <span class="result-value">${DRUG_NAMES[drug]}</span>
                    </div>
                    <div class="result-item">
                        <span class="result-label">Apresentação:</span>
                        <span class="result-value">${concInfo.name}</span>
                    </div>
                    ${pensPerBox > 1 ? `<div class="result-item">
                        <span class="result-label">📦 Embalagem:</span>
                        <span class="result-value">${pensPerBox} caneta(s) por caixa</span>
                    </div>` : ''}
                    <div class="result-item">
                        <span class="result-label">⚕️ Sistema:</span>
                        <span class="result-value">${isDoseSingle ? 'Caneta pré-cheia (dose única)' : 'Multidose ajustável'}</span>
                    </div>
                    <div class="result-item">
                        <span class="result-label">Semana inicial:</span>
                        <span class="result-value">${startWeek}</span>
                    </div>
                    <div class="result-item">
                        <span class="result-label">Período:</span>
                        <span class="result-value">${horizonDays} dias (${Math.ceil(horizonDays / 7)} semanas)</span>
                    </div>
                </div>

                ${phaseDetails.length > 1 ? `
                <div class="result-card">
                    <div class="result-header">
                        <span class="result-icon">📈</span>
                        ESCALONAMENTO DE DOSES
                    </div>
                    ${phaseDetails.map(phase => `
                        <div class="phase-card">
                            <div class="phase-title">${phase.startWeek === phase.endWeek ? `Semana ${phase.startWeek}` : `Semanas ${phase.startWeek}-${phase.endWeek}`}</div>
                            <div>${phase.dose}mg/${phase.freq} × ${phase.freq === "dia" ? `${phase.weeks} semanas` : `${phase.weeks} aplicações`} = ${phase.mg.toFixed(1)}mg</div>
                            ${!isDoseSingle ? `<div style="font-size:12px;color:#666;margin-top:4px">${(phase.dose / mgPerClick).toFixed(1)} cliques por aplicação</div>` : ''}
                        </div>
                    `).join('')}
                </div>` : ''}

                <div class="highlight-box">
                    <div class="highlight-number">${pensNeededIndividual}</div>
                    <div class="highlight-label">Caneta${pensNeededIndividual > 1 ? 's' : ''} Necessária${pensNeededIndividual > 1 ? 's' : ''}</div>
                </div>

                <div class="result-card">
                    <div class="result-header">
                        <span class="result-icon">📊</span>
                        CONSUMO TOTAL (${horizonDays} dias)
                    </div>
                    <div class="result-item">
                        <span class="result-label">Total de medicamento:</span>
                        <span class="result-value">${totalMgNeeded.toFixed(1)} mg</span>
                    </div>
                    ${considerPriming && !isDoseSingle ? `
                    <div class="result-item">
                        <span class="result-label">Priming/desperdício:</span>
                        <span class="result-value">${primingLoss.toFixed(2)} mg (${estimatedPens} caneta(s) × 6 cliques)</span>
                    </div>
                    <div class="result-item">
                        <span class="result-label">Total a fornecer:</span>
                        <span class="result-value">${(totalMgNeeded + primingLoss).toFixed(1)} mg</span>
                    </div>` : ''}
                    <div class="result-item">
                        <span class="result-label">Conteúdo por caneta:</span>
                        <span class="result-value">${totalMgPerPen.toFixed(1)} mg</span>
                    </div>
                    ${pensPerBox > 1 ? `
                    <div class="result-item">
                        <span class="result-label">Embalagens a fornecer:</span>
                        <span class="result-value">${boxesNeeded} caixa(s) × ${pensPerBox} caneta(s) = ${totalPensReceived} caneta(s)</span>
                    </div>
                    ${extraPens > 0 ? `<div class="result-item">
                        <span class="result-label">Canetas extras:</span>
                        <span class="result-value">${extraPens} (margem de segurança)</span>
                    </div>` : ''}` : rawPensIndividual < pensNeededIndividual ? `
                    <div class="result-item">
                        <span class="result-label">Margem de segurança:</span>
                        <span class="result-value">${((pensNeededIndividual - rawPensIndividual) * totalMgPerPen).toFixed(1)} mg</span>
                    </div>` : ''}
                </div>
            `;

    output.innerHTML = result;

    currentCalculation = {
        indication,
        drug,
        concInfo,
        phaseDetails,
        totalMgPerPen,
        pensNeeded: pensNeededIndividual,
        price: priceInput,
        horizonDays,
        isDoseSingle,
        totalMgNeeded,
        primingLoss,
        considerPriming,
        startWeek
    };

    if (priceInput && priceInput > 0) {
        document.getElementById('costTab').style.display = 'block';
        document.getElementById('comparisonSetup').style.display = 'block';
        comparisonOptions = [{ ...currentCalculation }];
        comparisonCounter = 0;
        document.getElementById('comparisonInputs').innerHTML = '';
        updateCostDisplay();
    } else {
        document.getElementById('costTab').style.display = 'none';
        document.querySelector('.tab:nth-child(1)').click();
    }

    if (currentPhase.dose >= 2.4 && drug === "liraglutida" && indication === "dm2") {
        warnings.innerHTML += `<div class="alert alert-warning"><strong>⚠️ Atenção</strong>A dose de ${currentPhase.dose}mg de liraglutida está acima da dose máxima aprovada para DM2 (1.2-1.8mg). Esta dose é aprovada apenas para obesidade (Saxenda®).</div>`;
    }

    if (concInfo.brand === "Victoza" && indication === "obesity") {
        warnings.innerHTML += `<div class="alert alert-warning"><strong>⚠️ Indicação Inadequada</strong>Victoza® possui aprovação apenas para DM2. Para obesidade, utilize Saxenda® ou genéricos equivalentes.</div>`;
    }

    if (nextPhase && nextPhase.start < endWeek) {
        const phasesAhead = protocol.filter(p => p.start >= startWeek && p.start < endWeek).length;
        if (phasesAhead > 1) {
            warnings.innerHTML += `<div class="alert alert-info"><strong>ℹ️ Múltiplas Titulações no Período</strong><br>Este período inclui ${phasesAhead} mudanças de dose. Revise o escalonamento acima e agende consultas de acompanhamento nas semanas de transição.</div>`;
        }
    }
}

function addComparison() {
    if (!currentCalculation) {
        alert('Primeiro calcule uma prescrição no painel à esquerda');
        return;
    }

    if (comparisonCounter >= 4) {
        alert('Máximo de 5 opções (referência + 4 adicionais)');
        return;
    }

    comparisonCounter++;
    const container = document.getElementById('comparisonInputs');
    const idx = comparisonCounter;

    const div = document.createElement('div');
    div.className = 'comparison-grid';
    div.style.marginBottom = '12px';
    div.innerHTML = `
    <div>
      <label style="font-size:12px">Fármaco</label>
      <select id="comp_drug_${idx}" onchange="updateComparisonConc(${idx})" class="comparison-input-field"></select>
    </div>
    <div>
      <label style="font-size:12px">Apresentação</label>
      <select id="comp_conc_${idx}" class="comparison-input-field"></select>
    </div>
    <div>
      <label style="font-size:12px">Preço (R$)</label>
      <input type="number" id="comp_price_${idx}" step="0.01" min="0" class="comparison-input-field">
    </div>
  `;
    container.appendChild(div);

    const drugSelect = document.getElementById(`comp_drug_${idx}`);
    const availableDrugs = Object.keys(PROTOCOLS[currentCalculation.indication]);
    availableDrugs.forEach(drug => {
        const option = document.createElement('option');
        option.value = drug;
        option.textContent = DRUG_NAMES[drug];
        drugSelect.appendChild(option);
    });

    updateComparisonConc(idx);
}

function updateComparisonConc(idx) {
    const drug = document.getElementById(`comp_drug_${idx}`).value;
    const concSelect = document.getElementById(`comp_conc_${idx}`);
    concSelect.innerHTML = '';

    if (drug && CONCENTRATIONS[drug]) {
        CONCENTRATIONS[drug].forEach((item, i) => {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = item.name;
            concSelect.appendChild(option);
        });
    }
}

function compareOptions() {
    if (!currentCalculation) {
        alert('Calcule primeiro uma prescrição');
        return;
    }

    comparisonOptions = [{ ...currentCalculation }];

    for (let i = 1; i <= comparisonCounter; i++) {
        const drugSelect = document.getElementById(`comp_drug_${i}`);
        const concSelect = document.getElementById(`comp_conc_${i}`);
        const priceInput = document.getElementById(`comp_price_${i}`);

        if (!drugSelect || !concSelect || !priceInput) continue;

        const drug = drugSelect.value;
        const concIdx = concSelect.value;
        const price = parseFloat(priceInput.value);

        if (drug && concIdx !== '' && price > 0) {
            const protocol = PROTOCOLS[currentCalculation.indication][drug];
            const concInfo = CONCENTRATIONS[drug][parseInt(concIdx)];

            const endWeek = currentCalculation.startWeek + Math.ceil(currentCalculation.horizonDays / 7);
            let totalMgNeeded = 0;
            let phaseDetails = [];
            let currentWeek = currentCalculation.startWeek;

            while (currentWeek < endWeek) {
                const currentPhase = [...protocol].reverse().find(p => currentWeek >= p.start);
                if (!currentPhase) break;

                const nextPhase = protocol.find(p => p.start > currentWeek);
                const phaseEndWeek = nextPhase ? Math.min(nextPhase.start, endWeek) : endWeek;
                const weeksInPhase = phaseEndWeek - currentWeek;

                if (weeksInPhase > 0) {
                    let phaseMg;
                    if (currentPhase.freq === "dia") {
                        const daysInPhase = weeksInPhase * 7;
                        phaseMg = currentPhase.dose * daysInPhase;
                    } else {
                        phaseMg = currentPhase.dose * weeksInPhase;
                    }
                    totalMgNeeded += phaseMg;
                    phaseDetails.push({
                        startWeek: currentWeek,
                        endWeek: phaseEndWeek - 1,
                        dose: currentPhase.dose,
                        freq: currentPhase.freq,
                        weeks: weeksInPhase,
                        mg: phaseMg
                    });
                }
                currentWeek = phaseEndWeek;
            }

            const isDoseSingle = concInfo.clicks === null;
            const totalMgPerPen = concInfo.conc * concInfo.vol;
            const mgPerClick = concInfo.clicks || 0;

            let primingLoss = 0;
            let estimatedPens = Math.ceil(totalMgNeeded / totalMgPerPen);
            if (currentCalculation.considerPriming && !isDoseSingle) {
                primingLoss = mgPerClick * 6 * estimatedPens;
            }

            const pensNeeded = Math.ceil((totalMgNeeded + primingLoss) / totalMgPerPen);

            comparisonOptions.push({
                drug,
                concInfo,
                totalMgPerPen,
                pensNeeded,
                price,
                totalMgNeeded,
                primingLoss,
                phaseDetails,
                indication: currentCalculation.indication,
                horizonDays: currentCalculation.horizonDays
            });
        }
    }

    updateCostDisplay();
}

function updateCostDisplay() {
    if (comparisonOptions.length === 0) return;

    const costOutput = document.getElementById('costOutput');
    const reference = comparisonOptions[0];

    let html = `<h3 style="margin:0 0 16px 0;color:var(--azul)">💰 Análise Comparativa de Custos</h3>`;
    html += `<p style="font-size:12px;color:#666;margin:0 0 16px 0">Indicação: ${reference.indication === 'dm2' ? 'Diabetes Mellitus Tipo 2' : 'Obesidade/Sobrepeso'} | Período: ${reference.horizonDays} dias</p>`;

    html += `<div class="table-container"><table class="comparison-table"><thead><tr><th>Fármaco</th><th>Apresentação</th><th>Canetas</th><th>Custo Total</th><th>Custo Mensal</th><th>Diferença</th></tr></thead><tbody>`;

    comparisonOptions.forEach((opt, idx) => {
        const totalCost = opt.pensNeeded * opt.price;
        const monthlyCost = (totalCost / opt.horizonDays) * 30;
        const isReference = idx === 0;
        const diff = isReference ? 0 : totalCost - (reference.pensNeeded * reference.price);
        const diffPct = isReference ? 0 : ((diff / (reference.pensNeeded * reference.price)) * 100);

        const rowClass = isReference ? 'reference' : '';
        const diffClass = diff < 0 ? 'savings' : (diff > 0 ? 'extra-cost' : '');
        const diffText = isReference ? '(Referência)' : (diff < 0 ? `−R$ ${Math.abs(diff).toFixed(2)} (${Math.abs(diffPct).toFixed(1)}%)` : `+R$ ${diff.toFixed(2)} (+${diffPct.toFixed(1)}%)`);

        html += `<tr class="${rowClass}">
      <td>${DRUG_NAMES[opt.drug] || opt.drug}</td>
      <td>${opt.concInfo.name}</td>
      <td>${opt.pensNeeded}</td>
      <td>R$ ${totalCost.toFixed(2)}</td>
      <td>R$ ${monthlyCost.toFixed(2)}</td>
      <td class="${diffClass}">${diffText}</td>
    </tr>`;
    });

    html += `</tbody></table></div>`;
    html += `<div class="cost-disclaimer"><strong style="font-size:12px">⚕️ Disclaimer Clínico-Econômico</strong><br>A escolha terapêutica deve priorizar resposta clínica, tolerabilidade e indicação formal. Os custos apresentados são estimativas baseadas nos preços informados e servem apenas como referência comparativa. Valores reais podem variar conforme região, farmácia, programas de acesso e descontos vigentes.</div>`;

    costOutput.innerHTML = html;
}

document.addEventListener('DOMContentLoaded', function () {
    document.getElementById("indication").value = "";
    document.getElementById("drug").disabled = true;
    document.getElementById("concentration").disabled = true;
});
