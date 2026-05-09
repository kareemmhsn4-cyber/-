// --- Owner Management & Dashboard ---

const logout = () => {
    const lang = window.currentLang;
    const confirmMsg = lang === 'ar' ? 'هل أنت متأكد من تسجيل الخروج؟' : 'Are you sure you want to logout?';
    if (confirm(confirmMsg)) {
        sessionStorage.removeItem('isLoggedIn');
        sessionStorage.removeItem('isOwner');
        location.reload(); 
    }
};

const injectOwnerHTML = () => {
    try {
        if (document.getElementById('ownerSection')) return; 
        
        const sidebar = document.getElementById('sidebar');
        
        const ownerSection = document.createElement('div');
        ownerSection.className = 'owner-section';
        ownerSection.id = 'ownerSection';
        ownerSection.innerHTML = `
            <span class="owner-section-title">مركز تحكم المالك</span>
            <div class="menu-item" id="viewConsultations" tabindex="0"><span>📋</span> عرض الاستشارات</div>
            <div class="menu-item" id="manageFarmers" tabindex="0"><span>👨‍🌾</span> إدارة المزارعين</div>
            <div class="menu-item" id="viewAnalytics" tabindex="0"><span>📊</span> الإحصائيات والتقارير</div>
            <div class="menu-item" id="manageVisibility" tabindex="0"><span>👁️</span> إدارة ظهور الأقسام</div>
            <div class="menu-item" id="autoBackupSettings" tabindex="0"><span>⚙️</span> إعدادات النسخ التلقائي</div>
            <div class="menu-item" id="farmerMonitor" tabindex="0"><span>👥</span> مراقبة المزارعين</div>
            <div class="menu-item" id="platformSettings" tabindex="0"><span>🎨</span> إعدادات المنصة</div>
            
            <div class="backup-btns">
                <button class="backup-btn" onclick="exportBackup()" tabindex="0">📤 تصدير نسخة</button>
                <button class="backup-btn" onclick="document.getElementById('importInput').click()" tabindex="0">📥 استيراد نسخة</button>
                <input type="file" id="importInput" style="display:none" onchange="importBackup(event)">
            </div>
            <button class="reset-defaults-btn" onclick="resetToDefaults()" style="width:100%; margin-top:15px; background:#666; color:white; border:none; padding:8px; border-radius:5px; cursor:pointer;" tabindex="0">⚠️ تنفيذ إعادة ضبط المصنع</button>
        `;
        
        let logoutEl = document.getElementById('logoutBtn');
        if (!logoutEl) {
            logoutEl = document.createElement('div');
            logoutEl.className = 'menu-item logout-btn';
            logoutEl.id = 'logoutBtn';
            logoutEl.setAttribute('tabindex', '0');
            logoutEl.style.marginTop = '20px';
            logoutEl.style.borderTop = '1px solid #ddd';
            logoutEl.style.paddingTop = '15px';
            logoutEl.innerHTML = `<span>🚪</span> تسجيل الخروج`;
            sidebar.appendChild(logoutEl);
        }
        
        sidebar.insertBefore(ownerSection, logoutEl);

        if (!document.getElementById('editFab')) {
            const fab = document.createElement('button');
            fab.className = 'edit-fab';
            fab.id = 'editFab';
            fab.innerText = 'تعديل المحتوى';
            document.body.appendChild(fab);
        }

        // Re-bind elements to variables
        window.ownerSection = document.getElementById('ownerSection');
        window.editFab = document.getElementById('editFab');
        window.viewConsultations = document.getElementById('viewConsultations');
        window.manageFarmers = document.getElementById('manageFarmers');
        window.viewAnalytics = document.getElementById('viewAnalytics');
        window.manageVisibility = document.getElementById('manageVisibility');
        window.autoBackupSettings = document.getElementById('autoBackupSettings');
        window.farmerMonitor = document.getElementById('farmerMonitor');
        window.platformSettings = document.getElementById('platformSettings');
        window.logoutBtn = document.getElementById('logoutBtn');

        // Attach Listeners
        if (window.viewAnalytics) window.viewAnalytics.onclick = showAnalytics;
        if (window.manageFarmers) window.manageFarmers.onclick = showManageFarmers;
        if (window.viewConsultations) window.viewConsultations.onclick = showConsultations;
        if (window.manageVisibility) window.manageVisibility.onclick = showManageVisibility;
        if (window.autoBackupSettings) window.autoBackupSettings.onclick = showAutoBackupSettings;
        if (window.farmerMonitor) window.farmerMonitor.onclick = showFarmerMonitor;
        if (window.platformSettings) window.platformSettings.onclick = showPlatformSettings;
        if (window.logoutBtn) window.logoutBtn.onclick = logout;
        if (window.editFab) window.editFab.onclick = handleEditToggle;
    } catch (err) {
        console.error("Injection failed:", err);
    }
};

const checkAuth = () => {
    try {
        const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';
        const isOwner = sessionStorage.getItem('isOwner') === 'true';

        if (isLoggedIn && isOwner) {
            injectOwnerHTML();
            if (window.ownerSection) window.ownerSection.style.display = 'block';
            if (window.editFab && window.currentSectionId) window.editFab.style.display = 'block';
        } else {
            if (window.ownerSection) window.ownerSection.style.display = 'none';
            if (window.editFab) window.editFab.style.display = 'none';
        }
        
        if (typeof renderSidebar === 'function') renderSidebar();
    } catch (err) {
        console.error("Owner auth check error:", err);
    }
};

const handleEditToggle = () => {
    const lang = window.currentLang;
    const t = translations[lang].owner;
    if (!window.isEditing) {
        window.isEditing = true;
        window.editFab.innerText = t.saveChanges;
        document.getElementById('editableText').contentEditable = "true";
        document.getElementById('editableText').focus();
    } else {
        window.isEditing = false;
        window.editFab.innerText = t.editContent;
        document.getElementById('editableText').contentEditable = "false";
        
        const newText = document.getElementById('editableText').innerHTML;
        agriculturalData[window.currentSectionId].text = newText;
        localStorage.setItem('agriculturalData', JSON.stringify(agriculturalData));
        
        let editsCount = parseInt(localStorage.getItem('contentEditCount') || '0');
        localStorage.setItem('contentEditCount', editsCount + 1);
        
        const sectionTitle = lang === 'ar' ? agriculturalData[window.currentSectionId].title : englishData[window.currentSectionId].title;
        const msg = `${t.sectionUpdateNote}: ${sectionTitle}`;
        addNotification('farmer', msg, { type: 'section', id: window.currentSectionId });
        
        alert(t.saveSuccess);
    }
};

const showAnalytics = () => {
    const lang = window.currentLang;
    const t = translations[lang].owner;
    welcomeTitle.style.display = 'none';
    contentArea.classList.add('active');
    if (editFab) editFab.style.display = 'none';

    const farmers = JSON.parse(localStorage.getItem('farmers') || '[]');
    const consultations = JSON.parse(localStorage.getItem('consultations') || '[]');
    const sectionViews = JSON.parse(localStorage.getItem('sectionViews') || '[]');
    const contentEditCount = parseInt(localStorage.getItem('contentEditCount') || '0');

    const oneWeekAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
    const weeklyConsults = consultations.filter(c => c.id > oneWeekAgo).length;

    contentArea.innerHTML = `
        <h2>${t.analyticsTitle}</h2>
        <div class="stats-container">
            <div class="stat-card"><h4>${t.totalFarmers}</h4><div class="stat-value">${farmers.length}</div></div>
            <div class="stat-card"><h4>${t.weeklyConsults}</h4><div class="stat-value">${weeklyConsults}</div></div>
            <div class="stat-card"><h4>${t.contentEdits}</h4><div class="stat-value">${contentEditCount}</div></div>
        </div>
        <div id="analyticsCharts">
            <div class="chart-container"><div class="chart-title">${t.viewsChartTitle}</div><canvas id="viewsChart"></canvas></div>
            <div class="chart-container"><div class="chart-title">${t.cropsChartTitle}</div><canvas id="cropsChart"></canvas></div>
        </div>
        <button class="export-analytics-btn" onclick="exportAnalyticsCSV()">${t.exportCSV}</button>
    `;

    renderCharts(sectionViews, consultations);
    if(typeof closeSidebar === 'function') closeSidebar();
};

const renderCharts = (views, consults) => {
    const lang = window.currentLang;
    const viewCounts = {};
    const tMenu = translations[lang].menuItems;
    const sectionNames = {
        landmarks: tMenu.landmarks, climate: tMenu.climate, pests: tMenu.pests, sharia: tMenu.sharia, irrigation: tMenu.irrigation,
        soil: tMenu.soil, industry: tMenu.industry, fertilization: tMenu.fertilization, pruning: tMenu.pruning
    };
    views.forEach(v => { viewCounts[v.id] = (viewCounts[v.id] || 0) + 1; });
    const labels = Object.keys(sectionNames).map(id => sectionNames[id]);
    const data = Object.keys(sectionNames).map(id => viewCounts[id] || 0);

    new Chart(document.getElementById('viewsChart'), {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: lang === 'ar' ? 'عدد الزيارات' : 'Views Count',
                data: data,
                backgroundColor: 'rgba(46, 125, 50, 0.6)',
                borderColor: '#2e7d32',
                borderWidth: 1
            }]
        }
    });

    const cropCounts = {};
    consults.forEach(c => {
        const crop = c.crop || (lang === 'ar' ? 'غير محدد' : 'Undefined');
        cropCounts[crop] = (cropCounts[crop] || 0) + 1;
    });

    new Chart(document.getElementById('cropsChart'), {
        type: 'pie',
        data: {
            labels: Object.keys(cropCounts),
            datasets: [{
                data: Object.values(cropCounts),
                backgroundColor: ['#4caf50', '#8bc34a', '#cddc39', '#ffeb3b', '#ffc107', '#ff9800', '#ff5722']
            }]
        }
    });
};

const showManageFarmers = () => {
    const lang = window.currentLang;
    const t = translations[lang].owner;
    welcomeTitle.style.display = 'none';
    contentArea.classList.add('active');
    if (editFab) editFab.style.display = 'none';
    
    contentArea.innerHTML = `
        <h2>${t.manageFarmersTitle}</h2>
        <div style="background: white; padding: 20px; border-radius: 15px; margin-bottom: 30px; box-shadow: 0 2px 10px rgba(0,0,0,0.05);">
            <h3>${t.addNewFarmer}</h3>
            <form id="addFarmerForm">
                <input type="text" id="fName" placeholder="${t.farmerName}" required>
                <input type="text" id="fRegion" placeholder="${t.farmerRegion}" required>
                <input type="text" id="fPhone" placeholder="${t.farmerPhone}" required>
                <input type="text" id="fCrops" placeholder="${t.farmerCrops}" required>
                <button type="submit" style="width:100%; margin-top:10px">${t.addBtn}</button>
            </form>
        </div>
        <h3>${t.farmersListTitle}</h3>
        <div style="overflow-x: auto;">
            <table class="farmers-table">
                <thead><tr><th>${t.table.name}</th><th>${t.table.region}</th><th>${t.table.phone}</th><th>${t.table.crops}</th><th>${t.table.date}</th><th>${t.table.action}</th></tr></thead>
                <tbody id="farmersTableBody"></tbody>
            </table>
        </div>
    `;

    renderFarmersList();
    if(typeof closeSidebar === 'function') closeSidebar();

    document.getElementById('addFarmerForm').onsubmit = (e) => {
        e.preventDefault();
        const newFarmer = {
            id: Date.now(),
            name: document.getElementById('fName').value,
            region: document.getElementById('fRegion').value,
            phone: document.getElementById('fPhone').value,
            crops: document.getElementById('fCrops').value,
            date: new Date().toLocaleDateString(lang === 'ar' ? 'ar-YE' : 'en-US')
        };
        const farmers = JSON.parse(localStorage.getItem('farmers') || '[]');
        farmers.push(newFarmer);
        localStorage.setItem('farmers', JSON.stringify(farmers));
        e.target.reset();
        renderFarmersList();
        alert(lang === 'ar' ? 'تم إضافة المزارع بنجاح' : 'Farmer added successfully');
    };
};

const renderFarmersList = () => {
    const lang = window.currentLang;
    const t = translations[lang].owner;
    const farmers = JSON.parse(localStorage.getItem('farmers') || '[]');
    const tbody = document.getElementById('farmersTableBody');
    if (!tbody) return;

    if (farmers.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center">${lang === 'ar' ? 'لا يوجد مزارعون مسجلون حالياً.' : 'No farmers registered currently.'}</td></tr>`;
        return;
    }

    tbody.innerHTML = farmers.map(f => `
        <tr id="farmer-${f.id}">
            <td>${f.name}</td><td>${f.region}</td><td>${f.phone}</td><td>${f.crops}</td><td>${f.date}</td>
            <td><button class="delete-farmer-btn" onclick="deleteFarmer(${f.id})">${t.deleteBtn}</button></td>
        </tr>
    `).join('');
};

window.deleteFarmer = (id) => {
    const lang = window.currentLang;
    const t = translations[lang].owner;
    if (confirm(t.confirmDeleteFarmer)) {
        let farmers = JSON.parse(localStorage.getItem('farmers') || '[]');
        farmers = farmers.filter(f => f.id !== id);
        localStorage.setItem('farmers', JSON.stringify(farmers));
        renderFarmersList();
    }
};

const showConsultations = () => {
    const lang = window.currentLang;
    const t = translations[lang].owner;
    welcomeTitle.style.display = 'none';
    contentArea.classList.add('active');
    if (editFab) editFab.style.display = 'none';
    
    let ownerNotes = JSON.parse(localStorage.getItem('ownerNotifications') || '[]');
    ownerNotes.forEach(n => { if(n.linkData && n.linkData.type === 'consultation') n.unread = false; });
    localStorage.setItem('ownerNotifications', JSON.stringify(ownerNotes));
    if(typeof updateNotificationUI === 'function') updateNotificationUI();

    const list = JSON.parse(localStorage.getItem('consultations') || '[]');
    let html = `<h2>${t.consultationsTitle}</h2>`;
    if(list.length === 0) html += `<p>${lang === 'ar' ? 'لا توجد استشارات حالياً.' : 'No consultations currently.'}</p>`;
    
    const tForm = translations[lang].consultationForm;
    list.forEach(c => {
        html += `
            <div class="consultation-card" id="card-${c.id}">
                <span class="delete-btn" onclick="deleteConsult(${c.id})">${t.deleteBtn} 🗑️</span>
                <strong>${tForm.name}:</strong> ${c.name} <br>
                <strong>${tForm.crop}:</strong> ${c.crop} <br>
                <strong>${lang === 'ar' ? 'التاريخ' : 'Date'}:</strong> ${c.date} <br>
                <p><strong>${tForm.problem}:</strong> ${c.desc}</p>
            </div>
        `;
    });
    contentArea.innerHTML = html;
    if(typeof closeSidebar === 'function') closeSidebar();
};

window.deleteConsult = (id) => {
    const lang = window.currentLang;
    const t = translations[lang].owner;
    if(confirm(t.confirmDeleteConsult)) {
        let list = JSON.parse(localStorage.getItem('consultations') || '[]');
        list = list.filter(c => c.id !== id);
        localStorage.setItem('consultations', JSON.stringify(list));
        const card = document.getElementById(`card-${id}`);
        if(card) card.remove();
    }
};

const showManageVisibility = () => {
    const lang = window.currentLang;
    const t = translations[lang].owner;
    welcomeTitle.style.display = 'none';
    contentArea.classList.add('active');
    if (editFab) editFab.style.display = 'none';
    let html = `<h2>${t.visibilityTitle}</h2><div class="visibility-list">`;
    const tMenu = translations[lang].menuItems;
    document.querySelectorAll('#menuItems .menu-item').forEach(item => {
        const id = item.getAttribute('data-id');
        const title = id ? tMenu[id] : item.innerText;
        if (id) {
            html += `
                <label class="visibility-item">
                    <input type="checkbox" ${sectionVisibility[id] ? 'checked' : ''} onchange="toggleVis('${id}', this.checked)">
                    <span>${title}</span>
                </label>
            `;
        }
    });
    html += `</div>`;
    contentArea.innerHTML = html;
    if(typeof closeSidebar === 'function') closeSidebar();
};

window.toggleVis = (id, val) => {
    const lang = window.currentLang;
    const confirmMsg = lang === 'ar' ? 'هل أنت متأكد من تغيير ظهور هذا القسم؟' : 'Are you sure you want to change this section Visibility?';
    if (!val) {
        if (!confirm(confirmMsg)) {
            showManageVisibility();
            return;
        }
    }
    sectionVisibility[id] = val;
    localStorage.setItem('sectionVisibility', JSON.stringify(sectionVisibility));
    if(typeof renderSidebar === 'function') renderSidebar();
};

window.resetToDefaults = () => {
    const lang = window.currentLang;
    if (confirm(lang === 'ar' ? 'تحذير شديد: سيتم حذف جميع البيانات والعودة للوضع الافتراضي. هل أنت متأكد؟' : 'CRITICAL WARNING: All data will be deleted and reset to defaults. Are you sure?')) {
        localStorage.clear();
        sessionStorage.clear();
        alert(lang === 'ar' ? 'تمت إعادة الضبط بنجاح' : 'Reset successful');
        location.reload();
    }
};

const showAutoBackupSettings = () => {
    const lang = window.currentLang;
    const t = translations[lang].owner.backupPanel;
    welcomeTitle.style.display = 'none';
    contentArea.classList.add('active');
    if (editFab) editFab.style.display = 'none';
    const autoEnabled = localStorage.getItem('autoBackup_enabled') === 'true';
    const backups = getAutoBackups();
    let html = `
        <h2>${t.title}</h2>
        <div style="background: white; padding: 25px; border-radius: 20px; box-shadow: 0 4px 15px rgba(0,0,0,0.05);">
            <div style="margin-bottom: 20px; display: flex; align-items: center; gap: 10px;">
                <input type="checkbox" id="enableAutoBackup" ${autoEnabled ? 'checked' : ''} style="width: 20px; height: 20px; cursor: pointer;">
                <label for="enableAutoBackup" style="font-weight: bold; cursor: pointer;">${t.enable}</label>
            </div>
            <hr style="margin: 20px 0; border: none; border-top: 1px solid #eee;">
            <h3>${t.available} (${backups.length})</h3>
            <div id="backupList" style="margin-top: 15px;">
    `;
    if (backups.length === 0) { html += `<p style="opacity: 0.7;">${t.noBackups}</p>`; }
    else {
        backups.forEach(k => {
            const date = k.replace('autoBackup_', '');
            html += `
                <div style="display: flex; justify-content: space-between; align-items: center; background: #f9f9f9; padding: 12px 15px; border-radius: 10px; margin-bottom: 10px;">
                    <span style="font-weight: 500;">📅 ${date}</span>
                    <button class="action-btn" style="padding: 5px 15px; font-size: 0.8rem;" onclick="restoreAuto('${k}')">${lang === 'ar' ? 'استعادة' : 'Restore'}</button>
                </div>
            `;
        });
        html += `
            <div style="margin-top: 25px; display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                <button class="action-btn" onclick="restoreAuto('${backups[0]}')" style="background: #2e7d32; color: white;">${t.restoreLatest}</button>
                <button class="action-btn" onclick="deleteAllAuto()" style="background: #c62828; color: white;">${t.deleteAll}</button>
            </div>
        `;
    }
    html += `</div></div>`;
    contentArea.innerHTML = html;
    if(typeof closeSidebar === 'function') closeSidebar();
    document.getElementById('enableAutoBackup').onchange = (e) => {
        localStorage.setItem('autoBackup_enabled', e.target.checked);
        if (e.target.checked) checkAutoBackup();
    };
};

window.restoreAuto = (key) => {
    const lang = window.currentLang;
    if (confirm(translations[lang].owner.backupPanel.confirmRestore)) {
        try {
            const data = JSON.parse(localStorage.getItem(key));
            if (data.agriculturalData) localStorage.setItem('agriculturalData', JSON.stringify(data.agriculturalData));
            if (data.farmers) localStorage.setItem('farmers', JSON.stringify(data.farmers));
            alert(lang === 'ar' ? 'تمت الاستعادة بنجاح' : 'Restored successfully');
            location.reload();
        } catch (err) { alert(lang === 'ar' ? 'خطأ' : 'Error'); }
    }
};

window.deleteAllAuto = () => {
    const lang = window.currentLang;
    if (confirm(lang === 'ar' ? 'هل أنت متأكد؟' : 'Are you sure?')) {
        getAutoBackups().forEach(k => localStorage.removeItem(k));
        showAutoBackupSettings();
    }
};

const getAutoBackups = () => {
    try {
        return Object.keys(localStorage).filter(k => k.startsWith('autoBackup_')).sort().reverse();
    } catch (err) { return []; }
};

const checkAutoBackup = () => {
    try {
        const isOwner = sessionStorage.getItem('isOwner') === 'true';
        if (!isOwner || localStorage.getItem('autoBackup_enabled') !== 'true') return;
        const last = parseInt(localStorage.getItem('autoBackup_lastTime') || '0');
        if (Date.now() - last >= 24 * 60 * 60 * 1000) triggerAutoBackup();
    } catch (err) {}
};

const triggerAutoBackup = () => {
    try {
        const key = `autoBackup_${new Date().toISOString().split('T')[0]}`;
        const snapshot = {
            agriculturalData: window.agriculturalData,
            farmers: JSON.parse(localStorage.getItem('farmers') || '[]'),
            consultations: JSON.parse(localStorage.getItem('consultations') || '[]')
        };
        localStorage.setItem(key, JSON.stringify(snapshot));
        localStorage.setItem('autoBackup_lastTime', Date.now().toString());
    } catch (err) {}
};

const showPlatformSettings = () => {
    const lang = window.currentLang;
    const t = translations[lang].owner;
    welcomeTitle.style.display = 'none';
    contentArea.classList.add('active');
    if (editFab) editFab.style.display = 'none';

    const color = localStorage.getItem('platformColor') || '#2e7d32';
    const name = localStorage.getItem('platformName') || (lang === 'ar' ? "جمعية الثمار بني حشيش النموذجية" : "Al-Thimar Bani Hushaysh Association");
    const logo = localStorage.getItem('platformLogo');

    contentArea.innerHTML = `
        <h2>${t.platformSettingsTitle}</h2>
        <div style="background: white; padding: 25px; border-radius: 20px; box-shadow: 0 4px 15px rgba(0,0,0,0.05);">
            <div style="margin-bottom: 25px;">
                <label style="display:block; font-weight:bold; margin-bottom:10px;">${t.platformColorLabel}</label>
                <input type="color" id="platformColorInput" value="${color}" style="width:100%; height:40px; cursor:pointer; border:1px solid #ddd; border-radius:5px;">
            </div>

            <div style="margin-bottom: 25px;">
                <label style="display:block; font-weight:bold; margin-bottom:10px;">${t.platformNameLabel}</label>
                <input type="text" id="platformNameInput" value="${name}" placeholder="${t.platformNameLabel}" style="width:100%; padding:12px; border:1px solid #ddd; border-radius:5px;">
            </div>

            <div style="margin-bottom: 25px;">
                <label style="display:block; font-weight:bold; margin-bottom:10px;">${t.platformLogoLabel}</label>
                <div style="display:flex; align-items:center; gap:15px; margin-bottom:10px;">
                    <button class="action-btn" onclick="document.getElementById('logoInput').click()">${lang === 'ar' ? 'رفع شعار' : 'Upload Logo'}</button>
                    ${logo ? `<button class="action-btn" onclick="removeLogo()" style="background:#c62828">${t.removeLogoBtn}</button>` : ''}
                    <input type="file" id="logoInput" style="display:none" accept="image/*" onchange="handleLogoUpload(event)">
                </div>
                <div id="logoPreview" style="margin-top:10px;">
                    ${logo ? `<img src="${logo}" style="max-height:80px; border:1px solid #eee; border-radius:5px; padding:5px;">` : `<span style="opacity:0.5; font-size:0.8rem">${lang === 'ar' ? 'لا يوجد شعار مخصص' : 'No custom logo'}</span>`}
                </div>
            </div>

            <hr style="margin:25px 0; border:none; border-top:1px solid #eee;">
            <button class="action-btn" onclick="resetIdentitySettings()" style="width:100%; background:#666">${t.resetSettingsBtn}</button>
        </div>
    `;

    if(typeof closeSidebar === 'function') closeSidebar();

    document.getElementById('platformColorInput').oninput = (e) => {
        localStorage.setItem('platformColor', e.target.value);
        if(typeof applyCustomizations === 'function') applyCustomizations();
    };

    document.getElementById('platformNameInput').oninput = (e) => {
        localStorage.setItem('platformName', e.target.value);
        if(typeof applyCustomizations === 'function') applyCustomizations();
    };
};

window.handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            const base64 = event.target.result;
            localStorage.setItem('platformLogo', base64);
            if(typeof applyCustomizations === 'function') applyCustomizations();
            showPlatformSettings(); // Refresh UI to show preview
        };
        reader.readAsDataURL(file);
    }
};

window.removeLogo = () => {
    localStorage.removeItem('platformLogo');
    if(typeof applyCustomizations === 'function') applyCustomizations();
    showPlatformSettings();
};

window.resetIdentitySettings = () => {
    const lang = window.currentLang;
    const t = translations[lang].owner;
    if (confirm(t.resetConfirm)) {
        localStorage.removeItem('platformColor');
        localStorage.removeItem('platformName');
        localStorage.removeItem('platformLogo');
        alert(lang === 'ar' ? 'تمت إعادة الضبط بنجاح' : 'Identity settings reset successfully');
        location.reload();
    }
};

const showFarmerMonitor = () => {
    const lang = window.currentLang;
    const t = translations[lang].owner;
    welcomeTitle.style.display = 'none';
    contentArea.classList.add('active');
    if (editFab) editFab.style.display = 'none';

    const loginData = JSON.parse(localStorage.getItem('farmerLogins') || '[]');
    const suspicious = JSON.parse(localStorage.getItem('suspiciousLogins') || '[]');
    
    // Stats
    const today = new Date().toLocaleDateString(lang === 'ar' ? 'ar-YE' : 'en-US');
    const loginsToday = loginData.filter(l => l.lastLogin.includes(today)).length;

    let html = `
        <h2>${t.farmerMonitorTitle}</h2>
        <div class="stats-container">
            <div class="stat-card"><h4>${lang === 'ar' ? 'مسجلون اليوم' : 'Logged today'}</h4><div class="stat-value">${loginsToday}</div></div>
            <div class="stat-card"><h4>${lang === 'ar' ? 'بأسمائهم الحقيقية' : 'With real names'}</h4><div class="stat-value">${loginData.length}</div></div>
        </div>

        <div style="background: white; padding: 20px; border-radius: 15px; margin-bottom: 30px; box-shadow: 0 2px 10px rgba(0,0,0,0.05); overflow-x: auto;">
            <table class="farmers-table">
                <thead>
                    <tr>
                        <th>${t.monitoringTable.name}</th>
                        <th>${t.monitoringTable.lastLogin}</th>
                        <th>${t.monitoringTable.counts}</th>
                        <th>${t.monitoringTable.status}</th>
                        <th>${t.monitoringTable.action}</th>
                    </tr>
                </thead>
                <tbody>
                    ${loginData.length === 0 ? `<tr><td colspan="5" style="text-align:center">${lang === 'ar' ? 'لا يوجد نشاط مسجل' : 'No activity recorded'}</td></tr>` : 
                        loginData.map(l => `
                            <tr>
                                <td>${l.name}</td>
                                <td>${l.lastLogin}</td>
                                <td>${l.loginCount}</td>
                                <td><span style="color:green">● ${lang === 'ar' ? 'نشط' : 'Active'}</span></td>
                                <td><button class="delete-farmer-btn" onclick="deleteTrackedFarmer('${l.name}')">${t.deleteBtn}</button></td>
                            </tr>
                        `).join('')
                    }
                </tbody>
            </table>
        </div>

        <h3>🚨 ${t.suspiciousTitle}</h3>
        <div style="background: #fff5f5; padding: 20px; border-radius: 15px; border: 1px solid #feb2b2;">
            ${suspicious.length === 0 ? `<p>${lang === 'ar' ? 'لا توجد محاولات مشبوهة' : 'No suspicious attempts'}</p>` : 
                suspicious.reverse().map(s => `
                    <div style="padding:10px; border-bottom:1px solid #fed7d7; font-size:0.9rem;">
                        <strong>🕒 ${s.timestamp}</strong> - ${lang === 'ar' ? 'محاولة دخول بدون اسم' : 'Entry attempt without name'}
                    </div>
                `).join('')
            }
        </div>
    `;

    contentArea.innerHTML = html;
    if(typeof closeSidebar === 'function') closeSidebar();
};

window.deleteTrackedFarmer = (name) => {
    const lang = window.currentLang;
    const confirmMsg = lang === 'ar' ? 'سيتم حذف هذا المزارع نهائيًا. هل أنت متأكد؟' : 'This farmer will be permanently deleted. Are you sure?';
    if (confirm(confirmMsg)) {
        // Remove from logins
        let logins = JSON.parse(localStorage.getItem('farmerLogins') || '[]');
        logins = logins.filter(l => l.name !== name);
        localStorage.setItem('farmerLogins', JSON.stringify(logins));

        // Remove from farmers list if exists
        let farmers = JSON.parse(localStorage.getItem('farmers') || '[]');
        farmers = farmers.filter(f => f.name !== name);
        localStorage.setItem('farmers', JSON.stringify(farmers));

        showFarmerMonitor();
        alert(lang === 'ar' ? 'تم حذف المزارع من كافة السجلات' : 'Farmer deleted from all records');
    }
};

window.exportAnalyticsCSV = () => {
    let csv = "Category,Value\nTotal Farmers," + JSON.parse(localStorage.getItem('farmers')||'[]',null).length;
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'analytics.csv'; a.click();
};

window.exportBackup = () => {
    const data = { agriculturalData: window.agriculturalData, farmers: JSON.parse(localStorage.getItem('farmers')||'[]') };
    const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'backup.json'; a.click();
};

window.importBackup = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const data = JSON.parse(event.target.result);
            if(data.agriculturalData) localStorage.setItem('agriculturalData', JSON.stringify(data.agriculturalData));
            location.reload();
        } catch(err) { alert('Error'); }
    };
    reader.readAsText(file);
};

// Initialize
checkAutoBackup();
checkAuth();
