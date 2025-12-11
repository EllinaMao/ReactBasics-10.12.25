# React + Vite

code writen on react + vite. 
if project didnt opening - download packages with
npm i

if nmp run dev cant find folder - check with ls or dir folder and with cd chage on project folder

## main task

Создайте компонент ColorChanger, который позволяет пользователю выбирать цвет из списка, и изменять цвет фона компонента на выбранный. Компонент должен использовать this.props и this.state.

## extra tasks

1. Создайте классовый компонент Counter. Он должен иметь состояние count, инициализированное значением 0. Компонент должен отображать текущее значение count. 
{Counter.jsx}

2. Используя компонент Counter из предыдущей задачи, добавьте кнопку с текстом "Увеличить". Реализуйте обработчик события onClick для кнопки, который увеличивает значение count в состоянии на 1 при каждом нажатии.
{Counter.jsx}

3. Создайте функциональный компонент ButtonWithLimit, который принимает свойство limit (число). Компонент также имеет состояние clicks (количество нажатий), начиная с 0.
Кнопка должна увеличивать clicks на 1, пока clicks не станет равным limit. После достижения лимита кнопка должна стать неактивной (disabled).
{ButtonWithLimit.jsx}

4. Создайте классовый компонент DataLoader. Используйте метод жизненного цикла componentDidMount() для имитации загрузки данных, например, с помощью setTimeout. Измените состояние isLoading с true на false через 2 секунды. Пока isLoading равно true, отображайте "Загрузка...", а затем "Данные загружены!".
{DataLoader.jsx}

5. Создайте классовый компонент OptimizedCounter, похожий на Counter. Добавьте кнопку "Обновить". Используйте метод жизненного цикла shouldComponentUpdate(nextProps, nextState). Сделайте так, чтобы компонент обновлялся только в том случае, если новое значение count четное. Нажатие на кнопку "Обновить" должно увеличивать count на 1.
{OptimizedCounter.jsx}
