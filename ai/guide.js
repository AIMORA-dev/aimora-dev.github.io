"use strict";
const byId = id => document.getElementById(id);
function updateCommands() {
    const client = byId("client").value;
    const python = byId("system").value;
    const folder = client === "codex" ? ".agents" : ".claude";
    byId("install-command").textContent = python + " AIMORASkills/tools/install.py " + client;
    const cases = python + " " + folder + "/skills/aimora-cases/scripts/cases.py ";
    byId("test-command").textContent = cases + "find 0007";
    byId("inspect-command").textContent = cases + "inspect classic_case0007_capacitor_bank_recovery_voltage --channel switch_voltage_switch_fixed_3_pu";
}
document.querySelector(".selectors").hidden = false;
for (const control of document.querySelectorAll(".selectors select")) {
    control.addEventListener("change", updateCommands);
}
updateCommands();
for (const sample of document.querySelectorAll(".sample")) {
    const source = sample.firstElementChild;
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Copy";
    button.setAttribute("aria-live","polite");
    button.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(source.textContent);
            button.textContent = "Copied";
        } catch {
            window.getSelection().selectAllChildren(source);
            button.textContent = "Selected";
        }
        setTimeout(() => {button.textContent = "Copy";}, 2200);
    });
    sample.append(button);
}
const links = document.querySelectorAll(".guide aside a");
function markSection() {
    let active;
    for (const link of links) {
        if (byId(link.hash.slice(1)).getBoundingClientRect().top <= 90) active = link;
        link.removeAttribute("aria-current");
    }
    if (active) active.setAttribute("aria-current","location");
}
window.addEventListener("scroll",markSection,{passive:true});
markSection();
