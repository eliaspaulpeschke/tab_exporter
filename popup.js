const tabs = await chrome.tabs.query({});
const groups = await chrome.tabGroups.query({});
const template = document.getElementById("li_template");
const tablists = {};

for (const tab of tabs) {
  var tgp = null;
  if (tab.groupId > 0){
      tgp = await chrome.tabGroups.get(tab.groupId);
  }
  const content = { "title": tab.title.split("-")[0].trim(), "url": tab.url};
  const groupname = tgp === null ? "no_group" : tgp.title; 
  if (tablists[groupname] === undefined) {
    tablists[groupname] = [content];
  } else {
    tablists[groupname].push(content);
  }
}

const myBlob = new Blob([JSON.stringify(tablists, null, 4)]);

const myUrl = URL.createObjectURL(myBlob, {type: "text/json"});

const button = document.querySelector("button");
button.addEventListener("click", async () => {
    window.open(myUrl);
});

