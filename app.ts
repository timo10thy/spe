interface Quote {
    quote: string;
    author: string;
}
  
  async function getQuote(): Promise<void> {
    const quoteEl = document.getElementById("quote") as HTMLParagraphElement;
    const authorEl = document.getElementById("author") as HTMLParagraphElement;
    const button = document.getElementById("btn") as HTMLButtonElement;
  
    const originalText = button.textContent;
  
    try {
      button.disabled = true;
      button.textContent = "Loading...";
  
      const res = await fetch("https://dummyjson.com/quotes/random");
  
      if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
  
      const data: Quote = await res.json();
  
      quoteEl.textContent = `"${data.quote}"`;
      authorEl.textContent = `— ${data.author}`;
    } catch (error) {
      quoteEl.textContent = "Could not load quote";
      authorEl.textContent = "";
    } finally {
      button.disabled = false;
      button.textContent = originalText;
    }
  }
  
  let quoteButton = document.getElementById("btn") as HTMLButtonElement;
  quoteButton.addEventListener("click", getQuote);