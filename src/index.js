
// data
const todoItem = ['vanila-js로 SSR만들기', '다음은 SSG 만들기', '다음은 React로 만들기', 'MVVM이 왜 SSR이랑 연관있는데??']

// 비즈니스 로직 추가 ( Model - 데이터를 관리하는 로직 )
const addItem = (item) => todoItem.push(item);
const deleteItem = (index) => {todoItem.splice(index, 1)};
const updateItem = (index, item) => {todoItem[index] = item};
const itemCount = () => todoItem.length;
const fetchItemInPage =  (page, size = 5) => {
  const start = page * size;
  const end = start + size;
  return todoItem.slice(start, end);
}

// components
const TodoItem = (item) => {
  return `<li>${item}</li>`;
}

const TodoList = (todoItem) => `
  <ul>
    ${todoItem.map((item) => TodoItem(item)).join('')}
  </ul>
`;

// 브라우저 코드
const $app = document.querySelector('#root');
$app.innerHTML = TodoList(todoItem);