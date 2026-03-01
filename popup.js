document.getElementById('collectUrls').addEventListener('click', function() {
  chrome.tabs.query({}, function(tabs) {
    const urls = tabs.map(tab => tab.url);
    document.getElementById('urls').textContent = urls.join('\n');
  });
});