// const API_KEY = "55492613-17c5829e44cc15f695cf7b6b1";
// const URL = "https://pixabay.com/api/";
// let query = "cat";
// const type = "horizontal";
// let page = 1;
// let per_page = 9;


// function getImages(){
// fetch(`${URL}?key=${API_KEY}&image_type=${type}&page=${page}&per_page=${per_page}`)
// .then(res => res.json());
// }

// getImages().then(res => console.log(res,hits))


// function createImagesItem(array){
//     const 
//     const item = array.map(({largeImageUrl, name})=>{
//         <li class="item">
//     <img src="" alt="">
// </li>
//     }).json("")
// }




const API_KEY = "38625269-e94cc3b88596f307f4c7cd69d";
const URL = "https://pixabay.com/api/";
let query = "cat";
const type = "horizontal";
let page = 1;
let per_page = 5;

const listRef = document.querySelector(".list");
const loadMoreBtn = document.querySelector(".btn")


function getImages() {
  return fetch(
    `${URL}?key=${API_KEY}&q=${query}&mage_type=${type}&page=${page}&per_page=${per_page}`,
  ).then((res) => res.json());
}

getImages().then((res) => createImagesItems(res.hits));

function createImagesItems(array) {
  const item = array
    .map(({ largeImageURL, name }) => {
      return `<li class="item">
    <img src="${largeImageURL}" alt="${name}">
</li>`;
    })
    .join("");

//   listRef.innerHTML = item;
listRef.insertAdjacentHTML("beforeend", item)
}

loadMoreBtn.addEventListener("click",()=>{
    page +=1
    getImages().then((res)=>{
        const totalPages = Math.ceil(res.totalHits / per_page)

        console.log(totalPages);
        console.log();
        
        if(page >= totalPages){
            loadMoreBtn.style.display = "none"
            return
        }
        

createImagesItems(res.hits)
    })
})