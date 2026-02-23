// Search functionality
let currentContent = null;

function initSearch() {
    const searchInput = document.getElementById('search-input');
    
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        
        if (query.length < 2) {
            if (currentContent) {
                displayContent(currentContent);
            }
            return;
        }
        
        performSearch(query);
    });
}

function performSearch(query) {
    if (!currentContent) return;
    
    const contentArea = document.getElementById('content-area');
    let html = currentContent.html;
    
    // Remove previous highlights
    html = html.replace(/<span class="search-highlight">(.*?)<\/span>/gi, '$1');
    
    // Add new highlights
    const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
    html = html.replace(regex, '<span class="search-highlight">$1</span>');
    
    contentArea.innerHTML = html;
}

function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function displayContent(content) {
    currentContent = content;
    const contentArea = document.getElementById('content-area');
    contentArea.innerHTML = content.html;
    document.getElementById('search-input').value = '';
}
