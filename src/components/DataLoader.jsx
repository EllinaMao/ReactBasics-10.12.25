/*Создайте классовый компонент DataLoader. Используйте метод жизненного цикла componentDidMount() для имитации загрузки данных, например, с помощью setTimeout. Измените состояние isLoading с true на false через 2 секунды. Пока isLoading равно true, отображайте "Загрузка...", а затем "Данные загружены!".
 */

import React, { Component } from "react";

class DataLoader extends React.Component {
  constructor() {
    super();
    this.state = {
      isLoading: true,
    };
  }
  componentDidMount() {
    const waitTime = 2000;
    console.log("А? Что?");
    setTimeout(() => {
      this.setState({ isLoading: false });
      console.log("Я проснулся!");
    }, waitTime);

  }

  render(){
    const { isLoading } = this.state;

    return(
        <div>
            {isLoading ? "Загрузка..." : "Данные загружены!"}
        </div>
    )
  }
}

export default DataLoader;