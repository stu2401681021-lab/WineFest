document.addEventListener("DOMContentLoaded", () => {
    const locationListEl = document.getElementById("location-list");
    const locationDetailEl = document.getElementById("location-detail");
    const participantGridEl = document.getElementById("participant-grid");
    const emptyStateEl = document.getElementById("empty-state");

    const searchInputEl = document.getElementById("search-input");
    const categoryFilterEl = document.getElementById("category-filter");
    const clearFiltersBtn = document.getElementById("clear-filters");
    const emptyClearBtn = document.getElementById("empty-clear");

    const voteSelectEl = document.getElementById("vote-select");
    const voteButtonEl = document.getElementById("vote-button");
    const voteMessageEl = document.getElementById("vote-message");
    const removeVoteBtn = document.getElementById("remove-vote");

    if (
        typeof festivalLocations === "undefined" ||
        typeof participantsData === "undefined" ||
        !Array.isArray(festivalLocations) ||
        !Array.isArray(participantsData)
    ) {
        console.error("Липсват данните от data.js.");
        return;
    }

    if (
        !participantGridEl ||
        !searchInputEl ||
        !categoryFilterEl ||
        !locationListEl ||
        !locationDetailEl ||
        !emptyStateEl ||
        !clearFiltersBtn ||
        !emptyClearBtn ||
        !voteSelectEl ||
        !voteButtonEl ||
        !voteMessageEl
    ) {
        console.error("Някои елементи от HTML не са намерени.");
        return;
    }

    const VOTE_KEY = "festival_user_vote_2026";
    let userVotedId = null;

    try {
        const savedVote = localStorage.getItem(VOTE_KEY);

        if (savedVote !== null) {
            const parsedVote = Number(savedVote);

            if (participantsData.some(p => p.id === parsedVote)) {
                userVotedId = parsedVote;
            } else {
                localStorage.removeItem(VOTE_KEY);
            }
        }
    } catch (error) {
        console.warn("Локалното съхранение не е достъпно.", error);
    }

    if (removeVoteBtn) {
        removeVoteBtn.hidden = true;
    }

    const markers = {};
    let map = null;

    if (typeof L !== "undefined" && document.getElementById("map")) {
        map = L.map("map").setView([42.1488, 24.7526], 16);

        L.tileLayer(
            "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
            {
                attribution: "Tiles &copy; Esri &mdash; Старинен Пловдив",
                maxZoom: 19
            }
        ).addTo(map);
    } else {
        console.error("Leaflet не е зареден. Картата няма да се покаже.");
    }

    function selectLocation(locId) {
        const loc = festivalLocations.find(item => item.id === locId);
        if (!loc) return;

        document.querySelectorAll(".location-item").forEach(btn => {
            btn.classList.toggle("active", btn.dataset.id === locId);
        });

        if (map && loc.coords) {
            map.flyTo(loc.coords, 17, { duration: 0.6 });
            if (markers[locId]) {
                markers[locId].openPopup();
            }
        }

        const exhibitors = participantsData.filter(p => p.locationId === locId);

        let exhibitorsHtml = "";
        if (exhibitors.length > 0) {
            exhibitorsHtml = `
                <ul>
                    ${exhibitors.map(e => `
                        <li>
                            <strong>${e.name}</strong>
                            <span>(${e.category})</span>
                        </li>
                    `).join("")}
                </ul>
            `;
        } else {
            exhibitorsHtml = `<p>Няма регистрирани изложители за тази точка.</p>`;
        }

        locationDetailEl.innerHTML = `
            <h3>${loc.name}</h3>
            <p>${loc.description}</p>
            <div class="detail-exhibitors">
                <strong>Изложители в обекта (${exhibitors.length}):</strong>
                ${exhibitorsHtml}
            </div>
        `;
    }

    festivalLocations.forEach(loc => {
        if (map && Array.isArray(loc.coords)) {
            const marker = L.marker(loc.coords).addTo(map);

            marker.bindPopup(`
                <strong>${loc.name}</strong>
                <br>
                <small>${loc.address}</small>
            `);

            marker.on("click", () => selectLocation(loc.id));
            markers[loc.id] = marker;
        }

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "location-item";
        btn.dataset.id = loc.id;

        btn.innerHTML = `
            <strong>${loc.name}</strong>
            <span>${loc.address}</span>
        `;

        btn.addEventListener("click", () => selectLocation(loc.id));
        locationListEl.appendChild(btn);
    });

    if (festivalLocations.length > 0) {
        selectLocation(festivalLocations[0].id);
    }

    function renderParticipants() {
        const query = searchInputEl.value.trim().toLowerCase();
        const selectedCategory = categoryFilterEl.value;

        const filtered = participantsData.filter(item => {
            const matchesCategory =
                selectedCategory === "all" || item.category === selectedCategory;

            const matchesQuery =
                item.name.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query) ||
                item.locationName.toLowerCase().includes(query);

            return matchesCategory && matchesQuery;
        });

        participantGridEl.innerHTML = "";

        if (filtered.length === 0) {
            participantGridEl.hidden = true;
            emptyStateEl.hidden = false;
            return;
        }

        participantGridEl.hidden = false;
        emptyStateEl.hidden = true;

        const fallbackImg = "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80";

        filtered.forEach(item => {
            const isVoted = item.id === userVotedId;
            const displayVotes = isVoted ? 1 : 0;
            const voteLabel = displayVotes === 1 ? "1 глас" : `${displayVotes} гласа`;

            const card = document.createElement("article");
            card.className = `participant-card ${isVoted ? "voted-card" : ""}`;

            const links = [
                ["website", "Уебсайт"],
                ["facebook", "Facebook"],
                ["instagram", "Instagram"],
                ["youtube", "YouTube"]
            ];

            const linksHtml = links
                .filter(([key]) => item[key])
                .map(([key, label]) => `
                    <a href="${item[key]}"
                       target="_blank"
                       rel="noopener noreferrer">
                       ${label} ↗
                    </a>
                `)
                .join("");

            const imgSrc = item.image && item.image.trim() !== "" ? item.image : fallbackImg;

            const imageHtml = `
                <div style="width: 100%; height: 200px; overflow: hidden; border-radius: 12px; margin-bottom: 16px; background: #fff;">
                    <img src="${imgSrc}"
                         alt="${item.name}"
                         class="participant-img"
                         onerror="this.src='${fallbackImg}'"
                         style="width: 100%; height: 100%; object-fit: cover; object-position: center; display: block;">
                </div>
            `;

            card.innerHTML = `
                <div>
                    ${imageHtml}

                    <div class="card-top">
                        <span class="category-tag">${item.category}</span>
                        <span class="votes-badge">♥ ${voteLabel}</span>
                    </div>

                    <h3>${item.name}</h3>
                    <p>${item.description}</p>

                    ${linksHtml ? `
                        <div class="participant-links">
                            ${linksHtml}
                        </div>
                    ` : ""}
                </div>

                <span class="location">📍 ${item.locationName}</span>
            `;

            participantGridEl.appendChild(card);
        });
    }

    function resetFilters() {
        searchInputEl.value = "";
        categoryFilterEl.value = "all";
        renderParticipants();
        searchInputEl.focus();
    }

    searchInputEl.addEventListener("input", renderParticipants);
    categoryFilterEl.addEventListener("change", renderParticipants);
    clearFiltersBtn.addEventListener("click", resetFilters);
    emptyClearBtn.addEventListener("click", resetFilters);

    function initVoting() {
        participantsData.forEach(item => {
            const option = document.createElement("option");
            option.value = item.id;
            option.textContent = `${item.name} (${item.locationName})`;
            voteSelectEl.appendChild(option);
        });

        updateVoteUI();
    }

    function updateVoteUI() {
        if (userVotedId !== null) {
            const chosen = participantsData.find(p => p.id === userVotedId);

            if (chosen) {
                voteSelectEl.value = chosen.id;
                voteSelectEl.disabled = true;
                voteButtonEl.disabled = true;
                voteButtonEl.textContent = "Гласът е отчетен ✓";
                voteButtonEl.style.opacity = "0.75";
                voteButtonEl.style.cursor = "not-allowed";
                voteMessageEl.textContent = `✓ Благодарим! Вие вече гласувахте за: ${chosen.name}.`;
            }
        } else {
            voteSelectEl.disabled = false;
            voteButtonEl.disabled = false;
            voteButtonEl.textContent = "Запази моя глас ♥";
            voteButtonEl.style.opacity = "1";
            voteButtonEl.style.cursor = "pointer";
            voteMessageEl.textContent = "Всеки посетител може да гласува само един път.";
        }

        renderParticipants();
    }

    voteButtonEl.addEventListener("click", () => {
        if (userVotedId !== null) return;

        const selectedId = Number(voteSelectEl.value);

        if (!selectedId) {
            voteMessageEl.textContent = "⚠ Моля, първо изберете любим участник от списъка.";
            return;
        }

        const chosen = participantsData.find(p => p.id === selectedId);
        if (!chosen) return;

        try {
            localStorage.setItem(VOTE_KEY, String(selectedId));
        } catch (error) {
            voteMessageEl.textContent = "Неуспешно запазване на гласа. Проверете настройките на браузъра.";
            return;
        }

        userVotedId = selectedId;
        updateVoteUI();
    });

    initVoting();
});