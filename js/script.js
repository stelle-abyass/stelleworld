document.addEventListener("DOMContentLoaded", () => {
    const storyListContainer = document.querySelector(".story-list");
    const mainContent = document.querySelector(".container");

    function showStoryList() {
        mainContent.innerHTML = `
            <h1>Selamat Datang di Kumpulan Ceritaku</h1>
            <p>Ini adalah tempat di mana kamu bisa membaca semua cerita yang aku tulis.</p>
            <h2>Daftar Cerita</h2>
            <div class="story-list"></div>
        `;
        const storyList = document.querySelector(".story-list");
        stories.forEach(story => {
            const storyCard = document.createElement("div");
            storyCard.classList.add("story-card");
            storyCard.innerHTML = `
                <a href="#" data-story-id="${story.id}">
                    <img src="${story.cover}" alt="Sampul ${story.title}">
                    <h3>${story.title}</h3>
                </a>
                <p>${story.synopsis.substring(0, 100)}...</p>
            `;
            storyCard.querySelector("a").addEventListener("click", (event) => {
                event.preventDefault();
                showStoryDetails(story.id);
            });
            storyList.appendChild(storyCard);
        });
    }

    function showStoryDetails(storyId) {
        const story = stories.find(s => s.id === storyId);
        if (story) {
            mainContent.innerHTML = `
                <div class="story-content">
                    <a href="#" class="back-button">
                        <i class="fas fa-arrow-left"></i> Back
                    </a>
                    <h1>${story.title}</h1>
                    <img src="${story.cover}" alt="Ilustrasi ${story.title}">
                    <h3>Sinopsis</h3>
                    <p>${story.synopsis}</p>
                    <h3>Main Character</h3>
                    <p>${story.mainCharacter}</p>
                    <h3>Daftar Bab</h3>
                    <ul>
                        ${story.chapters.map(chapter => `<li><a href="#">${chapter.title}</a></li>`).join("")}
                    </ul>
                </div>
            `;
            mainContent.querySelector(".back-button").addEventListener("click", (event) => {
                event.preventDefault();
                showStoryList();
            });
        }
    }

    showStoryList();
});
