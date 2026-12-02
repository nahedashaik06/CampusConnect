
// Get HTML elements
const searchInput = document.getElementById("searchInput");
const eventCards = document.querySelectorAll(".event-card");
const noResults = document.getElementById("noResults");

// Selected category
let selectedCategory = "all";

// Search and category filtering
function updateEvents() {
    const searchText = searchInput.value.toLowerCase();

    let visibleCount = 0;

    eventCards.forEach(function(card) {

        const matchesSearch = card.textContent
            .toLowerCase()
            .includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            card.classList.contains(selectedCategory);

        if (matchesSearch && matchesCategory) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    // Show or hide no-results message
    noResults.style.display =
        visibleCount === 0 ? "block" : "none";
}

// Search functionality
searchInput.addEventListener("input", updateEvents);

// Category filter functionality
function filterEvents(category) {
    selectedCategory = category;
    updateEvents();
}

// Register event functionality
function registerEvent(button) {

    const eventCard = button.closest(".event-card");
    const eventName = eventCard.querySelector("h3").textContent;

    alert("You have successfully registered for " + eventName + "!");
}

// View event details
function showDetails(button) {

    const card = button.closest(".event-card");

    const name = card.querySelector("h3").textContent;
    const details = card.querySelectorAll("p");

    alert(
        name + "\n" +
        details[0].textContent + "\n" +
        details[1].textContent + "\n" +
        details[2].textContent
    );
}
