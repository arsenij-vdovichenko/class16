// 6fc3f98711994e61b799d37e9ee074ca
const listRef = document.querySelector(".list")
const btnRef = document.querySelector(".btn")

let pageSize = 9;
let page = 1;



function getNews(){
    return fetch(`https://pixabay.com/api/?key=55492613-17c5829e44cc15f695cf7b6b1&page=${page}&per_page=${pageSize}&editors_choice=true`).then((res)=> res.json())
}


getNews().then((res)=>{
    createNewsItems(res.hits)
    
})

function createNewsItems(array){
    const item =array.map(({largeImageURL,tags})=>{
        
        
        return `<li class="item">
        <img src="${largeImageURL}" alt="${tags}">
</li>`
    }).join("")
    listRef.insertAdjacentHTML("beforeend", item)
}



btnRef.addEventListener("click",()=>{
    page +=1
    getNews().then((res)=>{
    createNewsItems(res.hits)
    
})
})

