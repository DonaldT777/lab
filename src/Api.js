export const fetchWikiData = () => {
  const url = "https://en.wikipedia.org/w/api.php?action=opensearch&search=React&format=json&origin=*&limit=1";
  return fetch(url)
    .then(res => res.json())
    .catch(err => {
      console.error("API Fetch Error", err);
      return null;
    });
};