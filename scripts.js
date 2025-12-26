let myLeads = [];
let oldLeads = [];
const inputEl = document.getElementById("input-el");
const inputBtn = document.getElementById("input-btn");
const ulEl = document.getElementById("ul-el");
const deleteBtn = document.getElementById("delete-btn");
const tabBtn = document.getElementById("tab-btn");
const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"));


// Turn string into an array
// myLeads = JSON.parse(myLeads);
// Add to array
// myLeads.push("www.coollead.com")
// Turn array into a string
// myLeads = JSON.stringify(myLeads);


// Check local storage for values and run renderLeads() if true
if (leadsFromLocalStorage) {
    myLeads = leadsFromLocalStorage;
    render(myLeads);
};

tabBtn.addEventListener("click", function() {
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        myLeads.push(tabs[0].url)
        localStorage.setItem("myLeads", JSON.stringify(myLeads))
        render(myLeads)
    })
})

function render(leads) {
    let listItems = "";
    for (let i = 0; i < leads.length; i++) {
    // listItems += "<li>" + "<a href='" + leads[i] + "' target='_blank'>" + leads[i] + "</a>" + "</li>"
        listItems += `
            <li>
                <a href='${leads[i]}' target='_blank'> 
                    ${leads[i]}
                </a>
            </li>
        `
    };      
    ulEl.innerHTML = listItems;
};

deleteBtn.addEventListener("dblclick", function () {
    localStorage.clear();
    myLeads = [];
    render(myLeads); // will be empty because myLeads is empty
});

inputBtn.addEventListener("click", function () {
    myLeads.push(inputEl.value);
    inputEl.value = "";
    localStorage.setItem("myLeads", JSON.stringify(myLeads));
    render(myLeads);
});

// Another way to write the above code, but not as easy to understand:
// 1. create element
// 2. set text content
// 3. append to ul
// for (let i = 0; i < myLeads.length; i++) {
//    const li = document.createElement("li")
//    li.textContent = myLeads[i]
//    ulEl.append(li)
// }