"use strict";
async function getQuote() {
    const quoteEl = document.getElementById("quote");
    const authorEl = document.getElementById("author");
    const button = document.getElementById("btn");
    const originalText = button.textContent;
    try {
        button.disabled = true;
        button.textContent = "Loading...";
        const res = await fetch("https://dummyjson.com/quotes/random");
        if (!res.ok)
            throw new Error(`HTTP error: ${res.status}`);
        const data = await res.json();
        quoteEl.textContent = `"${data.quote}"`;
        authorEl.textContent = `— ${data.author}`;
    }
    catch (error) {
        quoteEl.textContent = "Could not load quote";
        authorEl.textContent = "";
    }
    finally {
        button.disabled = false;
        button.textContent = originalText;
    }
}
let quoteButton = document.getElementById("btn");
quoteButton.addEventListener("click", getQuote);
