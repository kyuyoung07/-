//추가사항-필터
const imageList = document.querySelector(".image-list")
const btns = document.querySelectorAll(".view-options button")
const imageListItems = document.querySelectorAll(".image-list li");
const active = "active";
const listView = "list-view";
const gridView = "grid-view";
const dNone = "d-none";

//버튼을 클릭하면 그 버튼에 active가 들어온다
for (const btn of btns) {
  btn.addEventListener("click", function () {

    //클릭된 버튼의 부모
    const parent = this.parentElement;

    //버튼을 클릭하면  버튼의 부모요소(ul) 밑에 있는 active를  제거하고,
    document.querySelector(".view-options .active").classList.remove(active);

    //클릭된 부모(li)한테만 active 넣어준다
    parent.classList.add(active);


    // li .show-list 가 있으면 형제의 형제(.zoom)을 보이지 않게하고이미지는 그리드뷰가 아닌 리스트 뷰로 보여준다
    if (parent.classList.contains('show-list')) {
      parent.previousElementSibling.previousElementSibling.classList.add(dNone);
      imageList.classList.remove(gridView);
      imageList.classList.add(listView);

      // li .show-list 가 없으면 show-grid 버튼이 선택된 상황.. 형제(.zoom)를 보이지 않게하고 이미지는 리스트뷰가 아닌 그리드뷰로 보여준다
    } else {
      parent.previousElementSibling.classList.remove(dNone);
      imageList.classList.remove(listView);
      imageList.classList.add(gridView);
    }


  });
}

/* 리스트 너비 조절 range */
const rangeInput = document.querySelector('input[type ="range"]');
//인풋의 내용이 바뀌면
rangeInput.addEventListener("input", function () {
  //  할일-css root의 속성을 바꿈
  // document 자체 html자체를 선택(html 태그) 의 태그를 선택하는 것이 documentElement 그 스타일중에 setProperty --minRangeValue바뀐값을 지정
  // 인풋을 가져오는 것은 
  // this.value
  document.documentElement.style.setProperty
    ("--minRangeValue", `${this.value}px`);
});

/* 검색 키워드로 필터 적용 */
//캡션의 첫번째줄 변수
const captions = document.querySelectorAll('.image-list figcaption p:first-child');

//키워드 검색시 새로운 배열
const myArray = [];
//검색했을때 nth-child 순번이 필요함
let counter = 1;
// 캡션의 요소 하나하를 반복 캡션의 내용을 가져와서 myArray에 넣어줌
for (const caption of captions) {
  myArray.push({
    id: counter++,
    text: caption.textContent
  });
}
const searchInput = document.querySelector('input[type="search"]');
const photosCounter = document.querySelector('.toolbar .counter span');

//키를 입력하고 손을 땠을때(keyup) 개를 가지고 와서 배열을 넣어주라는 함수keyupHandler
//keydown 키를 눌렀을때 꾹 누루고 있어도 한번만 작동, key/press 눌렀을때 꾹누루고 있으면 계속 작성됨
searchInput.addEventListener("keyup", keyupHandler);

function keyupHandler() {
  //key를 떼는 순간 모두 안보여야함

  for (const item of imageListItems) {
    item.classList.add(dNone);
  }
  //키를 작성한 내용
  const keywords = this.value;

  const filterArray = myArray.filter(el => el.text.toLowerCase().includes(keywords.toLowerCase()));

  if (filterArray.length > 0) {
    for (const el of filterArray) {
      document.querySelector(`.image-list li:nth-child(${el.id})`).classList.remove(dNone);
    }
  }

  photosCounter.textContent = filterArray.length
}