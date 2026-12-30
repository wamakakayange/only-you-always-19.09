// =========================================
// FUNCTION TO REVEAL SECTIONS
// =========================================

function revealSection(buttonId, sectionId) {
    const button = document.getElementById(buttonId);
    const section = document.getElementById(sectionId);

    if (!button || !section) return;

    button.addEventListener("click", function () {
        section.hidden = false;
        section.style.display = "block";

        section.classList.remove("chapter-reveal");

        void section.offsetWidth;

        section.classList.add("chapter-reveal");

        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
}


// =========================================
// OPEN APOLOGY
// =========================================

revealSection("beginButton", "apology");


// SHOW LOVE LETTER SECTION

revealSection("showLetter", "letterSection");


// =========================================
// OPEN ENVELOPE
// =========================================

const envelope = document.getElementById("envelope");
const openLetter = document.getElementById("openLetter");
const loveLetter = document.getElementById("loveLetter");

let letterOpening = false;

function revealLoveLetter() {

    if (!envelope || !loveLetter || !loveLetter.hidden || letterOpening) {
        return;
    }

    letterOpening = true;

    envelope.classList.add("open");

    setTimeout(function () {

        loveLetter.hidden = false;

        if (openLetter) {
            openLetter.hidden = true;
        }

        loveLetter.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 800);

}

if (envelope) {
    envelope.addEventListener("click", revealLoveLetter);
}

if (openLetter) {
    openLetter.addEventListener("click", revealLoveLetter);
}


// =========================================
// SHOW WHY I LOVE YOU
// =========================================

revealSection("showReasons", "reasonsSection");


// FLIP THE LOVE CARDS

const flipCards = document.querySelectorAll(".flip-card");

flipCards.forEach(function (card) {

    card.setAttribute("aria-pressed", "false");

    card.addEventListener("click", function () {

        const isFlipped = card.classList.toggle("flipped");

        card.setAttribute(
            "aria-pressed",
            String(isFlipped)
        );

    });

});


// =========================================
// SHOW MY PROMISES
// =========================================

revealSection("showPromises", "promisesSection");


// SHOW MY APPRECIATION

revealSection(
    "showAppreciation",
    "appreciationSection"
);


// SHOW OUR BEAUTIFUL MEMORIES

revealSection(
    "showMemories",
    "memoriesSection"
);


// OPEN MUSIC SECTION FROM MEMORIES

revealSection("showMusic", "musicSection");


// =========================================
// PHASE 8: SONGS THAT REMIND ME OF US
// =========================================

const songs = [

    {
        audio: document.getElementById("song1"),
        vinyl: document.getElementById("vinyl1"),
        button: document.querySelector('[data-song="1"]')
    },

    {
        audio: document.getElementById("song2"),
        vinyl: document.getElementById("vinyl2"),
        button: document.querySelector('[data-song="2"]')
    }

];

function stopSong(song) {

    if (!song.audio) return;

    song.audio.pause();

    if (song.vinyl) {
        song.vinyl.classList.remove("playing");
    }

    if (song.button) {
        song.button.textContent = "▶ Play song";
    }

}

songs.forEach(function (song) {

    if (!song.audio || !song.button) return;

    song.button.addEventListener("click", async function () {

        if (song.audio.paused) {

            songs.forEach(function (otherSong) {

                if (otherSong !== song) {
                    stopSong(otherSong);
                }

            });

            try {

                await song.audio.play();

                if (song.vinyl) {
                    song.vinyl.classList.add("playing");
                }

                song.button.textContent = "❚❚ Pause song";

            } catch (error) {

                song.button.textContent = "Song unavailable ♡";

            }

        } else {

            stopSong(song);

        }

    });

    song.audio.addEventListener("ended", function () {
        stopSong(song);
    });

});


// =========================================
// PHASE 9: CHRIST CORNER
// =========================================

const showFaith = document.getElementById("showFaith");

const faithSection = document.getElementById("faithSection");

if (showFaith && faithSection) {

    showFaith.addEventListener("click", function () {

        songs.forEach(stopSong);

        faithSection.hidden = false;
        faithSection.style.display = "block";

        faithSection.classList.remove("chapter-reveal");

void faithSection.offsetWidth;

faithSection.classList.add("chapter-reveal");

        faithSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

}


// =========================================
// PHASE 10: OUR NEW YEAR TOGETHER
// =========================================

revealSection("showNewYear", "newYearSection");


// =========================================
// FINAL CHAPTER: STILL YOU
// =========================================

revealSection("showFinal", "finalSection");

/* RESTART THE WEBSITE */

const restartButton = document.getElementById("restartButton");

if (restartButton) {
    restartButton.addEventListener("click", function () {
        window.location.reload();
    });
}