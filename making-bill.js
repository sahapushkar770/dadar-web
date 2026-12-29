// ===========================
// SAHA ENTERPRISE MAKING BILL
// ===========================

let parties = JSON.parse(localStorage.getItem("parties")) || [];

// Makes stored text safe to place inside innerHTML
function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, c =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// ===========================
// PAGE LOAD
// ===========================

window.onload = function () {

    displayParties();

    document
        .getElementById("search")
        .addEventListener("keyup", searchParty);

};

// ===========================
// DISPLAY PARTIES
// ===========================

function displayParties() {

    const partyList = document.getElementById("partyList");

    partyList.innerHTML = "";

    if (parties.length === 0) {

        partyList.innerHTML = `
            <div class="empty-message">
                No Parties Found
            </div>
        `;

        return;

    }


    parties.forEach((party,index)=>{


        let firstLetter =
        party.name.charAt(0).toUpperCase();


        partyList.innerHTML += `


        <div class="party-card"
             onclick="selectParty(${index})">


            <div class="avatar">
                ${esc(firstLetter)}
            </div>


            <div class="party-info">

                <h3>
                    ${esc(party.name)}
                </h3>

                <span class="party-area">
                    <i class="fa-solid fa-location-dot"></i>
                    ${esc(party.area || "No Area")}
                </span>

            </div>


        </div>


        `;


    });


}

// ===========================
// SEARCH PARTY
// ===========================

function searchParty() {

    let value = document
        .getElementById("search")
        .value
        .toLowerCase();

    let cards = document.querySelectorAll(".party-card");

    cards.forEach(card => {

        let text = card.innerText.toLowerCase();

        card.style.display = text.includes(value)
            ? "flex"
            : "none";

    });

}

// ===========================
// SELECT PARTY
// ===========================

function selectParty(index) {

    // Save selected party
    localStorage.setItem(
        "selectedParty",
        JSON.stringify(parties[index])
    );

    // Open product billing page
    window.location.href = "bill-products.html";

}