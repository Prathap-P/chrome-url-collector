chrome.action.onClicked.addListener(() => {
  chrome.tabs.query({}, function(tabs) {
    const urls = tabs.map(tab => tab.url);
    console.log(urls.join('\n')); // Outputs the URLs to the console
  });
});