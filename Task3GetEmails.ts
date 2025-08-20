// ожидаемый тип комментария
type PostComment = {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
};

const getData = <T>(url: string): Promise<T[]> => {
  return fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }
      return response.json();
    })
    .catch(error => {
      console.error('Ошибка при получении данных:', error);
      throw error;
    });
};

const COMMENTS_URL = 'https://jsonplaceholder.typicode.com/comments';

getData<PostComment>(COMMENTS_URL)
  .then(comments => {
    comments.forEach(comment => {
      console.log(`ID: ${comment.id}, Email: ${comment.email}`);
    });
  })
  .catch(error => {
    console.error('Не удалось обработать данные:', error);
  });
