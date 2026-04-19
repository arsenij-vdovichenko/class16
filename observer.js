// 6fc3f98711994e61b799d37e9ee074ca
const listRef = document.querySelector(".list")

let pageSize = 18;
let page = 1;

function getNews(){
    return fetch(`https://newsapi.org/v2/everything?q=apple&from=2026-04-18&to=2026-04-18&sortBy=popularity&apiKey=6fc3f98711994e61b799d37e9ee074ca&pageSize=${pageSize}&page=${page}`).then((res)=> res.json())
}

getNews().then((res)=>{
    createNewsItems(res.articles)
    console.log(res.articles);
    
})

function createNewsItems(array){
    const item =array.map(({author,title,description, content, publishedAt, urlToImages})=>{
        console.log(urlToImages);
        
        return `<li class="item">
    <h2>${title}</h2>
    <p>${author}</p>
    <p>${content}</p>
    <p>${description}</p>
    <img src="${publishedAt}" alt="${urlToImages}">
</li>`
    }).join("")
    listRef.insertAdjacentHTML("beforeend", item)
}